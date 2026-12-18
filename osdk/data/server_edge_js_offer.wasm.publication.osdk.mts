// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-dougaka :: server/edge/js/offer.wasm.publication.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-dougaka",
  "relativePath": "server/edge/js/offer.wasm.publication.edn",
  "sourceSha256": "fce0a651779833107298ed3790e3afd1caa29cc22cac4f0ff5e5854466733494",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:23:45.651Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "JsOfferWasmPublicationRecord",
  "JsOfferWasmPublicationFilesItem"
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
    "objectApiName": "JsOfferWasmPublicationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-dougaka::server/edge/js/offer.wasm.publication.edn#root",
      "artifactId": "cloud-itonami/app-itonami-dougaka::server/edge/js/offer.wasm.publication.edn",
      "title": "cloud-itonami/app-itonami-dougaka::server/edge/js/offer.wasm.publication.edn#root",
      "format": ":kotoba.output-set/v1",
      "files": "[{\":role\":\":artifact\",\":name\":\"offer.wasm\",\":sha256\":\"3afb26c8834a83807727b10d27c43302d5812bce58b50b1f9307c1f8ab1fca1b\",\":size\":2279},{\":role\":\":provenance\",\":name\":\"offer.wasm.provenance.edn\",\":sha256\":\"9ee78cbaacba957126607b7d8159dbce80c6c72a86ac77b4d4d2fd7d0b997122\",\":size\":962}]",
      "sha256": "c0a32ffa4ca33a30cdf4e5cf5b892ec842c31d784d0ed6a7ff209eb33e4403c4"
    }
  },
  {
    "objectApiName": "JsOfferWasmPublicationFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-dougaka::server/edge/js/offer.wasm.publication.edn#:files[0]",
      "artifactId": "cloud-itonami/app-itonami-dougaka::server/edge/js/offer.wasm.publication.edn",
      "title": "offer.wasm",
      "role": ":artifact",
      "name": "offer.wasm",
      "sha256": "3afb26c8834a83807727b10d27c43302d5812bce58b50b1f9307c1f8ab1fca1b",
      "size": 2279
    }
  },
  {
    "objectApiName": "JsOfferWasmPublicationFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-dougaka::server/edge/js/offer.wasm.publication.edn#:files[1]",
      "artifactId": "cloud-itonami/app-itonami-dougaka::server/edge/js/offer.wasm.publication.edn",
      "title": "offer.wasm.provenance.edn",
      "role": ":provenance",
      "name": "offer.wasm.provenance.edn",
      "sha256": "9ee78cbaacba957126607b7d8159dbce80c6c72a86ac77b4d4d2fd7d0b997122",
      "size": 962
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
                  "offer.wasm"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "3afb26c8834a83807727b10d27c43302d5812bce58b50b1f9307c1f8ab1fca1b"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "size"
                  },
                  2279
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
                  "offer.wasm.provenance.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "9ee78cbaacba957126607b7d8159dbce80c6c72a86ac77b4d4d2fd7d0b997122"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "size"
                  },
                  962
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
        "c0a32ffa4ca33a30cdf4e5cf5b892ec842c31d784d0ed6a7ff209eb33e4403c4"
      ]
    ]
  }
] as const;
