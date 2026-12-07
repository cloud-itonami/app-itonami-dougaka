// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-dougaka :: server/clj/resources/generation.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-dougaka",
  "relativePath": "server/clj/resources/generation.edn",
  "sourceSha256": "b99182d2e636394a00ad747287e68fcf14c45a7263b149d1fe1eac880e86039a",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:23:45.651Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ResourcesGenerationRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":alternatives",
    "keyKind": "keyword",
    "localName": "alternatives",
    "osdkProperty": "alternatives",
    "occurrences": 3
  },
  {
    "ednKey": ":catalog-status",
    "keyKind": "keyword",
    "localName": "catalog-status",
    "osdkProperty": "catalogStatus",
    "occurrences": 4
  },
  {
    "ednKey": ":catalog-url",
    "keyKind": "keyword",
    "localName": "catalog-url",
    "osdkProperty": "catalogUrl",
    "occurrences": 1
  },
  {
    "ednKey": ":generation/version",
    "keyKind": "keyword",
    "namespace": "generation",
    "localName": "version",
    "osdkProperty": "generationVersion",
    "occurrences": 1
  },
  {
    "ednKey": ":measured",
    "keyKind": "keyword",
    "localName": "measured",
    "osdkProperty": "measured",
    "occurrences": 1
  },
  {
    "ednKey": ":model",
    "keyKind": "keyword",
    "localName": "model",
    "osdkProperty": "model",
    "occurrences": 4
  },
  {
    "ednKey": ":music",
    "keyKind": "keyword",
    "localName": "music",
    "osdkProperty": "music",
    "occurrences": 1
  },
  {
    "ednKey": ":sfx",
    "keyKind": "keyword",
    "localName": "sfx",
    "osdkProperty": "sfx",
    "occurrences": 1
  },
  {
    "ednKey": ":video",
    "keyKind": "keyword",
    "localName": "video",
    "osdkProperty": "video",
    "occurrences": 1
  },
  {
    "ednKey": ":voice",
    "keyKind": "keyword",
    "localName": "voice",
    "osdkProperty": "voice",
    "occurrences": 1
  },
  {
    "ednKey": "hunyuanvideo-1.5",
    "keyKind": "string",
    "localName": "hunyuanvideo-1.5",
    "osdkProperty": "hunyuanvideo15",
    "occurrences": 1
  },
  {
    "ednKey": "kokoro",
    "keyKind": "string",
    "localName": "kokoro",
    "osdkProperty": "kokoro",
    "occurrences": 1
  },
  {
    "ednKey": "ltx-2.3",
    "keyKind": "string",
    "localName": "ltx-2.3",
    "osdkProperty": "ltx23",
    "occurrences": 1
  },
  {
    "ednKey": "musicgen-small",
    "keyKind": "string",
    "localName": "musicgen-small",
    "osdkProperty": "musicgenSmall",
    "occurrences": 1
  },
  {
    "ednKey": "seedance-2.0-fast",
    "keyKind": "string",
    "localName": "seedance-2.0-fast",
    "osdkProperty": "seedance20Fast",
    "occurrences": 1
  },
  {
    "ednKey": "wan2.2-ti2v-5b",
    "keyKind": "string",
    "localName": "wan2.2-ti2v-5b",
    "osdkProperty": "wan22Ti2v5b",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ResourcesGenerationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-dougaka::server/clj/resources/generation.edn#root",
      "artifactId": "cloud-itonami/app-itonami-dougaka::server/clj/resources/generation.edn",
      "title": "cloud-itonami/app-itonami-dougaka::server/clj/resources/generation.edn#root",
      "generationVersion": 1,
      "catalogUrl": "https://generation.murakumo.cloud/api/v1/generation/catalog",
      "measured": "2026-08-22",
      "video": "{\":model\":\"minimax-h3\",\":catalog-status\":\":verified\",\":alternatives\":{\"wan2.2-ti2v-5b\":\":verified\",\"hunyuanvideo-1.5\":\":verified\",\"seedance-2.0-fast\":\":production\",\"ltx-2.3\":\":broken\"}}",
      "voice": "{\":model\":\"cosyvoice2\",\":catalog-status\":\":unverified\",\":alternatives\":{\"kokoro\":\":unverified\"}}",
      "music": "{\":model\":\"ace-step\",\":catalog-status\":\":production\",\":alternatives\":{\"musicgen-small\":\":verified\"}}",
      "sfx": "{\":model\":\"musicgen-small\",\":catalog-status\":\":verified\"}"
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
          "ns": "generation",
          "name": "version"
        },
        1
      ],
      [
        {
          "$edn": "kw",
          "name": "catalog-url"
        },
        "https://generation.murakumo.cloud/api/v1/generation/catalog"
      ],
      [
        {
          "$edn": "kw",
          "name": "measured"
        },
        "2026-08-22"
      ],
      [
        {
          "$edn": "kw",
          "name": "video"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "model"
              },
              "minimax-h3"
            ],
            [
              {
                "$edn": "kw",
                "name": "catalog-status"
              },
              {
                "$edn": "kw",
                "name": "verified"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "alternatives"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    "wan2.2-ti2v-5b",
                    {
                      "$edn": "kw",
                      "name": "verified"
                    }
                  ],
                  [
                    "hunyuanvideo-1.5",
                    {
                      "$edn": "kw",
                      "name": "verified"
                    }
                  ],
                  [
                    "seedance-2.0-fast",
                    {
                      "$edn": "kw",
                      "name": "production"
                    }
                  ],
                  [
                    "ltx-2.3",
                    {
                      "$edn": "kw",
                      "name": "broken"
                    }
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
          "name": "voice"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "model"
              },
              "cosyvoice2"
            ],
            [
              {
                "$edn": "kw",
                "name": "catalog-status"
              },
              {
                "$edn": "kw",
                "name": "unverified"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "alternatives"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    "kokoro",
                    {
                      "$edn": "kw",
                      "name": "unverified"
                    }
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
          "name": "music"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "model"
              },
              "ace-step"
            ],
            [
              {
                "$edn": "kw",
                "name": "catalog-status"
              },
              {
                "$edn": "kw",
                "name": "production"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "alternatives"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    "musicgen-small",
                    {
                      "$edn": "kw",
                      "name": "verified"
                    }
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
          "name": "sfx"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "model"
              },
              "musicgen-small"
            ],
            [
              {
                "$edn": "kw",
                "name": "catalog-status"
              },
              {
                "$edn": "kw",
                "name": "verified"
              }
            ]
          ]
        }
      ]
    ]
  }
] as const;
