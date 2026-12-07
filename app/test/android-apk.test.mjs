import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test from "node:test";

function elf64(machine, type = 3) {
  const header = Buffer.alloc(64);
  header.set([0x7f, 0x45, 0x4c, 0x46, 2, 1, 1]);
  header.writeUInt16LE(type, 16);
  header.writeUInt16LE(machine, 18);
  header.writeUInt32LE(1, 20);
  header.writeUInt16LE(header.length, 52);
  return header;
}

function buildWithLibrary(t, {
  args,
  abi,
  variant,
  bytes,
  manifestConfigChanges = "orientation|keyboardHidden|keyboard|screenSize|smallestScreenSize|screenLayout|uiMode",
  manifestXml,
  aapt2XmlTree,
}) {
  const app = mkdtempSync(join(tmpdir(), "dougaka-android-apk-"));
  t.after(() => rmSync(app, { recursive: true, force: true }));
  const genMain = "src-tauri/gen/android/app/src/main";
  for (const dir of [
    "scripts",
    "android",
    "src-tauri",
    "node_modules/.bin",
    `${genMain}/java/network/itonami/dougaka`,
    `${genMain}/res/values`,
    `${genMain}/res/values-night`,
  ]) {
    mkdirSync(join(app, dir), { recursive: true });
  }
  for (const file of [
    "package.json",
    "src-tauri/tauri.conf.json",
    "android/MainActivity.kt",
    "android/themes.xml",
    "android/strings.xml",
    "android/strings-ja.xml",
    "scripts/android-apk.sh",
    "scripts/verify-apk-library.mjs",
  ]) {
    copyFileSync(new URL(`../${file}`, import.meta.url), join(app, file));
  }
  writeFileSync(join(app, `${genMain}/AndroidManifest.xml`), manifestXml ?? `<manifest xmlns:android="http://schemas.android.com/apk/res/android">
  <application android:theme="@style/Theme.dougaka_app">
    <activity android:name=".MainActivity" android:configChanges="${manifestConfigChanges}" />
  </application>
</manifest>
`);
  if (aapt2XmlTree !== undefined) {
    mkdirSync(join(app, "build-tools/37.0.0"), { recursive: true });
    writeFileSync(join(app, "build-tools/37.0.0/xmltree.txt"), aapt2XmlTree);
    writeFileSync(join(app, "build-tools/37.0.0/aapt2"), `#!/bin/sh
set -eu
cat "$(dirname "$0")/xmltree.txt"
`, { mode: 0o755 });
  }
  writeFileSync(join(app, `${genMain}/java/network/itonami/dougaka/MainActivity.kt`), "package network.itonami.dougaka\nclass MainActivity : TauriActivity()\n");
  writeFileSync(join(app, `${genMain}/res/values/themes.xml`), `<resources><style name="Theme.dougaka_app" parent="Theme.Material3.DayNight.NoActionBar" /></resources>\n`);
  writeFileSync(join(app, `${genMain}/res/values-night/themes.xml`), `<resources><style name="Theme.dougaka_app" parent="Theme.Material3.DayNight.NoActionBar" /></resources>\n`);
  writeFileSync(join(app, "scripts/build.mjs"), "// Stub the static build.\n");
  writeFileSync(join(app, "node_modules/.bin/tauri"), `#!/bin/sh
set -eu
printf '%s\\n' "$@" > tauri-args
mkdir -p "$APK_OUTPUT_DIR"
cp fixture.apk "$APK_OUTPUT_DIR/dougaka.apk"
`, { mode: 0o755 });

  const library = `lib/${abi}/libdougaka_app_lib.so`;
  mkdirSync(join(app, dirname(library)), { recursive: true });
  writeFileSync(join(app, library), bytes);
  execFileSync("zip", ["-q", "fixture.apk", library], { cwd: app });
  const result = spawnSync("npm", ["run", "build:android", "--", ...args], {
    cwd: app,
    encoding: "utf8",
    env: {
      ...process.env,
      ANDROID_HOME: app,
      NDK_HOME: app,
      APK_OUTPUT_DIR: `src-tauri/gen/android/app/build/outputs/apk/universal/${variant}`,
    },
  });
  assert.ifError(result.error);
  const tauriArgsPath = join(app, "tauri-args");
  return {
    ...result,
    tauriArgs: result.status === 0 || result.stderr.includes("must be a little-endian ELF64")
      ? readFileSync(tauriArgsPath, "utf8").trimEnd().split("\n")
      : [],
    checksum: createHash("sha256").update(readFileSync(join(app, "fixture.apk"))).digest("hex"),
    manifest: readFileSync(join(app, `${genMain}/AndroidManifest.xml`), "utf8"),
    mainActivity: readFileSync(join(app, `${genMain}/java/network/itonami/dougaka/MainActivity.kt`), "utf8"),
    themesDay: readFileSync(join(app, `${genMain}/res/values/themes.xml`), "utf8"),
    themesNight: readFileSync(join(app, `${genMain}/res/values-night/themes.xml`), "utf8"),
    stringsDefault: result.status === 0 ? readFileSync(join(app, `${genMain}/res/values/strings.xml`), "utf8") : "",
    stringsJa: result.status === 0 ? readFileSync(join(app, `${genMain}/res/values-ja/strings.xml`), "utf8") : "",
  };
}

