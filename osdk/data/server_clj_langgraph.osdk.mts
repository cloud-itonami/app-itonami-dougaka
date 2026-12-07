// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-dougaka :: server/clj/langgraph.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-dougaka",
  "relativePath": "server/clj/langgraph.edn",
  "sourceSha256": "f84bac51f4c6dacdd8405560524f8792546230debd1657fb6b87f93f5e352927",
  "artifactKind": "data-record",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:23:45.651Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "CljLanggraphEntry"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":clj.langgraph/app",
    "keyKind": "keyword",
    "namespace": "clj.langgraph",
    "localName": "app",
    "osdkProperty": "cljLanggraphApp",
    "occurrences": 1
  },
  {
    "ednKey": ":clj.langgraph/graphs",
    "keyKind": "keyword",
    "namespace": "clj.langgraph",
    "localName": "graphs",
    "osdkProperty": "cljLanggraphGraphs",
    "occurrences": 1
  },
  {
    "ednKey": ":clj.langgraph/impl",
    "keyKind": "keyword",
    "namespace": "clj.langgraph",
    "localName": "impl",
    "osdkProperty": "cljLanggraphImpl",
    "occurrences": 1
  },
  {
    "ednKey": ":db/id",
    "keyKind": "keyword",
    "namespace": "db",
    "localName": "id",
    "osdkProperty": "dbId",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "CljLanggraphEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-dougaka::server/clj/langgraph.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-dougaka::server/clj/langgraph.edn",
      "title": "cloud-itonami/app-itonami-dougaka::server/clj/langgraph.edn#item[0]",
      "dbId": -1,
      "cljLanggraphApp": "dougaka.itonami.cloud",
      "cljLanggraphImpl": ":clj",
      "cljLanggraphGraphs": "{\"cloud.itonami.apps.dougaka.health\" dougaka.graphs.registry/health, \"cloud.itonami.apps.dougaka.render\" dougaka.graphs.render/make}"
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
              "ns": "db",
              "name": "id"
            },
            -1
          ],
          [
            {
              "$edn": "kw",
              "ns": "clj.langgraph",
              "name": "app"
            },
            "dougaka.itonami.cloud"
          ],
          [
            {
              "$edn": "kw",
              "ns": "clj.langgraph",
              "name": "impl"
            },
            {
              "$edn": "kw",
              "name": "clj"
            }
          ],
          [
            {
              "$edn": "kw",
              "ns": "clj.langgraph",
              "name": "graphs"
            },
            "{\"cloud.itonami.apps.dougaka.health\" dougaka.graphs.registry/health, \"cloud.itonami.apps.dougaka.render\" dougaka.graphs.render/make}"
          ]
        ]
      }
    ]
  }
] as const;
