// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-dougaka :: README.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-dougaka",
  "relativePath": "README.edn",
  "sourceSha256": "eea7d4bfdd62d148f7aa57ef14217d9e6f17d66aa1f7fcaae0e4b38100cc47aa",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:23:45.651Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ReadmeRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":canonical-metadata",
    "keyKind": "keyword",
    "localName": "canonical-metadata",
    "osdkProperty": "canonicalMetadata",
    "occurrences": 1
  },
  {
    "ednKey": ":kind",
    "keyKind": "keyword",
    "localName": "kind",
    "osdkProperty": "kind",
    "occurrences": 1
  },
  {
    "ednKey": ":name",
    "keyKind": "keyword",
    "localName": "name",
    "osdkProperty": "name",
    "occurrences": 1
  },
  {
    "ednKey": ":schema",
    "keyKind": "keyword",
    "localName": "schema",
    "osdkProperty": "schema",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ReadmeRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-dougaka::README.edn#root",
      "artifactId": "cloud-itonami/app-itonami-dougaka::README.edn",
      "title": "app-itonami-dougaka",
      "schema": "etzhayyim.repository/v1",
      "name": "app-itonami-dougaka",
      "kind": ":app",
      "canonicalMetadata": ":edn"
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
          "name": "schema"
        },
        "etzhayyim.repository/v1"
      ],
      [
        {
          "$edn": "kw",
          "name": "name"
        },
        "app-itonami-dougaka"
      ],
      [
        {
          "$edn": "kw",
          "name": "kind"
        },
        {
          "$edn": "kw",
          "name": "app"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "canonical-metadata"
        },
        {
          "$edn": "kw",
          "name": "edn"
        }
      ]
    ]
  }
] as const;
