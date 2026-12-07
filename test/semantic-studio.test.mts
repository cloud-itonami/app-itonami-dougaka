import assert from "node:assert/strict";
import test from "node:test";
import { createClient } from "@osdk/client";
import { $ontologyRid, createDougakaProject, generateDougakaClip, publishDougakaProject } from "../sdk/index.js";
import { detectSemanticLocale, getSemanticMessages, localizedDisabledReason, resolveSemanticLocale } from "../semantic/i18n.ts";
import { createStudioSession, operations } from "../semantic/session.mts";
import type { Operation } from "../semantic/session.mts";
import { renderConfirmation, renderProjectPage, renderStudioPanel } from "../semantic/view.mts";
import type { ViewNode } from "../semantic/view.mts";

const human = { kind: "human", id: "operator" };
const agent = { kind: "agent", id: "producer" };
const create = "dougaka.project.create";
const generate = "dougaka.clip.generate";
const publish = "dougaka.project.publish";
const createParams = { projectId: "p1", title: "夕方の海岸" };
const publishParams = { projectId: "p1", visibility: "aozora" };
const sessionForTest = () => createStudioSession(() => "2026-12-03T00:00:00.000Z");

function request(op: Operation, params: unknown, actor = human) {
  return { op, targetObjectApiName: operations[op].targetObjectApiName, actor, params };
}

test("Studio dispatch validates create and clip generation before edits and audits both", () => {
  const session = sessionForTest();
  const empty = session.screen();
  assert.equal(empty["screen/id"], "dougaka.studio");
  assert.equal(empty["screen/status"], "empty");
  assert.deepEqual(empty.ops, [create]);
  assert.deepEqual(empty.disabledOps.map((entry) => entry.op), [generate, publish]);
  const createRequest = request(create, createParams);
  assert.equal(session.dispatch({ ...createRequest, $validateOnly: true }).status, "validated");
  assert.deepEqual(session.screen(), empty);
  assert.equal(session.dispatch(createRequest).status, "applied");
  const draft = session.screen();
  assert.equal(draft["screen/status"], "ready");
  assert.deepEqual(draft.ops, [create, generate, publish]);
  assert.equal(draft.data.projects[0].status, "draft");

  const clip = request(generate, { projectId: "p1", prompt: "潮が引く様子" }, agent);
  assert.equal(session.dispatch({ ...clip, $validateOnly: true }).status, "validated");
  assert.deepEqual(session.screen(), draft);
  assert.equal(session.dispatch(clip).status, "applied");
  assert.deepEqual(session.screen().data.jobs, [{
    jobId: "clip-1", projectId: "p1", prompt: "潮が引く様子", status: "queued",
  }]);
  assert.deepEqual(session.audit().map(({ outcome, actor, dryRunValidated }) => [outcome, actor.kind, dryRunValidated]),
    [["validated", "human", true], ["applied", "human", true], ["validated", "agent", true], ["applied", "agent", true]]);
  assert.equal(session.audit().at(-1)?.actionApiName, "generate-dougaka-clip");
  assert.equal(JSON.stringify(session.audit()).includes("潮が引く様子"), false);
});

test("normal-entry guard rejections are audited and leave project and job state intact", () => {
  const session = sessionForTest();
  assert.equal(session.dispatch(request(create, createParams)).status, "applied");
  const before = session.screen();
  const failures = [
    [{ ...request(generate, { projectId: "p1", prompt: "海岸" }), actor: undefined }, "INVALID_ACTOR_KIND"],
    [request(create, { ...createParams, projectId: "p2" }, { kind: "worker", id: "operator" }), "INVALID_ACTOR_KIND"],
    [request(create, createParams, { kind: "human", id: " " }), "INVALID_ACTOR_ID"],
    [{ ...request(generate, { projectId: "p1", prompt: "海岸" }), targetObjectApiName: "VideoProject" }, "TARGET_OBJECT_MISMATCH"],
    [{ ...request(publish, publishParams), targetObjectApiName: "ClipRenderJob" }, "TARGET_OBJECT_MISMATCH"],
    [{ ...request(create, createParams), op: "missing.op" }, "UNKNOWN_OPERATION"],
    [request(create, createParams), "PROJECT_EXISTS"],
    [request(generate, { projectId: "missing", prompt: "海岸" }), "PROJECT_NOT_FOUND"],
    [request(generate, { projectId: "p1", prompt: " " }), "INVALID_PARAMETERS"],
    [request(generate, { projectId: "p1", prompt: "a".repeat(12001) }), "INVALID_PARAMETERS"],
    [request(publish, { ...publishParams, visibility: "public" }), "INVALID_PARAMETERS"],
    [request(publish, { ...publishParams, approvalReceiptId: "invented" }), "INVALID_PARAMETERS"],
  ] as const;
  for (const [input, code] of failures) {
    assert.deepEqual(session.dispatch(input), { status: "rejected", code });
    assert.deepEqual(session.screen(), before);
    const audit = session.audit().at(-1)!;
    assert.equal(audit.outcome, "rejected");
    assert.equal(audit.code, code);
    assert.equal(audit.dryRunValidated, false);
  }
  const mismatch = session.audit().find(({ op, code }) => op === generate && code === "TARGET_OBJECT_MISMATCH")!;
  assert.equal(mismatch.targetObjectApiName, "ClipRenderJob");
  assert.equal(mismatch.submittedTargetObjectApiName, "VideoProject");
});

