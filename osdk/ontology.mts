// Auto-generated Palantir OSDK (@osdk/maker) ontology for cloud-itonami/app-itonami-dougaka
// Source: EDN-to-Palantir-OSDK (.mts) converter (Kanji Item #655)
// Dual-maintenance mode: .mts is canonical; original .edn retained until repo cutover
import {
  defineCreateObjectAction,
  defineLink,
  defineModifyObjectAction,
  defineObject,
} from "@osdk/maker";

const string = { type: "string" } as const;
const integer = { type: "integer" } as const;
const double = { type: "double" } as const;
const boolean = { type: "boolean" } as const;

export const ednArtifactIndex = defineObject({
  apiName: "EdnArtifactIndex",
  displayName: "EDN Artifact Index",
  pluralDisplayName: "EDN Artifact Indices",
  primaryKeyPropertyApiName: "artifactId",
  titlePropertyApiName: "relativePath",
  properties: {
    artifactId: string,
    repoId: string,
    relativePath: string,
    sourceSha256: string,
    schemaKind: string,
    dualMaintenanceMode: string,
  },
});

// Source: server/schema.edn (namespace: clj.langgraph)
export const objCljLanggraphEntity = defineObject({
  apiName: "CljLanggraphEntity",
  displayName: "clj.langgraph Entity",
  pluralDisplayName: "clj.langgraph Entities",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    app: string, // :clj.langgraph/app
    graphs: string, // :clj.langgraph/graphs
    impl: string, // :clj.langgraph/impl
  },
});

// Source: server/schema.edn (namespace: readme)
export const objReadmeEntity = defineObject({
  apiName: "ReadmeEntity",
  displayName: "readme Entity",
  pluralDisplayName: "readme Entities",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    name: string, // :readme/name
    note: string, // :readme/note
    source: string, // :readme/source
  },
});

// Source: server/kotoba.app.edn (namespace: kotoba.app)
export const objServerKotobaAppRecord = defineObject({
  apiName: "ServerKotobaAppRecord",
  displayName: "ServerKotobaApp Record",
  pluralDisplayName: "ServerKotobaApp Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    kotobaAppId: string, // :kotoba.app/id
    kotobaAppKind: string, // :kotoba.app/kind
  },
});

// Source: server/fabric/host-policy.edn (namespace: policy)
export const objFabricHostPolicyRecord = defineObject({
  apiName: "FabricHostPolicyRecord",
  displayName: "FabricHostPolicy Record",
  pluralDisplayName: "FabricHostPolicy Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    policyVersion: integer, // :policy/version
    hostCaps: string, // :host-caps
    default: string, // :default
  },
});

// Source: README.edn (namespace: README)
export const objReadmeRecord = defineObject({
  apiName: "ReadmeRecord",
  displayName: "Readme Record",
  pluralDisplayName: "Readme Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    schema: string, // :schema
    name: string, // :name
    kind: string, // :kind
    canonicalMetadata: string, // :canonical-metadata
  },
});

// Source: aiueos/dougaka.edn (namespace: aiueos)
export const objAiueosDougakaRecord = defineObject({
  apiName: "AiueosDougakaRecord",
  displayName: "AiueosDougaka Record",
  pluralDisplayName: "AiueosDougaka Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    aiueosComponent: string, // :aiueos/component
    aiueosKind: string, // :aiueos/kind
    aiueosTrust: string, // :aiueos/trust
    aiueosSource: string, // :aiueos/source
    aiueosWasm: string, // :aiueos/wasm
    aiueosEntry: string, // :aiueos/entry
    aiueosArgs: string, // :aiueos/args
    aiueosImports: string, // :aiueos/imports
    aiueosExports: string, // :aiueos/exports
    aiueosEffects: string, // :aiueos/effects
    aiueosLimits: string, // :aiueos/limits
  },
});

// Source: aiueos/dougaka_core.wasm.provenance.edn (namespace: dougaka_core.wasm.provenance)
export const objAiueosDougakaCoreWasmProvenanceRecord = defineObject({
  apiName: "AiueosDougakaCoreWasmProvenanceRecord",
  displayName: "AiueosDougakaCoreWasmProvenance Record",
  pluralDisplayName: "AiueosDougakaCoreWasmProvenance Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    hirSha256: string, // :hir-sha256
    format: string, // :format
    definitions: string, // :definitions
    compatibilitySha256: string, // :compatibility-sha256
    targetProfileSha256: string, // :target-profile-sha256
    policySha256: string, // :policy-sha256
    buildMetadataSha256: string, // :build-metadata-sha256
    sourceSha256: string, // :source-sha256
    builder: string, // :builder
    language: string, // :language
    compiler: string, // :compiler
    kirSha256: string, // :kir-sha256
    outputs: string, // :outputs
    sha256: string, // :sha256
    target: string, // :target
  },
});

// Source: aiueos/dougaka_core.wasm.publication.edn (namespace: dougaka_core.wasm.publication)
export const objAiueosDougakaCoreWasmPublicationRecord = defineObject({
  apiName: "AiueosDougakaCoreWasmPublicationRecord",
  displayName: "AiueosDougakaCoreWasmPublication Record",
  pluralDisplayName: "AiueosDougakaCoreWasmPublication Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    format: string, // :format
    files: string, // :files
    sha256: string, // :sha256
  },
});

