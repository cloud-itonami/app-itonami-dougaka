# OSDK definitions (dual-maintenance mode)

Generated Palantir OSDK definitions for this repository's EDN data
(Kanji #655, Phase 2 / Wave 1, Yataverse item 880).

**The `.edn` files remain canonical.** Nothing here replaces them; every `.edn`
file in the repository is unchanged. The `.mts` files mirror them and are
checked against them by `osdk/parity.mts`. Until cutover, edit the `.edn` and
regenerate; never hand-edit the generated `.mts`. (The generated file headers
say ".mts is canonical"; that is the generator's cutover wording, not the
current mode.)

`osdk/` is hosted tooling. No app, server, guest or site build reads it, the CI
job is not a required check, and it grants no runtime authority. It is not in
the root `tsconfig.json` `include`, so `pnpm check:semantic` is unaffected.
The existing `ontology/dougaka.mts` (Semantic Studio) is separate and unchanged.

| Path | What |
|---|---|
| `ontology.mts` | `@osdk/maker` ontology: `EdnArtifactIndex` + 31 inferred object types, 31 links, create/modify actions |
| `data/*.osdk.mts` | one typed data module per mirrored EDN data file (20), with `CANONICAL_EDN_FORMS` |
| `index.mts` | barrel with package metadata and module list |
| `parity.mts` | lossless EDN ↔ `.osdk.mts` parity gate, including the deferral rules and a public-repo content guard |
| `tools/edn-parser.mts` | EDN parser vendored unchanged from the generator |

## Commands

```sh
pnpm osdk:parity    # no install needed (Node >= 22.18); exits 1 on any drift
pnpm install        # only for osdk:compile (@osdk/maker 0.94.0 is already a devDependency)
pnpm osdk:compile   # compiles ontology.mts to osdk/ontology.json (gitignored)
```

CI runs both in `.github/workflows/osdk-parity.yml`.

`osdk:parity` covers the git-tracked `.edn` files only. It skips toolchain
configs (`deps.edn`, `nbb.edn`, `bb.edn`, `cljk-origin.edn`,
`kotoba.lock.edn`), sensitive files and GFTD/MITHRIL paths, and fails on:
canonical EDN mismatch, source sha256 drift (the `.edn` changed without
regenerating), unmapped keys, tagged-literal count mismatch, malformed seed
records, a data `.edn` with no module that no deferral rule covers, a module for
a deferred file, an unparseable `.edn` that is not a listed invalid fixture, a
listed invalid fixture that now parses, an orphan module, or a module whose text
contains a host-local absolute path or a GFTD/MITHRIL reference.

## Deferred files

The deferral rules are the `DEFERRAL` constant in `parity.mts`, the same
contract as cloud-itonami/app-itonami-global-energy-datoms#18,
cloud-itonami/app-itonami-itonami-registry#142 and cloud-itonami/itonami-agent#33:
a file above 2 MiB (the generator's inline ceiling) gets no module and no compact
`.rows.jsonl`; the gate still parses it and reports `DEFER`. No tracked EDN file
here is above 2 MiB (the largest is 5 KB).

This repository is public, so four path rules keep EDN-only the files whose
content the generator would mirror verbatim into a public `.mts` and that name
a host-local absolute path or GFTD repositories. They are parsed and reported
`DEFER`; the `.edn` files are unchanged.

| File | Reason |
|---|---|
| `server/clj/examples/internal-demo-i2v-handoff.edn` | host-local absolute dataset path under a GFTD repository |
| `server/README.md.edn` | names GFTD repositories (one private) as its source |
| `legacy/app-dougaka/README.edn` | names the GFTD-era production repository |
| `blueprint.edn` | names the GFTD-era render graph target |

The generator was run with these four files removed from its scan input, so
`ontology.mts`, `index.mts` and `data/` contain nothing derived from them.

## Invalid test fixtures

`INVALID_TEST_FIXTURES` in `parity.mts` is empty: every tracked EDN data file
parses.

## Provenance

Generated from `origin/main` at `0cdbc39` with the EDN-to-OSDK generator
(Kanji #655), run unmodified with repo-relative source paths,
`maxFileBytes = 2 MiB` and the default inline output (no `--compact`):

| File | sha256 |
|---|---|
| `generator.mts` | `00e342a75345da024858c794280aba19e26fd8bfbfe10f4bab62debc566872fb` |
| `edn-parser.mts` (vendored as `tools/edn-parser.mts`) | `d85210019e88110cdb3724321a133de841497060f2e2db00bbbd1c0ee3203c39` |
| `parity.mts` (generator side) | `adea4eacd6f3645301dc08132d5b2eb078302321af2c53dbfc348b8ee8ec28a2` |
| `exclusions.mts` | `9c9b29340f19d196d2af26734a22fe683ef828234a2389f61711a8cd0728757c` |
| `scan.mts` | `0c4ec6fd74f9df436ca2b03db7aac99144076fbef414fdad22de6763ca4a1fb4` |

`pnpm osdk:compile` output is byte-identical to the generator's own maker
compile (`ontology.json` sha256 `eb87542a…6d7624`).
