import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import test from "node:test";
import { fileURLToPath } from "node:url";
import {
  CliError,
  extractThemeName,
  hardenAndroidManifest,
  parseArgs,
  renderMainActivity,
  renderThemesXml,
  validatePackageIdentifier,
  verifyCompiledManifestXmlTree,
} from "../scripts/android-apk.mts";

const SCRIPT_PATH = fileURLToPath(
  new URL("../scripts/android-apk.mts", import.meta.url),
);

test("parseArgs resolves defaults and valid target/variant combinations", () => {
  assert.deepEqual(parseArgs([]), {
    target: "aarch64",
    rustTargets: ["aarch64"],
    abis: ["arm64-v8a"],
    variant: "debug",
    tauriVariantArgs: ["--debug"],
  });

  assert.deepEqual(parseArgs(["aarch64"]), {
    target: "aarch64",
    rustTargets: ["aarch64"],
    abis: ["arm64-v8a"],
    variant: "debug",
    tauriVariantArgs: ["--debug"],
  });

  assert.deepEqual(parseArgs(["aarch64", "release"]), {
    target: "aarch64",
    rustTargets: ["aarch64"],
    abis: ["arm64-v8a"],
    variant: "release",
    tauriVariantArgs: [],
  });

  assert.deepEqual(parseArgs(["x86_64", "debug"]), {
    target: "x86_64",
    rustTargets: ["x86_64"],
    abis: ["x86_64"],
    variant: "debug",
    tauriVariantArgs: ["--debug"],
  });

  assert.deepEqual(parseArgs(["x86_64", "release"]), {
    target: "x86_64",
    rustTargets: ["x86_64"],
    abis: ["x86_64"],
    variant: "release",
    tauriVariantArgs: [],
  });
});

test("parseArgs universal builds both architectures into one APK", () => {
  assert.deepEqual(parseArgs(["universal", "release"]), {
    target: "universal",
    rustTargets: ["aarch64", "x86_64"],
    abis: ["arm64-v8a", "x86_64"],
    variant: "release",
    tauriVariantArgs: [],
  });
});

test("parseArgs rejects invalid arg count, unsupported target, and unsupported variant with exitCode 2", () => {
  assert.throws(
    () => parseArgs(["aarch64", "debug", "extra"], "scripts/android-apk.mts"),
    (err: unknown) => {
      assert.ok(err instanceof CliError);
      assert.equal(err.exitCode, 2);
      assert.match(
        err.message,
        /Usage: scripts\/android-apk\.mts \[aarch64\|x86_64\|universal\] \[debug\|release\]/,
      );
      return true;
    },
  );

  assert.throws(
    () => parseArgs(["armv7", "debug"]),
    (err: unknown) => {
      assert.ok(err instanceof CliError);
      assert.equal(err.exitCode, 2);
      assert.equal(err.message, "Unsupported Android target: armv7");
      return true;
    },
  );

  assert.throws(
    () => parseArgs(["x86_64", "profile"]),
    (err: unknown) => {
      assert.ok(err instanceof CliError);
      assert.equal(err.exitCode, 2);
      assert.equal(err.message, "Unsupported Android build variant: profile");
      return true;
    },
  );
});

test("CLI exits with status 2 on invalid arg count, target, or variant", () => {
  const cases: ReadonlyArray<readonly [readonly string[], RegExp]> = [
    [["aarch64", "debug", "extra"], /Usage: .* \[aarch64\|x86_64\|universal\] \[debug\|release\]/],
    [["mips64", "debug"], /Unsupported Android target: mips64/],
    [["aarch64", "staging"], /Unsupported Android build variant: staging/],
  ];

  for (const [args, pattern] of cases) {
    const result = spawnSync(process.execPath, [SCRIPT_PATH, ...args], {
      encoding: "utf8",
    });
    assert.ifError(result.error);
    assert.equal(result.status, 2, `args=${args.join(" ")} stderr=${result.stderr}`);
    assert.match(result.stderr, pattern);
  }
});

test("validatePackageIdentifier accepts valid Java package identifiers and rejects invalid ones", () => {
  for (const valid of [
    "network.itonami.dougaka",
    "com.example.app",
    "org.awai_net.studio2",
  ]) {
    assert.equal(validatePackageIdentifier(valid), valid);
  }

  for (const invalid of [
    "",
    "dougaka",
    "Network.itonami.dougaka",
    "network.itonami-app.dougaka",
    "network.2bad.dougaka",
    "network..dougaka",
    "network.itonami.dougaka.",
    ".network.itonami.dougaka",
    null,
    undefined,
    42,
  ]) {
    assert.throws(
      () => validatePackageIdentifier(invalid),
      (err: unknown) => {
        assert.ok(err instanceof CliError);
        assert.equal(err.exitCode, 1);
        assert.match(err.message, /is not a Java package name/);
        return true;
      },
      `expected rejection for ${String(invalid)}`,
    );
  }
});

