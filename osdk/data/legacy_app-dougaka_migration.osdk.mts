// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-dougaka :: legacy/app-dougaka/migration.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-dougaka",
  "relativePath": "legacy/app-dougaka/migration.edn",
  "sourceSha256": "e4ae7d19968833c86f864909be4c2362ef1f2789db8e94bf495290f97365a9f5",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:23:45.651Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "AppDougakaMigrationRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":bytes",
    "keyKind": "keyword",
    "localName": "bytes",
    "osdkProperty": "bytes",
    "occurrences": 1
  },
  {
    "ednKey": ":canonical-record-format",
    "keyKind": "keyword",
    "localName": "canonical-record-format",
    "osdkProperty": "canonicalRecordFormat",
    "occurrences": 1
  },
  {
    "ednKey": ":destination",
    "keyKind": "keyword",
    "localName": "destination",
    "osdkProperty": "destination",
    "occurrences": 1
  },
  {
    "ednKey": ":git-tree",
    "keyKind": "keyword",
    "localName": "git-tree",
    "osdkProperty": "gitTree",
    "occurrences": 1
  },
  {
    "ednKey": ":go-files-created",
    "keyKind": "keyword",
    "localName": "go-files-created",
    "osdkProperty": "goFilesCreated",
    "occurrences": 1
  },
  {
    "ednKey": ":path",
    "keyKind": "keyword",
    "localName": "path",
    "osdkProperty": "path",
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
    "ednKey": ":revision",
    "keyKind": "keyword",
    "localName": "revision",
    "osdkProperty": "revision",
    "occurrences": 1
  },
  {
    "ednKey": ":schema",
    "keyKind": "keyword",
    "localName": "schema",
    "osdkProperty": "schema",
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
    "ednKey": ":status",
    "keyKind": "keyword",
    "localName": "status",
    "osdkProperty": "status",
    "occurrences": 1
  },
  {
    "ednKey": ":tinygo-files-created",
    "keyKind": "keyword",
    "localName": "tinygo-files-created",
    "osdkProperty": "tinygoFilesCreated",
    "occurrences": 1
  },
  {
    "ednKey": ":tracked-files",
    "keyKind": "keyword",
    "localName": "tracked-files",
    "osdkProperty": "trackedFiles",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "AppDougakaMigrationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-dougaka::legacy/app-dougaka/migration.edn#root",
      "artifactId": "cloud-itonami/app-itonami-dougaka::legacy/app-dougaka/migration.edn",
      "title": "cloud-itonami/app-itonami-dougaka::legacy/app-dougaka/migration.edn#root",
      "schema": "etzhayyim.migration/extracted-v1",
      "source": "{\":repo\":\"etzhayyim/root\",\":path\":\"60-apps/etzhayyim-project-dougaka\",\":revision\":\"1fb8430a66cbb4680f053fa5185a08a2904cae0d\",\":git-tree\":\"a5df00e3beaa70ebb5e5671c0e75fc0b3589e08f\",\":tracked-files\":9,\":bytes\":28971}",
      "destination": "{\":repo\":\"cloud-itonami/app-dougaka\"}",
      "status": ":extracted",
      "canonicalRecordFormat": ":edn",
      "goFilesCreated": 0,
      "tinygoFilesCreated": 0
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
          "name": "schema"
        },
        "etzhayyim.migration/extracted-v1"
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
                "name": "repo"
              },
              "etzhayyim/root"
            ],
            [
              {
                "$edn": "kw",
                "name": "path"
              },
              "60-apps/etzhayyim-project-dougaka"
            ],
            [
              {
                "$edn": "kw",
                "name": "revision"
              },
              "1fb8430a66cbb4680f053fa5185a08a2904cae0d"
            ],
            [
              {
                "$edn": "kw",
                "name": "git-tree"
              },
              "a5df00e3beaa70ebb5e5671c0e75fc0b3589e08f"
            ],
            [
              {
                "$edn": "kw",
                "name": "tracked-files"
              },
              9
            ],
            [
              {
                "$edn": "kw",
                "name": "bytes"
              },
              28971
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "destination"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "repo"
              },
              "cloud-itonami/app-dougaka"
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "status"
        },
        {
          "$edn": "kw",
          "name": "extracted"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "canonical-record-format"
        },
        {
          "$edn": "kw",
          "name": "edn"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "go-files-created"
        },
        0
      ],
      [
        {
          "$edn": "kw",
          "name": "tinygo-files-created"
        },
        0
      ]
    ]
  }
] as const;
