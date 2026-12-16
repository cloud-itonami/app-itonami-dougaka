import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objTimelinePlan = defineObject({
  apiName: "TimelinePlan",
  displayName: "Timeline Plan",
  pluralDisplayName: "Timeline Plans",
  description: "A browser-local timeline plan that maps user-authored media segments to an ffmpeg render graph without external service calls.",
  primaryKeyPropertyApiName: "planId",
  titlePropertyApiName: "planId",
  implementsInterfaces: interfaceMapping,
  properties: {
    planId: str(),
    title: str(),
    segmentCount: int(),
    totalDurationSeconds: dbl(),
    isBrowserLocal: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWasmGuestArtifact = defineObject({
  apiName: "WasmGuestArtifact",
  displayName: "WASM Guest Artifact",
  pluralDisplayName: "WASM Guest Artifacts",
  description: "A compiled WASM guest module produced by the Kotoba/amu toolchain for browser-side execution.",
  primaryKeyPropertyApiName: "artifactId",
  titlePropertyApiName: "artifactId",
  implementsInterfaces: interfaceMapping,
  properties: {
    artifactId: str(),
    sourceSha256: str(),
    targetTriple: str(),
    outputPath: str(),
    isPublicationReady: bool(),
    compiledAt: ts(),
    moduleId: str(),
    vendorId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPublicationRecord = defineObject({
  apiName: "PublicationRecord",
  displayName: "Publication Record",
  pluralDisplayName: "Publication Records",
  description: "A record tracking the publication of a WASM artifact to IPFS/Kubo with CID pinning and CAR export.",
  primaryKeyPropertyApiName: "publicationId",
  titlePropertyApiName: "publicationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    publicationId: str(),
    cid: str(),
    fileCount: int(),
    isVerified: bool(),
    publishedAt: ts(),
    endpointDomain: str(),
    artifactId: str(),
    graphSpecId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRenderGraphSpec = defineObject({
  apiName: "RenderGraphSpec",
  displayName: "Render Graph Specification",
  pluralDisplayName: "Render Graph Specifications",
  description: "A specification defining the ffmpeg render graph topology for assembling media segments into final output.",
  primaryKeyPropertyApiName: "graphSpecId",
  titlePropertyApiName: "graphSpecId",
  implementsInterfaces: interfaceMapping,
  properties: {
    graphSpecId: str(),
    codec: str(),
    resolutionWidth: int(),
    resolutionHeight: int(),
    audioSampleRate: int(),
    isServerSide: bool(),
    planId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVendorDependency = defineObject({
  apiName: "VendorDependency",
  displayName: "Vendor Dependency",
  pluralDisplayName: "Vendor Dependencys",
  description: "A third-party dependency tracked in the vendor directory with license and pin metadata.",
  primaryKeyPropertyApiName: "vendorId",
  titlePropertyApiName: "vendorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    vendorId: str(),
    packageName: str(),
    pinnedVersion: str(),
    licenseIdentifier: str(),
    isVerified: bool(),
    pinnedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAiueosCoreModule = defineObject({
  apiName: "AiueosCoreModule",
  displayName: "Aiueos Core Module",
  pluralDisplayName: "Aiueos Core Modules",
  description: "The core ClojureScript module (dougaka_core.cljc) providing pure functions for value models, ingestion, and export shared between kbb and browser.",
  primaryKeyPropertyApiName: "moduleId",
  titlePropertyApiName: "moduleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    moduleId: str(),
    sourcePath: str(),
    functionCount: int(),
    isDualMaintenance: bool(),
    lastModifiedAt: ts(),
    dependencyFloor: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTimelinePlanHasRenderGraph = defineLink({
  apiName: "timelinePlanHasRenderGraph",
  one: {
    object: objTimelinePlan,
    metadata: {
      apiName: "renderGraphSpecs",
      displayName: "renderGraphSpecs",
      pluralDisplayName: "renderGraphSpecs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRenderGraphSpec,
    metadata: {
      apiName: "timelinePlans",
      displayName: "timelinePlans",
      pluralDisplayName: "timelinePlans",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "planId",
});

export const linkWasmGuestArtifactHasPublication = defineLink({
  apiName: "wasmGuestArtifactHasPublication",
  one: {
    object: objWasmGuestArtifact,
    metadata: {
      apiName: "publicationRecords",
      displayName: "publicationRecords",
      pluralDisplayName: "publicationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicationRecord,
    metadata: {
      apiName: "wasmGuestArtifacts",
      displayName: "wasmGuestArtifacts",
      pluralDisplayName: "wasmGuestArtifacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "artifactId",
});

export const linkAiueosCoreModuleCompilesToWasm = defineLink({
  apiName: "aiueosCoreModuleCompilesToWasm",
  one: {
    object: objAiueosCoreModule,
    metadata: {
      apiName: "wasmGuestArtifacts",
      displayName: "wasmGuestArtifacts",
      pluralDisplayName: "wasmGuestArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWasmGuestArtifact,
    metadata: {
      apiName: "aiueosCoreModules",
      displayName: "aiueosCoreModules",
      pluralDisplayName: "aiueosCoreModules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "moduleId",
});

export const linkVendorDependencySupportsArtifact = defineLink({
  apiName: "vendorDependencySupportsArtifact",
  one: {
    object: objVendorDependency,
    metadata: {
      apiName: "wasmGuestArtifacts",
      displayName: "wasmGuestArtifacts",
      pluralDisplayName: "wasmGuestArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWasmGuestArtifact,
    metadata: {
      apiName: "vendorDependencies",
      displayName: "vendorDependencies",
      pluralDisplayName: "vendorDependencies",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "vendorId",
});

export const linkRenderGraphSpecUsedByPublication = defineLink({
  apiName: "renderGraphSpecUsedByPublication",
  one: {
    object: objRenderGraphSpec,
    metadata: {
      apiName: "publicationRecords",
      displayName: "publicationRecords",
      pluralDisplayName: "publicationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicationRecord,
    metadata: {
      apiName: "renderGraphSpecs",
      displayName: "renderGraphSpecs",
      pluralDisplayName: "renderGraphSpecs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "graphSpecId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "dougakaMediaAssemblyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "dougakaMediaAssemblyGovernedRecords",
      displayName: "dougakaMediaAssemblyGovernedRecords",
      pluralDisplayName: "dougakaMediaAssemblyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTimelinePlan,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "dougakaMediaAssemblyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "dougakaMediaAssemblyDomainItems",
      displayName: "dougakaMediaAssemblyDomainItems",
      pluralDisplayName: "dougakaMediaAssemblyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTimelinePlan,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCreateTimelinePlan = defineCreateObjectAction({
  objectType: objTimelinePlan,
  apiName: "create-timeline-plan",
  displayName: "Create Timeline Plan",
  description: "Creates a new browser-local timeline plan with initial segment configuration and marks it as browser-local execution.",
  status: "active",
  parameterConfiguration: {
    planId: reqStr(),
    title: reqStr(),
    segmentCount: reqInt(),
    totalDurationSeconds: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishWasmArtifact = defineCreateObjectAction({
  objectType: objWasmGuestArtifact,
  apiName: "publish-wasm-artifact",
  displayName: "Publish WASM Artifact",
  description: "Marks a WASM guest artifact as publication-ready and triggers the IPFS/Kubo pinning workflow.",
  status: "active",
  parameterConfiguration: {
    artifactId: reqStr(),
    sourceSha256: reqStr(),
    targetTriple: reqStr(),
    outputPath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyPublicationBundle = defineCreateObjectAction({
  objectType: objPublicationRecord,
  apiName: "verify-publication-bundle",
  displayName: "Verify Publication Bundle",
  description: "Runs file-count and hash verification against the source CAR bundle and updates the isVerified flag.",
  status: "active",
  parameterConfiguration: {
    publicationId: reqStr(),
    cid: reqStr(),
    fileCount: reqInt(),
    isVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPinVendorDependency = defineCreateObjectAction({
  objectType: objVendorDependency,
  apiName: "pin-vendor-dependency",
  displayName: "Pin Vendor Dependency",
  description: "Pins a third-party dependency to an exact version and records the license identifier for compliance tracking.",
  status: "active",
  parameterConfiguration: {
    vendorId: reqStr(),
    packageName: reqStr(),
    pinnedVersion: reqStr(),
    licenseIdentifier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateRenderGraphSpec = defineCreateObjectAction({
  objectType: objRenderGraphSpec,
  apiName: "update-render-graph-spec",
  displayName: "Update Render Graph Spec",
  description: "Modifies codec, resolution, or audio parameters of an existing render graph specification.",
  status: "active",
  parameterConfiguration: {
    graphSpecId: reqStr(),
    codec: reqStr(),
    resolutionWidth: reqInt(),
    resolutionHeight: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagCoreModuleDualMaintenance = defineCreateObjectAction({
  objectType: objAiueosCoreModule,
  apiName: "flag-core-module-dual-maintenance",
  displayName: "Flag Core Module Dual Maintenance",
  description: "Toggles the dual-maintenance flag on a core module to track .mts/.edn parity status.",
  status: "active",
  parameterConfiguration: {
    moduleId: reqStr(),
    sourcePath: reqStr(),
    functionCount: reqInt(),
    isDualMaintenance: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
