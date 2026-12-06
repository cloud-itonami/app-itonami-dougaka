import { getSemanticMessages } from "./i18n.ts";
import type { SemanticLocale } from "./i18n.ts";
import { operations, studioScreen } from "./session.mts";
import type { ConfirmationCard, Operation, StudioScreenState } from "./session.mts";

export type ViewNode = { text: string } | { tag: string; attrs: Record<string, string>; children: ViewNode[] };
const text = (value: string): ViewNode => ({ text: value });
const element = (tag: string, attrs: Record<string, string>, ...children: ViewNode[]): ViewNode => ({ tag, attrs, children });
const option = (value: string, label: string) => element("option", { value }, text(label));

function renderAction(op: Operation, contract: typeof operations[Operation], locale: SemanticLocale): ViewNode {
  const msg = getSemanticMessages(locale);
  const actionLabel = msg.actionLabels[op] ?? contract.label;
  const fields = contract.parameters.map((parameter) => {
    const id = `${op.replaceAll(".", "-")}-${parameter.name}`;
    const attrs: Record<string, string> = { id, "data-param": parameter.name };
    if (parameter.required) attrs.required = "";
    if (parameter.maxLength !== null) attrs.maxlength = String(parameter.maxLength);
    const paramLabel = msg.paramLabels[parameter.name] ?? parameter.label;
    const control = parameter.options.length
      ? element("select", attrs, option("", msg.selectPlaceholder),
        ...parameter.options.map(({ value, label }) => option(value, msg.visibilityLabels[value] ?? label)))
      : parameter.name === "prompt"
        ? element("textarea", { ...attrs, rows: "3" })
        : element("input", { ...attrs, type: "text" });
    return element("div", { class: "studio-control" }, element("label", { for: id }, text(paramLabel)), control);
  });
  return element("fieldset", { class: "studio-semantic-action", "data-action": op },
    element("legend", {}, text(actionLabel)),
    ...fields,
    element("button", { type: "button", class: "studio-primary", "data-submit": op },
      text(contract.confirmMode === "card" ? msg.confirmPublishButton : actionLabel)),
    element("p", { class: "studio-semantic-muted", "data-disabled-reason": "", hidden: "" }),
  );
}

export function renderStudioPanel(locale: SemanticLocale = "ja"): ViewNode {
  const msg = getSemanticMessages(locale);
  return element("section", { class: "studio-card studio-semantic", "data-screen": studioScreen, id: "dougaka-semantic-studio", tabindex: "-1" },
    element("h2", {}, text(msg.heading)),
    element("p", { class: "studio-semantic-muted" }, text(msg.subtitle)),
    element("div", { "data-projects": "" }),
    element("div", { class: "studio-semantic-actions" },
      ...Object.entries(operations).map(([op, contract]) => renderAction(op as Operation, contract, locale))),
    element("p", { role: "status", class: "studio-message", "data-action-status": "" }),
    element("p", { role: "alert", tabindex: "-1", class: "studio-message", "data-tone": "error", hidden: "" }),
  );
}

function visibilityLabel(visibility: string | undefined, locale: SemanticLocale): string | undefined {
  if (!visibility) return undefined;
  const msg = getSemanticMessages(locale);
  return msg.visibilityLabels[visibility]
    ?? operations["dougaka.project.publish"].parameters[1].options.find((item) => item.value === visibility)?.label;
}

export function renderProjectPage(state: StudioScreenState, hasPrevious: boolean, locale: SemanticLocale = "ja"): ViewNode {
  const msg = getSemanticMessages(locale);
  const projects = state.data.projects.length ? element("ul", { class: "studio-semantic-projects" },
    ...state.data.projects.map((project) => {
      const count = state.data.jobs.filter((job) => job.projectId === project.projectId).length;
      const status = project.status === "draft"
        ? msg.statusDraft
        : msg.statusPublishRequested(visibilityLabel(project.visibility, locale) ?? "");
      return element("li", {},
        element("strong", {}, text(project.title)),
        element("span", {}, text(`${project.projectId} · ${status} · ${msg.queuedCount(count)}`)));
    })) : element("p", { class: "studio-semantic-muted" }, text(msg.emptyProjects));
  return element("div", { "data-screen-status": state["screen/status"] }, projects,
    ...((hasPrevious || state.nextCursor) ? [element("div", { class: "studio-actions" },
      ...(hasPrevious ? [element("button", { type: "button", "data-page": "previous" }, text(msg.previousPage))] : []),
      ...(state.nextCursor ? [element("button", { type: "button", "data-page": "next" }, text(msg.nextPage))] : []),
    )] : []),
  );
}

export function renderConfirmation(card: ConfirmationCard, locale: SemanticLocale = "ja"): ViewNode {
  const msg = getSemanticMessages(locale);
  return element("dialog", {
    class: "studio-card studio-semantic-confirmation",
    "aria-labelledby": "dougaka-publish-title",
    "aria-describedby": "dougaka-publish-scope",
  },
    element("h2", { id: "dougaka-publish-title" }, text(msg.confirmTitle)),
    element("dl", {},
      element("dt", {}, text(msg.confirmProjectTerm)),
      element("dd", {}, text(msg.confirmProjectValue(card.title, card.projectId))),
      element("dt", {}, text(msg.confirmVisibilityTerm)),
      element("dd", {}, text(visibilityLabel(card.visibility, locale) ?? ""))),
    element("p", { id: "dougaka-publish-scope" },
      text(msg.confirmScope)),
    element("div", { class: "studio-actions" },
      element("button", { type: "button", autofocus: "", "data-decision": "cancel" }, text(msg.confirmCancel)),
      element("button", { type: "button", "data-decision": "approve" }, text(msg.confirmApprove))),
  );
}
