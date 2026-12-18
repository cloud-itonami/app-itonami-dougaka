// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-dougaka :: aiueos/dougaka_core.wasm.publication.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-dougaka",
  "relativePath": "aiueos/dougaka_core.wasm.publication.edn",
  "sourceSha256": "e8890fbe24c0f412abf872c5875f4931ecbb49674a193dbd537a2128b467441b",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:23:45.651Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "AiueosDougakaCoreWasmPublicationRecord",
  "AiueosDougakaCoreWasmPublicationFilesItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":files",
    "keyKind": "keyword",
    "localName": "files",
    "osdkProperty": "files",
    "occurrences": 1
  },
  {
    "ednKey": ":format",
    "keyKind": "keyword",
    "localName": "format",
    "osdkProperty": "format",
    "occurrences": 1
  },
  {
    "ednKey": ":name",
    "keyKind": "keyword",
    "localName": "name",
    "osdkProperty": "name",
    "occurrences": 2
  },
  {
    "ednKey": ":role",
    "keyKind": "keyword",
    "localName": "role",
    "osdkProperty": "role",
    "occurrences": 2
  },
  {
    "ednKey": ":sha256",
    "keyKind": "keyword",
    "localName": "sha256",
    "osdkProperty": "sha256",
    "occurrences": 3
  },
  {
    "ednKey": ":size",
    "keyKind": "keyword",
    "localName": "size",
    "osdkProperty": "size",
    "occurrences": 2
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "AiueosDougakaCoreWasmPublicationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-dougaka::aiueos/dougaka_core.wasm.publication.edn#root",
      "artifactId": "cloud-itonami/app-itonami-dougaka::aiueos/dougaka_core.wasm.publication.edn",
      "title": "cloud-itonami/app-itonami-dougaka::aiueos/dougaka_core.wasm.publication.edn#root",
      "format": ":kotoba.output-set/v1",
      "files": "[{\":role\":\":artifact\",\":name\":\"dougaka_core.wasm\",\":sha256\":\"01302281fdd982704b0cc2b73b548e1d9c28fd0e8d7da16da5df5422d14a9aa0\",\":size\":1567},{\":role\":\":provenance\",\":name\":\"dougaka_core.wasm.provenance.edn\",\":sha256\":\"7ba5078c3b4abea8c439ad31ac87ee376125c64d1d235053a9f1de0077445b6c\",\":size\":4592}]",
      "sha256": "472d0ba59e86e742aa3a83bd6b6c0934d4e7bb279ee246733b77d92dbda88e0a"
    }
  },
  {
    "objectApiName": "AiueosDougakaCoreWasmPublicationFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-dougaka::aiueos/dougaka_core.wasm.publication.edn#:files[0]",
      "artifactId": "cloud-itonami/app-itonami-dougaka::aiueos/dougaka_core.wasm.publication.edn",
      "title": "dougaka_core.wasm",
      "role": ":artifact",
      "name": "dougaka_core.wasm",
      "sha256": "01302281fdd982704b0cc2b73b548e1d9c28fd0e8d7da16da5df5422d14a9aa0",
      "size": 1567
    }
  },
  {
    "objectApiName": "AiueosDougakaCoreWasmPublicationFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-dougaka::aiueos/dougaka_core.wasm.publication.edn#:files[1]",
      "artifactId": "cloud-itonami/app-itonami-dougaka::aiueos/dougaka_core.wasm.publication.edn",
      "title": "dougaka_core.wasm.provenance.edn",
      "role": ":provenance",
      "name": "dougaka_core.wasm.provenance.edn",
      "sha256": "7ba5078c3b4abea8c439ad31ac87ee376125c64d1d235053a9f1de0077445b6c",
      "size": 4592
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
          "name": "format"
        },
        {
          "$edn": "kw",
          "ns": "kotoba.output-set",
          "name": "v1"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "files"
        },
        {
          "$edn": "vec",
          "items": [
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "role"
                  },
                  {
                    "$edn": "kw",
                    "name": "artifact"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "dougaka_core.wasm"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "01302281fdd982704b0cc2b73b548e1d9c28fd0e8d7da16da5df5422d14a9aa0"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "size"
                  },
                  1567
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "role"
                  },
                  {
                    "$edn": "kw",
                    "name": "provenance"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "dougaka_core.wasm.provenance.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "7ba5078c3b4abea8c439ad31ac87ee376125c64d1d235053a9f1de0077445b6c"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "size"
                  },
                  4592
                ]
              ]
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "sha256"
        },
        "472d0ba59e86e742aa3a83bd6b6c0934d4e7bb279ee246733b77d92dbda88e0a"
      ]
    ]
  }
] as const;
