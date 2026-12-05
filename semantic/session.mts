import type { Osdk } from "@osdk/client";
import {
  ClipRenderJob, VideoProject, createDougakaProject, generateDougakaClip, publishDougakaProject,
} from "../sdk/index.js";
import { studioActions } from "../sdk/studio-actions.js";

export const studioScreen = "dougaka.studio";
export const operations = {
  "dougaka.project.create": {
    ...studioActions[createDougakaProject.unsanitizedApiName],
    definition: createDougakaProject, confirmMode: "none",
  },
  "dougaka.clip.generate": {
    ...studioActions[generateDougakaClip.unsanitizedApiName],
    definition: generateDougakaClip, confirmMode: "none",
  },
  "dougaka.project.publish": {
    ...studioActions[publishDougakaProject.unsanitizedApiName],
    definition: publishDougakaProject, confirmMode: "card",
  },
} as const;

export type Operation = keyof typeof operations;
export type Actor = { kind: "human" | "agent"; id: string };
type ActorInput = { kind?: unknown; id?: unknown };
type Defined<T> = { [K in keyof T]-?: NonNullable<T[K]> };
type Project = Defined<Pick<Osdk.Instance<VideoProject>, "projectId" | "title" | "status" | "visibility">>;
type ClipJob = Defined<Pick<Osdk.Instance<ClipRenderJob>, "jobId" | "projectId" | "prompt" | "status">>;
type Visibility = "private" | "aozora";
type Parameters = Record<string, string>;

type Request = {
  op: string;
  targetObjectApiName?: unknown;
  actor?: ActorInput;
  params: unknown;
  $validateOnly?: boolean;
};

export type ConfirmationCard = {
  id: string;
  projectId: string;
  title: string;
  visibility: Visibility;
};

type ErrorCode = "UNKNOWN_OPERATION" | "INVALID_ACTOR_KIND" | "INVALID_ACTOR_ID" |
  "TARGET_OBJECT_MISMATCH" | "INVALID_PARAMETERS" | "PROJECT_EXISTS" | "PROJECT_NOT_FOUND" |
  "PUBLICATION_ALREADY_REQUESTED" | "UNKNOWN_CONFIRMATION" | "HUMAN_APPROVAL_REQUIRED";

export type ActionOutcome =
  | { status: "rejected"; code: ErrorCode }
  | { status: "approval-required"; card: ConfirmationCard }
  | { status: "validated" | "applied" | "cancelled" };

export type AuditRecord = {
  timestamp: string;
  screenId: typeof studioScreen;
  op: string;
  actionApiName: string | null;
  targetObjectApiName: string | null;
  submittedTargetObjectApiName: string | null;
  projectId: string | null;
  actor: { kind: Actor["kind"] | null; id: string | null };
  confirmationId: string | null;
  approvedBy: string | null;
  approvalReceiptId: string | null;
  outcome: ActionOutcome["status"];
  code: ErrorCode | null;
  dryRunValidated: boolean;
  route: "local";
};

const opNames = Object.keys(operations) as Operation[];
const publishOp = "dougaka.project.publish";
const pageSize = 20;

function findOperation(op: string): Operation | undefined {
  return opNames.find((name) => name === op);
}

function auditActor(actor: ActorInput | undefined): AuditRecord["actor"] {
  const kind = actor?.kind === "human" || actor?.kind === "agent" ? actor.kind : null;
  const id = typeof actor?.id === "string" && actor.id.trim() ? actor.id : null;
  return { kind, id };
}

function readParameters(op: Operation, input: unknown): Parameters | undefined {
  if (typeof input !== "object" || input === null || Array.isArray(input)) return;
  const submitted = input as Record<string, unknown>;
  const fields = operations[op].parameters;
  if (Object.keys(submitted).some((name) => !fields.some((field) => field.name === name))) return;
  const params: Parameters = {};
  for (const field of fields) {
    const value = Object.hasOwn(submitted, field.name) ? submitted[field.name] : undefined;
    if (!field.required && value === undefined) continue;
    if (typeof value !== "string" || !value.trim()) return;
    if (field.maxLength !== null && value.length > field.maxLength) return;
    if (field.options.length && !field.options.some((option) => option.value === value)) return;
    params[field.name] = value.trim();
  }
  return params;
}

