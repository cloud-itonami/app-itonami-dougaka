// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-dougaka :: server/clj/examples/shiji-hong-gate-internal.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-dougaka",
  "relativePath": "server/clj/examples/shiji-hong-gate-internal.edn",
  "sourceSha256": "79ba077635c9b9d522b1c0610193af3b8888af0512ea771cb58a66c069a0d5b1",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:23:45.651Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ExamplesShijiHongGateInternalRecord",
  "ExamplesShijiHongGateInternalScenesItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":distribution",
    "keyKind": "keyword",
    "localName": "distribution",
    "osdkProperty": "distribution",
    "occurrences": 1
  },
  {
    "ednKey": ":duration",
    "keyKind": "keyword",
    "localName": "duration",
    "osdkProperty": "duration",
    "occurrences": 3
  },
  {
    "ednKey": ":episode",
    "keyKind": "keyword",
    "localName": "episode",
    "osdkProperty": "episode",
    "occurrences": 1
  },
  {
    "ednKey": ":episode-id",
    "keyKind": "keyword",
    "localName": "episode-id",
    "osdkProperty": "episodeId",
    "occurrences": 1
  },
  {
    "ednKey": ":image-path",
    "keyKind": "keyword",
    "localName": "image-path",
    "osdkProperty": "imagePath",
    "occurrences": 3
  },
  {
    "ednKey": ":mode",
    "keyKind": "keyword",
    "localName": "mode",
    "osdkProperty": "mode",
    "occurrences": 1
  },
  {
    "ednKey": ":motion",
    "keyKind": "keyword",
    "localName": "motion",
    "osdkProperty": "motion",
    "occurrences": 3
  },
  {
    "ednKey": ":notes",
    "keyKind": "keyword",
    "localName": "notes",
    "osdkProperty": "notes",
    "occurrences": 1
  },
  {
    "ednKey": ":publish-approved?",
    "keyKind": "keyword",
    "localName": "publish-approved?",
    "osdkProperty": "publishApproved",
    "occurrences": 1
  },
  {
    "ednKey": ":rights",
    "keyKind": "keyword",
    "localName": "rights",
    "osdkProperty": "rights",
    "occurrences": 1
  },
  {
    "ednKey": ":scenes",
    "keyKind": "keyword",
    "localName": "scenes",
    "osdkProperty": "scenes",
    "occurrences": 1
  },
  {
    "ednKey": ":seq",
    "keyKind": "keyword",
    "localName": "seq",
    "osdkProperty": "seq",
    "occurrences": 4
  },
  {
    "ednKey": ":setting",
    "keyKind": "keyword",
    "localName": "setting",
    "osdkProperty": "setting",
    "occurrences": 1
  },
  {
    "ednKey": ":shots",
    "keyKind": "keyword",
    "localName": "shots",
    "osdkProperty": "shots",
    "occurrences": 1
  },
  {
    "ednKey": ":source",
    "keyKind": "keyword",
    "localName": "source",
    "osdkProperty": "source",
    "occurrences": 1
  },
  {
    "ednKey": ":subtitle",
    "keyKind": "keyword",
    "localName": "subtitle",
    "osdkProperty": "subtitle",
    "occurrences": 3
  },
  {
    "ednKey": ":title",
    "keyKind": "keyword",
    "localName": "title",
    "osdkProperty": "title",
    "occurrences": 1
  },
  {
    "ednKey": ":voice?",
    "keyKind": "keyword",
    "localName": "voice?",
    "osdkProperty": "voice",
    "occurrences": 3
  },
  {
    "ednKey": ":work",
    "keyKind": "keyword",
    "localName": "work",
    "osdkProperty": "work",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ExamplesShijiHongGateInternalRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-dougaka::server/clj/examples/shiji-hong-gate-internal.edn#root",
      "artifactId": "cloud-itonami/app-itonami-dougaka::server/clj/examples/shiji-hong-gate-internal.edn",
      "title": "cloud-itonami/app-itonami-dougaka::server/clj/examples/shiji-hong-gate-internal.edn#root",
      "episodeId": "shiji-hong-gate-internal-motion-v2",
      "distribution": ":internal-demo-only",
      "source": "{\":work\":\"史記\",\":episode\":\":hong-gate-banquet\"}",
      "rights": "{\":mode\":\":public-domain-source-original-visualization\",\":publish-approved?\":false,\":notes\":\"Original visualization based on the classical account; no modern adaptation assets.\"}",
      "scenes": "[{\":seq\":0,\":setting\":\"A rain-bound military banquet\",\":shots\":[{\":seq\":0,\":image-path\":\"examples/assets/shiji-hong-gate-internal-v1.png\",\":duration\":3,\":motion\":\":push-in\",\":subtitle\":\"宴が始まる。\",\":voice?\":false},{\":seq\":1,\":image-path\":\"examples/assets/shiji-hong-gate-internal-v1.png\",\":duration\":3,\":motion\":\":pan-right\",\":subtitle\":\"剣舞は、合図だった。\",\":voice?\":false},{\":seq\":2,\":image-path\":\"examples/assets/shiji-hong-gate-internal-v1.png\",\":duration\":3,\":motion\":\":pull-back\",\":subtitle\":\"天下の行方は、沈黙の中に。\",\":voice?\":false}]}]"
    }
  },
  {
    "objectApiName": "ExamplesShijiHongGateInternalScenesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-dougaka::server/clj/examples/shiji-hong-gate-internal.edn#:scenes[0]",
      "artifactId": "cloud-itonami/app-itonami-dougaka::server/clj/examples/shiji-hong-gate-internal.edn",
      "title": "cloud-itonami/app-itonami-dougaka::server/clj/examples/shiji-hong-gate-internal.edn#:scenes[0]",
      "seq": 0,
      "setting": "A rain-bound military banquet",
      "shots": "[{\":seq\":0,\":image-path\":\"examples/assets/shiji-hong-gate-internal-v1.png\",\":duration\":3,\":motion\":\":push-in\",\":subtitle\":\"宴が始まる。\",\":voice?\":false},{\":seq\":1,\":image-path\":\"examples/assets/shiji-hong-gate-internal-v1.png\",\":duration\":3,\":motion\":\":pan-right\",\":subtitle\":\"剣舞は、合図だった。\",\":voice?\":false},{\":seq\":2,\":image-path\":\"examples/assets/shiji-hong-gate-internal-v1.png\",\":duration\":3,\":motion\":\":pull-back\",\":subtitle\":\"天下の行方は、沈黙の中に。\",\":voice?\":false}]"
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
          "name": "episode-id"
        },
        "shiji-hong-gate-internal-motion-v2"
      ],
      [
        {
          "$edn": "kw",
          "name": "title"
        },
        "The Banquet at Hong Gate"
      ],
      [
        {
          "$edn": "kw",
          "name": "distribution"
        },
        {
          "$edn": "kw",
          "name": "internal-demo-only"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "source"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "work"
              },
              "史記"
            ],
            [
              {
                "$edn": "kw",
                "name": "episode"
              },
              {
                "$edn": "kw",
                "name": "hong-gate-banquet"
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "rights"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "mode"
              },
              {
                "$edn": "kw",
                "name": "public-domain-source-original-visualization"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "publish-approved?"
              },
              false
            ],
            [
              {
                "$edn": "kw",
                "name": "notes"
              },
              "Original visualization based on the classical account; no modern adaptation assets."
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "scenes"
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
                    "name": "seq"
                  },
                  0
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "setting"
                  },
                  "A rain-bound military banquet"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "shots"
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
                              "name": "seq"
                            },
                            0
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "image-path"
                            },
                            "examples/assets/shiji-hong-gate-internal-v1.png"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "duration"
                            },
                            3
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "motion"
                            },
                            {
                              "$edn": "kw",
                              "name": "push-in"
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "subtitle"
                            },
                            "宴が始まる。"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "voice?"
                            },
                            false
                          ]
                        ]
                      },
                      {
                        "$edn": "map",
                        "entries": [
                          [
                            {
                              "$edn": "kw",
                              "name": "seq"
                            },
                            1
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "image-path"
                            },
                            "examples/assets/shiji-hong-gate-internal-v1.png"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "duration"
                            },
                            3
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "motion"
                            },
                            {
                              "$edn": "kw",
                              "name": "pan-right"
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "subtitle"
                            },
                            "剣舞は、合図だった。"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "voice?"
                            },
                            false
                          ]
                        ]
                      },
                      {
                        "$edn": "map",
                        "entries": [
                          [
                            {
                              "$edn": "kw",
                              "name": "seq"
                            },
                            2
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "image-path"
                            },
                            "examples/assets/shiji-hong-gate-internal-v1.png"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "duration"
                            },
                            3
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "motion"
                            },
                            {
                              "$edn": "kw",
                              "name": "pull-back"
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "subtitle"
                            },
                            "天下の行方は、沈黙の中に。"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "voice?"
                            },
                            false
                          ]
                        ]
                      }
                    ]
                  }
                ]
              ]
            }
          ]
        }
      ]
    ]
  }
] as const;