test("build:android defaults to ARM64 debug and prints the APK checksum", (t) => {
  const result = buildWithLibrary(t, {
    args: [], abi: "arm64-v8a", variant: "debug", bytes: elf64(183),
  });
  assert.deepEqual(result.tauriArgs, ["android", "build", "--apk", "--target", "aarch64", "--ci", "--debug"]);
  assert.equal(result.status, 0, result.stderr);
  assert.ok(result.stdout.includes(`${result.checksum}  `), result.stdout);
});

test("build:android x86_64 release prints the APK checksum", (t) => {
  const result = buildWithLibrary(t, {
    args: ["x86_64", "release"], abi: "x86_64", variant: "release", bytes: elf64(62),
  });
  assert.deepEqual(result.tauriArgs, ["android", "build", "--apk", "--target", "x86_64", "--ci"]);
  assert.equal(result.status, 0, result.stderr);
  assert.ok(result.stdout.includes(`${result.checksum}  `), result.stdout);
});

for (const [description, bytes] of [
  ["non-ELF contents", Buffer.alloc(64, 0x41)],
  ["an ARM64 library", elf64(183)],
  ["an ELF executable", elf64(62, 2)],
  ["a truncated ELF header", elf64(62).subarray(0, 24)],
]) {
  test(`build:android x86_64 release rejects ${description} at the expected library path`, (t) => {
    const result = buildWithLibrary(t, {
      args: ["x86_64", "release"], abi: "x86_64", variant: "release", bytes,
    });
    assert.equal(result.status, 1, result.stderr);
    assert.match(result.stderr, /lib\/x86_64\/libdougaka_app_lib\.so must be a little-endian ELF64 ET_DYN for x86_64/);
    assert.ok(!result.stdout.includes(result.checksum), result.stdout);
  });
}

test("build:android enforces light status-bar icons on Dougaka's dark surface (DG1)", (t) => {
  const result = buildWithLibrary(t, {
    args: ["x86_64", "debug"], abi: "x86_64", variant: "debug", bytes: elf64(62),
  });
  assert.equal(result.status, 0, result.stderr);

  assert.ok(result.mainActivity.startsWith("package network.itonami.dougaka\n"), "package placeholder replaced");
  assert.ok(!result.mainActivity.includes("__PACKAGE__"), "no package placeholder left behind");
  for (const snippet of [
    "0xFF0C0D12",
    "WindowCompat.setDecorFitsSystemWindows(window, false)",
    "ViewCompat.setOnApplyWindowInsetsListener(content)",
    "override fun onConfigurationChanged(newConfig: Configuration)",
    "override fun onWindowFocusChanged(hasFocus: Boolean)",
    "window.isStatusBarContrastEnforced = false",
    "window.isNavigationBarContrastEnforced = false",
    "controller.isAppearanceLightStatusBars = false",
    "controller.isAppearanceLightNavigationBars = false",
  ]) {
    assert.ok(result.mainActivity.includes(snippet), `MainActivity.kt includes ${snippet}`);
  }

  for (const [label, xml] of [["values/themes.xml", result.themesDay], ["values-night/themes.xml", result.themesNight]]) {
    assert.ok(!xml.includes("__THEME__"), `${label} replaces __THEME__`);
    assert.ok(xml.includes('name="Theme.dougaka_app"'), `${label} preserves generated theme name`);
    assert.ok(xml.includes('parent="Theme.Material3.Dark.NoActionBar"'), `${label} inherits dark Material3 theme`);
    assert.ok(xml.includes('<item name="android:windowLightStatusBar">false</item>'), `${label} sets windowLightStatusBar=false`);
    assert.ok(xml.includes('<item name="android:windowLightNavigationBar" tools:targetApi="27">false</item>'), `${label} sets windowLightNavigationBar=false`);
    assert.ok(xml.includes('<item name="android:statusBarColor">#FF0C0D12</item>'), `${label} sets dark statusBarColor`);
    assert.ok(xml.includes('<item name="android:navigationBarColor">#FF0C0D12</item>'), `${label} sets dark navigationBarColor`);
    assert.ok(xml.includes('<item name="android:windowBackground">#FF0C0D12</item>'), `${label} sets dark windowBackground`);
  }
});

