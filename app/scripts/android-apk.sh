#!/bin/sh
# Build an Android APK for dougaka Studio.
set -eu

if [ "$#" -gt 2 ]; then
  echo "Usage: $0 [aarch64|x86_64] [debug|release]" >&2
  exit 2
fi
target=${1:-aarch64}
variant=${2:-debug}
case "$target" in
  aarch64) abi=arm64-v8a ;;
  x86_64) abi=x86_64 ;;
  *) echo "Unsupported Android target: $target" >&2; exit 2 ;;
esac
case "$variant" in
  debug) set -- --debug ;;
  release) set -- ;;
  *) echo "Unsupported Android build variant: $variant" >&2; exit 2 ;;
esac

root=$(cd "$(dirname "$0")/.." && pwd)
: "${ANDROID_HOME:=$HOME/Library/Android/sdk}"
if [ -z "${NDK_HOME:-}" ]; then NDK_HOME=$(ls -d "$ANDROID_HOME"/ndk/* | sort | tail -1); fi
export ANDROID_HOME NDK_HOME
export PATH="$HOME/.cargo/bin:$PATH"
cd "$root"
test -x node_modules/.bin/tauri || npm ci
npm run build
if [ ! -d "$root/src-tauri/gen/android" ]; then
  node_modules/.bin/tauri android init --ci
fi
# Apply committed Android dark-surface MainActivity and themes (AWAI-4309 / item:806 DG1)
# so light status/navigation bar icons are enforced on both fresh and incremental builds.
pkg=$(node -e 'process.stdout.write(JSON.parse(require("fs").readFileSync(process.argv[1], "utf8")).identifier)' "$root/src-tauri/tauri.conf.json")
if ! printf '%s\n' "$pkg" | grep -Eq '^[a-z][a-z0-9_]*(\.[a-z][a-z0-9_]*)+$'; then
  echo "tauri.conf.json identifier '$pkg' is not a Java package name" >&2
  exit 1
fi
gen="$root/src-tauri/gen/android/app/src/main"
activity="$gen/java/$(printf '%s' "$pkg" | tr . /)/MainActivity.kt"
manifest="$gen/AndroidManifest.xml"
themes_day="$gen/res/values/themes.xml"
themes_night="$gen/res/values-night/themes.xml"
if [ ! -f "$activity" ]; then
  echo "tauri android init wrote no $activity" >&2
  exit 1
fi
if [ ! -f "$manifest" ] || ! grep -Eq 'android:configChanges="[^"]*uiMode' "$manifest"; then
  echo "AndroidManifest.xml must declare uiMode in android:configChanges" >&2
  exit 1
fi
# Harden <application> manifest security attributes (AWAI-4309):
# always disable Android Auto Backup and cleartext HTTP, and strip any
# hardcoded android:debuggable so AGP lintVitalRelease passes while keeping
# release builds non-debuggable (verified post-build via aapt2).
node -e '
const fs = require("fs");
const [manifestPath] = process.argv.slice(1);
const xml = fs.readFileSync(manifestPath, "utf8");
const appTagRe = /<application\b[^>]*>/;
const match = xml.match(appTagRe);
if (!match) {
  console.error("AndroidManifest.xml must contain an <application> element");
  process.exit(1);
}
function setAttr(tag, name, value) {
  const attrRe = new RegExp(`\\b${name.replace(":", "\\:")}="[^"]*"`);
  if (attrRe.test(tag)) {
    return tag.replace(attrRe, () => `${name}="${value}"`);
  }
  const close = tag.endsWith("/>") ? "/>" : ">";
  const prefix = tag.slice(0, -close.length).replace(/\s+$/, "");
  return `${prefix}\n        ${name}="${value}"${close}`;
}
function removeAttr(tag, name) {
  const attrRe = new RegExp(`\\s*\\b${name.replace(":", "\\:")}="[^"]*"`, "g");
  return tag.replace(attrRe, "");
}
let appTag = match[0];
appTag = setAttr(appTag, "android:icon", "@mipmap/ic_launcher");
appTag = setAttr(appTag, "android:roundIcon", "@mipmap/ic_launcher_round");
appTag = setAttr(appTag, "android:allowBackup", "false");
appTag = setAttr(appTag, "android:usesCleartextTraffic", "false");
appTag = removeAttr(appTag, "android:debuggable");
const updated = xml.replace(appTagRe, () => appTag);
fs.writeFileSync(manifestPath, updated, "utf8");
const verifyTag = fs.readFileSync(manifestPath, "utf8").match(appTagRe)?.[0] ?? "";
if (!/\bandroid:icon="@mipmap\/ic_launcher"/.test(verifyTag)) {
  console.error("AndroidManifest.xml failed verification: missing android:icon=\"@mipmap/ic_launcher\" on <application>");
  process.exit(1);
}
if (!/\bandroid:roundIcon="@mipmap\/ic_launcher_round"/.test(verifyTag)) {
  console.error("AndroidManifest.xml failed verification: missing android:roundIcon=\"@mipmap/ic_launcher_round\" on <application>");
  process.exit(1);
}
if (!/\bandroid:allowBackup="false"/.test(verifyTag)) {
  console.error("AndroidManifest.xml failed verification: missing android:allowBackup=\"false\" on <application>");
  process.exit(1);
}
if (!/\bandroid:usesCleartextTraffic="false"/.test(verifyTag)) {
  console.error("AndroidManifest.xml failed verification: missing android:usesCleartextTraffic=\"false\" on <application>");
  process.exit(1);
}
if (/\bandroid:debuggable=/.test(verifyTag)) {
  console.error("AndroidManifest.xml failed verification: android:debuggable must not be hardcoded on <application>");
  process.exit(1);
}
' "$manifest"
if [ "$(grep -c '^package __PACKAGE__$' "$root/android/MainActivity.kt")" != 1 ]; then
  echo "android/MainActivity.kt must contain a single 'package __PACKAGE__' line" >&2
  exit 1
fi
sed "s/^package __PACKAGE__\$/package $pkg/" "$root/android/MainActivity.kt" > "$activity"
theme_name=$(sed -n 's/.*<style name="\([^"]*\)".*/\1/p' "$themes_day" 2>/dev/null | head -n 1 || true)
if [ -z "$theme_name" ]; then
  theme_name="Theme.dougaka_app"
fi
if ! printf '%s\n' "$theme_name" | grep -Eq '^[A-Za-z0-9_.]+$'; then
  echo "Unexpected Android theme name: $theme_name" >&2
  exit 1
fi
if [ "$(grep -c 'name="__THEME__"' "$root/android/themes.xml")" != 1 ]; then
  echo "android/themes.xml must contain a single '__THEME__' placeholder" >&2
  exit 1
fi
mkdir -p "$(dirname "$themes_day")" "$(dirname "$themes_night")" "$gen/res/values-ja"
sed "s/__THEME__/$theme_name/g" "$root/android/themes.xml" > "$themes_day"
sed "s/__THEME__/$theme_name/g" "$root/android/themes.xml" > "$themes_night"
# Apply committed localized Android string resources (en default + ja-JP overlay)
# so en-US system locale never inherits Japanese launcher/activity labels.
cp "$root/android/strings.xml" "$gen/res/values/strings.xml"
cp "$root/android/strings-ja.xml" "$gen/res/values-ja/strings.xml"
# Apply committed Dougaka Studio adaptive + legacy mipmap launcher icons (AWAI-4258)
# and remove any stock Tauri/Android template icon resources from tauri android init.
rm -rf "$gen/res/mipmap-anydpi-v26"
rm -f "$gen/res/drawable/ic_launcher"*.xml "$gen/res/drawable-v24/ic_launcher"*.xml "$gen/res/values/ic_launcher_background.xml"
for d in "$gen/res"/mipmap-*; do
  if [ -d "$d" ]; then
    rm -f "$d"/ic_launcher*.png "$d"/ic_launcher*.webp
  fi
done
cp -R "$root/android/res/." "$gen/res/"
# AGP packages incrementally into the old APK and keeps the space of replaced entries; start from none.
rm -rf "$root/src-tauri/gen/android/app/build/outputs/apk" "$root/src-tauri/gen/android/app/build/intermediates/apk"
node_modules/.bin/tauri android build --apk --target "$target" --ci "$@"

set -- "$root/src-tauri/gen/android/app/build/outputs/apk/universal/$variant/"*.apk
if [ "$#" -ne 1 ] || [ ! -f "$1" ]; then
  echo "Expected exactly one $variant universal APK for $target" >&2
  exit 1
fi
apk=$1
if ! entries=$(unzip -Z1 "$apk"); then
  echo "Unable to read APK entries for $target" >&2
  exit 1
fi
library="lib/$abi/libdougaka_app_lib.so"
case $(printf '%s\n' "$entries" | grep -Fxc "$library" || true) in
  0) echo "APK missing the dougaka native library for $abi" >&2; exit 1 ;;
  1) ;;
  *) echo "APK contains duplicate dougaka native libraries for $abi" >&2; exit 1 ;;
