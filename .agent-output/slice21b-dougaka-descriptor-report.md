# Slice 21B: Dougaka Studio (`network.itonami.dougaka`) `app-descriptor.json` & CI Cross-Check Report

- **Target PR**: `cloud-itonami/app-itonami-dougaka#18` (branch `organizer/awai-4258-dougaka-locale-vm-qa`, parent commit `c17b2a07`)
- **Ticket / Ruling**: `AWAI-4309` §2/§3/§5 & `AwaiSpec` §2 ruling (`AWAI-4309#comment-8aa8b9d5-007b-4fd9-903f-3dae676fe3f5`)
- **Date**: 2026-12-07
- **Execution Mode**: Strictly static / build / unit-test only (`0` VMs / `0` emulators launched)
- **OSDK 6-Gate Admission / Lease**:
  - `admissionId`: `adm-2026-12-07T02-18-44-061Z-24f926f7369b`
  - `leaseId`: `lease-2026-12-07T02-18-44-061Z-1ab8b6b22c12`
  - Verdicts: `resource=allow`, `process=allow`, `disk=allow`, `folder=allow`, `authority=allow`, `lock=allow`

## Summary of Changes

1. **Git-Tracked Canonical `app-descriptor.json` (`app-descriptor.json`)**:
   - Added git-tracked `app-descriptor.json` on the shipping surface (`SHA-256: 20d154e5bc1bcc837a57975b8b1a8b8fb92c379de8c90eaaba35d8ba2851af67`) strictly conforming to the closed-world `kotoba.app.client-runtime.v1` schema (`entry`, `local-state`, `operations`, `profile`, `schema`, `target`, `workers` only — zero VM metadata, zero unknown keys).
   - Aligned 1:1 with `site/studio-contract.js` (`runtimeDescriptor`), declaring all 5 Murakumo external operations (`media/generation` / `murakumo-generation` on `https://generation.murakumo.cloud`: `catalog`, `submit`, `status`, `cancel`, `artifact`) and all 4 browser-local operations (`media/project` / `dougaka-local` on inert `https://local.itonami.cloud` with `browser-action`: `project`, `brand-kit`, `canvas`, `marketing`), all requiring `consent: "each-operation"`.
   - Added `{:from "app-descriptor.json" :to "app-descriptor.json"}` to `site/site.edn` so the web static surface also stages the canonical descriptor.
2. **`65536` JS `string.length` Browser-Action Payload Budget Alignment (`site/studio-contract.js`, `site/studio-local.js`, `site/studio-host.js`)**:
   - Exported `BROWSER_ACTION_PAYLOAD_MAX_LENGTH = 65536`, `isPlainBrowserPayload`, `canonicalBrowserPayload`, and `assertBrowserActionPayloadBudget` from `site/studio-contract.js`, matching pinned `app/vendor/kotoba-client-runtime.js` byte-for-byte (sorted-key canonical JSON measured in JS `string.length` UTF-16 code units, never raw input length or UTF-8 byte length; vendored runtime pin left byte-identical).
   - Aligned `LOCAL_VALUE_MAX_CHARS` in `site/studio-local.js` from `262144` to `BROWSER_ACTION_PAYLOAD_MAX_LENGTH` (`65536`) and enforced `assertBrowserActionPayloadBudget` in `site/studio-host.js` before invoking local consent on save, preserving edited input with zero consent display and zero storage writes on overflow.
3. **Fail-Closed Build Verification & Staging (`app/scripts/build.mjs`)**:
   - Added `verifyAppDescriptor` and `loadAndVerifyAppDescriptor` to `app/scripts/build.mjs`, called fail-closed during `build()` to verify `app-descriptor.json` presence, JSON validity, closed-world `clientRuntimeProblems === []`, 1:1 parity with `site/studio-contract.js`, and CSP `connect-src` alignment (declared network origins present, inert `local.itonami.cloud` absent).
   - Staged `app/dist/app-descriptor.json` byte-identical to root `app-descriptor.json` and pinned its SHA-256 in `app/dist/release.json` (`23` pinned files from `18` sources).
4. **Automated Fail-Closed CI Cross-Check Tests (`test/app-descriptor.test.mts`, `app/test/build.test.mjs`, `package.json`; zero new `.mjs` files)**:
   - Added `test/app-descriptor.test.mts` (typechecked by `pnpm run check:semantic` and executed by `pnpm run test:semantic` in both local runs and `.github/workflows/semantic-studio.yml`), verifying:
     - Closed-world `app-descriptor.json` schema + fail-closed negative controls (missing file, VM metadata injection, non-`each-operation` consent, contract drift).
     - 1:1 alignment across `app-descriptor.json`, `blueprint.edn`, `aiueos/dougaka.edn`, `site/studio-contract.js`, `site/studio-local.js`, `ontology/dougaka.mts`, `sdk/index.ts`, `sdk/studio-actions.ts`, `semantic/session.mts`, `site/site.edn`, `site/dougaka/page.cljc`, `app/package.json`, `app/src-tauri/tauri.conf.json`, and `app/scripts/build.mjs`.
     - `65535 / 65536 / 65537` JS `string.length` payload boundary across ASCII, escaped quotes (`"`), Japanese BMP Unicode (`あ`), and emoji surrogate pairs (`🎬`) against both UI contract and real pinned `createClientOperationBroker`, confirming zero consent dialog opens and zero storage writes on overflow.
     - Zero research-only models (`Qwen-Image`), unverified/hosted model selection disabled, zero `jp-go-dds` / `dads-`, and zero `.cljk` files on shipping surfaces.
   - Added `dist/app-descriptor.json` byte-parity / `release.json` SHA-256 pin check and fail-closed G1 negative controls to `app/test/build.test.mjs`.

## Automated Test Suite Results (67/67 PASS)

| Suite | Command | Result |
|---|---|---|
| TypeScript semantic & descriptor typecheck | `pnpm run check:semantic` (`tsc --noEmit`) | **PASS** (0 errors) |
| OSDK Semantic Studio + Descriptor Cross-Check | `pnpm run test:semantic` (`tsx --test test/semantic-studio.test.mts test/app-descriptor.test.mts`) | **PASS** (11/11, +4 new) |
| Root Studio / i18n / local / consent / MCP / auto-publish | `node --test test/studio.test.mjs test/studio-i18n.test.js test/studio-local.test.mjs test/consent-display.test.mjs test/generation-mcp.test.mjs test/auto-publish.test.mjs` | **PASS** (27/27) |
| App static build + Android APK + vendor notice | `pnpm --dir app test` | **PASS** (29/29, +2 new) |
| **Total** | | **67/67 PASS (100%)** |

## Hard Boundaries Checklist

- OSDK 6-GATE admission + lease recorded before edits/tests; receipt closed on completion.
- Zero VMs / emulators booted (`0`).
- Zero force-push, zero merge, zero new `.mjs` files, zero `.cljk`, zero `jp-go-dds` / `dads-`, zero `/private/tmp`.