test("publication is bound to a validated card, requires a human, and cannot be replayed", () => {
  const session = sessionForTest();
  session.dispatch(request(create, createParams));
  const original = session.screen().data;
  const input = request(publish, publishParams, agent);
  assert.equal(session.dispatch({ ...input, $validateOnly: true }).status, "validated");
  assert.deepEqual(session.screen().pending, []);
  const cancelled = session.dispatch(input);
  assert.equal(cancelled.status, "approval-required");
  assert.deepEqual(session.screen().data, original);
  assert.equal(session.resolveConfirmation(cancelled.card.id, "cancel", human).status, "cancelled");
  assert.deepEqual(session.screen().data, original);

  const allowed = session.dispatch(input);
  assert.equal(allowed.status, "approval-required");
  assert.deepEqual(session.resolveConfirmation(allowed.card.id, "approve", agent),
    { status: "rejected", code: "HUMAN_APPROVAL_REQUIRED" });
  assert.deepEqual(session.screen().data, original);

  const competing = session.dispatch(request(publish, { projectId: "p1", visibility: "private" }));
  assert.equal(competing.status, "approval-required");
  allowed.card.visibility = "private";
  assert.equal(session.resolveConfirmation(allowed.card.id, "approve", human).status, "applied");
  assert.deepEqual(session.screen().data.projects[0], {
    ...createParams, status: "publication-requested", visibility: "aozora",
  });
  const audit = session.audit().at(-1)!;
  assert.deepEqual(audit.actor, agent);
  assert.equal(audit.approvedBy, human.id);
  assert.equal(audit.approvalReceiptId, allowed.card.id);
  assert.equal(audit.projectId, "p1");
  assert.equal(audit.dryRunValidated, true);
  const applied = session.screen().data;
  assert.deepEqual(session.resolveConfirmation(competing.card.id, "approve", human),
    { status: "rejected", code: "PUBLICATION_ALREADY_REQUESTED" });
  assert.deepEqual(session.resolveConfirmation(allowed.card.id, "approve", human),
    { status: "rejected", code: "UNKNOWN_CONFIRMATION" });
  assert.deepEqual(session.screen().data, applied);
});

function allNodes(node: ViewNode): ViewNode[] {
  return "children" in node ? [node, ...node.children.flatMap(allNodes)] : [node];
}

test("Maker metadata drives labeled pure nodes and keeps project titles as text", () => {
  const session = sessionForTest();
  const untrustedTitle = '<img src=x onerror="alert(1)">';
  session.dispatch(request(create, { ...createParams, title: untrustedTitle }));
  const pending = session.dispatch(request(publish, publishParams));
  assert.equal(pending.status, "approval-required");
  const fields = allNodes(renderStudioPanel());
  const labels = new Set(fields.flatMap((node) => "tag" in node && node.tag === "label" ? [node.attrs.for] : []));
  for (const node of fields) {
    if ("tag" in node && "data-param" in node.attrs) assert.ok(labels.has(node.attrs.id));
  }
  assert.deepEqual(fields.flatMap((node) => "tag" in node && node.tag === "option" ? [node.attrs.value] : []),
    ["", "private", "aozora"]);
  const nodes = [renderProjectPage(session.screen(), false), renderConfirmation(pending.card)].flatMap(allNodes);
  assert.ok(nodes.some((node) => "text" in node && node.text === untrustedTitle));
  assert.ok(nodes.some((node) => "tag" in node && node.tag === "dialog" && node.attrs["aria-labelledby"]));
  assert.ok(nodes.every((node) => "text" in node || node.tag !== "h1"));
  assert.ok(nodes.every((node) => "text" in node || (node.tag !== "img" && !Object.hasOwn(node.attrs, "onerror"))));
});

test("the screen cursor pages projects and associated jobs together", () => {
  const session = sessionForTest();
  for (let number = 1; number <= 21; number++) {
    session.dispatch(request(create, { projectId: `p${number}`, title: `作品 ${number}` }));
  }
  session.dispatch(request(generate, { projectId: "p21", prompt: "海岸" }));
  const first = session.screen();
  assert.equal(first.data.projects.length, 20);
  assert.equal(first.nextCursor, "p20");
  assert.deepEqual(first.data.jobs, []);
  const last = session.screen(first.nextCursor);
  assert.deepEqual(last.data.projects.map((project) => project.projectId), ["p21"]);
  assert.equal(last.data.jobs[0].projectId, "p21");
  assert.equal(last.nextCursor, null);
});