esac
node scripts/verify-apk-library.mjs "$apk" "$library" "$abi"
if [ -d "$ANDROID_HOME/build-tools" ]; then
  aapt2_bin=$(find "$ANDROID_HOME/build-tools" -maxdepth 2 -name aapt2 -type f 2>/dev/null | sort | tail -n 1 || true)
  if [ -z "$aapt2_bin" ] || [ ! -x "$aapt2_bin" ]; then
    echo "ANDROID_HOME/build-tools is present but no executable aapt2 binary was found" >&2
    exit 1
  fi
  xmltree=$("$aapt2_bin" dump xmltree "$apk" --file AndroidManifest.xml)
  node -e '
const [xmltree, variant] = process.argv.slice(1);
const lines = xmltree.split(/\r?\n/);
const appIdx = lines.findIndex((line) => /^\s*E:\s+application\b/.test(line));
if (appIdx === -1) {
  console.error("APK AndroidManifest.xml missing <application> element");
  process.exit(1);
}
const attrs = new Map();
for (let i = appIdx + 1; i < lines.length; i += 1) {
  const line = lines[i];
  if (/^\s*E:\s+/.test(line)) break;
  const m = line.match(/^\s*A:\s+(?:http:\/\/schemas\.android\.com\/apk\/res\/android:|android:)([A-Za-z0-9_]+)(?:\([^)]*\))?=(.+)$/);
  if (m) attrs.set(m[1], m[2].trim());
}
const isBoolFalse = (v) => v === "false" || v === "(type 0x12)0x0";
if (!isBoolFalse(attrs.get("allowBackup"))) {
  console.error(`APK AndroidManifest.xml must set android:allowBackup="false" on <application> (got ${attrs.get("allowBackup") ?? "absent"})`);
  process.exit(1);
}
if (!isBoolFalse(attrs.get("usesCleartextTraffic"))) {
  console.error(`APK AndroidManifest.xml must set android:usesCleartextTraffic="false" on <application> (got ${attrs.get("usesCleartextTraffic") ?? "absent"})`);
  process.exit(1);
}
if (variant === "release" && attrs.has("debuggable") && !isBoolFalse(attrs.get("debuggable"))) {
  console.error(`Release APK AndroidManifest.xml must not enable android:debuggable on <application> (got ${attrs.get("debuggable")})`);
  process.exit(1);
}
' "$xmltree" "$variant"
fi
shasum -a 256 "$apk"
