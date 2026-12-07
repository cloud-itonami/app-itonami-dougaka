// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-dougaka :: server/clj/examples/india-ludo-live-action-internal.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-dougaka",
  "relativePath": "server/clj/examples/india-ludo-live-action-internal.edn",
  "sourceSha256": "19431e4783f925a264816e3cb32a60d9f0fa79d56ec05cd273dcf63f4e289090",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:23:45.651Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ExamplesIndiaLudoLiveActionInternalRecord",
  "ExamplesIndiaLudoLiveActionInternalScenesItem"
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
    "ednKey": ":prompt",
    "keyKind": "keyword",
    "localName": "prompt",
    "osdkProperty": "prompt",
    "occurrences": 3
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
    "occurrences": 5
  },
  {
    "ednKey": ":setting",
    "keyKind": "keyword",
    "localName": "setting",
    "osdkProperty": "setting",
    "occurrences": 2
  },
  {
    "ednKey": ":shots",
    "keyKind": "keyword",
    "localName": "shots",
    "osdkProperty": "shots",
    "occurrences": 2
  },
  {
    "ednKey": ":speaker",
    "keyKind": "keyword",
    "localName": "speaker",
    "osdkProperty": "speaker",
    "occurrences": 3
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
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ExamplesIndiaLudoLiveActionInternalRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-dougaka::server/clj/examples/india-ludo-live-action-internal.edn#root",
      "artifactId": "cloud-itonami/app-itonami-dougaka::server/clj/examples/india-ludo-live-action-internal.edn",
      "title": "cloud-itonami/app-itonami-dougaka::server/clj/examples/india-ludo-live-action-internal.edn#root",
      "episodeId": "india-ludo-live-action-internal-motion-v2",
      "distribution": ":internal-demo-only",
      "rights": "{\":mode\":\":original-homage\",\":publish-approved?\":false,\":notes\":\"No third-party logos, names, characters, music, or copied board layout.\"}",
      "scenes": "[{\":seq\":0,\":setting\":\"A fictional Indian railway terminus becomes a four-colour arena\",\":shots\":[{\":seq\":0,\":image-path\":\"examples/assets/india-ludo-live-action-internal-v1.png\",\":prompt\":\"vertical live-action establishing shot, four original commuter kingdoms at a railway arena\",\":duration\":3,\":motion\":\":push-in\",\":voice?\":false,\":subtitle\":\"LAST TRAIN. FOUR KINGDOMS.\",\":speaker\":null},{\":seq\":1,\":image-path\":\"examples/assets/india-ludo-live-action-internal-v1.png\",\":prompt\":\"four colourful auto-rickshaw-inspired game vehicles ready to race\",\":duration\":3,\":motion\":\":pan-right\",\":voice?\":false,\":subtitle\":\"ONE MOVE CHANGES EVERYTHING.\",\":speaker\":null}]},{\":seq\":1,\":setting\":\"The final square\",\":shots\":[{\":seq\":0,\":image-path\":\"examples/assets/india-ludo-live-action-internal-v1.png\",\":prompt\":\"cinematic final reveal of the four-colour arena\",\":duration\":3,\":motion\":\":pull-back\",\":voice?\":false,\":subtitle\":\"WHO GETS HOME FIRST?\",\":speaker\":null}]}]"
    }
  },
  {
    "objectApiName": "ExamplesIndiaLudoLiveActionInternalScenesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-dougaka::server/clj/examples/india-ludo-live-action-internal.edn#:scenes[0]",
      "artifactId": "cloud-itonami/app-itonami-dougaka::server/clj/examples/india-ludo-live-action-internal.edn",
      "title": "cloud-itonami/app-itonami-dougaka::server/clj/examples/india-ludo-live-action-internal.edn#:scenes[0]",
      "seq": 0,
      "setting": "A fictional Indian railway terminus becomes a four-colour arena",
      "shots": "[{\":seq\":0,\":image-path\":\"examples/assets/india-ludo-live-action-internal-v1.png\",\":prompt\":\"vertical live-action establishing shot, four original commuter kingdoms at a railway arena\",\":duration\":3,\":motion\":\":push-in\",\":voice?\":false,\":subtitle\":\"LAST TRAIN. FOUR KINGDOMS.\",\":speaker\":null},{\":seq\":1,\":image-path\":\"examples/assets/india-ludo-live-action-internal-v1.png\",\":prompt\":\"four colourful auto-rickshaw-inspired game vehicles ready to race\",\":duration\":3,\":motion\":\":pan-right\",\":voice?\":false,\":subtitle\":\"ONE MOVE CHANGES EVERYTHING.\",\":speaker\":null}]"
    }
  },
  {
    "objectApiName": "ExamplesIndiaLudoLiveActionInternalScenesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-dougaka::server/clj/examples/india-ludo-live-action-internal.edn#:scenes[1]",
      "artifactId": "cloud-itonami/app-itonami-dougaka::server/clj/examples/india-ludo-live-action-internal.edn",
      "title": "cloud-itonami/app-itonami-dougaka::server/clj/examples/india-ludo-live-action-internal.edn#:scenes[1]",
      "seq": 1,
      "setting": "The final square",
      "shots": "[{\":seq\":0,\":image-path\":\"examples/assets/india-ludo-live-action-internal-v1.png\",\":prompt\":\"cinematic final reveal of the four-colour arena\",\":duration\":3,\":motion\":\":pull-back\",\":voice?\":false,\":subtitle\":\"WHO GETS HOME FIRST?\",\":speaker\":null}]"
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
        "india-ludo-live-action-internal-motion-v2"
      ],
      [
        {
          "$edn": "kw",
          "name": "title"
        },
        "Four Kingdoms: The Last Commute"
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
                "name": "original-homage"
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
              "No third-party logos, names, characters, music, or copied board layout."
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
                  "A fictional Indian railway terminus becomes a four-colour arena"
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
                            "examples/assets/india-ludo-live-action-internal-v1.png"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "prompt"
                            },
                            "vertical live-action establishing shot, four original commuter kingdoms at a railway arena"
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
                              "name": "voice?"
                            },
                            false
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "subtitle"
                            },
                            "LAST TRAIN. FOUR KINGDOMS."
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "speaker"
                            },
                            null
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
                            "examples/assets/india-ludo-live-action-internal-v1.png"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "prompt"
                            },
                            "four colourful auto-rickshaw-inspired game vehicles ready to race"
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
                              "name": "voice?"
                            },
                            false
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "subtitle"
                            },
                            "ONE MOVE CHANGES EVERYTHING."
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "speaker"
                            },
                            null
                          ]
                        ]
                      }
                    ]
                  }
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
                    "name": "setting"
                  },
                  "The final square"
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
                            "examples/assets/india-ludo-live-action-internal-v1.png"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "prompt"
                            },
                            "cinematic final reveal of the four-colour arena"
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
                              "name": "voice?"
                            },
                            false
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "subtitle"
                            },
                            "WHO GETS HOME FIRST?"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "speaker"
                            },
                            null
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