test("the generated OSDK actions use wire VALIDATE_ONLY through the pinned client", async () => {
  const calls: { action: string; body: unknown }[] = [];
  const transport: typeof fetch = async (input, init) => {
    const wire = new Request(input, init);
    const parts = new URL(wire.url).pathname.split("/");
    if (wire.method === "GET") {
      const action = parts.at(-1)!;
      const contract = Object.values(operations).find((item) => item.definition.unsanitizedApiName === action)!;
      const parameters = Object.fromEntries(contract.parameters.map(({ sdkName, required }) => [sdkName, {
        dataType: sdkName === "objectToModifyParameter" ? { type: "object", objectTypeApiName: "VideoProject" } : { type: "string" },
        required,
      }]));
      return Response.json({
        apiName: action, status: "ACTIVE", parameters,
        operations: [{ type: action === "publish-dougaka-project" ? "modifyObject" : "createObject",
          objectTypeApiName: contract.targetObjectApiName }],
      });
    }
    assert.equal(wire.method, "POST");
    assert.equal(parts.at(-1), "apply");
    calls.push({ action: parts.at(-2)!, body: await wire.json() });
    return Response.json({ validation: { result: "VALID", submissionCriteria: [], parameters: {} } });
  };
  const client = createClient("https://dougaka.invalid", $ontologyRid, async () => "fixture", undefined, transport);
  const dryRun = { $validateOnly: true } as const;
  assert.equal((await client(createDougakaProject).applyAction(createParams, dryRun)).result, "VALID");
  assert.equal((await client(generateDougakaClip).applyAction({ projectId: "p1", prompt: "海岸" }, dryRun)).result, "VALID");
  assert.equal((await client(publishDougakaProject).applyAction({ objectToModifyParameter: "p1", visibility: "aozora" }, dryRun)).result, "VALID");
  const options = { mode: "VALIDATE_ONLY", returnEdits: "NONE" };
  assert.deepEqual(calls, [
    { action: "create-dougaka-project", body: { parameters: createParams, options } },
    { action: "generate-dougaka-clip", body: { parameters: { projectId: "p1", prompt: "海岸" }, options } },
    { action: "publish-dougaka-project", body: { parameters: { objectToModifyParameter: "p1", visibility: "aozora" }, options } },
  ]);
});

test("Semantic Studio renders zero Japanese text in en-US locale and complete Japanese in ja-JP", () => {
  const japaneseChar = /[\u3040-\u30ff\u3400-\u9fff\uff00-\uffef]/;
  assert.equal(resolveSemanticLocale(["en-US", "ja-JP"]), "en");
  assert.equal(resolveSemanticLocale(["ja-JP", "en-US"]), "ja");
  assert.equal(detectSemanticLocale({ languages: ["en-US"], language: "en-US" }, null), "en");
  assert.equal(detectSemanticLocale({ languages: ["ja-JP"], language: "ja-JP" }, null), "ja");

  const session = sessionForTest();
  session.dispatch(request(create, { projectId: "p1", title: "Coastal Short" }));
  const pending = session.dispatch(request(publish, { projectId: "p1", visibility: "private" }));
  assert.equal(pending.status, "approval-required");

  const enNodes = [
    renderStudioPanel("en"),
    renderProjectPage(session.screen(), true, "en"),
    renderConfirmation(pending.card, "en"),
  ].flatMap(allNodes);
  const enTexts = enNodes.flatMap((node) => ("text" in node ? [node.text] : []));
  assert.ok(enTexts.includes("Video projects"));
  assert.ok(enTexts.includes("Create video project"));
  assert.ok(enTexts.includes("Review publication"));
  assert.ok(enTexts.includes("Record publication request?"));
  for (const line of enTexts) {
    assert.ok(!japaneseChar.test(line), `en semantic UI leaked Japanese: ${line}`);
  }
  const enMsg = getSemanticMessages("en");
  for (const [code, text] of Object.entries(enMsg.rejections)) {
    assert.ok(!japaneseChar.test(text), `en rejection ${code} leaked Japanese: ${text}`);
  }
  const disabledEn = localizedDisabledReason(session.screen().disabledOps[0]?.disabledReason ?? "下書きプロジェクトが必要です。", "en");
  assert.equal(disabledEn, "A draft project is required.");
  assert.ok(!japaneseChar.test(disabledEn));

  const jaTexts = allNodes(renderStudioPanel("ja")).flatMap((node) => ("text" in node ? [node.text] : []));
  assert.ok(jaTexts.includes("動画プロジェクト"));
  assert.ok(jaTexts.includes("動画プロジェクトを作成"));
});
