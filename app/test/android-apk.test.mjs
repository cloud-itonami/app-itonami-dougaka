import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { copyFileSync, cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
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
  otherLibraries = {},
  gradle = 'dependencies {\n    implementation("androidx.webkit:webkit:1.14.0")\n}\n',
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
    `${genMain}/res/drawable-v24`,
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
    "scripts/android-apk.mts",
    "scripts/verify-apk-library.mjs",
  ]) {
    copyFileSync(new URL(`../${file}`, import.meta.url), join(app, file));
  }
  cpSync(new URL("../vendor/awai-webview-privacy", import.meta.url), join(app, "vendor/awai-webview-privacy"), { recursive: true });
  writeFileSync(join(app, "src-tauri/gen/android/app/build.gradle.kts"), gradle);
  cpSync(new URL("../android/res", import.meta.url), join(app, "android/res"), { recursive: true });
  writeFileSync(join(app, `${genMain}/res/drawable-v24/ic_launcher_foreground.xml`), "<vector/>\n");
  writeFileSync(join(app, `${genMain}/res/values/ic_launcher_background.xml`), "<resources><color name=\"ic_launcher_background\">#FFFFFF</color></resources>\n");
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
  for (const [name, contents] of Object.entries(otherLibraries)) {
    mkdirSync(join(app, `lib/${name}`), { recursive: true });
    writeFileSync(join(app, `lib/${name}/libdougaka_app_lib.so`), contents);
  }
  execFileSync("python3", ["-m", "zipfile", "-c", "fixture.apk", "lib"], { cwd: app });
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
    formServiceOff: existsSync(join(app, `${genMain}/java/network/awai/webview/FormServiceOff.java`)),
    themesDay: readFileSync(join(app, `${genMain}/res/values/themes.xml`), "utf8"),
    themesNight: readFileSync(join(app, `${genMain}/res/values-night/themes.xml`), "utf8"),
    stringsDefault: result.status === 0 ? readFileSync(join(app, `${genMain}/res/values/strings.xml`), "utf8") : "",
    stringsJa: result.status === 0 ? readFileSync(join(app, `${genMain}/res/values-ja/strings.xml`), "utf8") : "",
    adaptiveIconXml: result.status === 0 && existsSync(join(app, `${genMain}/res/mipmap-anydpi-v26/ic_launcher.xml`))
      ? readFileSync(join(app, `${genMain}/res/mipmap-anydpi-v26/ic_launcher.xml`), "utf8")
      : "",
    adaptiveRoundIconXml: result.status === 0 && existsSync(join(app, `${genMain}/res/mipmap-anydpi-v26/ic_launcher_round.xml`))
      ? readFileSync(join(app, `${genMain}/res/mipmap-anydpi-v26/ic_launcher_round.xml`), "utf8")
      : "",
    staleDrawableV24Exists: existsSync(join(app, `${genMain}/res/drawable-v24/ic_launcher_foreground.xml`)),
    staleValuesBgExists: existsSync(join(app, `${genMain}/res/values/ic_launcher_background.xml`)),
    installedXxxhdpiLauncherSha: result.status === 0 && existsSync(join(app, `${genMain}/res/mipmap-xxxhdpi/ic_launcher.png`))
      ? createHash("sha256").update(readFileSync(join(app, `${genMain}/res/mipmap-xxxhdpi/ic_launcher.png`))).digest("hex")
      : "",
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

test("build:android universal release builds and checks both architectures", (t) => {
  const options = { args: ["universal", "release"], abi: "arm64-v8a", variant: "release", bytes: elf64(183) };
  const result = buildWithLibrary(t, { ...options, otherLibraries: { x86_64: elf64(62) } });
  assert.deepEqual(result.tauriArgs, ["android", "build", "--apk", "--target", "aarch64", "--target", "x86_64", "--ci"]);
  assert.equal(result.status, 0, result.stderr);
  const half = buildWithLibrary(t, options);
  assert.equal(half.status, 1);
  assert.match(half.stderr, /APK missing the dougaka native library for x86_64/);
});

