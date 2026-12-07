// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-dougaka :: site/site.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-dougaka",
  "relativePath": "site/site.edn",
  "sourceSha256": "2b367a0d40dde9551b640519b453b55e0c79ea93c088b2e98702dd90014b3d1a",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:23:45.651Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "SiteSiteRecord",
  "SiteSiteModulesItem",
  "SiteSiteExternalItem",
  "SiteSiteSourcesItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":client-runtime",
    "keyKind": "keyword",
    "localName": "client-runtime",
    "osdkProperty": "clientRuntime",
    "occurrences": 1
  },
  {
    "ednKey": ":description",
    "keyKind": "keyword",
    "localName": "description",
    "osdkProperty": "description",
    "occurrences": 1
  },
  {
    "ednKey": ":external",
    "keyKind": "keyword",
    "localName": "external",
    "osdkProperty": "external",
    "occurrences": 1
  },
  {
    "ednKey": ":files",
    "keyKind": "keyword",
    "localName": "files",
    "osdkProperty": "files",
    "occurrences": 1
  },
  {
    "ednKey": ":fn",
    "keyKind": "keyword",
    "localName": "fn",
    "osdkProperty": "fn",
    "occurrences": 1
  },
  {
    "ednKey": ":from",
    "keyKind": "keyword",
    "localName": "from",
    "osdkProperty": "from",
    "occurrences": 16
  },
  {
    "ednKey": ":modules",
    "keyKind": "keyword",
    "localName": "modules",
    "osdkProperty": "modules",
    "occurrences": 1
  },
  {
    "ednKey": ":ns",
    "keyKind": "keyword",
    "localName": "ns",
    "osdkProperty": "ns",
    "occurrences": 1
  },
  {
    "ednKey": ":page",
    "keyKind": "keyword",
    "localName": "page",
    "osdkProperty": "page",
    "occurrences": 1
  },
  {
    "ednKey": ":repo",
    "keyKind": "keyword",
    "localName": "repo",
    "osdkProperty": "repo",
    "occurrences": 2
  },
  {
    "ednKey": ":sha",
    "keyKind": "keyword",
    "localName": "sha",
    "osdkProperty": "sha",
    "occurrences": 2
  },
  {
    "ednKey": ":sha256",
    "keyKind": "keyword",
    "localName": "sha256",
    "osdkProperty": "sha256",
    "occurrences": 2
  },
  {
    "ednKey": ":sources",
    "keyKind": "keyword",
    "localName": "sources",
    "osdkProperty": "sources",
    "occurrences": 1
  },
  {
    "ednKey": ":title",
    "keyKind": "keyword",
    "localName": "title",
    "osdkProperty": "title",
    "occurrences": 1
  },
  {
    "ednKey": ":to",
    "keyKind": "keyword",
    "localName": "to",
    "osdkProperty": "to",
    "occurrences": 16
  },
  {
    "ednKey": ":vendor",
    "keyKind": "keyword",
    "localName": "vendor",
    "osdkProperty": "vendor",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "SiteSiteRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-dougaka::site/site.edn#root",
      "artifactId": "cloud-itonami/app-itonami-dougaka::site/site.edn",
      "title": "cloud-itonami/app-itonami-dougaka::site/site.edn#root",
      "description": "Itonami のモデル基盤で画像・動画・音声を制作。ブラウザから Murakumo に直接接続し、各操作前に同意を確認する。timeline の ffmpeg 計画もブラウザ内で作れる。",
      "page": "{\":ns\":\"dougaka.page\",\":fn\":\"document\"}",
      "vendor": "[\"react.production.min.js\",\"react-dom.production.min.js\",\"scittle.js\",\"scittle.reagent.js\",\"scittle.re-frame.js\"]",
      "clientRuntime": "{\":repo\":\"kotoba-lang/wasm-webcomponent\",\":sha\":\"e00ae75e1c589f76b4f53a88a5e3256c98c9e162\",\":files\":[{\":from\":\"src/kotoba-client-runtime.js\",\":to\":\"kotoba-client-runtime.js\",\":sha256\":\"7f760128c3a58098123c31ec3dd34b9c871932e3933f2c952facc4ab0e647212\"},{\":from\":\"src/kotoba-client-consent.css\",\":to\":\"kotoba-client-consent.css\",\":sha256\":\"eb1caab0619c5ca4428df637ae140bc3774582fa3f0b95a44bbd39b27b6b9086\"}]}",
      "modules": "[{\":from\":\"app-descriptor.json\",\":to\":\"app-descriptor.json\"},{\":from\":\"site/studio-contract.js\",\":to\":\"studio-contract.js\"},{\":from\":\"site/studio-i18n.js\",\":to\":\"studio-i18n.js\"},{\":from\":\"site/studio-core.js\",\":to\":\"studio-core.js\"},{\":from\":\"site/studio-local.js\",\":to\":\"studio-local.js\"},{\":from\":\"site/studio-consent.js\",\":to\":\"studio-consent.js\"},{\":from\":\"site/studio-host.js\",\":to\":\"studio-host.js\"},{\":from\":\"site/studio.css\",\":to\":\"studio.css\"}]",
      "external": "[{\":repo\":\"kotoba-lang/text\",\":sha\":\"bc551a3ecc68e551ba1dd2fcb22d5f1b8dd7805d\",\":from\":\"src/kotoba/lang/text.cljk\",\":to\":\"kotoba/lang/text.cljs\"}]",
      "sources": "[{\":from\":\"src/dougaka/core.cljc\",\":to\":\"dougaka/core.cljs\"},{\":from\":\"src/dougaka/ingest.cljc\",\":to\":\"dougaka/ingest.cljs\"},{\":from\":\"src/dougaka/export.cljc\",\":to\":\"dougaka/export.cljs\"},{\":from\":\"src/dougaka/view.cljc\",\":to\":\"dougaka/view.cljs\"},{\":from\":\"site/app.cljc\",\":to\":\"app.cljs\"}]"
    }
  },
  {
    "objectApiName": "SiteSiteModulesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-dougaka::site/site.edn#:modules[0]",
      "artifactId": "cloud-itonami/app-itonami-dougaka::site/site.edn",
      "title": "cloud-itonami/app-itonami-dougaka::site/site.edn#:modules[0]",
      "from": "app-descriptor.json",
      "to": "app-descriptor.json"
    }
  },
  {
    "objectApiName": "SiteSiteModulesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-dougaka::site/site.edn#:modules[1]",
      "artifactId": "cloud-itonami/app-itonami-dougaka::site/site.edn",
      "title": "cloud-itonami/app-itonami-dougaka::site/site.edn#:modules[1]",
      "from": "site/studio-contract.js",
      "to": "studio-contract.js"
    }
  },
  {
    "objectApiName": "SiteSiteModulesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-dougaka::site/site.edn#:modules[2]",
      "artifactId": "cloud-itonami/app-itonami-dougaka::site/site.edn",
      "title": "cloud-itonami/app-itonami-dougaka::site/site.edn#:modules[2]",
      "from": "site/studio-i18n.js",
      "to": "studio-i18n.js"
    }
  },
  {
    "objectApiName": "SiteSiteModulesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-dougaka::site/site.edn#:modules[3]",
      "artifactId": "cloud-itonami/app-itonami-dougaka::site/site.edn",
      "title": "cloud-itonami/app-itonami-dougaka::site/site.edn#:modules[3]",
      "from": "site/studio-core.js",
      "to": "studio-core.js"
    }
  },
  {
    "objectApiName": "SiteSiteModulesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-dougaka::site/site.edn#:modules[4]",
      "artifactId": "cloud-itonami/app-itonami-dougaka::site/site.edn",
      "title": "cloud-itonami/app-itonami-dougaka::site/site.edn#:modules[4]",
      "from": "site/studio-local.js",
      "to": "studio-local.js"
    }
  },
  {
    "objectApiName": "SiteSiteModulesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-dougaka::site/site.edn#:modules[5]",
      "artifactId": "cloud-itonami/app-itonami-dougaka::site/site.edn",
      "title": "cloud-itonami/app-itonami-dougaka::site/site.edn#:modules[5]",
      "from": "site/studio-consent.js",
      "to": "studio-consent.js"
    }
  },
  {
    "objectApiName": "SiteSiteModulesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-dougaka::site/site.edn#:modules[6]",
      "artifactId": "cloud-itonami/app-itonami-dougaka::site/site.edn",
      "title": "cloud-itonami/app-itonami-dougaka::site/site.edn#:modules[6]",
      "from": "site/studio-host.js",
      "to": "studio-host.js"
    }
  },
  {
    "objectApiName": "SiteSiteModulesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-dougaka::site/site.edn#:modules[7]",
      "artifactId": "cloud-itonami/app-itonami-dougaka::site/site.edn",
      "title": "cloud-itonami/app-itonami-dougaka::site/site.edn#:modules[7]",
      "from": "site/studio.css",
      "to": "studio.css"
    }
  },
  {
    "objectApiName": "SiteSiteExternalItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-dougaka::site/site.edn#:external[0]",
      "artifactId": "cloud-itonami/app-itonami-dougaka::site/site.edn",
      "title": "cloud-itonami/app-itonami-dougaka::site/site.edn#:external[0]",
      "repo": "kotoba-lang/text",
      "sha": "bc551a3ecc68e551ba1dd2fcb22d5f1b8dd7805d",
      "from": "src/kotoba/lang/text.cljk",
      "to": "kotoba/lang/text.cljs"
    }
  },
  {
    "objectApiName": "SiteSiteSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-dougaka::site/site.edn#:sources[0]",
      "artifactId": "cloud-itonami/app-itonami-dougaka::site/site.edn",
      "title": "cloud-itonami/app-itonami-dougaka::site/site.edn#:sources[0]",
      "from": "src/dougaka/core.cljc",
      "to": "dougaka/core.cljs"
    }
  },
  {
    "objectApiName": "SiteSiteSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-dougaka::site/site.edn#:sources[1]",
      "artifactId": "cloud-itonami/app-itonami-dougaka::site/site.edn",
      "title": "cloud-itonami/app-itonami-dougaka::site/site.edn#:sources[1]",
      "from": "src/dougaka/ingest.cljc",
      "to": "dougaka/ingest.cljs"
    }
  },
  {
    "objectApiName": "SiteSiteSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-dougaka::site/site.edn#:sources[2]",
      "artifactId": "cloud-itonami/app-itonami-dougaka::site/site.edn",
      "title": "cloud-itonami/app-itonami-dougaka::site/site.edn#:sources[2]",
      "from": "src/dougaka/export.cljc",
      "to": "dougaka/export.cljs"
    }
  },
  {
    "objectApiName": "SiteSiteSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-dougaka::site/site.edn#:sources[3]",
      "artifactId": "cloud-itonami/app-itonami-dougaka::site/site.edn",
      "title": "cloud-itonami/app-itonami-dougaka::site/site.edn#:sources[3]",
      "from": "src/dougaka/view.cljc",
      "to": "dougaka/view.cljs"
    }
  },
  {
    "objectApiName": "SiteSiteSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-dougaka::site/site.edn#:sources[4]",
      "artifactId": "cloud-itonami/app-itonami-dougaka::site/site.edn",
      "title": "cloud-itonami/app-itonami-dougaka::site/site.edn#:sources[4]",
      "from": "site/app.cljc",
      "to": "app.cljs"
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
          "name": "title"
        },
        "dougaka Studio — Itonami メディア制作"
      ],
      [
        {
          "$edn": "kw",
          "name": "description"
        },
        "Itonami のモデル基盤で画像・動画・音声を制作。ブラウザから Murakumo に直接接続し、各操作前に同意を確認する。timeline の ffmpeg 計画もブラウザ内で作れる。"
      ],
      [
        {
          "$edn": "kw",
          "name": "page"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "ns"
              },
              {
                "$edn": "sym",
                "name": "dougaka.page"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "fn"
              },
              {
                "$edn": "sym",
                "name": "document"
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "vendor"
        },
        {
          "$edn": "vec",
          "items": [
            "react.production.min.js",
            "react-dom.production.min.js",
            "scittle.js",
            "scittle.reagent.js",
            "scittle.re-frame.js"
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "client-runtime"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "repo"
              },
              "kotoba-lang/wasm-webcomponent"
            ],
            [
              {
                "$edn": "kw",
                "name": "sha"
              },
              "e00ae75e1c589f76b4f53a88a5e3256c98c9e162"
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
                          "name": "from"
                        },
                        "src/kotoba-client-runtime.js"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "to"
                        },
                        "kotoba-client-runtime.js"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "sha256"
                        },
                        "7f760128c3a58098123c31ec3dd34b9c871932e3933f2c952facc4ab0e647212"
                      ]
                    ]
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "from"
                        },
                        "src/kotoba-client-consent.css"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "to"
                        },
                        "kotoba-client-consent.css"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "sha256"
                        },
                        "eb1caab0619c5ca4428df637ae140bc3774582fa3f0b95a44bbd39b27b6b9086"
                      ]
                    ]
                  }
                ]
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "modules"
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
                    "name": "from"
                  },
                  "app-descriptor.json"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "to"
                  },
                  "app-descriptor.json"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "from"
                  },
                  "site/studio-contract.js"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "to"
                  },
                  "studio-contract.js"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "from"
                  },
                  "site/studio-i18n.js"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "to"
                  },
                  "studio-i18n.js"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "from"
                  },
                  "site/studio-core.js"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "to"
                  },
                  "studio-core.js"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "from"
                  },
                  "site/studio-local.js"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "to"
                  },
                  "studio-local.js"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "from"
                  },
                  "site/studio-consent.js"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "to"
                  },
                  "studio-consent.js"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "from"
                  },
                  "site/studio-host.js"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "to"
                  },
                  "studio-host.js"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "from"
                  },
                  "site/studio.css"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "to"
                  },
                  "studio.css"
                ]
              ]
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "external"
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
                    "name": "repo"
                  },
                  "kotoba-lang/text"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha"
                  },
                  "bc551a3ecc68e551ba1dd2fcb22d5f1b8dd7805d"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "from"
                  },
                  "src/kotoba/lang/text.cljk"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "to"
                  },
                  "kotoba/lang/text.cljs"
                ]
              ]
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "sources"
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
                    "name": "from"
                  },
                  "src/dougaka/core.cljc"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "to"
                  },
                  "dougaka/core.cljs"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "from"
                  },
                  "src/dougaka/ingest.cljc"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "to"
                  },
                  "dougaka/ingest.cljs"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "from"
                  },
                  "src/dougaka/export.cljc"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "to"
                  },
                  "dougaka/export.cljs"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "from"
                  },
                  "src/dougaka/view.cljc"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "to"
                  },
                  "dougaka/view.cljs"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "from"
                  },
                  "site/app.cljc"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "to"
                  },
                  "app.cljs"
                ]
              ]
            }
          ]
        }
      ]
    ]
  }
] as const;
