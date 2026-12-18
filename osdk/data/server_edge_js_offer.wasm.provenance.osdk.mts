// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-dougaka :: server/edge/js/offer.wasm.provenance.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-dougaka",
  "relativePath": "server/edge/js/offer.wasm.provenance.edn",
  "sourceSha256": "9ee78cbaacba957126607b7d8159dbce80c6c72a86ac77b4d4d2fd7d0b997122",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:23:45.651Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "JsOfferWasmProvenanceRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":build-metadata-sha256",
    "keyKind": "keyword",
    "localName": "build-metadata-sha256",
    "osdkProperty": "buildMetadataSha256",
    "occurrences": 1
  },
  {
    "ednKey": ":builder",
    "keyKind": "keyword",
    "localName": "builder",
    "osdkProperty": "builder",
    "occurrences": 1
  },
  {
    "ednKey": ":compatibility-sha256",
    "keyKind": "keyword",
    "localName": "compatibility-sha256",
    "osdkProperty": "compatibilitySha256",
    "occurrences": 1
  },
  {
    "ednKey": ":compiler",
    "keyKind": "keyword",
    "localName": "compiler",
    "osdkProperty": "compiler",
    "occurrences": 1
  },
  {
    "ednKey": ":format",
    "keyKind": "keyword",
    "localName": "format",
    "osdkProperty": "format",
    "occurrences": 2
  },
  {
    "ednKey": ":hir-sha256",
    "keyKind": "keyword",
    "localName": "hir-sha256",
    "osdkProperty": "hirSha256",
    "occurrences": 1
  },
  {
    "ednKey": ":kir-sha256",
    "keyKind": "keyword",
    "localName": "kir-sha256",
    "osdkProperty": "kirSha256",
    "occurrences": 1
  },
  {
    "ednKey": ":language",
    "keyKind": "keyword",
    "localName": "language",
    "osdkProperty": "language",
    "occurrences": 1
  },
  {
    "ednKey": ":outputs",
    "keyKind": "keyword",
    "localName": "outputs",
    "osdkProperty": "outputs",
    "occurrences": 1
  },
  {
    "ednKey": ":policy-sha256",
    "keyKind": "keyword",
    "localName": "policy-sha256",
    "osdkProperty": "policySha256",
    "occurrences": 1
  },
  {
    "ednKey": ":primary",
    "keyKind": "keyword",
    "localName": "primary",
    "osdkProperty": "primary",
    "occurrences": 1
  },
  {
    "ednKey": ":sha256",
    "keyKind": "keyword",
    "localName": "sha256",
    "osdkProperty": "sha256",
    "occurrences": 2
  },
  {
    "ednKey": ":size",
    "keyKind": "keyword",
    "localName": "size",
    "osdkProperty": "size",
    "occurrences": 1
  },
  {
    "ednKey": ":source-sha256",
    "keyKind": "keyword",
    "localName": "source-sha256",
    "osdkProperty": "sourceSha256",
    "occurrences": 1
  },
  {
    "ednKey": ":target",
    "keyKind": "keyword",
    "localName": "target",
    "osdkProperty": "target",
    "occurrences": 1
  },
  {
    "ednKey": ":target-profile-sha256",
    "keyKind": "keyword",
    "localName": "target-profile-sha256",
    "osdkProperty": "targetProfileSha256",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "JsOfferWasmProvenanceRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-dougaka::server/edge/js/offer.wasm.provenance.edn#root",
      "artifactId": "cloud-itonami/app-itonami-dougaka::server/edge/js/offer.wasm.provenance.edn",
      "title": "cloud-itonami/app-itonami-dougaka::server/edge/js/offer.wasm.provenance.edn#root",
      "hirSha256": "65438810ab64a37223e55eaf097ff181801a3565728b18c674dba328e37649b4",
      "format": ":kotoba.provenance/v1",
      "compatibilitySha256": "eea89af6f85176a0bec3b17b7c3c2d559f39b6dd14d88417e7459b57c5ea3ba2",
      "targetProfileSha256": "bbb79c07ac2199b6f87fbf6cf2e7fc519ad3e33161f4d522ee07eb629973df89",
      "policySha256": "44136fa355b3678a1146ad16f7e8649e94fb4fc21fe77e8310c060f61caaff8a",
      "buildMetadataSha256": "44136fa355b3678a1146ad16f7e8649e94fb4fc21fe77e8310c060f61caaff8a",
      "sourceSha256": "032cddde7732a2b0f06a6f2124be65fad42cb20065dd15cf2275bc60a83f6432",
      "builder": ":kotoba-compiler/v1",
      "language": ":kotoba.language/safe-v1",
      "compiler": "kotoba-compiler/1",
      "kirSha256": "557cad2f8b150953a55401421069ab02fbed40da043d3fe308157d89250c899b",
      "outputs": "{\":primary\":{\":format\":\":wasm\",\":sha256\":\"3afb26c8834a83807727b10d27c43302d5812bce58b50b1f9307c1f8ab1fca1b\",\":size\":2279}}",
      "sha256": "ca7e1c30159fd36861aabbf7a9aecc47aa4bd2f45d22114b0519840c0c663efd",
      "target": ":wasm32-browser-kotoba-v1"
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
          "name": "hir-sha256"
        },
        "65438810ab64a37223e55eaf097ff181801a3565728b18c674dba328e37649b4"
      ],
      [
        {
          "$edn": "kw",
          "name": "format"
        },
        {
          "$edn": "kw",
          "ns": "kotoba.provenance",
          "name": "v1"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "compatibility-sha256"
        },
        "eea89af6f85176a0bec3b17b7c3c2d559f39b6dd14d88417e7459b57c5ea3ba2"
      ],
      [
        {
          "$edn": "kw",
          "name": "target-profile-sha256"
        },
        "bbb79c07ac2199b6f87fbf6cf2e7fc519ad3e33161f4d522ee07eb629973df89"
      ],
      [
        {
          "$edn": "kw",
          "name": "policy-sha256"
        },
        "44136fa355b3678a1146ad16f7e8649e94fb4fc21fe77e8310c060f61caaff8a"
      ],
      [
        {
          "$edn": "kw",
          "name": "build-metadata-sha256"
        },
        "44136fa355b3678a1146ad16f7e8649e94fb4fc21fe77e8310c060f61caaff8a"
      ],
      [
        {
          "$edn": "kw",
          "name": "source-sha256"
        },
        "032cddde7732a2b0f06a6f2124be65fad42cb20065dd15cf2275bc60a83f6432"
      ],
      [
        {
          "$edn": "kw",
          "name": "builder"
        },
        {
          "$edn": "kw",
          "ns": "kotoba-compiler",
          "name": "v1"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "language"
        },
        {
          "$edn": "kw",
          "ns": "kotoba.language",
          "name": "safe-v1"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "compiler"
        },
        "kotoba-compiler/1"
      ],
      [
        {
          "$edn": "kw",
          "name": "kir-sha256"
        },
        "557cad2f8b150953a55401421069ab02fbed40da043d3fe308157d89250c899b"
      ],
      [
        {
          "$edn": "kw",
          "name": "outputs"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "primary"
              },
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
                      "name": "wasm"
                    }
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
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "sha256"
        },
        "ca7e1c30159fd36861aabbf7a9aecc47aa4bd2f45d22114b0519840c0c663efd"
      ],
      [
        {
          "$edn": "kw",
          "name": "target"
        },
        {
          "$edn": "kw",
          "name": "wasm32-browser-kotoba-v1"
        }
      ]
    ]
  }
] as const;
