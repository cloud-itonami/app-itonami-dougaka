// Zero-dependency locale resolution and copy for the OSDK Semantic Studio panel (en / ja).
import type { ActionOutcome, Operation } from "./session.mts";

export type SemanticLocale = "en" | "ja";
export type RejectionCode = Extract<ActionOutcome, { status: "rejected" }>["code"];

function normalizeTag(tag: unknown): string {
  return String(tag ?? "").trim().toLowerCase().replaceAll("_", "-");
}

export function resolveSemanticLocale(candidates: string | Iterable<string> | null | undefined): SemanticLocale {
  const list = typeof candidates === "string"
    ? [candidates]
    : candidates && typeof candidates[Symbol.iterator] === "function"
      ? Array.from(candidates)
      : [];
  for (const raw of list) {
    const tag = normalizeTag(raw);
    if (!tag) continue;
    if (tag === "ja" || tag.startsWith("ja-")) return "ja";
    if (tag === "en" || tag.startsWith("en-")) return "en";
  }
  return "en";
}

export function detectSemanticLocale(
  navigatorObj: Pick<Navigator, "language" | "languages"> | null | undefined =
    typeof navigator === "undefined" ? null : navigator,
  documentObj: Document | null | undefined =
    typeof document === "undefined" ? null : document,
): SemanticLocale {
  const tags: string[] = [];
  if (navigatorObj) {
    if (Array.isArray(navigatorObj.languages)) tags.push(...navigatorObj.languages);
    if (typeof navigatorObj.language === "string" && navigatorObj.language) tags.push(navigatorObj.language);
  }
  if (tags.length) return resolveSemanticLocale(tags);
  const docLang = documentObj?.documentElement?.lang;
  if (typeof docLang === "string" && docLang.trim()) return resolveSemanticLocale(docLang);
  return "en";
}

export type SemanticMessages = {
  skipLink: string;
  heading: string;
  subtitle: string;
  selectPlaceholder: string;
  confirmPublishButton: string;
  emptyProjects: string;
  statusDraft: string;
  statusPublishRequested: (visibility: string) => string;
  queuedCount: (count: number) => string;
  previousPage: string;
  nextPage: string;
  confirmTitle: string;
  confirmProjectTerm: string;
  confirmProjectValue: (title: string, projectId: string) => string;
  confirmVisibilityTerm: string;
  confirmScope: string;
  confirmCancel: string;
  confirmApprove: string;
  disabledDraftRequired: string;
  appliedCreate: string;
  appliedGenerate: string;
  appliedPublish: string;
  cancelledPublish: string;
  actionLabels: Record<Operation, string>;
  paramLabels: Record<string, string>;
  visibilityLabels: Record<string, string>;
  rejections: Record<RejectionCode, string>;
};

