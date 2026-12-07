// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-dougaka :: server/schema.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-dougaka",
  "relativePath": "server/schema.edn",
  "sourceSha256": "233f12fa0ca8c753d1472e51fb4e179f178be285d41e289081fa9430b39ef945",
  "artifactKind": "schema",
  "schemaKind": "datomic-ident-vec",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:23:45.651Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "CljLanggraphEntity",
  "ReadmeEntity"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":db/cardinality",
    "keyKind": "keyword",
    "namespace": "db",
    "localName": "cardinality",
    "osdkProperty": "dbCardinality",
    "occurrences": 6
  },
  {
    "ednKey": ":db/ident",
    "keyKind": "keyword",
    "namespace": "db",
    "localName": "ident",
    "osdkProperty": "dbIdent",
    "occurrences": 6
  },
  {
    "ednKey": ":db/valueType",
    "keyKind": "keyword",
    "namespace": "db",
    "localName": "valueType",
    "osdkProperty": "dbValuetype",
    "occurrences": 6
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "CljLanggraphEntity",
    "record": {
      "recordId": "cloud-itonami/app-itonami-dougaka::server/schema.edn#schema:clj.langgraph",
      "artifactId": "cloud-itonami/app-itonami-dougaka::server/schema.edn",
      "title": "clj.langgraph (3 attributes)"
    }
  },
  {
    "objectApiName": "ReadmeEntity",
    "record": {
      "recordId": "cloud-itonami/app-itonami-dougaka::server/schema.edn#schema:readme",
      "artifactId": "cloud-itonami/app-itonami-dougaka::server/schema.edn",
      "title": "readme (3 attributes)"
    }
  }
] as const;

export const CANONICAL_EDN_FORMS = [
  {
    "$edn": "vec",
    "items": [
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "ident",
              "ns": "db"
            },
            {
              "$edn": "kw",
              "ns": "clj.langgraph",
              "name": "app"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "valueType",
              "ns": "db"
            },
            {
              "$edn": "kw",
              "ns": "db.type",
              "name": "string"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "cardinality",
              "ns": "db"
            },
            {
              "$edn": "kw",
              "ns": "db.cardinality",
              "name": "one"
            }
          ]
        ],
        "defaultNs": "db"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "ident",
              "ns": "db"
            },
            {
              "$edn": "kw",
              "ns": "clj.langgraph",
              "name": "graphs"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "valueType",
              "ns": "db"
            },
            {
              "$edn": "kw",
              "ns": "db.type",
              "name": "string"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "cardinality",
              "ns": "db"
            },
            {
              "$edn": "kw",
              "ns": "db.cardinality",
              "name": "one"
            }
          ]
        ],
        "defaultNs": "db"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "ident",
              "ns": "db"
            },
            {
              "$edn": "kw",
              "ns": "clj.langgraph",
              "name": "impl"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "valueType",
              "ns": "db"
            },
            {
              "$edn": "kw",
              "ns": "db.type",
              "name": "keyword"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "cardinality",
              "ns": "db"
            },
            {
              "$edn": "kw",
              "ns": "db.cardinality",
              "name": "one"
            }
          ]
        ],
        "defaultNs": "db"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "ident",
              "ns": "db"
            },
            {
              "$edn": "kw",
              "ns": "readme",
              "name": "name"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "valueType",
              "ns": "db"
            },
            {
              "$edn": "kw",
              "ns": "db.type",
              "name": "string"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "cardinality",
              "ns": "db"
            },
            {
              "$edn": "kw",
              "ns": "db.cardinality",
              "name": "one"
            }
          ]
        ],
        "defaultNs": "db"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "ident",
              "ns": "db"
            },
            {
              "$edn": "kw",
              "ns": "readme",
              "name": "note"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "valueType",
              "ns": "db"
            },
            {
              "$edn": "kw",
              "ns": "db.type",
              "name": "string"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "cardinality",
              "ns": "db"
            },
            {
              "$edn": "kw",
              "ns": "db.cardinality",
              "name": "one"
            }
          ]
        ],
        "defaultNs": "db"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "ident",
              "ns": "db"
            },
            {
              "$edn": "kw",
              "ns": "readme",
              "name": "source"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "valueType",
              "ns": "db"
            },
            {
              "$edn": "kw",
              "ns": "db.type",
              "name": "string"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "cardinality",
              "ns": "db"
            },
            {
              "$edn": "kw",
              "ns": "db.cardinality",
              "name": "one"
            }
          ]
        ],
        "defaultNs": "db"
      }
    ]
  }
] as const;