test("build:android fails closed if AndroidManifest.xml omits uiMode in configChanges", (t) => {
  const result = buildWithLibrary(t, {
    args: ["x86_64", "debug"],
    abi: "x86_64",
    variant: "debug",
    bytes: elf64(62),
    manifestConfigChanges: "orientation|keyboardHidden|screenSize",
  });
  assert.equal(result.status, 1, result.stderr);
  assert.match(result.stderr, /uiMode/);
});

test("dark-surface Android config aligns with studio.css background and awai-system-bars luminance policy", () => {
  const css = readFileSync(new URL("../../site/studio.css", import.meta.url), "utf8");
  const html = readFileSync(new URL("../src/index.html", import.meta.url), "utf8");
  const kt = readFileSync(new URL("../android/MainActivity.kt", import.meta.url), "utf8");
  const xml = readFileSync(new URL("../android/themes.xml", import.meta.url), "utf8");

  const bgMatch = css.match(/body\s*\{[^}]*background:\s*#([0-9a-f]{6})/i);
  assert.ok(bgMatch, "studio.css declares a 6-hex body background");
  const hex = bgMatch[1].toUpperCase();
  const rgb = [0, 2, 4].map((offset) => parseInt(hex.slice(offset, offset + 2), 16) / 255);
  const linear = rgb.map((v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));
  const luminance = 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
  assert.ok(luminance < 0.5, `Studio background #${hex} must be dark (luminance=${luminance})`);

  assert.ok(html.includes('<meta name="color-scheme" content="dark">'), "index.html declares dark color-scheme");
  assert.ok(html.toLowerCase().includes(`<meta name="theme-color" content="#${hex.toLowerCase()}">`), "index.html theme-color matches studio.css body background");
  assert.ok(kt.includes(`0xFF${hex}`), `MainActivity.kt uses 0xFF${hex}`);
  assert.ok(xml.includes(`#FF${hex}`), `themes.xml uses #FF${hex}`);
  assert.ok(kt.includes("isAppearanceLightStatusBars = false"), "dark surface enforces light status-bar icons");
  assert.ok(xml.includes('<item name="android:windowLightStatusBar">false</item>'), "dark theme enforces light status-bar icons");
});

test("build:android installs English default and Japanese overlay strings.xml resources", (t) => {
  const result = buildWithLibrary(t, {
    args: ["aarch64", "release"], abi: "arm64-v8a", variant: "release", bytes: elf64(183),
  });
  assert.equal(result.status, 0, result.stderr);
  assert.ok(result.stringsDefault.includes('<string name="app_name">Dougaka Studio</string>'));
  assert.ok(!/[\u3040-\u30ff\u3400-\u9fff\uff00-\uffef]/.test(result.stringsDefault), "default Android strings.xml must not contain Japanese");
  assert.ok(result.stringsJa.includes('Itonami メディア制作'), "values-ja/strings.xml carries localized Japanese title");
});

test("build:android patches AndroidManifest.xml with allowBackup=false, usesCleartextTraffic=false, and strips hardcoded debuggable", (t) => {
  const releaseResult = buildWithLibrary(t, {
    args: ["aarch64", "release"],
    abi: "arm64-v8a",
    variant: "release",
    bytes: elf64(183),
    manifestXml: `<manifest xmlns:android="http://schemas.android.com/apk/res/android">
  <application
      android:icon="@mipmap/ic_launcher"
      android:label="@string/app_name"
      android:theme="@style/Theme.dougaka_app"
      android:allowBackup="true"
      android:debuggable="true"
      android:usesCleartextTraffic="\${usesCleartextTraffic}">
    <activity android:name=".MainActivity" android:configChanges="orientation|keyboardHidden|keyboard|screenSize|smallestScreenSize|screenLayout|uiMode" />
  </application>
</manifest>
`,
  });
  assert.equal(releaseResult.status, 0, releaseResult.stderr);
  const releaseAppTag = releaseResult.manifest.match(/<application\b[^>]*>/)?.[0] ?? "";
  assert.match(releaseAppTag, /\bandroid:allowBackup="false"/);
  assert.doesNotMatch(releaseAppTag, /\bandroid:allowBackup="true"/);
  assert.match(releaseAppTag, /\bandroid:usesCleartextTraffic="false"/);
  assert.doesNotMatch(releaseAppTag, /\$\{usesCleartextTraffic\}/);
  assert.doesNotMatch(releaseAppTag, /\bandroid:debuggable=/);

  const debugResult = buildWithLibrary(t, {
    args: ["aarch64", "debug"],
    abi: "arm64-v8a",
    variant: "debug",
    bytes: elf64(183),
    manifestXml: `<manifest xmlns:android="http://schemas.android.com/apk/res/android">
  <application android:theme="@style/Theme.dougaka_app" android:debuggable="false">
    <activity android:name=".MainActivity" android:configChanges="orientation|keyboardHidden|keyboard|screenSize|smallestScreenSize|screenLayout|uiMode" />
  </application>
</manifest>
`,
  });
  assert.equal(debugResult.status, 0, debugResult.stderr);
  const debugAppTag = debugResult.manifest.match(/<application\b[^>]*>/)?.[0] ?? "";
  assert.match(debugAppTag, /\bandroid:allowBackup="false"/);
  assert.match(debugAppTag, /\bandroid:usesCleartextTraffic="false"/);
  assert.doesNotMatch(debugAppTag, /\bandroid:debuggable=/);
});

test("build:android fails closed if AndroidManifest.xml omits <application>", (t) => {
  const result = buildWithLibrary(t, {
    args: ["aarch64", "release"],
    abi: "arm64-v8a",
    variant: "release",
    bytes: elf64(183),
    manifestXml: `<manifest xmlns:android="http://schemas.android.com/apk/res/android">
  <activity android:name=".MainActivity" android:configChanges="orientation|uiMode" />
</manifest>
`,
  });
  assert.equal(result.status, 1, result.stderr);
  assert.match(result.stderr, /<application>/);
});

test("build:android verifies compiled APK manifest via aapt2 for allowBackup=false, usesCleartextTraffic=false, and release debuggable", (t) => {
  for (const [label, aapt2XmlTree] of [
    ["aapt2 boolean literal format", `N: android=http://schemas.android.com/apk/res/android
  E: manifest (line=2)
    E: application (line=20)
      A: http://schemas.android.com/apk/res/android:allowBackup(0x01010280)=false
      A: http://schemas.android.com/apk/res/android:usesCleartextTraffic(0x010104ec)=false
      A: http://schemas.android.com/apk/res/android:debuggable(0x0101000f)=false
      E: activity (line=30)
`],
    ["aapt2 typed hex format with debuggable absent", `N: android=http://schemas.android.com/apk/res/android
  E: manifest (line=2)
    E: application (line=20)
      A: android:allowBackup(0x01010280)=(type 0x12)0x0
      A: android:usesCleartextTraffic(0x010104ec)=(type 0x12)0x0
      E: activity (line=30)
`],
  ]) {
    const ok = buildWithLibrary(t, {
      args: ["aarch64", "release"],
      abi: "arm64-v8a",
      variant: "release",
      bytes: elf64(183),
      aapt2XmlTree,
    });
    assert.equal(ok.status, 0, `${label}: ${ok.stderr}`);
    assert.ok(ok.stdout.includes(`${ok.checksum}  `), `${label}: prints checksum`);
  }

  for (const [label, aapt2XmlTree, expectedErr] of [
    ["missing allowBackup", `  E: manifest (line=2)
    E: application (line=20)
      A: http://schemas.android.com/apk/res/android:usesCleartextTraffic(0x010104ec)=false
      E: activity (line=30)
`, /android:allowBackup="false"/],
    ["allowBackup=true", `  E: manifest (line=2)
    E: application (line=20)
      A: android:allowBackup(0x01010280)=(type 0x12)0xffffffff
      A: android:usesCleartextTraffic(0x010104ec)=(type 0x12)0x0
      E: activity (line=30)
`, /android:allowBackup="false"/],
    ["missing usesCleartextTraffic", `  E: manifest (line=2)
    E: application (line=20)
      A: http://schemas.android.com/apk/res/android:allowBackup(0x01010280)=false
      E: activity (line=30)
`, /android:usesCleartextTraffic="false"/],
    ["release debuggable=true", `  E: manifest (line=2)
    E: application (line=20)
      A: http://schemas.android.com/apk/res/android:allowBackup(0x01010280)=false
      A: http://schemas.android.com/apk/res/android:usesCleartextTraffic(0x010104ec)=false
      A: http://schemas.android.com/apk/res/android:debuggable(0x0101000f)=true
      E: activity (line=30)
`, /android:debuggable/],
  ]) {
    const failed = buildWithLibrary(t, {
      args: ["aarch64", "release"],
      abi: "arm64-v8a",
      variant: "release",
      bytes: elf64(183),
      aapt2XmlTree,
    });
    assert.equal(failed.status, 1, `${label} must fail closed`);
    assert.match(failed.stderr, expectedErr, `${label}: expected error message`);
    assert.ok(!failed.stdout.includes(failed.checksum), `${label}: must not print checksum on failure`);
  }
});
