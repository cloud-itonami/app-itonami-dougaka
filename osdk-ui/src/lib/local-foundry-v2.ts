export type DougakaObjectTypeName = "VideoProject" | "ClipRenderJob";

export interface DougakaSeedTables {
  VideoProject: Array<Record<string, unknown>>;
  ClipRenderJob: Array<Record<string, unknown>>;
}

const PK_FIELDS: Record<DougakaObjectTypeName, string> = {
  VideoProject: "projectId",
  ClipRenderJob: "jobId",
};

const TITLE_FIELDS: Record<DougakaObjectTypeName, string> = {
  VideoProject: "title",
  ClipRenderJob: "prompt",
};

const OBJECT_PROPS: Record<DougakaObjectTypeName, Record<string, { displayName: string; type: string }>> = {
  VideoProject: {
    projectId: { displayName: "プロジェクト ID", type: "string" },
    title: { displayName: "タイトル", type: "string" },
    status: { displayName: "制作状況", type: "string" },
    visibility: { displayName: "公開範囲", type: "string" },
  },
  ClipRenderJob: {
    jobId: { displayName: "ジョブ ID", type: "string" },
    projectId: { displayName: "プロジェクト ID", type: "string" },
    prompt: { displayName: "プロンプト", type: "string" },
    status: { displayName: "生成状況", type: "string" },
  },
};

const ACTION_ALIASES: Record<string, string> = {
  "create-dougaka-project": "create-dougaka-project",
  createDougakaProject: "create-dougaka-project",
  "generate-dougaka-clip": "generate-dougaka-clip",
  generateDougakaClip: "generate-dougaka-clip",
  "publish-dougaka-project": "publish-dougaka-project",
  publishDougakaProject: "publish-dougaka-project",
};

function createSeedTables(): DougakaSeedTables {
  return {
    VideoProject: [
      {
        projectId: "proj-awai-launch-01",
        title: "Awai OS 2026 オープニング短編（青海波×和柄モーション）",
        status: "ready",
        visibility: "private",
      },
      {
        projectId: "proj-murakumo-demo-02",
        title: "Murakumo Mac mini M4 3ノード推論ショーケース",
        status: "draft",
        visibility: "aozora",
      },
    ],
    ClipRenderJob: [
      {
        jobId: "job-clip-001",
        projectId: "proj-awai-launch-01",
        prompt: "朝の光が差し込む木製スタジオで青い青海波が静かに広がる 1080p シネマティック映像",
        status: "completed",
      },
      {
        jobId: "job-clip-002",
        projectId: "proj-awai-launch-01",
        prompt: "静かな和紙テクスチャ上に Itonami エンブレムが浮かび上がる 4 秒タイトルカット",
        status: "rendering",
      },
    ],
  };
}

function hydrateRow(objectType: DougakaObjectTypeName, row: Record<string, unknown>) {
  const pk = PK_FIELDS[objectType];
  const title = TITLE_FIELDS[objectType];
  return {
    ...row,
    __apiName: objectType,
    __primaryKey: row[pk],
    __title: String(row[title] ?? row[pk] ?? ""),
  };
}

export class LocalFoundryV2Engine {
  private tables: DougakaSeedTables = createSeedTables();
  private seq = 10;

  private nextId(prefix: string): string {
    this.seq += 1;
    return `${prefix}-${this.seq}`;
  }

  private buildObjectMetadata(key: DougakaObjectTypeName) {
    const propsDef = OBJECT_PROPS[key] ?? {};
    const properties: Record<string, unknown> = {};
    for (const [propName, def] of Object.entries(propsDef)) {
      properties[propName] = {
        displayName: def.displayName,
        rid: `ri.dougaka.${key}.${propName}`,
        status: { type: "active" },
        visibility: "NORMAL",
        dataType: { type: def.type },
        typeClasses: [],
      };
    }
    return {
      apiName: key,
      displayName: key === "VideoProject" ? "動画プロジェクト" : "クリップ生成ジョブ",
      primaryKey: PK_FIELDS[key],
      titleProperty: TITLE_FIELDS[key],
      icon: { type: "blueprint", color: "#EC4899", name: "film" },
      status: "ACTIVE",
      pluralDisplayName: `${key}s`,
      properties,
    };
  }

