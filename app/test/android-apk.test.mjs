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

function buildWithLibrary(t, { args, abi, variant, bytes }) {
  const app = mkdtempSync(join(tmpdir(), "dougaka-android-apk-"));
  t.after(() => rmSync(app, { recursive: true, force: true }));
  for (const dir of ["scripts", "node_modules/.bin", "src-tauri/gen/android"]) {
    mkdirSync(join(app, dir), { recursive: true });
  }
  for (const file of ["package.json", "scripts/android-apk.sh", "scripts/verify-apk-library.mjs"]) {
    copyFileSync(new URL(`../${file}`, import.meta.url), join(app, file));
  }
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
  return {
    ...result,
    tauriArgs: readFileSync(join(app, "tauri-args"), "utf8").trimEnd().split("\n"),
    checksum: createHash("sha256").update(readFileSync(join(app, "fixture.apk"))).digest("hex"),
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