export const SEMANTIC_MESSAGES: Record<SemanticLocale, SemanticMessages> = {
  ja: {
    skipLink: "動画プロジェクトへ移動",
    heading: "動画プロジェクト",
    subtitle: "生成と公開の依頼をこのタブに記録します。",
    selectPlaceholder: "選択してください",
    confirmPublishButton: "公開内容を確認",
    emptyProjects: "プロジェクトはまだありません。",
    statusDraft: "下書き",
    statusPublishRequested: (visibility) => `公開依頼済み（${visibility}）`,
    queuedCount: (count) => `生成待ち ${count} 件`,
    previousPage: "前へ",
    nextPage: "次へ",
    confirmTitle: "公開依頼を記録しますか？",
    confirmProjectTerm: "プロジェクト",
    confirmProjectValue: (title, projectId) => `${title}（${projectId}）`,
    confirmVisibilityTerm: "公開範囲",
    confirmScope: "記録先はこのタブです。外部サービスへの公開は別の工程です。",
    confirmCancel: "取り消す",
    confirmApprove: "公開依頼を記録",
    disabledDraftRequired: "下書きプロジェクトが必要です。",
    appliedCreate: "プロジェクトを作成しました。",
    appliedGenerate: "生成依頼をこのタブに記録しました。",
    appliedPublish: "公開依頼をこのタブに記録しました。",
    cancelledPublish: "公開依頼を取り消しました。",
    actionLabels: {
      "dougaka.project.create": "動画プロジェクトを作成",
      "dougaka.clip.generate": "クリップ生成を依頼",
      "dougaka.project.publish": "動画の公開を依頼",
    },
    paramLabels: {
      projectId: "プロジェクト ID",
      title: "タイトル",
      prompt: "プロンプト",
      visibility: "公開範囲",
    },
    visibilityLabels: {
      private: "非公開",
      aozora: "Aozora",
    },
    rejections: {
      UNKNOWN_OPERATION: "この操作は利用できません。",
      INVALID_ACTOR_KIND: "操作する主体の種別を確認してください。",
      INVALID_ACTOR_ID: "操作する主体の ID を確認してください。",
      TARGET_OBJECT_MISMATCH: "操作の対象が一致しません。",
      INVALID_PARAMETERS: "入力内容を確認してください。",
      PROJECT_EXISTS: "このプロジェクト ID は使用されています。",
      PROJECT_NOT_FOUND: "プロジェクトが見つかりません。",
      PUBLICATION_ALREADY_REQUESTED: "このプロジェクトの公開はすでに依頼されています。",
      UNKNOWN_CONFIRMATION: "確認をやり直してください。",
      HUMAN_APPROVAL_REQUIRED: "公開依頼には人による確認が必要です。",
    },
  },
  en: {
    skipLink: "Skip to video projects",
    heading: "Video projects",
    subtitle: "Record generation and publication requests in this tab.",
    selectPlaceholder: "Select an option",
    confirmPublishButton: "Review publication",
    emptyProjects: "No projects yet.",
    statusDraft: "Draft",
    statusPublishRequested: (visibility) => `Publication requested (${visibility})`,
    queuedCount: (count) => `${count} queued`,
    previousPage: "Previous",
    nextPage: "Next",
    confirmTitle: "Record publication request?",
    confirmProjectTerm: "Project",
    confirmProjectValue: (title, projectId) => `${title} (${projectId})`,
    confirmVisibilityTerm: "Visibility",
    confirmScope: "This is recorded in this tab only. Publishing to an external service is a separate step.",
    confirmCancel: "Cancel",
    confirmApprove: "Record request",
    disabledDraftRequired: "A draft project is required.",
    appliedCreate: "Project created.",
    appliedGenerate: "Generation request recorded in this tab.",
    appliedPublish: "Publication request recorded in this tab.",
    cancelledPublish: "Publication request cancelled.",
    actionLabels: {
      "dougaka.project.create": "Create video project",
      "dougaka.clip.generate": "Request clip generation",
      "dougaka.project.publish": "Request publication",
    },
    paramLabels: {
      projectId: "Project ID",
      title: "Title",
      prompt: "Prompt",
      visibility: "Visibility",
    },
    visibilityLabels: {
      private: "Private",
      aozora: "Aozora",
    },
    rejections: {
      UNKNOWN_OPERATION: "This action is not available.",
      INVALID_ACTOR_KIND: "Check the actor type for this action.",
      INVALID_ACTOR_ID: "Check the actor ID for this action.",
      TARGET_OBJECT_MISMATCH: "The target object does not match this action.",
      INVALID_PARAMETERS: "Check your input values.",
      PROJECT_EXISTS: "This project ID is already in use.",
      PROJECT_NOT_FOUND: "Project not found.",
      PUBLICATION_ALREADY_REQUESTED: "Publication has already been requested for this project.",
      UNKNOWN_CONFIRMATION: "Please restart the confirmation.",
      HUMAN_APPROVAL_REQUIRED: "Human confirmation is required to request publication.",
    },
  },
};

export function getSemanticMessages(locale: SemanticLocale | string = "ja"): SemanticMessages {
  return SEMANTIC_MESSAGES[resolveSemanticLocale(locale)];
}

export function localizedDisabledReason(reason: string, locale: SemanticLocale = "ja"): string {
  if (reason === SEMANTIC_MESSAGES.ja.disabledDraftRequired || reason === "DRAFT_PROJECT_REQUIRED") {
    return getSemanticMessages(locale).disabledDraftRequired;
  }
  return reason;
}
