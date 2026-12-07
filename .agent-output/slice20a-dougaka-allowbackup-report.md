# Slice 20A: Dougaka (`cloud-itonami/app-itonami-dougaka`) `android:allowBackup="false"` Security Hardening & Live VM Verification Report

- **Target PR**: `cloud-itonami/app-itonami-dougaka#18` (branch `organizer/awai-4258-dougaka-locale-vm-qa`, parent commit `0ff3bb63`)
- **Ticket / Scope**: AWAI-4309 / Slice 20A
- **Date**: 2026-12-07
- **OSDK 6-Gate Admission / Lease**:
  - `admissionId`: `adm-2026-12-07T01-59-47-627Z-368b202ac81f`
  - `leaseId`: `lease-2026-12-07T01-59-47-627Z-a683d1e74fd6`
  - Verdicts: `resource=allow`, `process=allow`, `disk=allow`, `folder=allow`, `authority=allow`, `lock=allow`

## Summary of Changes

1. **Manifest Hardening & Fail-Closed APK Audit (`app/scripts/android-apk.sh`)**:
   - Added a pre-build manifest patcher on `src-tauri/gen/android/app/src/main/AndroidManifest.xml` that enforces `android:allowBackup="false"` and `android:usesCleartextTraffic="false"` on `<application>` (rewriting existing attributes or inserting them cleanly on multi-line `<application>` tags) and strips any hardcoded `android:debuggable` attribute so AGP `:app:lintVitalUniversalRelease` (`HardcodedDebugMode`) passes while AGP keeps release builds non-debuggable.
   - Fails closed before build if `<application>` is missing or if `android:allowBackup="false"`, `android:usesCleartextTraffic="false"`, or absence of hardcoded `android:debuggable` fails post-patch verification.
   - Added post-build `aapt2 dump xmltree <apk> --file AndroidManifest.xml` verification (when `$ANDROID_HOME/build-tools` is present) that fails closed if `<application>` lacks `android:allowBackup="false"` (`false` / `(type 0x12)0x0`), lacks `android:usesCleartextTraffic="false"`, or enables `android:debuggable` on release builds.
2. **Regression Tests (`app/test/android-apk.test.mjs`, zero new `.mjs` files)**:
   - Added positive test covering multi-line `<application>` patching (`android:allowBackup="true"` -> `"false"`, `${usesCleartextTraffic}` -> `"false"`, hardcoded `android:debuggable` stripped on both release and debug builds).
   - Added fail-closed test when `AndroidManifest.xml` omits `<application>`.
   - Added post-build `aapt2` verification tests covering both `aapt2` boolean literal (`=false`) and typed hex (`=(type 0x12)0x0`) formats plus fail-closed cases for missing `allowBackup`, `allowBackup=true`, missing `usesCleartextTraffic`, and release `debuggable=true`.

## Automated Test Suite Results (61/61 PASS)

| Suite | Command | Result |
|---|---|---|
| TypeScript semantic typecheck | `pnpm run check:semantic` (`tsc --noEmit`) | **PASS** (0 errors) |
| OSDK Semantic Studio tests | `pnpm run test:semantic` (`tsx --test test/semantic-studio.test.mts`) | **PASS** (7/7) |
| Root Studio / i18n / local / consent / MCP / auto-publish | `node --test test/studio.test.mjs test/studio-i18n.test.js test/studio-local.test.mjs test/consent-display.test.mjs test/generation-mcp.test.mjs test/auto-publish.test.mjs` | **PASS** (27/27) |
| App static build + Android APK + vendor notice | `cd app && npm test` | **PASS** (27/27, +3 new Slice 20A tests) |

## Rebuilt ARM64 Release QA APK & `aapt2` / `aapt` Manifest Readback

