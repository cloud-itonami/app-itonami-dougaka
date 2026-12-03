// Generated from Maker action metadata by scripts/generate-sdk.mts.
export const studioActions = {
  "create-dougaka-project": {
    "targetObjectApiName": "VideoProject",
    "label": "動画プロジェクトを作成",
    "parameters": [
      {
        "name": "projectId",
        "sdkName": "projectId",
        "label": "プロジェクト ID",
        "required": true,
        "maxLength": null,
        "options": []
      },
      {
        "name": "title",
        "sdkName": "title",
        "label": "タイトル",
        "required": true,
        "maxLength": null,
        "options": []
      }
    ]
  },
  "generate-dougaka-clip": {
    "targetObjectApiName": "ClipRenderJob",
    "label": "クリップ生成を依頼",
    "parameters": [
      {
        "name": "projectId",
        "sdkName": "projectId",
        "label": "プロジェクト ID",
        "required": true,
        "maxLength": null,
        "options": []
      },
      {
        "name": "prompt",
        "sdkName": "prompt",
        "label": "プロンプト",
        "required": true,
        "maxLength": 12000,
        "options": []
      }
    ]
  },
  "publish-dougaka-project": {
    "targetObjectApiName": "VideoProject",
    "label": "動画の公開を依頼",
    "parameters": [
      {
        "name": "projectId",
        "sdkName": "objectToModifyParameter",
        "label": "プロジェクト ID",
        "required": true,
        "maxLength": null,
        "options": []
      },
      {
        "name": "visibility",
        "sdkName": "visibility",
        "label": "公開範囲",
        "required": true,
        "maxLength": null,
        "options": [
          {
            "label": "非公開",
            "value": "private"
          },
          {
            "label": "Aozora",
            "value": "aozora"
          }
        ]
      }
    ]
  }
} as const;