  async handleRequest(
    method: string,
    pathname: string,
    body?: Record<string, unknown>,
  ): Promise<{ status: number; body: Record<string, unknown> }> {
    const segments = pathname.split("/").filter(Boolean);

    if (segments[4] === "objectTypes" && segments[5] && segments[6] === "fullMetadata") {
      const key = segments[5] as DougakaObjectTypeName;
      return {
        status: 200,
        body: {
          objectType: this.buildObjectMetadata(key),
          linkTypes: [],
          implementsInterfaces: [],
          implementsInterfaces2: {},
          sharedPropertyTypeMapping: {},
        },
      };
    }

    if (segments[4] === "fullMetadata") {
      return {
        status: 200,
        body: {
          ontology: {
            apiName: "itonami-dougaka",
            displayName: "Dougaka Studio",
            rid: "ri.00000",
          },
          objectTypes: {
            VideoProject: {
              objectType: this.buildObjectMetadata("VideoProject"),
              linkTypes: [],
              implementsInterfaces: [],
              implementsInterfaces2: {},
              sharedPropertyTypeMapping: {},
            },
            ClipRenderJob: {
              objectType: this.buildObjectMetadata("ClipRenderJob"),
              linkTypes: [],
              implementsInterfaces: [],
              implementsInterfaces2: {},
              sharedPropertyTypeMapping: {},
            },
          },
          actionTypes: {},
          queryTypes: {},
          interfaceTypes: {},
          sharedPropertyTypes: {},
        },
      };
    }

    if (segments[4] === "actionTypes" && segments[5]) {
      const canonical = ACTION_ALIASES[segments[5]] ?? segments[5];
      const actionParamsMap: Record<string, Record<string, unknown>> = {
        "create-dougaka-project": {
          projectId: { displayName: "プロジェクト ID", description: "", required: true, dataType: { type: "string" }, typeClasses: [] },
          title: { displayName: "タイトル", description: "", required: true, dataType: { type: "string" }, typeClasses: [] },
        },
        "generate-dougaka-clip": {
          projectId: { displayName: "プロジェクト ID", description: "", required: true, dataType: { type: "string" }, typeClasses: [] },
          prompt: { displayName: "プロンプト", description: "", required: true, dataType: { type: "string" }, typeClasses: [] },
        },
        "publish-dougaka-project": {
          objectToModifyParameter: {
            displayName: "プロジェクト ID",
            description: "",
            required: true,
            dataType: { type: "object", objectTypeApiName: "VideoProject", objectApiName: "VideoProject" },
            typeClasses: [],
          },
          visibility: { displayName: "公開範囲", description: "", required: true, dataType: { type: "string" }, typeClasses: [] },
        },
      };
      return {
        status: 200,
        body: {
          apiName: canonical,
          displayName: canonical,
          description: "",
          rid: `ri.action.${canonical}`,
          status: "ACTIVE",
          parameters: actionParamsMap[canonical] ?? {},
          operations: [],
        },
      };
    }

    if (segments[4] === "objects" && segments[5]) {
      const objectType = segments[5] as DougakaObjectTypeName;
      const rows = (this.tables[objectType] ?? []).map((r) => hydrateRow(objectType, r));
      return { status: 200, body: { data: rows } };
    }

    if (segments[4] === "objectSets" && segments[5] === "loadObjects") {
      const objectSet = (body?.objectSet ?? {}) as {
        objectType?: DougakaObjectTypeName;
        objectSet?: { objectType?: DougakaObjectTypeName };
      };
      const objectType = (objectSet.objectType ?? objectSet.objectSet?.objectType) as DougakaObjectTypeName;
      const rows = (this.tables[objectType] ?? []).map((r) => hydrateRow(objectType, r));
      return { status: 200, body: { data: rows } };
    }

    if (method === "POST" && segments[4] === "actions" && segments[6] === "apply") {
      const canonical = ACTION_ALIASES[segments[5]] ?? segments[5];
      const params = (body?.parameters ?? {}) as Record<string, unknown>;
      const mode = String((body?.options as { mode?: string } | undefined)?.mode ?? "VALIDATE_AND_EXECUTE");
      if (mode === "VALIDATE_ONLY") {
        return {
          status: 200,
          body: { validation: { result: "VALID", submissionCriteria: [], parameters: {} } },
        };
      }

      let objectType: DougakaObjectTypeName = "VideoProject";
      let primaryKey = "";
      let isCreate = true;

      if (canonical === "create-dougaka-project") {
        primaryKey = String(params.projectId || this.nextId("proj"));
        this.tables.VideoProject.unshift({
          projectId: primaryKey,
          title: String(params.title || "無題プロジェクト"),
          status: "draft",
          visibility: "private",
        });
      } else if (canonical === "generate-dougaka-clip") {
        objectType = "ClipRenderJob";
        primaryKey = this.nextId("job-clip");
        this.tables.ClipRenderJob.unshift({
          jobId: primaryKey,
          projectId: String(params.projectId || this.tables.VideoProject[0]?.projectId || "proj-awai-launch-01"),
          prompt: String(params.prompt || ""),
          status: "queued",
        });
      } else if (canonical === "publish-dougaka-project") {
        isCreate = false;
        primaryKey = String(params.objectToModifyParameter ?? params.projectId ?? this.tables.VideoProject[0]?.projectId ?? "");
        const target = this.tables.VideoProject.find((p) => p.projectId === primaryKey);
        if (target) {
          target.visibility = String(params.visibility || "aozora");
          target.status = "publication-requested";
        }
      }

      return {
        status: 200,
        body: {
          validation: { result: "VALID", submissionCriteria: [], parameters: {} },
          edits: {
            type: "edits",
            edits: [{ type: isCreate ? "addObject" : "modifyObject", primaryKey, objectType }],
            addedObjectCount: isCreate ? 1 : 0,
            modifiedObjectsCount: isCreate ? 0 : 1,
            deletedObjectsCount: 0,
            addedLinksCount: 0,
            deletedLinksCount: 0,
          },
        },
      };
    }

    return { status: 200, body: { data: [] } };
  }

  createFetch(): typeof fetch {
    return async (input, init) => {
      const urlStr = typeof input === "string" ? input : input instanceof URL ? input.toString() : input.url;
      const url = new URL(urlStr, "http://127.0.0.1:8788");
      const method = (init?.method ?? "GET").toUpperCase();
      const parsedBody =
        typeof init?.body === "string" && init.body.trim().length > 0
          ? (JSON.parse(init.body) as Record<string, unknown>)
          : undefined;
      const res = await this.handleRequest(method, url.pathname, parsedBody);
      return new Response(JSON.stringify(res.body), {
        status: res.status,
        headers: { "Content-Type": "application/json" },
      });
    };
  }
}
