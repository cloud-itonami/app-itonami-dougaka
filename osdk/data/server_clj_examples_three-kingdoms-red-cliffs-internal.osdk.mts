// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-dougaka :: server/clj/examples/three-kingdoms-red-cliffs-internal.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-dougaka",
  "relativePath": "server/clj/examples/three-kingdoms-red-cliffs-internal.edn",
  "sourceSha256": "a68bde3871707a4334cc44e032020ccec96e7dc18ead0d4370938fe59d087f08",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:23:45.651Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ExamplesThreeKingdomsRedCliffsInternalRecord",
  "ExamplesThreeKingdomsRedCliffsInternalScenesItem"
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
    "objectApiName": "ExamplesThreeKingdomsRedCliffsInternalRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-dougaka::server/clj/examples/three-kingdoms-red-cliffs-internal.edn#root",
      "artifactId": "cloud-itonami/app-itonami-dougaka::server/clj/examples/three-kingdoms-red-cliffs-internal.edn",
      "title": "cloud-itonami/app-itonami-dougaka::server/clj/examples/three-kingdoms-red-cliffs-internal.edn#root",
      "episodeId": "three-kingdoms-red-cliffs-internal-motion-v2",
      "distribution": ":internal-demo-only",
      "source": "{\":tradition\":\":three-kingdoms\",\":episode\":\":red-cliffs\"}",
      "rights": "{\":mode\":\":public-domain-source-original-visualization\",\":publish-approved?\":false,\":notes\":\"Original visualization based on classical history/literature; no modern adaptation assets.\"}",
      "scenes": "[{\":seq\":0,\":setting\":\"Yangtze fleet before battle\",\":shots\":[{\":seq\":0,\":image-path\":\"examples/assets/three-kingdoms-red-cliffs-internal-v1.png\",\":duration\":3,\":motion\":\":push-in\",\":subtitle\":\"赤壁、火計前夜。\",\":voice?\":false},{\":seq\":1,\":image-path\":\"examples/assets/three-kingdoms-red-cliffs-internal-v1.png\",\":duration\":3,\":motion\":\":pan-left\",\":subtitle\":\"艦隊は鎖で繋がれた。\",\":voice?\":false},{\":seq\":2,\":image-path\":\"examples/assets/three-kingdoms-red-cliffs-internal-v1.png\",\":duration\":3,\":motion\":\":pull-back\",\":subtitle\":\"あとは、風を待つ。\",\":voice?\":false}]}]"
    }
  },
  {
    "objectApiName": "ExamplesThreeKingdomsRedCliffsInternalScenesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-dougaka::server/clj/examples/three-kingdoms-red-cliffs-internal.edn#:scenes[0]",
      "artifactId": "cloud-itonami/app-itonami-dougaka::server/clj/examples/three-kingdoms-red-cliffs-internal.edn",
      "title": "cloud-itonami/app-itonami-dougaka::server/clj/examples/three-kingdoms-red-cliffs-internal.edn#:scenes[0]",
      "seq": 0,
      "setting": "Yangtze fleet before battle",
      "shots": "[{\":seq\":0,\":image-path\":\"examples/assets/three-kingdoms-red-cliffs-internal-v1.png\",\":duration\":3,\":motion\":\":push-in\",\":subtitle\":\"赤壁、火計前夜。\",\":voice?\":false},{\":seq\":1,\":image-path\":\"examples/assets/three-kingdoms-red-cliffs-internal-v1.png\",\":duration\":3,\":motion\":\":pan-left\",\":subtitle\":\"艦隊は鎖で繋がれた。\",\":voice?\":false},{\":seq\":2,\":image-path\":\"examples/assets/three-kingdoms-red-cliffs-internal-v1.png\",\":duration\":3,\":motion\":\":pull-back\",\":subtitle\":\"あとは、風を待つ。\",\":voice?\":false}]"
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
        "three-kingdoms-red-cliffs-internal-motion-v2"
      ],
      [
        {
          "$edn": "kw",
          "name": "title"
        },
        "Red Cliffs: Before the Wind Turns"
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
                "name": "three-kingdoms"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "episode"
              },
              {
                "$edn": "kw",
                "name": "red-cliffs"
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
              "Original visualization based on classical history/literature; no modern adaptation assets."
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
                  "Yangtze fleet before battle"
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
                            "examples/assets/three-kingdoms-red-cliffs-internal-v1.png"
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
                            "赤壁、火計前夜。"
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
                            "examples/assets/three-kingdoms-red-cliffs-internal-v1.png"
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
                            "艦隊は鎖で繋がれた。"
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
                            "examples/assets/three-kingdoms-red-cliffs-internal-v1.png"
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
                            "あとは、風を待つ。"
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
