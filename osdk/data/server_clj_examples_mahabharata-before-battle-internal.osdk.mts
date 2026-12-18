// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-dougaka :: server/clj/examples/mahabharata-before-battle-internal.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-dougaka",
  "relativePath": "server/clj/examples/mahabharata-before-battle-internal.edn",
  "sourceSha256": "e2eb36927f794d18ae8ce839c7f7f831f848628b526827259efb3019feb069b7",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:23:45.651Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ExamplesMahabharataBeforeBattleInternalRecord",
  "ExamplesMahabharataBeforeBattleInternalScenesItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":cultural-review-required?",
    "keyKind": "keyword",
    "localName": "cultural-review-required?",
    "osdkProperty": "culturalReviewRequired",
    "occurrences": 1
  },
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
    "ednKey": ":tradition",
    "keyKind": "keyword",
    "localName": "tradition",
    "osdkProperty": "tradition",
    "occurrences": 1
  },
  {
    "ednKey": ":voice?",
    "keyKind": "keyword",
    "localName": "voice?",
    "osdkProperty": "voice",
    "occurrences": 3
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ExamplesMahabharataBeforeBattleInternalRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-dougaka::server/clj/examples/mahabharata-before-battle-internal.edn#root",
      "artifactId": "cloud-itonami/app-itonami-dougaka::server/clj/examples/mahabharata-before-battle-internal.edn",
      "title": "cloud-itonami/app-itonami-dougaka::server/clj/examples/mahabharata-before-battle-internal.edn#root",
      "episodeId": "mahabharata-before-battle-internal-motion-v2",
      "distribution": ":internal-demo-only",
      "source": "{\":tradition\":\":mahabharata\",\":episode\":\":before-kurukshetra\"}",
      "rights": "{\":mode\":\":traditional-source-original-visualization\",\":publish-approved?\":false,\":cultural-review-required?\":true,\":notes\":\"Respectful original interpretation; no modern adaptation assets or sensationalized deity imagery.\"}",
      "scenes": "[{\":seq\":0,\":setting\":\"A chariot between two waiting armies at dawn\",\":shots\":[{\":seq\":0,\":image-path\":\"examples/assets/mahabharata-before-battle-internal-v1.png\",\":duration\":3,\":motion\":\":push-in\",\":subtitle\":\"戦いの前、弓は下ろされた。\",\":voice?\":false},{\":seq\":1,\":image-path\":\"examples/assets/mahabharata-before-battle-internal-v1.png\",\":duration\":3,\":motion\":\":pan-left\",\":subtitle\":\"恐れではない。迷いだった。\",\":voice?\":false},{\":seq\":2,\":image-path\":\"examples/assets/mahabharata-before-battle-internal-v1.png\",\":duration\":3,\":motion\":\":pull-back\",\":subtitle\":\"義務とは、何か。\",\":voice?\":false}]}]"
    }
  },
  {
    "objectApiName": "ExamplesMahabharataBeforeBattleInternalScenesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-dougaka::server/clj/examples/mahabharata-before-battle-internal.edn#:scenes[0]",
      "artifactId": "cloud-itonami/app-itonami-dougaka::server/clj/examples/mahabharata-before-battle-internal.edn",
      "title": "cloud-itonami/app-itonami-dougaka::server/clj/examples/mahabharata-before-battle-internal.edn#:scenes[0]",
      "seq": 0,
      "setting": "A chariot between two waiting armies at dawn",
      "shots": "[{\":seq\":0,\":image-path\":\"examples/assets/mahabharata-before-battle-internal-v1.png\",\":duration\":3,\":motion\":\":push-in\",\":subtitle\":\"戦いの前、弓は下ろされた。\",\":voice?\":false},{\":seq\":1,\":image-path\":\"examples/assets/mahabharata-before-battle-internal-v1.png\",\":duration\":3,\":motion\":\":pan-left\",\":subtitle\":\"恐れではない。迷いだった。\",\":voice?\":false},{\":seq\":2,\":image-path\":\"examples/assets/mahabharata-before-battle-internal-v1.png\",\":duration\":3,\":motion\":\":pull-back\",\":subtitle\":\"義務とは、何か。\",\":voice?\":false}]"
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
        "mahabharata-before-battle-internal-motion-v2"
      ],
      [
        {
          "$edn": "kw",
          "name": "title"
        },
        "Before Kurukshetra"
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
                "name": "tradition"
              },
              {
                "$edn": "kw",
                "name": "mahabharata"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "episode"
              },
              {
                "$edn": "kw",
                "name": "before-kurukshetra"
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
                "name": "traditional-source-original-visualization"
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
                "name": "cultural-review-required?"
              },
              true
            ],
            [
              {
                "$edn": "kw",
                "name": "notes"
              },
              "Respectful original interpretation; no modern adaptation assets or sensationalized deity imagery."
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
                  "A chariot between two waiting armies at dawn"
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
                            "examples/assets/mahabharata-before-battle-internal-v1.png"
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
                            "戦いの前、弓は下ろされた。"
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
                            "examples/assets/mahabharata-before-battle-internal-v1.png"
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
                              "name": "pan-left"
                            }
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "subtitle"
                            },
                            "恐れではない。迷いだった。"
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
                            "examples/assets/mahabharata-before-battle-internal-v1.png"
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
                            "義務とは、何か。"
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
