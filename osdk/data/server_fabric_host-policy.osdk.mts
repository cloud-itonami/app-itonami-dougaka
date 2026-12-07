// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-dougaka :: server/fabric/host-policy.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-dougaka",
  "relativePath": "server/fabric/host-policy.edn",
  "sourceSha256": "d50e2d6290b970eb21ad4c1148ef25f0342f86b62611e55f8f06de6d2598408c",
  "artifactKind": "policy",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:23:45.651Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "FabricHostPolicyRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":default",
    "keyKind": "keyword",
    "localName": "default",
    "osdkProperty": "default",
    "occurrences": 1
  },
  {
    "ednKey": ":host-caps",
    "keyKind": "keyword",
    "localName": "host-caps",
    "osdkProperty": "hostCaps",
    "occurrences": 1
  },
  {
    "ednKey": ":policy/version",
    "keyKind": "keyword",
    "namespace": "policy",
    "localName": "version",
    "osdkProperty": "policyVersion",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "FabricHostPolicyRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-dougaka::server/fabric/host-policy.edn#root",
      "artifactId": "cloud-itonami/app-itonami-dougaka::server/fabric/host-policy.edn",
      "title": "cloud-itonami/app-itonami-dougaka::server/fabric/host-policy.edn#root",
      "policyVersion": 1,
      "hostCaps": "[]",
      "default": ":deny"
    }
  }
] as const;

export const CANONICAL_EDN_FORMS = [
  {
    "$edn": "map",
    "entries": [
      [
        {
          "$edn": "kw",
          "ns": "policy",
          "name": "version"
        },
        1
      ],
      [
        {
          "$edn": "kw",
          "name": "host-caps"
        },
        {
          "$edn": "vec",
          "items": []
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "default"
        },
        {
          "$edn": "kw",
          "name": "deny"
        }
      ]
    ]
  }
] as const;