test("hardenAndroidManifest adds security and icon attributes when absent", () => {
  const input = `<manifest xmlns:android="http://schemas.android.com/apk/res/android">
  <application android:theme="@style/Theme.dougaka_app">
    <activity android:name=".MainActivity" android:configChanges="orientation|screenSize|uiMode" />
  </application>
</manifest>
`;

  const output = hardenAndroidManifest(input);
  const appTag = output.match(/<application\b[^>]*>/)?.[0] ?? "";
  assert.match(appTag, /\bandroid:icon="@mipmap\/ic_launcher"/);
  assert.match(appTag, /\bandroid:roundIcon="@mipmap\/ic_launcher_round"/);
  assert.match(appTag, /\bandroid:allowBackup="false"/);
  assert.match(appTag, /\bandroid:usesCleartextTraffic="false"/);
  assert.doesNotMatch(appTag, /\bandroid:debuggable=/);
});

test("hardenAndroidManifest overwrites insecure attributes and strips hardcoded android:debuggable", () => {
  const input = `<manifest xmlns:android="http://schemas.android.com/apk/res/android">
  <application
      android:icon="@mipmap/old_icon"
      android:roundIcon="@mipmap/old_round"
      android:allowBackup="true"
      android:usesCleartextTraffic="\${usesCleartextTraffic}"
      android:debuggable="true">
    <activity android:name=".MainActivity" android:configChanges="orientation|keyboardHidden|uiMode" />
  </application>
</manifest>
`;

  const output = hardenAndroidManifest(input);
  const appTag = output.match(/<application\b[^>]*>/)?.[0] ?? "";
  assert.match(appTag, /\bandroid:icon="@mipmap\/ic_launcher"/);
  assert.match(appTag, /\bandroid:roundIcon="@mipmap\/ic_launcher_round"/);
  assert.match(appTag, /\bandroid:allowBackup="false"/);
  assert.doesNotMatch(appTag, /\bandroid:allowBackup="true"/);
  assert.match(appTag, /\bandroid:usesCleartextTraffic="false"/);
  assert.doesNotMatch(appTag, /\$\{usesCleartextTraffic\}/);
  assert.doesNotMatch(appTag, /\bandroid:debuggable=/);
});

test("hardenAndroidManifest fails when uiMode or <application> is missing", () => {
  const missingUiMode = `<manifest xmlns:android="http://schemas.android.com/apk/res/android">
  <application android:theme="@style/Theme.dougaka_app">
    <activity android:name=".MainActivity" android:configChanges="orientation|screenSize" />
  </application>
</manifest>
`;

  assert.throws(
    () => hardenAndroidManifest(missingUiMode),
    (err: unknown) => {
      assert.ok(err instanceof CliError);
      assert.equal(err.exitCode, 1);
      assert.match(err.message, /uiMode/);
      return true;
    },
  );

  const missingApplication = `<manifest xmlns:android="http://schemas.android.com/apk/res/android">
  <activity android:name=".MainActivity" android:configChanges="orientation|uiMode" />
</manifest>
`;

  assert.throws(
    () => hardenAndroidManifest(missingApplication),
    (err: unknown) => {
      assert.ok(err instanceof CliError);
      assert.equal(err.exitCode, 1);
      assert.match(err.message, /<application>/);
      return true;
    },
  );
});

test("renderMainActivity, extractThemeName, and renderThemesXml enforce template contracts", () => {
  assert.equal(
    renderMainActivity("package __PACKAGE__\nclass MainActivity\n", "network.itonami.dougaka"),
    "package network.itonami.dougaka\nclass MainActivity\n",
  );
  assert.throws(
    () => renderMainActivity("class MainActivity\n", "network.itonami.dougaka"),
    /single 'package __PACKAGE__' line/,
  );

  assert.equal(
    extractThemeName('<resources><style name="Theme.custom_app" parent="X" /></resources>'),
    "Theme.custom_app",
  );
  assert.equal(extractThemeName(undefined), "Theme.dougaka_app");
  assert.throws(
    () => extractThemeName('<resources><style name="Bad Theme!" /></resources>'),
    /Unexpected Android theme name/,
  );

  assert.equal(
    renderThemesXml('<resources><style name="__THEME__" /></resources>', "Theme.dougaka_app"),
    '<resources><style name="Theme.dougaka_app" /></resources>',
  );
  assert.throws(
    () => renderThemesXml("<resources></resources>", "Theme.dougaka_app"),
    /single '__THEME__' placeholder/,
  );
});

test("verifyCompiledManifestXmlTree validates aapt2 dump output for debug and release", () => {
  const hardenedTree = `N: android=http://schemas.android.com/apk/res/android
  E: manifest (line=2)
    E: application (line=20)
      A: android:allowBackup(0x01010280)=(type 0x12)0x0
      A: android:usesCleartextTraffic(0x010104ec)=(type 0x12)0x0
      E: activity (line=30)
`;
  assert.doesNotThrow(() => verifyCompiledManifestXmlTree(hardenedTree, "release"));
  assert.doesNotThrow(() => verifyCompiledManifestXmlTree(hardenedTree, "debug"));

  const debuggableTree = `  E: manifest (line=2)
    E: application (line=20)
      A: http://schemas.android.com/apk/res/android:allowBackup(0x01010280)=false
      A: http://schemas.android.com/apk/res/android:usesCleartextTraffic(0x010104ec)=false
      A: http://schemas.android.com/apk/res/android:debuggable(0x0101000f)=true
      E: activity (line=30)
`;
  assert.doesNotThrow(() => verifyCompiledManifestXmlTree(debuggableTree, "debug"));
  assert.throws(
    () => verifyCompiledManifestXmlTree(debuggableTree, "release"),
    /android:debuggable/,
  );
});
