export const REPO_FULL_NAME = "cloud-itonami/app-itonami-dougaka" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-dougaka-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.dougakamediaassembly" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiDougaka" as const;
export const ONTOLOGY_DISPLAY_NAME = "Dougaka Media Assembly Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the dougaka browser-local dapp that plans timeline-to-ffmpeg media assembly, tracks WASM guest artifacts, and manages publication provenance for the Itonami platform." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "dougakaMediaAssemblyToRepositoryAnchor",
    "fromObject": "TimelinePlan",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "dougakaMediaAssemblyToCanonicalParent",
    "fromObject": "TimelinePlan",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 9 as const;
export const SDK_PACKAGE_NAME = "@itonami/dougaka-media-assembly-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TimelinePlan": "planId",
  "WasmGuestArtifact": "artifactId",
  "PublicationRecord": "publicationId",
  "RenderGraphSpec": "graphSpecId",
  "VendorDependency": "vendorId",
  "AiueosCoreModule": "moduleId"
} as const;
export const ACTION_BINDINGS = {
  "create-timeline-plan": {
    "objectType": "TimelinePlan",
    "primaryKey": "planId"
  },
  "publish-wasm-artifact": {
    "objectType": "WasmGuestArtifact",
    "primaryKey": "artifactId"
  },
  "verify-publication-bundle": {
    "objectType": "PublicationRecord",
    "primaryKey": "publicationId"
  },
  "pin-vendor-dependency": {
    "objectType": "VendorDependency",
    "primaryKey": "vendorId"
  },
  "update-render-graph-spec": {
    "objectType": "RenderGraphSpec",
    "primaryKey": "graphSpecId"
  },
  "flag-core-module-dual-maintenance": {
    "objectType": "AiueosCoreModule",
    "primaryKey": "moduleId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