// Source: aiueos/dougaka_core.wasm.publication.edn (namespace: :files)
export const objAiueosDougakaCoreWasmPublicationFilesItem = defineObject({
  apiName: "AiueosDougakaCoreWasmPublicationFilesItem",
  displayName: "AiueosDougakaCoreWasmPublication :files Item",
  pluralDisplayName: "AiueosDougakaCoreWasmPublication :files Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    role: string, // :role
    name: string, // :name
    sha256: string, // :sha256
    size: integer, // :size
  },
});

// Source: legacy/app-dougaka/migration.edn (namespace: migration)
export const objAppDougakaMigrationRecord = defineObject({
  apiName: "AppDougakaMigrationRecord",
  displayName: "AppDougakaMigration Record",
  pluralDisplayName: "AppDougakaMigration Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    schema: string, // :schema
    source: string, // :source
    destination: string, // :destination
    status: string, // :status
    canonicalRecordFormat: string, // :canonical-record-format
    goFilesCreated: integer, // :go-files-created
    tinygoFilesCreated: integer, // :tinygo-files-created
  },
});

// Source: server/clj/examples/india-ludo-live-action-internal.edn (namespace: india-ludo-live-action-internal)
export const objExamplesIndiaLudoLiveActionInternalRecord = defineObject({
  apiName: "ExamplesIndiaLudoLiveActionInternalRecord",
  displayName: "ExamplesIndiaLudoLiveActionInternal Record",
  pluralDisplayName: "ExamplesIndiaLudoLiveActionInternal Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    episodeId: string, // :episode-id
    distribution: string, // :distribution
    rights: string, // :rights
    scenes: string, // :scenes
  },
});

// Source: server/clj/examples/india-ludo-live-action-internal.edn (namespace: :scenes)
export const objExamplesIndiaLudoLiveActionInternalScenesItem = defineObject({
  apiName: "ExamplesIndiaLudoLiveActionInternalScenesItem",
  displayName: "ExamplesIndiaLudoLiveActionInternal :scenes Item",
  pluralDisplayName: "ExamplesIndiaLudoLiveActionInternal :scenes Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    seq: integer, // :seq
    setting: string, // :setting
    shots: string, // :shots
  },
});

// Source: server/clj/examples/mahabharata-before-battle-internal.edn (namespace: mahabharata-before-battle-internal)
export const objExamplesMahabharataBeforeBattleInternalRecord = defineObject({
  apiName: "ExamplesMahabharataBeforeBattleInternalRecord",
  displayName: "ExamplesMahabharataBeforeBattleInternal Record",
  pluralDisplayName: "ExamplesMahabharataBeforeBattleInternal Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    episodeId: string, // :episode-id
    distribution: string, // :distribution
    source: string, // :source
    rights: string, // :rights
    scenes: string, // :scenes
  },
});

// Source: server/clj/examples/mahabharata-before-battle-internal.edn (namespace: :scenes)
export const objExamplesMahabharataBeforeBattleInternalScenesItem = defineObject({
  apiName: "ExamplesMahabharataBeforeBattleInternalScenesItem",
  displayName: "ExamplesMahabharataBeforeBattleInternal :scenes Item",
  pluralDisplayName: "ExamplesMahabharataBeforeBattleInternal :scenes Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    seq: integer, // :seq
    setting: string, // :setting
    shots: string, // :shots
  },
});

// Source: server/clj/examples/shiji-hong-gate-internal.edn (namespace: shiji-hong-gate-internal)
export const objExamplesShijiHongGateInternalRecord = defineObject({
  apiName: "ExamplesShijiHongGateInternalRecord",
  displayName: "ExamplesShijiHongGateInternal Record",
  pluralDisplayName: "ExamplesShijiHongGateInternal Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    episodeId: string, // :episode-id
    distribution: string, // :distribution
    source: string, // :source
    rights: string, // :rights
    scenes: string, // :scenes
  },
});

// Source: server/clj/examples/shiji-hong-gate-internal.edn (namespace: :scenes)
export const objExamplesShijiHongGateInternalScenesItem = defineObject({
  apiName: "ExamplesShijiHongGateInternalScenesItem",
  displayName: "ExamplesShijiHongGateInternal :scenes Item",
  pluralDisplayName: "ExamplesShijiHongGateInternal :scenes Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    seq: integer, // :seq
    setting: string, // :setting
    shots: string, // :shots
  },
});

// Source: server/clj/examples/three-kingdoms-red-cliffs-internal.edn (namespace: three-kingdoms-red-cliffs-internal)
export const objExamplesThreeKingdomsRedCliffsInternalRecord = defineObject({
  apiName: "ExamplesThreeKingdomsRedCliffsInternalRecord",
  displayName: "ExamplesThreeKingdomsRedCliffsInternal Record",
  pluralDisplayName: "ExamplesThreeKingdomsRedCliffsInternal Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    episodeId: string, // :episode-id
    distribution: string, // :distribution
    source: string, // :source
    rights: string, // :rights
    scenes: string, // :scenes
  },
});