- **Build command**: `sh app/scripts/android-apk.sh aarch64 release` (isolated caches in `/Volumes/261201/archive/awai-drive-vm/slice20a-dougaka/`, deleted after QA)
- **Unsigned APK SHA-256**: `82535f4c6feb652261d8b06ff539b1336450ec6e7beb1a4bbf5afd4ac2c5543e`
- **Zipaligned & Debug-Keystore QA Signed APK SHA-256**: `9bb050abd611c0096758350d8b4ae5c5c4032fa1b60802b70feacf690c5f7323`
- **Signature Verification**: `apksigner verify --verbose` **PASS** (APK Signature Scheme v2 + v3, 1 signer)
- **ELF Verification**: `lib/arm64-v8a/libdougaka_app_lib.so` little-endian ELF64 ET_DYN for `arm64-v8a` **PASS**
- **Badging**: `package: name='network.itonami.dougaka' versionCode='1000' versionName='0.1.0' compileSdkVersion='37' targetSdkVersion='37'`, `application-label:'Dougaka Studio'`, `native-code: 'arm64-v8a'`

### `aapt2 dump xmltree <apk> --file AndroidManifest.xml` (`<application>`)

```text
      E: application (line=24)
        A: http://schemas.android.com/apk/res/android:theme(0x01010000)=@0x7f100274
        A: http://schemas.android.com/apk/res/android:label(0x01010001)=@0x7f0f001c
        A: http://schemas.android.com/apk/res/android:icon(0x01010002)=@0x7f0d0000
        A: http://schemas.android.com/apk/res/android:allowBackup(0x01010280)=false
        A: http://schemas.android.com/apk/res/android:extractNativeLibs(0x010104ea)=false
        A: http://schemas.android.com/apk/res/android:usesCleartextTraffic(0x010104ec)=false
        A: http://schemas.android.com/apk/res/android:appComponentFactory(0x0101057a)="androidx.core.app.CoreComponentFactory"
```

### `aapt dump xmltree <apk> AndroidManifest.xml` (`<application>`)

```text
    E: application (line=24)
      A: android:theme(0x01010000)=@0x7f100274
      A: android:label(0x01010001)=@0x7f0f001c
      A: android:icon(0x01010002)=@0x7f0d0000
      A: android:allowBackup(0x01010280)=(type 0x12)0x0
      A: android:extractNativeLibs(0x010104ea)=(type 0x12)0x0
      A: android:usesCleartextTraffic(0x010104ec)=(type 0x12)0x0
```

- `android:allowBackup`: **`(type 0x12)0x0` (`false`)** — PASS
- `android:usesCleartextTraffic`: **`(type 0x12)0x0` (`false`)** — PASS
- `android:debuggable`: **absent (release = `false`)** — PASS

## Live Android 37 ARM64 Awai VM Verification

- **VM Configuration**: `android-37.0/default/arm64-v8a`, `1280×800` @ `160 dpi`, `-memory 6144`, `-gpu host -feature Vulkan`, `ANDROID_EMU_VK_SELECT_ICD=moltenvk`, `-no-snapshot`, locale `en-US`
- **Launch & Visual QA**:
  - Cold launch `network.itonami.dougaka/.MainActivity` succeeded (`Status: ok`, `LaunchState: COLD`, `TotalTime: 77ms`).
  - Captured `.agent-output/vm-slice20a-dougaka.png` (untracked local artifact): crisp `en-US` UI at `1280×800`, dark `#0c0d12` surface with light status bar icons, zero clipping, zero Japanese strings.
- **Persistence Check (`Production management`)**:
  - Entered `{"name":"Slice20A"}` under `Category: Project`, tapped `Save`, confirmed local-only consent dialog (`Allow once`, `Transmission: None (stays on this device; allowing sends nothing)`), observed `Saved project in this browser.`.
  - Executed `adb shell am force-stop network.itonami.dougaka` and cold-booted `network.itonami.dougaka/.MainActivity` (`LaunchState: COLD`, `TotalTime: 75ms`).
  - Scrolled to `Production management`, tapped `Load`, confirmed `Allow once`, verified `{"name": "Slice20A"}` rendered in `Content (JSON)` with status `Loaded project. Nothing was sent externally.`.
- **Logcat Audit**: **0 FATAL / 0 ANR / 0 JS uncaught errors**.

## Cleanup & Disk Hygiene

- Emulator shut down cleanly (`adb emu kill`), verified zero `qemu`/`emulator` processes remaining.
- Removed temporary scratch directory `/Volumes/261201/archive/awai-drive-vm/slice20a-dougaka/` completely.
- Verified disk space: `/` has `22 GiB` available (`>= 20 GiB` policy), `/Volumes/261201` has `921 GiB` available with top-level strictly `archive/` and `worktrees/`.
