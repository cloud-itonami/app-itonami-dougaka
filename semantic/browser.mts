import { detectSemanticLocale, getSemanticMessages, localizedDisabledReason } from "./i18n.ts";
import type { SemanticLocale } from "./i18n.ts";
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

export function mountSemanticStudio(anchor: HTMLElement, initialLocale?: SemanticLocale) {
  const document = anchor.ownerDocument;
  const view = document.defaultView;
  let locale: SemanticLocale = initialLocale ?? detectSemanticLocale(view?.navigator, document);
  const actor: Actor = { kind: "human", id: "studio-browser" };
  const session = createStudioSession();
  const panel = createNode(document, renderStudioPanel(locale)) as HTMLElement;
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
  skip.textContent = getSemanticMessages(locale).skipLink;
  anchor.parentElement?.prepend(skip);

  function syncStaticLabels() {
    const msg = getSemanticMessages(locale);
    skip.textContent = msg.skipLink;
    const heading = panel.querySelector(":scope > h2");
    if (heading) heading.textContent = msg.heading;
    const subtitle = panel.querySelector(":scope > p.studio-semantic-muted");
    if (subtitle) subtitle.textContent = msg.subtitle;
    for (const fieldset of panel.querySelectorAll<HTMLFieldSetElement>("[data-action]")) {
      const op = fieldset.dataset.action as Operation;
      const contract = operations[op];
      if (!contract) continue;
      const legend = fieldset.querySelector("legend");
      if (legend) legend.textContent = msg.actionLabels[op] ?? contract.label;
      for (const parameter of contract.parameters) {
        const id = `${op.replaceAll(".", "-")}-${parameter.name}`;
        const labelEl = fieldset.querySelector(`label[for="${id}"]`);
        if (labelEl) labelEl.textContent = msg.paramLabels[parameter.name] ?? parameter.label;
        if (parameter.options.length) {
          const select = fieldset.querySelector<HTMLSelectElement>(`select[id="${id}"]`);
          if (select) {
            const emptyOpt = select.querySelector('option[value=""]');
            if (emptyOpt) emptyOpt.textContent = msg.selectPlaceholder;
            for (const optDef of parameter.options) {
              const opt = select.querySelector(`option[value="${optDef.value}"]`);
              if (opt) opt.textContent = msg.visibilityLabels[optDef.value] ?? optDef.label;
            }
          }
        }
      }
      const submitBtn = fieldset.querySelector<HTMLButtonElement>("[data-submit]");
      if (submitBtn) {
        submitBtn.textContent = contract.confirmMode === "card"
          ? msg.confirmPublishButton
          : (msg.actionLabels[op] ?? contract.label);
      }
    }
  }

  function updateScreen() {
    const state = session.screen(cursors.at(-1));
    list.replaceChildren(createNode(document, renderProjectPage(state, cursors.length > 1, locale)));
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
      reason.textContent = disabled ? localizedDisabledReason(disabled.disabledReason, locale) : "";
      reason.hidden = !disabled;
    }
  }

  function announce(outcome: ActionOutcome, applied: string) {
    const msg = getSemanticMessages(locale);
    alert.hidden = outcome.status !== "rejected";
    alert.textContent = outcome.status === "rejected" ? msg.rejections[outcome.code] : "";
    message.textContent = outcome.status === "applied" ? applied :
      outcome.status === "cancelled" ? msg.cancelledPublish : "";
    if (outcome.status === "rejected") alert.focus();
  }

  function showConfirmation(card: ConfirmationCard, trigger: HTMLElement | null) {
    confirming = true;
    const dialog = createNode(document, renderConfirmation(card, locale)) as HTMLDialogElement;
    const finish = (decision: "approve" | "cancel") => {
      dialog.remove();
      confirming = false;
      const outcome = session.resolveConfirmation(card.id, decision, actor);
      updateScreen();
      announce(outcome, getSemanticMessages(locale).appliedPublish);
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
      const msg = getSemanticMessages(locale);
      announce(outcome, op === "dougaka.project.create" ? msg.appliedCreate : msg.appliedGenerate);
    });
  }

  view?.addEventListener("languagechange", () => {
    const next = detectSemanticLocale(view.navigator, document);
    if (next === locale) return;
    locale = next;
    syncStaticLabels();
    updateScreen();
  });

  message.tabIndex = -1;
  updateScreen();
  return session;
}

const anchor = typeof document === "undefined" ? null : document.querySelector<HTMLElement>("#dougaka-studio .studio-local");
if (anchor) mountSemanticStudio(anchor);
