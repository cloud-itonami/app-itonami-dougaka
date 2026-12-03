import { defineCreateObjectAction, defineLink, defineModifyObjectAction, defineObject } from "@osdk/maker";

const string = (displayName: string) => ({ type: "string" as const, displayName });
const literal = (value: string) => ({
  type: "staticValue" as const,
  staticValue: { type: "string" as const, string: value },
});

export const videoProject = defineObject({
  apiName: "VideoProject",
  displayName: "動画プロジェクト",
  pluralDisplayName: "動画プロジェクト一覧",
  primaryKeyPropertyApiName: "projectId",
  titlePropertyApiName: "title",
  properties: {
    projectId: string("プロジェクト ID"),
    title: string("タイトル"),
    status: string("制作状況"),
    visibility: string("公開範囲"),
  },
});

export const clipRenderJob = defineObject({
  apiName: "ClipRenderJob",
  displayName: "クリップ生成ジョブ",
  pluralDisplayName: "クリップ生成ジョブ一覧",
  primaryKeyPropertyApiName: "jobId",
  titlePropertyApiName: "jobId",
  properties: {
    jobId: string("ジョブ ID"),
    projectId: string("プロジェクト ID"),
    prompt: string("プロンプト"),
    status: string("生成状況"),
  },
});

export const projectRenderJobs = defineLink({
  apiName: "dougaka-project-render-jobs",
  one: { object: videoProject, metadata: { apiName: "renderJobs" } },
  toMany: { object: clipRenderJob, metadata: { apiName: "project" } },
  manyForeignKeyProperty: "projectId",
});

export const createDougakaProject = defineCreateObjectAction({
  apiName: "create-dougaka-project",
  objectType: videoProject,
  displayName: "動画プロジェクトを作成",
  primaryKeyOption: "userInput",
  excludedProperties: ["status", "visibility"],
  nonParameterMappings: { status: literal("draft"), visibility: literal("private") },
  parameterConfiguration: {
    projectId: { required: true },
    title: { required: true },
  },
  parameterOrdering: ["projectId", "title"],
});

export const generateDougakaClip = defineCreateObjectAction({
  apiName: "generate-dougaka-clip",
  objectType: clipRenderJob,
  displayName: "クリップ生成を依頼",
  primaryKeyOption: "userInput",
  excludedProperties: ["jobId", "status"],
  nonParameterMappings: {
    jobId: { type: "uuid", linkId: "1d787996-a083-4596-ab5b-a0493847bf92" },
    status: literal("queued"),
  },
  parameterConfiguration: {
    projectId: { required: true },
    prompt: { required: true, allowedValues: { type: "text", maxLength: 12000 } },
  },
  parameterOrdering: ["projectId", "prompt"],
});

export const publishDougakaProject = defineModifyObjectAction({
  apiName: "publish-dougaka-project",
  objectType: videoProject,
  displayName: "動画の公開を依頼",
  excludedProperties: ["title", "status"],
  nonParameterMappings: { status: literal("publication-requested") },
  parameterConfiguration: {
    objectToModifyParameter: { displayName: "プロジェクト ID" },
    visibility: {
      required: true,
      allowedValues: {
        type: "oneOf",
        oneOf: [
          { label: "非公開", value: { type: "string", string: "private" } },
          { label: "Aozora", value: { type: "string", string: "aozora" } },
        ],
      },
    },
  },
  parameterOrdering: ["objectToModifyParameter", "visibility"],
});
