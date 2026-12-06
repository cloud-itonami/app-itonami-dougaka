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
shasum -a 256 "$apk"
