// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-dougaka :: aiueos/dougaka.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-dougaka",
  "relativePath": "aiueos/dougaka.edn",
  "sourceSha256": "461ef50b62384fb4d3f1aa65d55c14c4482487f064ac4bb34e553d0b56c19550",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:23:45.651Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "AiueosDougakaRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":aiueos/args",
    "keyKind": "keyword",
    "namespace": "aiueos",
    "localName": "args",
    "osdkProperty": "aiueosArgs",
    "occurrences": 1
  },
  {
    "ednKey": ":aiueos/component",
    "keyKind": "keyword",
    "namespace": "aiueos",
    "localName": "component",
    "osdkProperty": "aiueosComponent",
    "occurrences": 1
  },
  {
    "ednKey": ":aiueos/effects",
    "keyKind": "keyword",
    "namespace": "aiueos",
    "localName": "effects",
    "osdkProperty": "aiueosEffects",
    "occurrences": 1
  },
  {
    "ednKey": ":aiueos/entry",
    "keyKind": "keyword",
    "namespace": "aiueos",
    "localName": "entry",
    "osdkProperty": "aiueosEntry",
    "occurrences": 1
  },
  {
    "ednKey": ":aiueos/exports",
    "keyKind": "keyword",
    "namespace": "aiueos",
    "localName": "exports",
    "osdkProperty": "aiueosExports",
    "occurrences": 1
  },
  {
    "ednKey": ":aiueos/imports",
    "keyKind": "keyword",
    "namespace": "aiueos",
    "localName": "imports",
    "osdkProperty": "aiueosImports",
    "occurrences": 1
  },
  {
    "ednKey": ":aiueos/kind",
    "keyKind": "keyword",
    "namespace": "aiueos",
    "localName": "kind",
    "osdkProperty": "aiueosKind",
    "occurrences": 1
  },
  {
    "ednKey": ":aiueos/limits",
    "keyKind": "keyword",
    "namespace": "aiueos",
    "localName": "limits",
    "osdkProperty": "aiueosLimits",
    "occurrences": 1
  },
  {
    "ednKey": ":aiueos/source",
    "keyKind": "keyword",
    "namespace": "aiueos",
    "localName": "source",
    "osdkProperty": "aiueosSource",
    "occurrences": 1
  },
  {
    "ednKey": ":aiueos/trust",
    "keyKind": "keyword",
    "namespace": "aiueos",
    "localName": "trust",
    "osdkProperty": "aiueosTrust",
    "occurrences": 1
  },
  {
    "ednKey": ":aiueos/wasm",
    "keyKind": "keyword",
    "namespace": "aiueos",
    "localName": "wasm",
    "osdkProperty": "aiueosWasm",
    "occurrences": 1
  },
  {
    "ednKey": ":fuel",
    "keyKind": "keyword",
    "localName": "fuel",
    "osdkProperty": "fuel",
    "occurrences": 1
  },
  {
    "ednKey": ":memory-pages",
    "keyKind": "keyword",
    "localName": "memory-pages",
    "osdkProperty": "memoryPages",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "AiueosDougakaRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-dougaka::aiueos/dougaka.edn#root",
      "artifactId": "cloud-itonami/app-itonami-dougaka::aiueos/dougaka.edn",
      "title": "cloud-itonami/app-itonami-dougaka::aiueos/dougaka.edn#root",
      "aiueosComponent": ":app/dougaka",
      "aiueosKind": ":app",
      "aiueosTrust": ":untrusted",
      "aiueosSource": "dougaka_core.cljc",
      "aiueosWasm": "dougaka_core.wasm",
      "aiueosEntry": "main",
      "aiueosArgs": "[]",
      "aiueosImports": "[]",
      "aiueosExports": "[\":app/main\",\":app/aspect-code\",\":app/dims-w\",\":app/dims-h\",\":app/scene-count-ok?\",\":app/duration-ok?\",\":app/shot-ok?\",\":app/empty-score\"]",
      "aiueosEffects": "[]",
      "aiueosLimits": "{\":memory-pages\":16,\":fuel\":5000000}"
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
          "ns": "aiueos",
          "name": "component"
        },
        {
          "$edn": "kw",
          "ns": "app",
          "name": "dougaka"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "aiueos",
          "name": "kind"
        },
        {
          "$edn": "kw",
          "name": "app"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "aiueos",
          "name": "trust"
        },
        {
          "$edn": "kw",
          "name": "untrusted"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "aiueos",
          "name": "source"
        },
        "dougaka_core.cljc"
      ],
      [
        {
          "$edn": "kw",
          "ns": "aiueos",
          "name": "wasm"
        },
        "dougaka_core.wasm"
      ],
      [
        {
          "$edn": "kw",
          "ns": "aiueos",
          "name": "entry"
        },
        "main"
      ],
      [
        {
          "$edn": "kw",
          "ns": "aiueos",
          "name": "args"
        },
        {
          "$edn": "vec",
          "items": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "aiueos",
          "name": "imports"
        },
        {
          "$edn": "set",
          "items": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "aiueos",
          "name": "exports"
        },
        {
          "$edn": "set",
          "items": [
            {
              "$edn": "kw",
              "ns": "app",
              "name": "main"
            },
            {
              "$edn": "kw",
              "ns": "app",
              "name": "aspect-code"
            },
            {
              "$edn": "kw",
              "ns": "app",
              "name": "dims-w"
            },
            {
              "$edn": "kw",
              "ns": "app",
              "name": "dims-h"
            },
            {
              "$edn": "kw",
              "ns": "app",
              "name": "scene-count-ok?"
            },
            {
              "$edn": "kw",
              "ns": "app",
              "name": "duration-ok?"
            },
            {
              "$edn": "kw",
              "ns": "app",
              "name": "shot-ok?"
            },
            {
              "$edn": "kw",
              "ns": "app",
              "name": "empty-score"
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "aiueos",
          "name": "effects"
        },
        {
          "$edn": "set",
          "items": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "aiueos",
          "name": "limits"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "memory-pages"
              },
              16
            ],
            [
              {
                "$edn": "kw",
                "name": "fuel"
              },
              5000000
            ]
          ]
        }
      ]
    ]
  }
] as const;