// Source: server/clj/examples/three-kingdoms-red-cliffs-internal.edn (namespace: :scenes)
export const objExamplesThreeKingdomsRedCliffsInternalScenesItem = defineObject({
  apiName: "ExamplesThreeKingdomsRedCliffsInternalScenesItem",
  displayName: "ExamplesThreeKingdomsRedCliffsInternal :scenes Item",
  pluralDisplayName: "ExamplesThreeKingdomsRedCliffsInternal :scenes Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    seq: integer, // :seq
    setting: string, // :setting
    shots: string, // :shots
  },
});

// Source: server/clj/langgraph.edn (namespace: db)
export const objCljLanggraphEntry = defineObject({
  apiName: "CljLanggraphEntry",
  displayName: "CljLanggraph Entry",
  pluralDisplayName: "CljLanggraph Entries",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    dbId: integer, // :db/id
    cljLanggraphApp: string, // :clj.langgraph/app
    cljLanggraphImpl: string, // :clj.langgraph/impl
    cljLanggraphGraphs: string, // :clj.langgraph/graphs
  },
});

// Source: server/clj/resources/generation.edn (namespace: generation)
export const objResourcesGenerationRecord = defineObject({
  apiName: "ResourcesGenerationRecord",
  displayName: "ResourcesGeneration Record",
  pluralDisplayName: "ResourcesGeneration Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    generationVersion: integer, // :generation/version
    catalogUrl: string, // :catalog-url
    measured: string, // :measured
    video: string, // :video
    voice: string, // :voice
    music: string, // :music
    sfx: string, // :sfx
  },
});

// Source: server/edge/js/offer.wasm.provenance.edn (namespace: offer.wasm.provenance)
export const objJsOfferWasmProvenanceRecord = defineObject({
  apiName: "JsOfferWasmProvenanceRecord",
  displayName: "JsOfferWasmProvenance Record",
  pluralDisplayName: "JsOfferWasmProvenance Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    hirSha256: string, // :hir-sha256
    format: string, // :format
    compatibilitySha256: string, // :compatibility-sha256
    targetProfileSha256: string, // :target-profile-sha256
    policySha256: string, // :policy-sha256
    buildMetadataSha256: string, // :build-metadata-sha256
    sourceSha256: string, // :source-sha256
    builder: string, // :builder
    language: string, // :language
    compiler: string, // :compiler
    kirSha256: string, // :kir-sha256
    outputs: string, // :outputs
    sha256: string, // :sha256
    target: string, // :target
  },
});

// Source: server/edge/js/offer.wasm.publication.edn (namespace: offer.wasm.publication)
export const objJsOfferWasmPublicationRecord = defineObject({
  apiName: "JsOfferWasmPublicationRecord",
  displayName: "JsOfferWasmPublication Record",
  pluralDisplayName: "JsOfferWasmPublication Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    format: string, // :format
    files: string, // :files
    sha256: string, // :sha256
  },
});

// Source: server/edge/js/offer.wasm.publication.edn (namespace: :files)
export const objJsOfferWasmPublicationFilesItem = defineObject({
  apiName: "JsOfferWasmPublicationFilesItem",
  displayName: "JsOfferWasmPublication :files Item",
  pluralDisplayName: "JsOfferWasmPublication :files Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    role: string, // :role
    name: string, // :name
    sha256: string, // :sha256
    size: integer, // :size
  },
});

// Source: server/fabric/evidence.edn (namespace: evidence)
export const objFabricEvidenceRecord = defineObject({
  apiName: "FabricEvidenceRecord",
  displayName: "FabricEvidence Record",
  pluralDisplayName: "FabricEvidence Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    schema: integer, // :schema
    product: string, // :product
    language: string, // :language
    source: string, // :source
    lock: string, // :lock
    policy: string, // :policy
    hostCaps: string, // :host-caps
    wasm: string, // :wasm
    sha256: string, // :sha256
    imports: integer, // :imports
    host: string, // :host
    result: integer, // :result
    verified: boolean, // :verified
  },
});

// Source: site/site.edn (namespace: site)
export const objSiteSiteRecord = defineObject({
  apiName: "SiteSiteRecord",
  displayName: "SiteSite Record",
  pluralDisplayName: "SiteSite Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    description: string, // :description
    page: string, // :page
    vendor: string, // :vendor
    clientRuntime: string, // :client-runtime
    modules: string, // :modules
    external: string, // :external
    sources: string, // :sources
  },
});

// Source: site/site.edn (namespace: :modules)
export const objSiteSiteModulesItem = defineObject({
  apiName: "SiteSiteModulesItem",
  displayName: "SiteSite :modules Item",
  pluralDisplayName: "SiteSite :modules Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    from: string, // :from
    to: string, // :to
  },
});

// Source: site/site.edn (namespace: :external)
export const objSiteSiteExternalItem = defineObject({
  apiName: "SiteSiteExternalItem",
  displayName: "SiteSite :external Item",
  pluralDisplayName: "SiteSite :external Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    repo: string, // :repo
    sha: string, // :sha
    from: string, // :from
    to: string, // :to
  },
});

// Source: site/site.edn (namespace: :sources)
export const objSiteSiteSourcesItem = defineObject({
  apiName: "SiteSiteSourcesItem",
  displayName: "SiteSite :sources Item",
  pluralDisplayName: "SiteSite :sources Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    from: string, // :from
    to: string, // :to
  },
});

