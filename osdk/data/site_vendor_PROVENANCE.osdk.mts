// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-dougaka :: site/vendor/PROVENANCE.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-dougaka",
  "relativePath": "site/vendor/PROVENANCE.edn",
  "sourceSha256": "bacfcd7e1c1f34073d85b673cb892bf34d3cad57cccf259489ff0bd15b2d7347",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:23:45.651Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "VendorProvenanceRecord",
  "VendorProvenancePackagesItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":as",
    "keyKind": "keyword",
    "localName": "as",
    "osdkProperty": "as",
    "occurrences": 5
  },
  {
    "ednKey": ":files",
    "keyKind": "keyword",
    "localName": "files",
    "osdkProperty": "files",
    "occurrences": 3
  },
  {
    "ednKey": ":format",
    "keyKind": "keyword",
    "localName": "format",
    "osdkProperty": "format",
    "occurrences": 1
  },
  {
    "ednKey": ":integrity",
    "keyKind": "keyword",
    "localName": "integrity",
    "osdkProperty": "integrity",
    "occurrences": 3
  },
  {
    "ednKey": ":license",
    "keyKind": "keyword",
    "localName": "license",
    "osdkProperty": "license",
    "occurrences": 3
  },
  {
    "ednKey": ":license-file",
    "keyKind": "keyword",
    "localName": "license-file",
    "osdkProperty": "licenseFile",
    "occurrences": 3
  },
  {
    "ednKey": ":npm",
    "keyKind": "keyword",
    "localName": "npm",
    "osdkProperty": "npm",
    "occurrences": 3
  },
  {
    "ednKey": ":packages",
    "keyKind": "keyword",
    "localName": "packages",
    "osdkProperty": "packages",
    "occurrences": 1
  },
  {
    "ednKey": ":path",
    "keyKind": "keyword",
    "localName": "path",
    "osdkProperty": "path",
    "occurrences": 5
  },
  {
    "ednKey": ":published",
    "keyKind": "keyword",
    "localName": "published",
    "osdkProperty": "published",
    "occurrences": 1
  },
  {
    "ednKey": ":retrieved",
    "keyKind": "keyword",
    "localName": "retrieved",
    "osdkProperty": "retrieved",
    "occurrences": 1
  },
  {
    "ednKey": ":sha256",
    "keyKind": "keyword",
    "localName": "sha256",
    "osdkProperty": "sha256",
    "occurrences": 5
  },
  {
    "ednKey": ":version",
    "keyKind": "keyword",
    "localName": "version",
    "osdkProperty": "version",
    "occurrences": 3
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "VendorProvenanceRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-dougaka::site/vendor/PROVENANCE.edn#root",
      "artifactId": "cloud-itonami/app-itonami-dougaka::site/vendor/PROVENANCE.edn",
      "title": "cloud-itonami/app-itonami-dougaka::site/vendor/PROVENANCE.edn#root",
      "format": ":itonami.vendor-provenance/v1",
      "retrieved": "2026-10-22",
      "packages": "[{\":npm\":\"scittle\",\":version\":\"0.8.33\",\":published\":\"2026-08-18\",\":integrity\":\"sha512-XeED9aRtVi0uHStoYn8hBO/dYEMfY7W4BIZkuj1J6MSxeGslfHVlar/hhCkYvA7y1X3ISRg/XqmFoz6pEYUUSQ==\",\":license\":\"EPL-1.0\",\":license-file\":\"LICENSE.scittle\",\":files\":[{\":path\":\"dist/scittle.js\",\":as\":\"scittle.js\",\":sha256\":\"e04a33ff90947057772f42e683314e9c9f8671ebb922398208b4ad1c76991373\"},{\":path\":\"dist/scittle.reagent.js\",\":as\":\"scittle.reagent.js\",\":sha256\":\"67b764d914f6348c5a6486b94cc9614dcc004812c998835bc35b64ef22ce6536\"},{\":path\":\"dist/scittle.re-frame.js\",\":as\":\"scittle.re-frame.js\",\":sha256\":\"efa6c33bca35620f5630c0f3cec44b39bfd7ed408140229ce87e2fe8499eaac6\"}]},{\":npm\":\"react\",\":version\":\"18.3.1\",\":integrity\":\"sha512-wS+hAgJShR0KhEvPJArfuPVN1+Hz1t0Y6n5jLrGQbkb4urgPE/0Rve+1kMB1v/oWgHgm4WIcV+i7F2pTVj+2iQ==\",\":license\":\"MIT\",\":license-file\":\"LICENSE.react\",\":files\":[{\":path\":\"umd/react.production.min.js\",\":as\":\"react.production.min.js\",\":sha256\":\"d949f1c3687aedadcedac85261865f29b17cd273997e7f6b2bfc53b2f9d4c4dd\"}]},{\":npm\":\"react-dom\",\":version\":\"18.3.1\",\":integrity\":\"sha512-5m4nQKp+rZRb09LNH59GM4BxTh9251/ylbKIbpe7TpGxfJ+9kv6BLkLBXIjjspbgbnIBNqlI23tRnTWT0snUIw==\",\":license\":\"MIT\",\":license-file\":\"LICENSE.react\",\":files\":[{\":path\":\"umd/react-dom.production.min.js\",\":as\":\"react-dom.production.min.js\",\":sha256\":\"35f4f974f4b2bcd44da73963347f8952e341f83909e4498227d4e26b98f66f0d\"}]}]"
    }
  },
  {
    "objectApiName": "VendorProvenancePackagesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-dougaka::site/vendor/PROVENANCE.edn#:packages[0]",
      "artifactId": "cloud-itonami/app-itonami-dougaka::site/vendor/PROVENANCE.edn",
      "title": "cloud-itonami/app-itonami-dougaka::site/vendor/PROVENANCE.edn#:packages[0]",
      "npm": "scittle",
      "version": "0.8.33",
      "published": "2026-08-18",
      "integrity": "sha512-XeED9aRtVi0uHStoYn8hBO/dYEMfY7W4BIZkuj1J6MSxeGslfHVlar/hhCkYvA7y1X3ISRg/XqmFoz6pEYUUSQ==",
      "license": "EPL-1.0",
      "licenseFile": "LICENSE.scittle",
      "files": "[{\":path\":\"dist/scittle.js\",\":as\":\"scittle.js\",\":sha256\":\"e04a33ff90947057772f42e683314e9c9f8671ebb922398208b4ad1c76991373\"},{\":path\":\"dist/scittle.reagent.js\",\":as\":\"scittle.reagent.js\",\":sha256\":\"67b764d914f6348c5a6486b94cc9614dcc004812c998835bc35b64ef22ce6536\"},{\":path\":\"dist/scittle.re-frame.js\",\":as\":\"scittle.re-frame.js\",\":sha256\":\"efa6c33bca35620f5630c0f3cec44b39bfd7ed408140229ce87e2fe8499eaac6\"}]"
    }
  },
  {
    "objectApiName": "VendorProvenancePackagesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-dougaka::site/vendor/PROVENANCE.edn#:packages[1]",
      "artifactId": "cloud-itonami/app-itonami-dougaka::site/vendor/PROVENANCE.edn",
      "title": "cloud-itonami/app-itonami-dougaka::site/vendor/PROVENANCE.edn#:packages[1]",
      "npm": "react",
      "version": "18.3.1",
      "published": "",
      "integrity": "sha512-wS+hAgJShR0KhEvPJArfuPVN1+Hz1t0Y6n5jLrGQbkb4urgPE/0Rve+1kMB1v/oWgHgm4WIcV+i7F2pTVj+2iQ==",
      "license": "MIT",
      "licenseFile": "LICENSE.react",
      "files": "[{\":path\":\"umd/react.production.min.js\",\":as\":\"react.production.min.js\",\":sha256\":\"d949f1c3687aedadcedac85261865f29b17cd273997e7f6b2bfc53b2f9d4c4dd\"}]"
    }
  },
  {
    "objectApiName": "VendorProvenancePackagesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-dougaka::site/vendor/PROVENANCE.edn#:packages[2]",
      "artifactId": "cloud-itonami/app-itonami-dougaka::site/vendor/PROVENANCE.edn",
      "title": "cloud-itonami/app-itonami-dougaka::site/vendor/PROVENANCE.edn#:packages[2]",
      "npm": "react-dom",
      "version": "18.3.1",
      "published": "",
      "integrity": "sha512-5m4nQKp+rZRb09LNH59GM4BxTh9251/ylbKIbpe7TpGxfJ+9kv6BLkLBXIjjspbgbnIBNqlI23tRnTWT0snUIw==",
      "license": "MIT",
      "licenseFile": "LICENSE.react",
      "files": "[{\":path\":\"umd/react-dom.production.min.js\",\":as\":\"react-dom.production.min.js\",\":sha256\":\"35f4f974f4b2bcd44da73963347f8952e341f83909e4498227d4e26b98f66f0d\"}]"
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
          "ns": "itonami.vendor-provenance",
          "name": "v1"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "retrieved"
        },
        "2026-10-22"
      ],
      [
        {
          "$edn": "kw",
          "name": "packages"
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
                    "name": "npm"
                  },
                  "scittle"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "version"
                  },
                  "0.8.33"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "published"
                  },
                  "2026-08-18"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "integrity"
                  },
                  "sha512-XeED9aRtVi0uHStoYn8hBO/dYEMfY7W4BIZkuj1J6MSxeGslfHVlar/hhCkYvA7y1X3ISRg/XqmFoz6pEYUUSQ=="
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "license"
                  },
                  "EPL-1.0"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "license-file"
                  },
                  "LICENSE.scittle"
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
                              "name": "path"
                            },
                            "dist/scittle.js"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "as"
                            },
                            "scittle.js"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "sha256"
                            },
                            "e04a33ff90947057772f42e683314e9c9f8671ebb922398208b4ad1c76991373"
                          ]
                        ]
                      },
                      {
                        "$edn": "map",
                        "entries": [
                          [
                            {
                              "$edn": "kw",
                              "name": "path"
                            },
                            "dist/scittle.reagent.js"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "as"
                            },
                            "scittle.reagent.js"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "sha256"
                            },
                            "67b764d914f6348c5a6486b94cc9614dcc004812c998835bc35b64ef22ce6536"
                          ]
                        ]
                      },
                      {
                        "$edn": "map",
                        "entries": [
                          [
                            {
                              "$edn": "kw",
                              "name": "path"
                            },
                            "dist/scittle.re-frame.js"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "as"
                            },
                            "scittle.re-frame.js"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "sha256"
                            },
                            "efa6c33bca35620f5630c0f3cec44b39bfd7ed408140229ce87e2fe8499eaac6"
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
                    "name": "npm"
                  },
                  "react"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "version"
                  },
                  "18.3.1"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "integrity"
                  },
                  "sha512-wS+hAgJShR0KhEvPJArfuPVN1+Hz1t0Y6n5jLrGQbkb4urgPE/0Rve+1kMB1v/oWgHgm4WIcV+i7F2pTVj+2iQ=="
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "license"
                  },
                  "MIT"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "license-file"
                  },
                  "LICENSE.react"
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
                              "name": "path"
                            },
                            "umd/react.production.min.js"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "as"
                            },
                            "react.production.min.js"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "sha256"
                            },
                            "d949f1c3687aedadcedac85261865f29b17cd273997e7f6b2bfc53b2f9d4c4dd"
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
                    "name": "npm"
                  },
                  "react-dom"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "version"
                  },
                  "18.3.1"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "integrity"
                  },
                  "sha512-5m4nQKp+rZRb09LNH59GM4BxTh9251/ylbKIbpe7TpGxfJ+9kv6BLkLBXIjjspbgbnIBNqlI23tRnTWT0snUIw=="
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "license"
                  },
                  "MIT"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "license-file"
                  },
                  "LICENSE.react"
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
                              "name": "path"
                            },
                            "umd/react-dom.production.min.js"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "as"
                            },
                            "react-dom.production.min.js"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "sha256"
                            },
                            "35f4f974f4b2bcd44da73963347f8952e341f83909e4498227d4e26b98f66f0d"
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
