// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-dougaka :: server/fabric/evidence.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-dougaka",
  "relativePath": "server/fabric/evidence.edn",
  "sourceSha256": "c845b7734cecb6a75f9b8bdf7d9443d937e385cc958187e118884867a9b33773",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:23:45.651Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "FabricEvidenceRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":host",
    "keyKind": "keyword",
    "localName": "host",
    "osdkProperty": "host",
    "occurrences": 1
  },
  {
    "ednKey": ":host-caps",
    "keyKind": "keyword",
    "localName": "host-caps",
    "osdkProperty": "hostCaps",
    "occurrences": 1
  },
  {
    "ednKey": ":imports",
    "keyKind": "keyword",
    "localName": "imports",
    "osdkProperty": "imports",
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
    "ednKey": ":lock",
    "keyKind": "keyword",
    "localName": "lock",
    "osdkProperty": "lock",
    "occurrences": 1
  },
  {
    "ednKey": ":policy",
    "keyKind": "keyword",
    "localName": "policy",
    "osdkProperty": "policy",
    "occurrences": 1
  },
  {
    "ednKey": ":product",
    "keyKind": "keyword",
    "localName": "product",
    "osdkProperty": "product",
    "occurrences": 1
  },
  {
    "ednKey": ":result",
    "keyKind": "keyword",
    "localName": "result",
    "osdkProperty": "result",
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
    "ednKey": ":sha256",
    "keyKind": "keyword",
    "localName": "sha256",
    "osdkProperty": "sha256",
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
    "ednKey": ":verified",
    "keyKind": "keyword",
    "localName": "verified",
    "osdkProperty": "verified",
    "occurrences": 1
  },
  {
    "ednKey": ":wasm",
    "keyKind": "keyword",
    "localName": "wasm",
    "osdkProperty": "wasm",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "FabricEvidenceRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-dougaka::server/fabric/evidence.edn#root",
      "artifactId": "cloud-itonami/app-itonami-dougaka::server/fabric/evidence.edn",
      "title": "cloud-itonami/app-itonami-dougaka::server/fabric/evidence.edn#root",
      "schema": 1,
      "product": ":dougaka",
      "language": ":kotoba",
      "source": "fabric/guardian.kotoba",
      "lock": "fabric/kotoba.lock.edn",
      "policy": "fabric/host-policy.edn",
      "hostCaps": "[]",
      "wasm": "fabric/guardian.wasm",
      "sha256": "a5e5735ab43194daa5a0c90c6e8d8b9f792d1587d08ae97bf14e8939ccf9b0fd",
      "imports": 0,
      "host": ":node-webassembly",
      "result": 6,
      "verified": true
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
        1
      ],
      [
        {
          "$edn": "kw",
          "name": "product"
        },
        {
          "$edn": "kw",
          "name": "dougaka"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "language"
        },
        {
          "$edn": "kw",
          "name": "kotoba"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "source"
        },
        "fabric/guardian.kotoba"
      ],
      [
        {
          "$edn": "kw",
          "name": "lock"
        },
        "fabric/kotoba.lock.edn"
      ],
      [
        {
          "$edn": "kw",
          "name": "policy"
        },
        "fabric/host-policy.edn"
      ],
      [
        {
          "$edn": "kw",
          "name": "host-caps"
        },
        {
          "$edn": "vec",
          "items": []
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "wasm"
        },
        "fabric/guardian.wasm"
      ],
      [
        {
          "$edn": "kw",
          "name": "sha256"
        },
        "a5e5735ab43194daa5a0c90c6e8d8b9f792d1587d08ae97bf14e8939ccf9b0fd"
      ],
      [
        {
          "$edn": "kw",
          "name": "imports"
        },
        0
      ],
      [
        {
          "$edn": "kw",
          "name": "host"
        },
        {
          "$edn": "kw",
          "name": "node-webassembly"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "result"
        },
        6
      ],
      [
        {
          "$edn": "kw",
          "name": "verified"
        },
        true
      ]
    ]
  }
] as const;