export function createStudioSession(now = () => new Date().toISOString()) {
  const projects = new Map<string, Project>();
  const jobs = new Map<string, ClipJob>();
  const audit: AuditRecord[] = [];
  const pending = new Map<string, { request: Request; card: ConfirmationCard }>();
  let nextCard = 1;

  const handlers = {
    "dougaka.project.create": {
      target: VideoProject.apiName,
      applyAction({ projectId, title }: Required<createDougakaProject.Params>, options: { $validateOnly: boolean }): ErrorCode | undefined {
        if (projects.has(projectId)) return "PROJECT_EXISTS";
        if (!options.$validateOnly) projects.set(projectId, { projectId, title, status: "draft", visibility: "private" });
      },
    },
    "dougaka.clip.generate": {
      target: ClipRenderJob.apiName,
      applyAction({ projectId, prompt }: Required<generateDougakaClip.Params>, options: { $validateOnly: boolean }): ErrorCode | undefined {
        const code = requireDraft(projectId);
        if (code) return code;
        if (!options.$validateOnly) {
          const jobId = `clip-${jobs.size + 1}`;
          jobs.set(jobId, { jobId, projectId, prompt, status: "queued" });
        }
      },
    },
    "dougaka.project.publish": {
      target: VideoProject.apiName,
      applyAction(params: Required<publishDougakaProject.Params>, options: { $validateOnly: boolean }): ErrorCode | undefined {
        if (typeof params.objectToModifyParameter !== "string") return "INVALID_PARAMETERS";
        const projectId = params.objectToModifyParameter;
        const code = requireDraft(projectId);
        if (code) return code;
        const project = projects.get(projectId)!;
        if (!options.$validateOnly) {
          projects.set(projectId, { ...project, visibility: params.visibility, status: "publication-requested" });
        }
      },
    },
  };

  function requireDraft(projectId: string): ErrorCode | undefined {
    const project = projects.get(projectId);
    if (!project) return "PROJECT_NOT_FOUND";
    if (project.status !== "draft") return "PUBLICATION_ALREADY_REQUESTED";
  }

  function applyLocal(op: Operation, params: Parameters, $validateOnly: boolean) {
    const { projectId } = params;
    switch (op) {
      case "dougaka.project.create":
        return handlers[op].applyAction({ projectId, title: params.title }, { $validateOnly });
      case "dougaka.clip.generate":
        return handlers[op].applyAction({ projectId, prompt: params.prompt }, { $validateOnly });
      case "dougaka.project.publish":
        return handlers[op].applyAction({ objectToModifyParameter: projectId, visibility: params.visibility }, { $validateOnly });
    }
  }

  function record(
    request: Request,
    result: ActionOutcome,
    dryRunValidated = false,
    approval?: { id: string; humanId: string },
    confirmationId?: string,
  ): ActionOutcome {
    const op = findOperation(request.op);
    const contract = op && operations[op];
    audit.push({
      timestamp: now(),
      screenId: studioScreen,
      op: request.op,
      actionApiName: contract ? contract.definition.unsanitizedApiName : null,
      targetObjectApiName: contract ? contract.targetObjectApiName : null,
      submittedTargetObjectApiName: typeof request.targetObjectApiName === "string" ? request.targetObjectApiName : null,
      projectId: request.params && typeof request.params === "object" && "projectId" in request.params &&
        typeof request.params.projectId === "string" ? request.params.projectId.trim() : null,
      actor: auditActor(request.actor),
      confirmationId: confirmationId ?? approval?.id ?? null,
      approvedBy: approval?.humanId ?? null,
      approvalReceiptId: approval?.id ?? null,
      outcome: result.status,
      code: result.status === "rejected" ? result.code : null,
      dryRunValidated,
      route: "local",
    });
    return result;
  }

  function execute(request: Request, approval?: { id: string; humanId: string }): ActionOutcome {
    const reject = (code: ErrorCode, validated = false) =>
      record(request, { status: "rejected", code }, validated, approval);
    const op = findOperation(request.op);
    if (!op) return reject("UNKNOWN_OPERATION");
    const actor = auditActor(request.actor);
    if (!actor.kind) return reject("INVALID_ACTOR_KIND");
    if (!actor.id) return reject("INVALID_ACTOR_ID");
    const contract = operations[op];
    if (request.targetObjectApiName !== contract.targetObjectApiName ||
        handlers[op].target !== contract.targetObjectApiName) return reject("TARGET_OBJECT_MISMATCH");
    if (request.$validateOnly !== undefined && typeof request.$validateOnly !== "boolean") return reject("INVALID_PARAMETERS");
    const params = readParameters(op, request.params);
    if (!params) return reject("INVALID_PARAMETERS");

    const validation = applyLocal(op, params, true);
    if (validation) return reject(validation);
    if (request.$validateOnly === true) return record(request, { status: "validated" }, true);

    if (contract.confirmMode === "card" && !approval) {
      const project = projects.get(params.projectId)!;
      const card = {
        id: `publish-${nextCard++}`,
        projectId: params.projectId,
        title: project.title,
        visibility: params.visibility as Visibility,
      };
      pending.set(card.id, { request: { ...request, actor: { kind: actor.kind, id: actor.id }, params }, card });
      return record(request, { status: "approval-required", card: { ...card } }, true, undefined, card.id);
    }

    const code = applyLocal(op, params, false);
    return code ? reject(code, true) : record(request, { status: "applied" }, true, approval);
  }

  function resolveConfirmation(id: string, decision: "approve" | "cancel", approver: ActorInput): ActionOutcome {
    const item = pending.get(id);
    const request = {
      op: publishOp, targetObjectApiName: VideoProject.apiName, actor: approver,
      params: { projectId: item?.card.projectId },
    };
    const reject = (code: ErrorCode) => record(request, { status: "rejected", code }, false, undefined, id);
    const actor = auditActor(approver);
    if (!actor.kind) return reject("INVALID_ACTOR_KIND");
    if (!actor.id) return reject("INVALID_ACTOR_ID");
    if (actor.kind !== "human") return reject("HUMAN_APPROVAL_REQUIRED");
    if (decision !== "approve" && decision !== "cancel") return reject("INVALID_PARAMETERS");
    if (!item) return reject("UNKNOWN_CONFIRMATION");
    pending.delete(id);
    if (decision === "cancel") return record(request, { status: "cancelled" }, false, undefined, id);
    return execute(item.request, { id, humanId: actor.id });
  }

  function screen(cursor?: string) {
    const ids = [...projects.keys()];
    const offset = cursor === undefined ? 0 : ids.indexOf(cursor) + 1;
    const page = ids.slice(offset, offset + pageSize);
    const available = [...projects.values()].some((project) => project.status === "draft");
    const enabled = (op: Operation) => op === "dougaka.project.create" || available;
    return {
      "screen/id": studioScreen,
      "screen/status": projects.size ? "ready" as const : "empty" as const,
      data: {
        projects: page.map((id) => ({ ...projects.get(id)! })),
        jobs: [...jobs.values()].filter((job) => page.includes(job.projectId)).map((job) => ({ ...job })),
      },
      nextCursor: offset + pageSize < projects.size ? page.at(-1)! : null,
      ops: opNames.filter(enabled),
      disabledOps: opNames.filter((op) => !enabled(op)).map((op) => ({ op, disabledReason: "下書きプロジェクトが必要です。" })),
      pending: [...pending.values()].map(({ card }) => ({ ...card })),
      auditMeta: { route: "local" as const, ontologyApiName: "dougaka", primaryObjectApiName: VideoProject.apiName },
    };
  }

  return {
    dispatch: (request: Request) => execute(request),
    resolveConfirmation,
    screen,
    audit: () => audit.map((record) => ({ ...record, actor: { ...record.actor } })),
  };
}

export type StudioScreenState = ReturnType<ReturnType<typeof createStudioSession>["screen"]>;
