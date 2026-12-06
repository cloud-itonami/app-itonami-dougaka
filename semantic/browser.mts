import { createStudioSession, operations } from "./session.mts";
import type { ActionOutcome, Actor, ConfirmationCard, Operation } from "./session.mts";
import { renderConfirmation, renderProjectPage, renderStudioPanel } from "./view.mts";
import type { ViewNode } from "./view.mts";

function createNode(document: Document, node: ViewNode): Node {
  if ("text" in node) return document.createTextNode(node.text);
  const element = document.createElement(node.tag);
  for (const [name, value] of Object.entries(node.attrs)) element.setAttribute(name, value);
  element.append(...node.children.map((child) => createNode(document, child)));
  return element;
}

const rejectionMessages: Record<Extract<ActionOutcome, { status: "rejected" }>["code"], string> = {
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
};

export function mountSemanticStudio(anchor: HTMLElement) {
  const document = anchor.ownerDocument;
  const actor: Actor = { kind: "human", id: "studio-browser" };
  const session = createStudioSession();
  const panel = createNode(document, renderStudioPanel()) as HTMLElement;
  const list = panel.querySelector<HTMLElement>("[data-projects]")!;
  const message = panel.querySelector<HTMLElement>("[data-action-status]")!;
  const alert = panel.querySelector<HTMLElement>('[role="alert"]')!;
  let cursors: (string | undefined)[] = [undefined];
  let confirming = false;
  anchor.after(panel);
  const projectSuggestions = document.createElement("datalist");
  projectSuggestions.id = "dougaka-semantic-project-ids";
  panel.append(projectSuggestions);
  for (const input of panel.querySelectorAll<HTMLInputElement>(
    '[data-action="dougaka.clip.generate"] [data-param="projectId"], [data-action="dougaka.project.publish"] [data-param="projectId"]',
  )) {
    input.setAttribute("list", projectSuggestions.id);
  }
  const skip = document.createElement("a");
  skip.className = "studio-semantic-skip";
  skip.href = "#dougaka-semantic-studio";
  skip.textContent = "動画プロジェクトへ移動";
  anchor.parentElement?.prepend(skip);

  function updateScreen() {
    const state = session.screen(cursors.at(-1));
    list.replaceChildren(createNode(document, renderProjectPage(state, cursors.length > 1)));
    const draftIds = state.data.projects.filter((project) => project.status === "draft").map((project) => project.projectId);
    projectSuggestions.replaceChildren(...draftIds.map((id) => {
      const opt = document.createElement("option");
      opt.value = id;
      return opt;
    }));
    list.querySelector("[data-page=next]")?.addEventListener("click", () => {
      if (state.nextCursor === null) return;
      cursors.push(state.nextCursor);
      updateScreen();
      list.querySelector<HTMLElement>("[data-page=previous]")?.focus();
    });
    list.querySelector("[data-page=previous]")?.addEventListener("click", () => {
      cursors.pop();
      updateScreen();
      list.querySelector<HTMLElement>("[data-page=next]")?.focus();
    });
    for (const fieldset of panel.querySelectorAll<HTMLFieldSetElement>("[data-action]")) {
      const disabled = state.disabledOps.find(({ op }) => op === fieldset.dataset.action);
      const reason = fieldset.querySelector<HTMLElement>("[data-disabled-reason]")!;
      fieldset.disabled = Boolean(disabled);
      reason.textContent = disabled?.disabledReason ?? "";
      reason.hidden = !disabled;
    }
  }

  function announce(outcome: ActionOutcome, applied: string) {
    alert.hidden = outcome.status !== "rejected";
    alert.textContent = outcome.status === "rejected" ? rejectionMessages[outcome.code] : "";
    message.textContent = outcome.status === "applied" ? applied :
      outcome.status === "cancelled" ? "公開依頼を取り消しました。" : "";
    if (outcome.status === "rejected") alert.focus();
  }

  function showConfirmation(card: ConfirmationCard, trigger: HTMLElement | null) {
    confirming = true;
    const dialog = createNode(document, renderConfirmation(card)) as HTMLDialogElement;
    const finish = (decision: "approve" | "cancel") => {
      dialog.remove();
      confirming = false;
      const outcome = session.resolveConfirmation(card.id, decision, actor);
      updateScreen();
      announce(outcome, "公開依頼をこのタブに記録しました。");
      if (outcome.status === "applied") message.focus();
      else if (outcome.status === "cancelled") {
        if (trigger && !trigger.closest("fieldset")?.disabled) trigger.focus();
        else message.focus();
      }
    };
    dialog.addEventListener("close", () => {
      const decision = dialog.returnValue === "approve" ? "approve" : "cancel";
      dialog.returnValue = "";
      finish(decision);
    }, { once: true });
    for (const button of dialog.querySelectorAll<HTMLButtonElement>("[data-decision]")) {
      button.addEventListener("click", () => dialog.close(button.dataset.decision));
    }
    panel.append(dialog);
    // Let the WebView finish input dispatch before the modal takes focus.
    setTimeout(() => {
      if (!dialog.isConnected || typeof dialog.showModal !== "function") {
        finish("cancel");
        return;
      }
      try {
        dialog.showModal();
      } catch {
        finish("cancel");
      }
    }, 0);
  }

  for (const button of panel.querySelectorAll<HTMLButtonElement>("[data-submit]")) {
    const fieldset = button.closest("fieldset")!;
    fieldset.addEventListener("keydown", (event) => {
      if (event.key === "Enter" && event.target instanceof HTMLInputElement && !fieldset.disabled) {
        event.preventDefault();
        button.click();
      }
    });
    button.addEventListener("click", () => {
      if (confirming) return;
      const op = button.dataset.submit as Operation;
      const controls = fieldset.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>("[data-param]");
      const params = Object.fromEntries([...controls].map((control) => [control.dataset.param, control.value]));
      const action = operations[op];
      const outcome = session.dispatch({ op, targetObjectApiName: action.targetObjectApiName, actor, params });
      if (outcome.status === "approval-required") {
        announce(outcome, "");
        showConfirmation(outcome.card, button);
        return;
      }
      if (outcome.status === "applied") {
        if (op === "dougaka.project.create") {
          const createdId = params.projectId.trim();
          for (const control of controls) control.value = "";
          for (const targetInput of panel.querySelectorAll<HTMLInputElement>(
            '[data-action="dougaka.clip.generate"] [data-param="projectId"], [data-action="dougaka.project.publish"] [data-param="projectId"]',
          )) {
            if (!targetInput.value.trim()) targetInput.value = createdId;
          }
        } else if (op === "dougaka.clip.generate") {
          const promptInput = fieldset.querySelector<HTMLTextAreaElement>('[data-param="prompt"]');
          if (promptInput) promptInput.value = "";
        }
      }
      updateScreen();
      announce(outcome, op === "dougaka.project.create" ? "プロジェクトを作成しました。" : "生成依頼をこのタブに記録しました。");
    });
  }

  message.tabIndex = -1;
  updateScreen();
  return session;
}

const anchor = typeof document === "undefined" ? null : document.querySelector<HTMLElement>("#dougaka-studio .studio-local");
if (anchor) mountSemanticStudio(anchor);
