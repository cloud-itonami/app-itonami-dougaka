# Third-party licenses — app/vendor

The files in this directory are byte-identical copies vendored from
upstream repositories. Each file keeps its upstream license; the
`NOTICE` file in this directory is the upstream kotoba NOTICE,
propagated verbatim (Apache-2.0 §4(d)).

| File | Upstream | SPDX | Sha256 (see PINS.json) |
|---|---|---|---|
| `kotoba-client-runtime.js` | kotoba-lang/kotoba@889239dc, `lib/kotoba.wasmWebcomponent/src/kotoba-client-runtime.js` | Apache-2.0 | `7f760128…` |
| `kotoba-client-consent.css` | kotoba-lang/kotoba@889239dc, `lib/kotoba.wasmWebcomponent/src/kotoba-client-consent.css` | Apache-2.0 | `eb1caab0…` |
| `kotoba/lang/text.cljs` | kotoba-lang/text@bc551a3ecc68e551ba1dd2fcb22d5f1b8dd7805d, `src/kotoba/lang/text.cljk` | Apache-2.0 | `1443b860…` |

Full sha256 digests and per-file provenance are in `PINS.json`.
`scripts/build.mjs` refuses to build on pin drift, and
`test/vendor-notice.test.mjs` asserts the NOTICE propagation.

## vendor/kotoba-client-runtime.js

- Upstream: https://github.com/kotoba-lang/kotoba @ `889239dc`,
  path `lib/kotoba.wasmWebcomponent/src/kotoba-client-runtime.js`
- SPDX-License-Identifier: Apache-2.0
- Copyright: 2026 Jun Kawasaki (see `NOTICE`)
- This is the canonical client consent broker the Studio uses for every
  external operation (per-operation consent; undeclared operations are
  rejected). Vendored byte-identical via the published site build
  (`site/site.edn` `:client-runtime` pin
  `e00ae75e1c589f76b4f53a88a5e3256c98c9e162`).

## vendor/kotoba-client-consent.css

- Upstream: https://github.com/kotoba-lang/kotoba @ `889239dc`,
  path `lib/kotoba.wasmWebcomponent/src/kotoba-client-consent.css`
- SPDX-License-Identifier: Apache-2.0
- Copyright: 2026 Jun Kawasaki (see `NOTICE`)
- Stylesheet for the consent broker above; same upstream revision.

## vendor/kotoba/lang/text.cljs

- Upstream: https://github.com/kotoba-lang/text @
  `bc551a3ecc68e551ba1dd2fcb22d5f1b8dd7805d`, path
  `src/kotoba/lang/text.cljk`
- SPDX-License-Identifier: Apache-2.0
- Copyright: 2026 Jun Kawasaki (see `NOTICE`)
- The `kotoba.lang.text` string library the scittle timeline app
  requires; vendored byte-identical via the published site build
  (`site/site.edn` `:external` pin).