// Source: site/vendor/PROVENANCE.edn (namespace: PROVENANCE)
export const objVendorProvenanceRecord = defineObject({
  apiName: "VendorProvenanceRecord",
  displayName: "VendorProvenance Record",
  pluralDisplayName: "VendorProvenance Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    format: string, // :format
    retrieved: string, // :retrieved
    packages: string, // :packages
  },
});

// Source: site/vendor/PROVENANCE.edn (namespace: :packages)
export const objVendorProvenancePackagesItem = defineObject({
  apiName: "VendorProvenancePackagesItem",
  displayName: "VendorProvenance :packages Item",
  pluralDisplayName: "VendorProvenance :packages Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    npm: string, // :npm
    version: string, // :version
    published: string, // :published
    integrity: string, // :integrity
    license: string, // :license
    licenseFile: string, // :license-file
    files: string, // :files
  },
});

// Source: test/fixtures/parity.edn (namespace: parity)
export const objFixturesParityEntry = defineObject({
  apiName: "FixturesParityEntry",
  displayName: "FixturesParity Entry",
  pluralDisplayName: "FixturesParity Entries",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    fn: string, // :fn
    args: string, // :args
    expect: integer, // :expect
  },
});

// ── Directed Links (31) ─────────────────────────────────
export const link1 = defineLink({
  apiName: "artifact-to-clj-langgraph-entity-1",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsCljLanggraphEntity" } },
  toMany: { object: objCljLanggraphEntity, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link2 = defineLink({
  apiName: "artifact-to-readme-entity-2",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsReadmeEntity" } },
  toMany: { object: objReadmeEntity, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link3 = defineLink({
  apiName: "artifact-to-server-kotoba-app-record-3",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsServerKotobaAppRecord" } },
  toMany: { object: objServerKotobaAppRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link4 = defineLink({
  apiName: "artifact-to-fabric-host-policy-record-4",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsFabricHostPolicyRecord" } },
  toMany: { object: objFabricHostPolicyRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link5 = defineLink({
  apiName: "artifact-to-readme-record-5",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsReadmeRecord" } },
  toMany: { object: objReadmeRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link6 = defineLink({
  apiName: "artifact-to-aiueos-dougaka-record-6",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAiueosDougakaRecord" } },
  toMany: { object: objAiueosDougakaRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link7 = defineLink({
  apiName: "artifact-to-aiueos-dougaka-core-wasm-provenance-record-7",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAiueosDougakaCoreWasmProvenanceRecord" } },
  toMany: { object: objAiueosDougakaCoreWasmProvenanceRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link8 = defineLink({
  apiName: "artifact-to-aiueos-dougaka-core-wasm-publication-record-8",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAiueosDougakaCoreWasmPublicationRecord" } },
  toMany: { object: objAiueosDougakaCoreWasmPublicationRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link9 = defineLink({
  apiName: "artifact-to-aiueos-dougaka-core-wasm-publication-files-item-9",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAiueosDougakaCoreWasmPublicationFilesItem" } },
  toMany: { object: objAiueosDougakaCoreWasmPublicationFilesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link10 = defineLink({
  apiName: "artifact-to-app-dougaka-migration-record-10",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsAppDougakaMigrationRecord" } },
  toMany: { object: objAppDougakaMigrationRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link11 = defineLink({
  apiName: "artifact-to-examples-india-ludo-live-action-internal-record-11",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExamplesIndiaLudoLiveActionInternalRecord" } },
  toMany: { object: objExamplesIndiaLudoLiveActionInternalRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link12 = defineLink({
  apiName: "artifact-to-examples-india-ludo-live-action-internal-scenes-item-12",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExamplesIndiaLudoLiveActionInternalScenesItem" } },
  toMany: { object: objExamplesIndiaLudoLiveActionInternalScenesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link13 = defineLink({
  apiName: "artifact-to-examples-mahabharata-before-battle-internal-record-13",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExamplesMahabharataBeforeBattleInternalRecord" } },
  toMany: { object: objExamplesMahabharataBeforeBattleInternalRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link14 = defineLink({
  apiName: "artifact-to-examples-mahabharata-before-battle-internal-scenes-item-14",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExamplesMahabharataBeforeBattleInternalScenesItem" } },
  toMany: { object: objExamplesMahabharataBeforeBattleInternalScenesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link15 = defineLink({
  apiName: "artifact-to-examples-shiji-hong-gate-internal-record-15",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExamplesShijiHongGateInternalRecord" } },
  toMany: { object: objExamplesShijiHongGateInternalRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link16 = defineLink({
  apiName: "artifact-to-examples-shiji-hong-gate-internal-scenes-item-16",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExamplesShijiHongGateInternalScenesItem" } },
  toMany: { object: objExamplesShijiHongGateInternalScenesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link17 = defineLink({
  apiName: "artifact-to-examples-three-kingdoms-red-cliffs-internal-record-17",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExamplesThreeKingdomsRedCliffsInternalRecord" } },
  toMany: { object: objExamplesThreeKingdomsRedCliffsInternalRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link18 = defineLink({
  apiName: "artifact-to-examples-three-kingdoms-red-cliffs-internal-scenes-item-18",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsExamplesThreeKingdomsRedCliffsInternalScenesItem" } },
  toMany: { object: objExamplesThreeKingdomsRedCliffsInternalScenesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link19 = defineLink({
  apiName: "artifact-to-clj-langgraph-entry-19",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsCljLanggraphEntry" } },
  toMany: { object: objCljLanggraphEntry, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link20 = defineLink({
  apiName: "artifact-to-resources-generation-record-20",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsResourcesGenerationRecord" } },
  toMany: { object: objResourcesGenerationRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link21 = defineLink({
  apiName: "artifact-to-js-offer-wasm-provenance-record-21",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsJsOfferWasmProvenanceRecord" } },
  toMany: { object: objJsOfferWasmProvenanceRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link22 = defineLink({
  apiName: "artifact-to-js-offer-wasm-publication-record-22",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsJsOfferWasmPublicationRecord" } },
  toMany: { object: objJsOfferWasmPublicationRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link23 = defineLink({
  apiName: "artifact-to-js-offer-wasm-publication-files-item-23",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsJsOfferWasmPublicationFilesItem" } },
  toMany: { object: objJsOfferWasmPublicationFilesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link24 = defineLink({
  apiName: "artifact-to-fabric-evidence-record-24",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsFabricEvidenceRecord" } },
  toMany: { object: objFabricEvidenceRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link25 = defineLink({
  apiName: "artifact-to-site-site-record-25",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsSiteSiteRecord" } },
  toMany: { object: objSiteSiteRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link26 = defineLink({
  apiName: "artifact-to-site-site-modules-item-26",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsSiteSiteModulesItem" } },
  toMany: { object: objSiteSiteModulesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link27 = defineLink({
  apiName: "artifact-to-site-site-external-item-27",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsSiteSiteExternalItem" } },
  toMany: { object: objSiteSiteExternalItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link28 = defineLink({
  apiName: "artifact-to-site-site-sources-item-28",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsSiteSiteSourcesItem" } },
  toMany: { object: objSiteSiteSourcesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link29 = defineLink({
  apiName: "artifact-to-vendor-provenance-record-29",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsVendorProvenanceRecord" } },
  toMany: { object: objVendorProvenanceRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link30 = defineLink({
  apiName: "artifact-to-vendor-provenance-packages-item-30",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsVendorProvenancePackagesItem" } },
  toMany: { object: objVendorProvenancePackagesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link31 = defineLink({
  apiName: "artifact-to-fixtures-parity-entry-31",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsFixturesParityEntry" } },
  toMany: { object: objFixturesParityEntry, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});

// ── Typed OSDK Actions ─────────────────────────────────────────────
export const registerEdnArtifactIndex = defineCreateObjectAction({
  objectType: ednArtifactIndex,
  apiName: "register-edn-artifact-index",
  displayName: "Register EDN Artifact Index",
  primaryKeyOption: "userInput",
});
export const createCljLanggraphEntity = defineCreateObjectAction({
  objectType: objCljLanggraphEntity,
  apiName: "create-clj-langgraph-entity",
  displayName: "Create clj.langgraph Entity",
  primaryKeyOption: "userInput",
});
export const modifyCljLanggraphEntity = defineModifyObjectAction({
  objectType: objCljLanggraphEntity,
  apiName: "modify-clj-langgraph-entity",
  displayName: "Modify clj.langgraph Entity",
});
export const createReadmeEntity = defineCreateObjectAction({
  objectType: objReadmeEntity,
  apiName: "create-readme-entity",
  displayName: "Create readme Entity",
  primaryKeyOption: "userInput",
});
export const modifyReadmeEntity = defineModifyObjectAction({
  objectType: objReadmeEntity,
  apiName: "modify-readme-entity",
  displayName: "Modify readme Entity",
});
export const createServerKotobaAppRecord = defineCreateObjectAction({
  objectType: objServerKotobaAppRecord,
  apiName: "create-server-kotoba-app-record",
  displayName: "Create ServerKotobaApp Record",
  primaryKeyOption: "userInput",
});
export const modifyServerKotobaAppRecord = defineModifyObjectAction({
  objectType: objServerKotobaAppRecord,
  apiName: "modify-server-kotoba-app-record",
  displayName: "Modify ServerKotobaApp Record",
});
export const createFabricHostPolicyRecord = defineCreateObjectAction({
  objectType: objFabricHostPolicyRecord,
  apiName: "create-fabric-host-policy-record",
  displayName: "Create FabricHostPolicy Record",
  primaryKeyOption: "userInput",
});
export const modifyFabricHostPolicyRecord = defineModifyObjectAction({
  objectType: objFabricHostPolicyRecord,
  apiName: "modify-fabric-host-policy-record",
  displayName: "Modify FabricHostPolicy Record",
});
export const createReadmeRecord = defineCreateObjectAction({
  objectType: objReadmeRecord,
  apiName: "create-readme-record",
  displayName: "Create Readme Record",
  primaryKeyOption: "userInput",
});
export const modifyReadmeRecord = defineModifyObjectAction({
  objectType: objReadmeRecord,
  apiName: "modify-readme-record",
  displayName: "Modify Readme Record",
});
export const createAiueosDougakaRecord = defineCreateObjectAction({
  objectType: objAiueosDougakaRecord,
  apiName: "create-aiueos-dougaka-record",
  displayName: "Create AiueosDougaka Record",
  primaryKeyOption: "userInput",
});
export const modifyAiueosDougakaRecord = defineModifyObjectAction({
  objectType: objAiueosDougakaRecord,
  apiName: "modify-aiueos-dougaka-record",
  displayName: "Modify AiueosDougaka Record",
});
export const createAiueosDougakaCoreWasmProvenanceRecord = defineCreateObjectAction({
  objectType: objAiueosDougakaCoreWasmProvenanceRecord,
  apiName: "create-aiueos-dougaka-core-wasm-provenance-record",
  displayName: "Create AiueosDougakaCoreWasmProvenance Record",
  primaryKeyOption: "userInput",
});
export const modifyAiueosDougakaCoreWasmProvenanceRecord = defineModifyObjectAction({
  objectType: objAiueosDougakaCoreWasmProvenanceRecord,
  apiName: "modify-aiueos-dougaka-core-wasm-provenance-record",
  displayName: "Modify AiueosDougakaCoreWasmProvenance Record",
});
export const createAiueosDougakaCoreWasmPublicationRecord = defineCreateObjectAction({
  objectType: objAiueosDougakaCoreWasmPublicationRecord,
  apiName: "create-aiueos-dougaka-core-wasm-publication-record",
  displayName: "Create AiueosDougakaCoreWasmPublication Record",
  primaryKeyOption: "userInput",
});
export const modifyAiueosDougakaCoreWasmPublicationRecord = defineModifyObjectAction({
  objectType: objAiueosDougakaCoreWasmPublicationRecord,
  apiName: "modify-aiueos-dougaka-core-wasm-publication-record",
  displayName: "Modify AiueosDougakaCoreWasmPublication Record",
});
export const createAiueosDougakaCoreWasmPublicationFilesItem = defineCreateObjectAction({
  objectType: objAiueosDougakaCoreWasmPublicationFilesItem,
  apiName: "create-aiueos-dougaka-core-wasm-publication-files-item",
  displayName: "Create AiueosDougakaCoreWasmPublication :files Item",
  primaryKeyOption: "userInput",
});
export const modifyAiueosDougakaCoreWasmPublicationFilesItem = defineModifyObjectAction({
  objectType: objAiueosDougakaCoreWasmPublicationFilesItem,
  apiName: "modify-aiueos-dougaka-core-wasm-publication-files-item",
  displayName: "Modify AiueosDougakaCoreWasmPublication :files Item",
});
export const createAppDougakaMigrationRecord = defineCreateObjectAction({
  objectType: objAppDougakaMigrationRecord,
  apiName: "create-app-dougaka-migration-record",
  displayName: "Create AppDougakaMigration Record",
  primaryKeyOption: "userInput",
});
export const modifyAppDougakaMigrationRecord = defineModifyObjectAction({
  objectType: objAppDougakaMigrationRecord,
  apiName: "modify-app-dougaka-migration-record",
  displayName: "Modify AppDougakaMigration Record",
});
export const createExamplesIndiaLudoLiveActionInternalRecord = defineCreateObjectAction({
  objectType: objExamplesIndiaLudoLiveActionInternalRecord,
  apiName: "create-examples-india-ludo-live-action-internal-record",
  displayName: "Create ExamplesIndiaLudoLiveActionInternal Record",
  primaryKeyOption: "userInput",
});
export const modifyExamplesIndiaLudoLiveActionInternalRecord = defineModifyObjectAction({
  objectType: objExamplesIndiaLudoLiveActionInternalRecord,
  apiName: "modify-examples-india-ludo-live-action-internal-record",
  displayName: "Modify ExamplesIndiaLudoLiveActionInternal Record",
});
export const createExamplesIndiaLudoLiveActionInternalScenesItem = defineCreateObjectAction({
  objectType: objExamplesIndiaLudoLiveActionInternalScenesItem,
  apiName: "create-examples-india-ludo-live-action-internal-scenes-item",
  displayName: "Create ExamplesIndiaLudoLiveActionInternal :scenes Item",
  primaryKeyOption: "userInput",
});
export const modifyExamplesIndiaLudoLiveActionInternalScenesItem = defineModifyObjectAction({
  objectType: objExamplesIndiaLudoLiveActionInternalScenesItem,
  apiName: "modify-examples-india-ludo-live-action-internal-scenes-item",
  displayName: "Modify ExamplesIndiaLudoLiveActionInternal :scenes Item",
});
export const createExamplesMahabharataBeforeBattleInternalRecord = defineCreateObjectAction({
  objectType: objExamplesMahabharataBeforeBattleInternalRecord,
  apiName: "create-examples-mahabharata-before-battle-internal-record",
  displayName: "Create ExamplesMahabharataBeforeBattleInternal Record",
  primaryKeyOption: "userInput",
});
export const modifyExamplesMahabharataBeforeBattleInternalRecord = defineModifyObjectAction({
  objectType: objExamplesMahabharataBeforeBattleInternalRecord,
  apiName: "modify-examples-mahabharata-before-battle-internal-record",
  displayName: "Modify ExamplesMahabharataBeforeBattleInternal Record",
});
export const createExamplesMahabharataBeforeBattleInternalScenesItem = defineCreateObjectAction({
  objectType: objExamplesMahabharataBeforeBattleInternalScenesItem,
  apiName: "create-examples-mahabharata-before-battle-internal-scenes-item",
  displayName: "Create ExamplesMahabharataBeforeBattleInternal :scenes Item",
  primaryKeyOption: "userInput",
});
export const modifyExamplesMahabharataBeforeBattleInternalScenesItem = defineModifyObjectAction({
  objectType: objExamplesMahabharataBeforeBattleInternalScenesItem,
  apiName: "modify-examples-mahabharata-before-battle-internal-scenes-item",
  displayName: "Modify ExamplesMahabharataBeforeBattleInternal :scenes Item",
});
export const createExamplesShijiHongGateInternalRecord = defineCreateObjectAction({
  objectType: objExamplesShijiHongGateInternalRecord,
  apiName: "create-examples-shiji-hong-gate-internal-record",
  displayName: "Create ExamplesShijiHongGateInternal Record",
  primaryKeyOption: "userInput",
});
export const modifyExamplesShijiHongGateInternalRecord = defineModifyObjectAction({
  objectType: objExamplesShijiHongGateInternalRecord,
  apiName: "modify-examples-shiji-hong-gate-internal-record",
  displayName: "Modify ExamplesShijiHongGateInternal Record",
});
export const createExamplesShijiHongGateInternalScenesItem = defineCreateObjectAction({
  objectType: objExamplesShijiHongGateInternalScenesItem,
  apiName: "create-examples-shiji-hong-gate-internal-scenes-item",
  displayName: "Create ExamplesShijiHongGateInternal :scenes Item",
  primaryKeyOption: "userInput",
});
export const modifyExamplesShijiHongGateInternalScenesItem = defineModifyObjectAction({
  objectType: objExamplesShijiHongGateInternalScenesItem,
  apiName: "modify-examples-shiji-hong-gate-internal-scenes-item",
  displayName: "Modify ExamplesShijiHongGateInternal :scenes Item",
});
export const createExamplesThreeKingdomsRedCliffsInternalRecord = defineCreateObjectAction({
  objectType: objExamplesThreeKingdomsRedCliffsInternalRecord,
  apiName: "create-examples-three-kingdoms-red-cliffs-internal-record",
  displayName: "Create ExamplesThreeKingdomsRedCliffsInternal Record",
  primaryKeyOption: "userInput",
});
export const modifyExamplesThreeKingdomsRedCliffsInternalRecord = defineModifyObjectAction({
  objectType: objExamplesThreeKingdomsRedCliffsInternalRecord,
  apiName: "modify-examples-three-kingdoms-red-cliffs-internal-record",
  displayName: "Modify ExamplesThreeKingdomsRedCliffsInternal Record",
});
export const createExamplesThreeKingdomsRedCliffsInternalScenesItem = defineCreateObjectAction({
  objectType: objExamplesThreeKingdomsRedCliffsInternalScenesItem,
  apiName: "create-examples-three-kingdoms-red-cliffs-internal-scenes-item",
  displayName: "Create ExamplesThreeKingdomsRedCliffsInternal :scenes Item",
  primaryKeyOption: "userInput",
});
export const modifyExamplesThreeKingdomsRedCliffsInternalScenesItem = defineModifyObjectAction({
  objectType: objExamplesThreeKingdomsRedCliffsInternalScenesItem,
  apiName: "modify-examples-three-kingdoms-red-cliffs-internal-scenes-item",
  displayName: "Modify ExamplesThreeKingdomsRedCliffsInternal :scenes Item",
});
export const createCljLanggraphEntry = defineCreateObjectAction({
  objectType: objCljLanggraphEntry,
  apiName: "create-clj-langgraph-entry",
  displayName: "Create CljLanggraph Entry",
  primaryKeyOption: "userInput",
});
export const modifyCljLanggraphEntry = defineModifyObjectAction({
  objectType: objCljLanggraphEntry,
  apiName: "modify-clj-langgraph-entry",
  displayName: "Modify CljLanggraph Entry",
});
export const createResourcesGenerationRecord = defineCreateObjectAction({
  objectType: objResourcesGenerationRecord,
  apiName: "create-resources-generation-record",
  displayName: "Create ResourcesGeneration Record",
  primaryKeyOption: "userInput",
});
export const modifyResourcesGenerationRecord = defineModifyObjectAction({
  objectType: objResourcesGenerationRecord,
  apiName: "modify-resources-generation-record",
  displayName: "Modify ResourcesGeneration Record",
});
export const createJsOfferWasmProvenanceRecord = defineCreateObjectAction({
  objectType: objJsOfferWasmProvenanceRecord,
  apiName: "create-js-offer-wasm-provenance-record",
  displayName: "Create JsOfferWasmProvenance Record",
  primaryKeyOption: "userInput",
});
export const modifyJsOfferWasmProvenanceRecord = defineModifyObjectAction({
  objectType: objJsOfferWasmProvenanceRecord,
  apiName: "modify-js-offer-wasm-provenance-record",
  displayName: "Modify JsOfferWasmProvenance Record",
});
export const createJsOfferWasmPublicationRecord = defineCreateObjectAction({
  objectType: objJsOfferWasmPublicationRecord,
  apiName: "create-js-offer-wasm-publication-record",
  displayName: "Create JsOfferWasmPublication Record",
  primaryKeyOption: "userInput",
});
export const modifyJsOfferWasmPublicationRecord = defineModifyObjectAction({
  objectType: objJsOfferWasmPublicationRecord,
  apiName: "modify-js-offer-wasm-publication-record",
  displayName: "Modify JsOfferWasmPublication Record",
});
export const createJsOfferWasmPublicationFilesItem = defineCreateObjectAction({
  objectType: objJsOfferWasmPublicationFilesItem,
  apiName: "create-js-offer-wasm-publication-files-item",
  displayName: "Create JsOfferWasmPublication :files Item",
  primaryKeyOption: "userInput",
});
export const modifyJsOfferWasmPublicationFilesItem = defineModifyObjectAction({
  objectType: objJsOfferWasmPublicationFilesItem,
  apiName: "modify-js-offer-wasm-publication-files-item",
  displayName: "Modify JsOfferWasmPublication :files Item",
});
export const createFabricEvidenceRecord = defineCreateObjectAction({
  objectType: objFabricEvidenceRecord,
  apiName: "create-fabric-evidence-record",
  displayName: "Create FabricEvidence Record",
  primaryKeyOption: "userInput",
});
export const modifyFabricEvidenceRecord = defineModifyObjectAction({
  objectType: objFabricEvidenceRecord,
  apiName: "modify-fabric-evidence-record",
  displayName: "Modify FabricEvidence Record",
});
export const createSiteSiteRecord = defineCreateObjectAction({
  objectType: objSiteSiteRecord,
  apiName: "create-site-site-record",
  displayName: "Create SiteSite Record",
  primaryKeyOption: "userInput",
});
export const modifySiteSiteRecord = defineModifyObjectAction({
  objectType: objSiteSiteRecord,
  apiName: "modify-site-site-record",
  displayName: "Modify SiteSite Record",
});
export const createSiteSiteModulesItem = defineCreateObjectAction({
  objectType: objSiteSiteModulesItem,
  apiName: "create-site-site-modules-item",
  displayName: "Create SiteSite :modules Item",
  primaryKeyOption: "userInput",
});
export const modifySiteSiteModulesItem = defineModifyObjectAction({
  objectType: objSiteSiteModulesItem,
  apiName: "modify-site-site-modules-item",
  displayName: "Modify SiteSite :modules Item",
});
export const createSiteSiteExternalItem = defineCreateObjectAction({
  objectType: objSiteSiteExternalItem,
  apiName: "create-site-site-external-item",
  displayName: "Create SiteSite :external Item",
  primaryKeyOption: "userInput",
});
export const modifySiteSiteExternalItem = defineModifyObjectAction({
  objectType: objSiteSiteExternalItem,
  apiName: "modify-site-site-external-item",
  displayName: "Modify SiteSite :external Item",
});
export const createSiteSiteSourcesItem = defineCreateObjectAction({
  objectType: objSiteSiteSourcesItem,
  apiName: "create-site-site-sources-item",
  displayName: "Create SiteSite :sources Item",
  primaryKeyOption: "userInput",
});
export const modifySiteSiteSourcesItem = defineModifyObjectAction({
  objectType: objSiteSiteSourcesItem,
  apiName: "modify-site-site-sources-item",
  displayName: "Modify SiteSite :sources Item",
});
export const createVendorProvenanceRecord = defineCreateObjectAction({
  objectType: objVendorProvenanceRecord,
  apiName: "create-vendor-provenance-record",
  displayName: "Create VendorProvenance Record",
  primaryKeyOption: "userInput",
});
export const modifyVendorProvenanceRecord = defineModifyObjectAction({
  objectType: objVendorProvenanceRecord,
  apiName: "modify-vendor-provenance-record",
  displayName: "Modify VendorProvenance Record",
});
export const createVendorProvenancePackagesItem = defineCreateObjectAction({
  objectType: objVendorProvenancePackagesItem,
  apiName: "create-vendor-provenance-packages-item",
  displayName: "Create VendorProvenance :packages Item",
  primaryKeyOption: "userInput",
});
export const modifyVendorProvenancePackagesItem = defineModifyObjectAction({
  objectType: objVendorProvenancePackagesItem,
  apiName: "modify-vendor-provenance-packages-item",
  displayName: "Modify VendorProvenance :packages Item",
});
export const createFixturesParityEntry = defineCreateObjectAction({
  objectType: objFixturesParityEntry,
  apiName: "create-fixtures-parity-entry",
  displayName: "Create FixturesParity Entry",
  primaryKeyOption: "userInput",
});
export const modifyFixturesParityEntry = defineModifyObjectAction({
  objectType: objFixturesParityEntry,
  apiName: "modify-fixtures-parity-entry",
  displayName: "Modify FixturesParity Entry",
});
