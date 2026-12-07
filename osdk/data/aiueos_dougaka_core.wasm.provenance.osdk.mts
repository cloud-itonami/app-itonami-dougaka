// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-dougaka :: aiueos/dougaka_core.wasm.provenance.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-dougaka",
  "relativePath": "aiueos/dougaka_core.wasm.provenance.edn",
  "sourceSha256": "7ba5078c3b4abea8c439ad31ac87ee376125c64d1d235053a9f1de0077445b6c",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:23:45.651Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "AiueosDougakaCoreWasmProvenanceRecord"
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
    "ednKey": ":cid",
    "keyKind": "keyword",
    "localName": "cid",
    "osdkProperty": "cid",
    "occurrences": 20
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
    "ednKey": ":contract",
    "keyKind": "keyword",
    "localName": "contract",
    "osdkProperty": "contract",
    "occurrences": 1
  },
  {
    "ednKey": ":definitions",
    "keyKind": "keyword",
    "localName": "definitions",
    "osdkProperty": "definitions",
    "occurrences": 1
  },
  {
    "ednKey": ":dependencies",
    "keyKind": "keyword",
    "localName": "dependencies",
    "osdkProperty": "dependencies",
    "occurrences": 20
  },
  {
    "ednKey": ":desugar-contract-version",
    "keyKind": "keyword",
    "localName": "desugar-contract-version",
    "osdkProperty": "desugarContractVersion",
    "occurrences": 1
  },
  {
    "ednKey": ":effect-row",
    "keyKind": "keyword",
    "localName": "effect-row",
    "osdkProperty": "effectRow",
    "occurrences": 20
  },
  {
    "ednKey": ":entries",
    "keyKind": "keyword",
    "localName": "entries",
    "osdkProperty": "entries",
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
    "ednKey": ":order",
    "keyKind": "keyword",
    "localName": "order",
    "osdkProperty": "order",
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
    "ednKey": ":payload-version",
    "keyKind": "keyword",
    "localName": "payload-version",
    "osdkProperty": "payloadVersion",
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
    "ednKey": ":profile-version",
    "keyKind": "keyword",
    "localName": "profile-version",
    "osdkProperty": "profileVersion",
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
  },
  {
    "ednKey": "aspect-code",
    "keyKind": "string",
    "localName": "aspect-code",
    "osdkProperty": "aspectCode",
    "occurrences": 1
  },
  {
    "ednKey": "default-fps",
    "keyKind": "string",
    "localName": "default-fps",
    "osdkProperty": "defaultFps",
    "occurrences": 1
  },
  {
    "ednKey": "dims-h",
    "keyKind": "string",
    "localName": "dims-h",
    "osdkProperty": "dimsH",
    "occurrences": 1
  },
  {
    "ednKey": "dims-w",
    "keyKind": "string",
    "localName": "dims-w",
    "osdkProperty": "dimsW",
    "occurrences": 1
  },
  {
    "ednKey": "duration-ok?",
    "keyKind": "string",
    "localName": "duration-ok?",
    "osdkProperty": "durationOk",
    "occurrences": 1
  },
  {
    "ednKey": "empty-score",
    "keyKind": "string",
    "localName": "empty-score",
    "osdkProperty": "emptyScore",
    "occurrences": 1
  },
  {
    "ednKey": "landscape-h",
    "keyKind": "string",
    "localName": "landscape-h",
    "osdkProperty": "landscapeH",
    "occurrences": 1
  },
  {
    "ednKey": "landscape-w",
    "keyKind": "string",
    "localName": "landscape-w",
    "osdkProperty": "landscapeW",
    "occurrences": 1
  },
  {
    "ednKey": "main",
    "keyKind": "string",
    "localName": "main",
    "osdkProperty": "main",
    "occurrences": 1
  },
  {
    "ednKey": "max-duration-sec",
    "keyKind": "string",
    "localName": "max-duration-sec",
    "osdkProperty": "maxDurationSec",
    "occurrences": 1
  },
  {
    "ednKey": "max-scenes",
    "keyKind": "string",
    "localName": "max-scenes",
    "osdkProperty": "maxScenes",
    "occurrences": 1
  },
  {
    "ednKey": "max-shot-sec",
    "keyKind": "string",
    "localName": "max-shot-sec",
    "osdkProperty": "maxShotSec",
    "occurrences": 1
  },
  {
    "ednKey": "portrait-h",
    "keyKind": "string",
    "localName": "portrait-h",
    "osdkProperty": "portraitH",
    "occurrences": 1
  },
  {
    "ednKey": "portrait-w",
    "keyKind": "string",
    "localName": "portrait-w",
    "osdkProperty": "portraitW",
    "occurrences": 1
  },
  {
    "ednKey": "scene-count-ok?",
    "keyKind": "string",
    "localName": "scene-count-ok?",
    "osdkProperty": "sceneCountOk",
    "occurrences": 1
  },
  {
    "ednKey": "shot-ok?",
    "keyKind": "string",
    "localName": "shot-ok?",
    "osdkProperty": "shotOk",
    "occurrences": 1
  },
  {
    "ednKey": "test-aspect-dims",
    "keyKind": "string",
    "localName": "test-aspect-dims",
    "osdkProperty": "testAspectDims",
    "occurrences": 1
  },
  {
    "ednKey": "test-duration-gate",
    "keyKind": "string",
    "localName": "test-duration-gate",
    "osdkProperty": "testDurationGate",
    "occurrences": 1
  },
  {
    "ednKey": "test-scene-count-gate",
    "keyKind": "string",
    "localName": "test-scene-count-gate",
    "osdkProperty": "testSceneCountGate",
    "occurrences": 1
  },
  {
    "ednKey": "test-shot-gate",
    "keyKind": "string",
    "localName": "test-shot-gate",
    "osdkProperty": "testShotGate",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "AiueosDougakaCoreWasmProvenanceRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-dougaka::aiueos/dougaka_core.wasm.provenance.edn#root",
      "artifactId": "cloud-itonami/app-itonami-dougaka::aiueos/dougaka_core.wasm.provenance.edn",
      "title": "cloud-itonami/app-itonami-dougaka::aiueos/dougaka_core.wasm.provenance.edn#root",
      "hirSha256": "7e54838e6357e95118f1dd868824168f4da52cab4cb0f6d2ab475a512c15a2af",
      "format": ":kotoba.provenance/v1",
      "definitions": "{\":contract\":\":kotoba.definition-identity/v1\",\":payload-version\":2,\":profile-version\":6,\":desugar-contract-version\":2,\":order\":[\"main\",\"max-scenes\",\"max-duration-sec\",\"max-shot-sec\",\"portrait-w\",\"portrait-h\",\"landscape-w\",\"landscape-h\",\"default-fps\",\"aspect-code\",\"dims-w\",\"dims-h\",\"scene-count-ok?\",\"duration-ok?\",\"shot-ok?\",\"empty-score\",\"test-aspect-dims\",\"test-scene-count-gate\",\"test-duration-gate\",\"test-shot-gate\"],\":entries\":{\"test-shot-gate\":{\":cid\":\"bafyreicwicym4koawnp5khyfhlerb5bp5mlsjhv4bzro4q2sz7gst5nbi4\",\":dependencies\":[\"bafyreibdxnmzbvp3m2a665nw3qex2c3pqu74onpqhlylbjpd5fa3peecim\"],\":effect-row\":[]},\"shot-ok?\":{\":cid\":\"bafyreibdxnmzbvp3m2a665nw3qex2c3pqu74onpqhlylbjpd5fa3peecim\",\":dependencies\":[\"bafyreie7omf2anri6u3bctofxajy6w3ufalojikb4wnsds55jizx3e6bfi\"],\":effect-row\":[]},\"landscape-w\":{\":cid\":\"bafyreifr3awfe4hf3yngz2ehaxeuq4may3mh2wa6iupkhtztacdvnrki4e\",\":dependencies\":[],\":effect-row\":[]},\"landscape-h\":{\":cid\":\"bafyreieyml4jgnwk37ev5fhc2msyxfuc27xxlefqufaoibmuf2ycv35may\",\":dependencies\":[],\":effect-row\":[]},\"aspect-code\":{\":cid\":\"bafyreif5vmvbb23377ja5mvkso67p76z346vbetjfxx5eug5r4t6fwzlla\",\":dependencies\":[],\":effect-row\":[]},\"max-scenes\":{\":cid\":\"bafyreigfloavzmnookn3et4kpgtqc4ezeio7cnybffsj2ww74l53x66e34\",\":dependencies\":[],\":effect-row\":[]},\"scene-count-ok?\":{\":cid\":\"bafyreifgx44znofp4nu3gpfgkibdmk2lr3pyymr372mqb2wtx2tqjp7gnu\",\":dependencies\":[\"bafyreigfloavzmnookn3et4kpgtqc4ezeio7cnybffsj2ww74l53x66e34\"],\":effect-row\":[]},\"test-scene-count-gate\":{\":cid\":\"bafyreieotm47wb4revr7i4dvqeootcbwuhm3bqe3do7aspntsmoruuu3ha\",\":dependencies\":[\"bafyreifgx44znofp4nu3gpfgkibdmk2lr3pyymr372mqb2wtx2tqjp7gnu\"],\":effect-row\":[]},\"default-fps\":{\":cid\":\"bafyreif56i2kwjznkxpmqw5xu6abw7fcqmurhzflzkqe2cqzvtaenwacxq\",\":dependencies\":[],\":effect-row\":[]},\"test-duration-gate\":{\":cid\":\"bafyreigw3h7qbgw3jz3xgcvcxoxpamocr4ps5vlmlztolprl5wveupqefq\",\":dependencies\":[\"bafyreigovnwixyyh5en64idqc4e2itaaefwbl3tfqjezrxje6lrbykhe6y\"],\":effect-row\":[]},\"main\":{\":cid\":\"bafyreiaqe5trmun6kpq7jvwl6gwnzny4pbc42vas5yv7pfwpnhucas3ne4\",\":dependencies\":[],\":effect-row\":[]},\"empty-score\":{\":cid\":\"bafyreiekrj5dp5owi7k5enjri6qahu2kjdk7r777wy64fpklu4e3vsvq7q\",\":dependencies\":[],\":effect-row\":[]},\"portrait-h\":{\":cid\":\"bafyreifr3awfe4hf3yngz2ehaxeuq4may3mh2wa6iupkhtztacdvnrki4e\",\":dependencies\":[],\":effect-row\":[]},\"portrait-w\":{\":cid\":\"bafyreieyml4jgnwk37ev5fhc2msyxfuc27xxlefqufaoibmuf2ycv35may\",\":dependencies\":[],\":effect-row\":[]},\"max-shot-sec\":{\":cid\":\"bafyreie7omf2anri6u3bctofxajy6w3ufalojikb4wnsds55jizx3e6bfi\",\":dependencies\":[],\":effect-row\":[]},\"max-duration-sec\":{\":cid\":\"bafyreigmima6nwq3y5orr4lxlqjdaencfm5gb7gqfebuqi2cjgfnanq6dq\",\":dependencies\":[],\":effect-row\":[]},\"dims-w\":{\":cid\":\"bafyreibrn7zxahmytjw4rdi4gfdxjroqrif63b73aayhdypmd4e7moff5i\",\":dependencies\":[\"bafyreieyml4jgnwk37ev5fhc2msyxfuc27xxlefqufaoibmuf2ycv35may\",\"bafyreifr3awfe4hf3yngz2ehaxeuq4may3mh2wa6iupkhtztacdvnrki4e\"],\":effect-row\":[]},\"dims-h\":{\":cid\":\"bafyreiec3kp5idvplkhp3fn4xi2lp6p2kzh26tz2nfcy6ny3ojplfsucie\",\":dependencies\":[\"bafyreifr3awfe4hf3yngz2ehaxeuq4may3mh2wa6iupkhtztacdvnrki4e\",\"bafyreieyml4jgnwk37ev5fhc2msyxfuc27xxlefqufaoibmuf2ycv35may\"],\":effect-row\":[]},\"test-aspect-dims\":{\":cid\":\"bafyreicghuckfeofxjxjz6qsvmf5losvewvzavqwrzkqamt5ceobhel4xm\",\":dependencies\":[\"bafyreif5vmvbb23377ja5mvkso67p76z346vbetjfxx5eug5r4t6fwzlla\",\"bafyreibrn7zxahmytjw4rdi4gfdxjroqrif63b73aayhdypmd4e7moff5i\",\"bafyreiec3kp5idvplkhp3fn4xi2lp6p2kzh26tz2nfcy6ny3ojplfsucie\"],\":effect-row\":[]},\"duration-ok?\":{\":cid\":\"bafyreigovnwixyyh5en64idqc4e2itaaefwbl3tfqjezrxje6lrbykhe6y\",\":dependencies\":[\"bafyreigmima6nwq3y5orr4lxlqjdaencfm5gb7gqfebuqi2cjgfnanq6dq\"],\":effect-row\":[]}}}",
      "compatibilitySha256": "cb48afbb3a8ed8ad87d0513540f6be36ecdcd8e61405052bff4c87d0739f07be",
      "targetProfileSha256": "7f1f88fa28702ff3f4f34da0e6db6de050697af0bd3e56cb0b0f7238f4f130a3",
      "policySha256": "44136fa355b3678a1146ad16f7e8649e94fb4fc21fe77e8310c060f61caaff8a",
      "buildMetadataSha256": "44136fa355b3678a1146ad16f7e8649e94fb4fc21fe77e8310c060f61caaff8a",
      "sourceSha256": "be5bd95e421165ca656ace61d739dbbe691ef769bfd97a6c61a49be4214948e2",
      "builder": ":kotoba-compiler/v1",
      "language": ":kotoba.language/safe-v1",
      "compiler": "kotoba-compiler/1",
      "kirSha256": "afe7e9971dc119413d6714e57b122a8aab07847ccb7b07d6a81fd4290c87e6b1",
      "outputs": "{\":primary\":{\":format\":\":wasm\",\":sha256\":\"01302281fdd982704b0cc2b73b548e1d9c28fd0e8d7da16da5df5422d14a9aa0\",\":size\":1567}}",
      "sha256": "caa94e87f8333c7afeb6a5630b05bce10c7c029daf68f1ab616bcb5cd58fc05f",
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
        "7e54838e6357e95118f1dd868824168f4da52cab4cb0f6d2ab475a512c15a2af"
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
          "name": "definitions"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "contract"
              },
              {
                "$edn": "kw",
                "ns": "kotoba.definition-identity",
                "name": "v1"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "payload-version"
              },
              2
            ],
            [
              {
                "$edn": "kw",
                "name": "profile-version"
              },
              6
            ],
            [
              {
                "$edn": "kw",
                "name": "desugar-contract-version"
              },
              2
            ],
            [
              {
                "$edn": "kw",
                "name": "order"
              },
              {
                "$edn": "vec",
                "items": [
                  "main",
                  "max-scenes",
                  "max-duration-sec",
                  "max-shot-sec",
                  "portrait-w",
                  "portrait-h",
                  "landscape-w",
                  "landscape-h",
                  "default-fps",
                  "aspect-code",
                  "dims-w",
                  "dims-h",
                  "scene-count-ok?",
                  "duration-ok?",
                  "shot-ok?",
                  "empty-score",
                  "test-aspect-dims",
                  "test-scene-count-gate",
                  "test-duration-gate",
                  "test-shot-gate"
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "entries"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    "test-shot-gate",
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          {
                            "$edn": "kw",
                            "name": "cid"
                          },
                          "bafyreicwicym4koawnp5khyfhlerb5bp5mlsjhv4bzro4q2sz7gst5nbi4"
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "dependencies"
                          },
                          {
                            "$edn": "vec",
                            "items": [
                              "bafyreibdxnmzbvp3m2a665nw3qex2c3pqu74onpqhlylbjpd5fa3peecim"
                            ]
                          }
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "effect-row"
                          },
                          {
                            "$edn": "set",
                            "items": []
                          }
                        ]
                      ]
                    }
                  ],
                  [
                    "shot-ok?",
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          {
                            "$edn": "kw",
                            "name": "cid"
                          },
                          "bafyreibdxnmzbvp3m2a665nw3qex2c3pqu74onpqhlylbjpd5fa3peecim"
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "dependencies"
                          },
                          {
                            "$edn": "vec",
                            "items": [
                              "bafyreie7omf2anri6u3bctofxajy6w3ufalojikb4wnsds55jizx3e6bfi"
                            ]
                          }
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "effect-row"
                          },
                          {
                            "$edn": "set",
                            "items": []
                          }
                        ]
                      ]
                    }
                  ],
                  [
                    "landscape-w",
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          {
                            "$edn": "kw",
                            "name": "cid"
                          },
                          "bafyreifr3awfe4hf3yngz2ehaxeuq4may3mh2wa6iupkhtztacdvnrki4e"
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "dependencies"
                          },
                          {
                            "$edn": "vec",
                            "items": []
                          }
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "effect-row"
                          },
                          {
                            "$edn": "set",
                            "items": []
                          }
                        ]
                      ]
                    }
                  ],
                  [
                    "landscape-h",
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          {
                            "$edn": "kw",
                            "name": "cid"
                          },
                          "bafyreieyml4jgnwk37ev5fhc2msyxfuc27xxlefqufaoibmuf2ycv35may"
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "dependencies"
                          },
                          {
                            "$edn": "vec",
                            "items": []
                          }
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "effect-row"
                          },
                          {
                            "$edn": "set",
                            "items": []
                          }
                        ]
                      ]
                    }
                  ],
                  [
                    "aspect-code",
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          {
                            "$edn": "kw",
                            "name": "cid"
                          },
                          "bafyreif5vmvbb23377ja5mvkso67p76z346vbetjfxx5eug5r4t6fwzlla"
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "dependencies"
                          },
                          {
                            "$edn": "vec",
                            "items": []
                          }
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "effect-row"
                          },
                          {
                            "$edn": "set",
                            "items": []
                          }
                        ]
                      ]
                    }
                  ],
                  [
                    "max-scenes",
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          {
                            "$edn": "kw",
                            "name": "cid"
                          },
                          "bafyreigfloavzmnookn3et4kpgtqc4ezeio7cnybffsj2ww74l53x66e34"
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "dependencies"
                          },
                          {
                            "$edn": "vec",
                            "items": []
                          }
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "effect-row"
                          },
                          {
                            "$edn": "set",
                            "items": []
                          }
                        ]
                      ]
                    }
                  ],
                  [
                    "scene-count-ok?",
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          {
                            "$edn": "kw",
                            "name": "cid"
                          },
                          "bafyreifgx44znofp4nu3gpfgkibdmk2lr3pyymr372mqb2wtx2tqjp7gnu"
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "dependencies"
                          },
                          {
                            "$edn": "vec",
                            "items": [
                              "bafyreigfloavzmnookn3et4kpgtqc4ezeio7cnybffsj2ww74l53x66e34"
                            ]
                          }
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "effect-row"
                          },
                          {
                            "$edn": "set",
                            "items": []
                          }
                        ]
                      ]
                    }
                  ],
                  [
                    "test-scene-count-gate",
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          {
                            "$edn": "kw",
                            "name": "cid"
                          },
                          "bafyreieotm47wb4revr7i4dvqeootcbwuhm3bqe3do7aspntsmoruuu3ha"
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "dependencies"
                          },
                          {
                            "$edn": "vec",
                            "items": [
                              "bafyreifgx44znofp4nu3gpfgkibdmk2lr3pyymr372mqb2wtx2tqjp7gnu"
                            ]
                          }
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "effect-row"
                          },
                          {
                            "$edn": "set",
                            "items": []
                          }
                        ]
                      ]
                    }
                  ],
                  [
                    "default-fps",
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          {
                            "$edn": "kw",
                            "name": "cid"
                          },
                          "bafyreif56i2kwjznkxpmqw5xu6abw7fcqmurhzflzkqe2cqzvtaenwacxq"
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "dependencies"
                          },
                          {
                            "$edn": "vec",
                            "items": []
                          }
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "effect-row"
                          },
                          {
                            "$edn": "set",
                            "items": []
                          }
                        ]
                      ]
                    }
                  ],
                  [
                    "test-duration-gate",
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          {
                            "$edn": "kw",
                            "name": "cid"
                          },
                          "bafyreigw3h7qbgw3jz3xgcvcxoxpamocr4ps5vlmlztolprl5wveupqefq"
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "dependencies"
                          },
                          {
                            "$edn": "vec",
                            "items": [
                              "bafyreigovnwixyyh5en64idqc4e2itaaefwbl3tfqjezrxje6lrbykhe6y"
                            ]
                          }
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "effect-row"
                          },
                          {
                            "$edn": "set",
                            "items": []
                          }
                        ]
                      ]
                    }
                  ],
                  [
                    "main",
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          {
                            "$edn": "kw",
                            "name": "cid"
                          },
                          "bafyreiaqe5trmun6kpq7jvwl6gwnzny4pbc42vas5yv7pfwpnhucas3ne4"
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "dependencies"
                          },
                          {
                            "$edn": "vec",
                            "items": []
                          }
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "effect-row"
                          },
                          {
                            "$edn": "set",
                            "items": []
                          }
                        ]
                      ]
                    }
                  ],
                  [
                    "empty-score",
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          {
                            "$edn": "kw",
                            "name": "cid"
                          },
                          "bafyreiekrj5dp5owi7k5enjri6qahu2kjdk7r777wy64fpklu4e3vsvq7q"
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "dependencies"
                          },
                          {
                            "$edn": "vec",
                            "items": []
                          }
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "effect-row"
                          },
                          {
                            "$edn": "set",
                            "items": []
                          }
                        ]
                      ]
                    }
                  ],
                  [
                    "portrait-h",
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          {
                            "$edn": "kw",
                            "name": "cid"
                          },
                          "bafyreifr3awfe4hf3yngz2ehaxeuq4may3mh2wa6iupkhtztacdvnrki4e"
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "dependencies"
                          },
                          {
                            "$edn": "vec",
                            "items": []
                          }
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "effect-row"
                          },
                          {
                            "$edn": "set",
                            "items": []
                          }
                        ]
                      ]
                    }
                  ],
                  [
                    "portrait-w",
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          {
                            "$edn": "kw",
                            "name": "cid"
                          },
                          "bafyreieyml4jgnwk37ev5fhc2msyxfuc27xxlefqufaoibmuf2ycv35may"
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "dependencies"
                          },
                          {
                            "$edn": "vec",
                            "items": []
                          }
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "effect-row"
                          },
                          {
                            "$edn": "set",
                            "items": []
                          }
                        ]
                      ]
                    }
                  ],
                  [
                    "max-shot-sec",
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          {
                            "$edn": "kw",
                            "name": "cid"
                          },
                          "bafyreie7omf2anri6u3bctofxajy6w3ufalojikb4wnsds55jizx3e6bfi"
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "dependencies"
                          },
                          {
                            "$edn": "vec",
                            "items": []
                          }
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "effect-row"
                          },
                          {
                            "$edn": "set",
                            "items": []
                          }
                        ]
                      ]
                    }
                  ],
                  [
                    "max-duration-sec",
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          {
                            "$edn": "kw",
                            "name": "cid"
                          },
                          "bafyreigmima6nwq3y5orr4lxlqjdaencfm5gb7gqfebuqi2cjgfnanq6dq"
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "dependencies"
                          },
                          {
                            "$edn": "vec",
                            "items": []
                          }
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "effect-row"
                          },
                          {
                            "$edn": "set",
                            "items": []
                          }
                        ]
                      ]
                    }
                  ],
                  [
                    "dims-w",
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          {
                            "$edn": "kw",
                            "name": "cid"
                          },
                          "bafyreibrn7zxahmytjw4rdi4gfdxjroqrif63b73aayhdypmd4e7moff5i"
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "dependencies"
                          },
                          {
                            "$edn": "vec",
                            "items": [
                              "bafyreieyml4jgnwk37ev5fhc2msyxfuc27xxlefqufaoibmuf2ycv35may",
                              "bafyreifr3awfe4hf3yngz2ehaxeuq4may3mh2wa6iupkhtztacdvnrki4e"
                            ]
                          }
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "effect-row"
                          },
                          {
                            "$edn": "set",
                            "items": []
                          }
                        ]
                      ]
                    }
                  ],
                  [
                    "dims-h",
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          {
                            "$edn": "kw",
                            "name": "cid"
                          },
                          "bafyreiec3kp5idvplkhp3fn4xi2lp6p2kzh26tz2nfcy6ny3ojplfsucie"
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "dependencies"
                          },
                          {
                            "$edn": "vec",
                            "items": [
                              "bafyreifr3awfe4hf3yngz2ehaxeuq4may3mh2wa6iupkhtztacdvnrki4e",
                              "bafyreieyml4jgnwk37ev5fhc2msyxfuc27xxlefqufaoibmuf2ycv35may"
                            ]
                          }
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "effect-row"
                          },
                          {
                            "$edn": "set",
                            "items": []
                          }
                        ]
                      ]
                    }
                  ],
                  [
                    "test-aspect-dims",
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          {
                            "$edn": "kw",
                            "name": "cid"
                          },
                          "bafyreicghuckfeofxjxjz6qsvmf5losvewvzavqwrzkqamt5ceobhel4xm"
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "dependencies"
                          },
                          {
                            "$edn": "vec",
                            "items": [
                              "bafyreif5vmvbb23377ja5mvkso67p76z346vbetjfxx5eug5r4t6fwzlla",
                              "bafyreibrn7zxahmytjw4rdi4gfdxjroqrif63b73aayhdypmd4e7moff5i",
                              "bafyreiec3kp5idvplkhp3fn4xi2lp6p2kzh26tz2nfcy6ny3ojplfsucie"
                            ]
                          }
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "effect-row"
                          },
                          {
                            "$edn": "set",
                            "items": []
                          }
                        ]
                      ]
                    }
                  ],
                  [
                    "duration-ok?",
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          {
                            "$edn": "kw",
                            "name": "cid"
                          },
                          "bafyreigovnwixyyh5en64idqc4e2itaaefwbl3tfqjezrxje6lrbykhe6y"
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "dependencies"
                          },
                          {
                            "$edn": "vec",
                            "items": [
                              "bafyreigmima6nwq3y5orr4lxlqjdaencfm5gb7gqfebuqi2cjgfnanq6dq"
                            ]
                          }
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "effect-row"
                          },
                          {
                            "$edn": "set",
                            "items": []
                          }
                        ]
                      ]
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
          "name": "compatibility-sha256"
        },
        "cb48afbb3a8ed8ad87d0513540f6be36ecdcd8e61405052bff4c87d0739f07be"
      ],
      [
        {
          "$edn": "kw",
          "name": "target-profile-sha256"
        },
        "7f1f88fa28702ff3f4f34da0e6db6de050697af0bd3e56cb0b0f7238f4f130a3"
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
        "be5bd95e421165ca656ace61d739dbbe691ef769bfd97a6c61a49be4214948e2"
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
        "afe7e9971dc119413d6714e57b122a8aab07847ccb7b07d6a81fd4290c87e6b1"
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
        "caa94e87f8333c7afeb6a5630b05bce10c7c029daf68f1ab616bcb5cd58fc05f"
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