test("the WebView does not ask Google's form service: set before the WebView, source in the project", (t) => {
  const options = { args: [], abi: "arm64-v8a", variant: "debug", bytes: elf64(183) };
  const result = buildWithLibrary(t, options);
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.mainActivity, /FormServiceOff\.apply\(\)\s+super\.onCreate/);
  assert.equal(result.formServiceOff, true);
  const without = buildWithLibrary(t, { ...options, gradle: "dependencies {\n}\n" });
  assert.equal(without.status, 1);
  assert.match(without.stderr, /does not depend on androidx\.webkit/);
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

test("build:android installs English default and concise 1-line Japanese overlay strings.xml resources", (t) => {
  const result = buildWithLibrary(t, {
    args: ["aarch64", "release"], abi: "arm64-v8a", variant: "release", bytes: elf64(183),
  });
  assert.equal(result.status, 0, result.stderr);
  for (const key of ["app_name", "title_activity_main", "main_activity_title"]) {
    assert.ok(
      result.stringsDefault.includes(`<string name="${key}">Dougaka Studio</string>`),
      `values/strings.xml sets ${key} to Dougaka Studio`,
    );
  }
  assert.ok(!/[\u3040-\u30ff\u3400-\u9fff\uff00-\uffef]/.test(result.stringsDefault), "default Android strings.xml must not contain Japanese");

  for (const key of ["app_name", "title_activity_main", "main_activity_title"]) {
    const m = result.stringsJa.match(new RegExp(`<string name="${key}">([^<]+)</string>`));
    assert.ok(m, `values-ja/strings.xml defines ${key}`);
    const value = m[1].trim();
    assert.equal(value, "動画家", `values-ja/strings.xml ${key} uses concise 1-line launcher name`);
    assert.ok(value.length <= 16, `values-ja/strings.xml ${key} stays concise (${value.length} <= 16 chars)`);
    assert.ok(!/[—–\-]/.test(value), `values-ja/strings.xml ${key} must not include a long subtitle or em-dash`);
  }
});

test("build:android installs distinct Dougaka Studio adaptive + mipmap launcher icons and rejects stock Tauri placeholders", (t) => {
  const STOCK_TAURI_AND_PLACEHOLDER_SHA256 = new Set([
    "75322a261ba38a23a25647af0d1298f204f3b3fafd317b8122a1b9a1f38284ff", // stock Tauri mdpi
    "25736959f45540bde3b5e290fc16831406baf1a74efa68eb89307742883badb0", // stock Tauri hdpi
    "418925a2a1f43ecf7476602946f1a61e89369cb05392f42e8c11c9f4f1a7fad5", // stock Tauri xhdpi
    "3d5c0543d417392a6e5c8aeb020a80501b1ae7f3cb1f75cbe187697e376fd3b8", // stock Tauri xxhdpi
    "3345609b7c1c2f14a2d6d15553e8e86e7ddc01089abec3fcb3f1d437d3f5acee", // stock Tauri xxxhdpi (compiled)
    "dae1ff05b101efea50e4b622fe6a3af8ba8f761162fa7c4fd864adc7cb39eeac", // stock Tauri xxxhdpi (source)
    "01a62d08c04839deb9623e2e214e81df8818e821043e45a397d5b58d6c3e1467", // former 2641 placeholder icon.png
  ]);

  const readPngSize = (url) => {
    const buf = readFileSync(url);
    assert.equal(buf.subarray(0, 8).toString("hex"), "89504e470d0a1a0a", `${url.pathname} is valid PNG`);
    assert.equal(buf.subarray(12, 16).toString("ascii"), "IHDR", `${url.pathname} has IHDR chunk`);
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20), sha256: createHash("sha256").update(buf).digest("hex") };
  };

  // Verify committed adaptive icon XMLs
  const bgXml = readFileSync(new URL("../android/res/drawable/ic_launcher_background.xml", import.meta.url), "utf8");
  const fgXml = readFileSync(new URL("../android/res/drawable/ic_launcher_foreground.xml", import.meta.url), "utf8");
  const monoXml = readFileSync(new URL("../android/res/drawable/ic_launcher_monochrome.xml", import.meta.url), "utf8");
  assert.ok(bgXml.includes("#1A1525"), "adaptive icon background uses Dougaka dark-plum Studio palette #1A1525");
  assert.ok(fgXml.includes("#9B7BFF") && fgXml.includes("#FFFFFF"), "adaptive icon foreground uses Studio violet #9B7BFF and white play-prism");
  assert.ok(monoXml.includes("#FFFFFF"), "adaptive monochrome icon provides white silhouette");

  // Verify all 5 Android density mipmaps + desktop src-tauri icon
  const densities = [
    ["mipmap-mdpi", 48, 108],
    ["mipmap-hdpi", 72, 162],
    ["mipmap-xhdpi", 96, 216],
    ["mipmap-xxhdpi", 144, 324],
    ["mipmap-xxxhdpi", 192, 432],
  ];
  for (const [dir, legacyPx, fgPx] of densities) {
    for (const [file, expectedPx] of [
      ["ic_launcher.png", legacyPx],
      ["ic_launcher_round.png", legacyPx],
      ["ic_launcher_foreground.png", fgPx],
    ]) {
      const info = readPngSize(new URL(`../android/res/${dir}/${file}`, import.meta.url));
      assert.equal(info.width, expectedPx, `${dir}/${file} width`);
      assert.equal(info.height, expectedPx, `${dir}/${file} height`);
      assert.ok(!STOCK_TAURI_AND_PLACEHOLDER_SHA256.has(info.sha256), `${dir}/${file} must not match stock Tauri placeholder`);
    }
  }
  const desktopIcon = readPngSize(new URL("../src-tauri/icons/icon.png", import.meta.url));
  assert.equal(desktopIcon.width, 512, "src-tauri/icons/icon.png width");
  assert.equal(desktopIcon.height, 512, "src-tauri/icons/icon.png height");
  assert.ok(!STOCK_TAURI_AND_PLACEHOLDER_SHA256.has(desktopIcon.sha256), "src-tauri/icons/icon.png must not match stock/legacy placeholder");

  // Verify build:android installs adaptive XMLs, mipmaps, manifest icon attrs, and removes stale template files
  const result = buildWithLibrary(t, {
    args: ["aarch64", "release"], abi: "arm64-v8a", variant: "release", bytes: elf64(183),
  });
  assert.equal(result.status, 0, result.stderr);
  const appTag = result.manifest.match(/<application\b[^>]*>/)?.[0] ?? "";
  assert.match(appTag, /\bandroid:icon="@mipmap\/ic_launcher"/);
  assert.match(appTag, /\bandroid:roundIcon="@mipmap\/ic_launcher_round"/);
  assert.ok(result.adaptiveIconXml.includes("@drawable/ic_launcher_background"), "ic_launcher.xml references background");
  assert.ok(result.adaptiveIconXml.includes("@drawable/ic_launcher_foreground"), "ic_launcher.xml references foreground");
  assert.ok(result.adaptiveRoundIconXml.includes("@drawable/ic_launcher_foreground"), "ic_launcher_round.xml references foreground");
  assert.equal(result.staleDrawableV24Exists, false, "stale drawable-v24/ic_launcher_foreground.xml is removed");
  assert.equal(result.staleValuesBgExists, false, "stale values/ic_launcher_background.xml is removed");
  const expectedXxxhdpi = readPngSize(new URL("../android/res/mipmap-xxxhdpi/ic_launcher.png", import.meta.url)).sha256;
  assert.equal(result.installedXxxhdpiLauncherSha, expectedXxxhdpi, "installed xxxhdpi ic_launcher.png matches committed Dougaka icon");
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
