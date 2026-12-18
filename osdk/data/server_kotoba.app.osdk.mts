// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-dougaka :: server/kotoba.app.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-dougaka",
  "relativePath": "server/kotoba.app.edn",
  "sourceSha256": "5628876be063d8f21999669c5545eaeba1268bc9d7421113c2ee6d8c1c31f7cd",
  "artifactKind": "manifest",
  "schemaKind": "manifest-spec",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:23:45.651Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ServerKotobaAppRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":kotoba.app/id",
    "keyKind": "keyword",
    "namespace": "kotoba.app",
    "localName": "id",
    "osdkProperty": "kotobaAppId",
    "occurrences": 1
  },
  {
    "ednKey": ":kotoba.app/kind",
    "keyKind": "keyword",
    "namespace": "kotoba.app",
    "localName": "kind",
    "osdkProperty": "kotobaAppKind",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ServerKotobaAppRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-dougaka::server/kotoba.app.edn#root",
      "artifactId": "cloud-itonami/app-itonami-dougaka::server/kotoba.app.edn",
      "title": "cloud-itonami/app-itonami-dougaka::server/kotoba.app.edn#root",
      "kotobaAppId": "cloud.itonami.dougaka",
      "kotobaAppKind": ":service"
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
          "ns": "kotoba.app",
          "name": "id"
        },
        "cloud.itonami.dougaka"
      ],
      [
        {
          "$edn": "kw",
          "ns": "kotoba.app",
          "name": "kind"
        },
        {
          "$edn": "kw",
          "name": "service"
        }
      ]
    ]
  }
] as const;
