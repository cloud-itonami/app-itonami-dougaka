<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-dougaka — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-dougaka-v1`
- **Display Name**: Dougaka Media Assembly Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `dougakaMediaAssemblyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `dougakaMediaAssemblyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 9 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `TimelinePlan` (PK: `planId`) — A browser-local timeline plan that maps user-authored media segments to an ffmpeg render graph without external service calls.
- `WasmGuestArtifact` (PK: `artifactId`) — A compiled WASM guest module produced by the Kotoba/amu toolchain for browser-side execution.
- `PublicationRecord` (PK: `publicationId`) — A record tracking the publication of a WASM artifact to IPFS/Kubo with CID pinning and CAR export.
- `RenderGraphSpec` (PK: `graphSpecId`) — A specification defining the ffmpeg render graph topology for assembling media segments into final output.
- `VendorDependency` (PK: `vendorId`) — A third-party dependency tracked in the vendor directory with license and pin metadata.
- `AiueosCoreModule` (PK: `moduleId`) — The core ClojureScript module (dougaka_core.cljc) providing pure functions for value models, ingestion, and export shared between kbb and browser.
