import { operations, studioScreen } from "./session.mts";
import type { ConfirmationCard, Operation, StudioScreenState } from "./session.mts";

export type ViewNode = { text: string } | { tag: string; attrs: Record<string, string>; children: ViewNode[] };
const text = (value: string): ViewNode => ({ text: value });
const element = (tag: string, attrs: Record<string, string>, ...children: ViewNode[]): ViewNode => ({ tag, attrs, children });
const option = (value: string, label: string) => element("option", { value }, text(label));

function renderAction(op: Operation, contract: typeof operations[Operation]): ViewNode {
  const fields = contract.parameters.map((parameter) => {
    const id = `${op.replaceAll(".", "-")}-${parameter.name}`;
    const attrs: Record<string, string> = { id, "data-param": parameter.name };
    if (parameter.required) attrs.required = "";
    if (parameter.maxLength !== null) attrs.maxlength = String(parameter.maxLength);
    const control = parameter.options.length
      ? element("select", attrs, option("", "選択してください"),
        ...parameter.options.map(({ value, label }) => option(value, label)))
      : parameter.name === "prompt"
        ? element("textarea", { ...attrs, rows: "3" })
        : element("input", { ...attrs, type: "text" });
    return element("div", { class: "studio-control" }, element("label", { for: id }, text(parameter.label)), control);
  });
  return element("fieldset", { class: "studio-semantic-action", "data-action": op },
    element("legend", {}, text(contract.label)),
    ...fields,
    element("button", { type: "button", class: "studio-primary", "data-submit": op },
      text(contract.confirmMode === "card" ? "公開内容を確認" : contract.label)),
    element("p", { class: "studio-semantic-muted", "data-disabled-reason": "", hidden: "" }),
  );
}

export function renderStudioPanel(): ViewNode {
  return element("section", { class: "studio-card studio-semantic", "data-screen": studioScreen, id: "dougaka-semantic-studio", tabindex: "-1" },
    element("h2", {}, text("動画プロジェクト")),
    element("p", { class: "studio-semantic-muted" }, text("生成と公開の依頼をこのタブに記録します。")),
    element("div", { "data-projects": "" }),
    element("div", { class: "studio-semantic-actions" },
      ...Object.entries(operations).map(([op, contract]) => renderAction(op as Operation, contract))),
    element("p", { role: "status", class: "studio-message", "data-action-status": "" }),
    element("p", { role: "alert", tabindex: "-1", class: "studio-message", "data-tone": "error", hidden: "" }),
  );
}

function visibilityLabel(visibility: string | undefined) {
  return operations["dougaka.project.publish"].parameters[1].options.find((item) => item.value === visibility)?.label;
}

export function renderProjectPage(state: StudioScreenState, hasPrevious: boolean): ViewNode {
  const projects = state.data.projects.length ? element("ul", { class: "studio-semantic-projects" },
    ...state.data.projects.map((project) => {
      const count = state.data.jobs.filter((job) => job.projectId === project.projectId).length;
      const status = project.status === "draft" ? "下書き" : `公開依頼済み（${visibilityLabel(project.visibility)}）`;
      return element("li", {},
        element("strong", {}, text(project.title)),
        element("span", {}, text(`${project.projectId} · ${status} · 生成待ち ${count} 件`)));
    })) : element("p", { class: "studio-semantic-muted" }, text("プロジェクトはまだありません。"));
  return element("div", { "data-screen-status": state["screen/status"] }, projects,
    ...((hasPrevious || state.nextCursor) ? [element("div", { class: "studio-actions" },
      ...(hasPrevious ? [element("button", { type: "button", "data-page": "previous" }, text("前へ"))] : []),
      ...(state.nextCursor ? [element("button", { type: "button", "data-page": "next" }, text("次へ"))] : []),
    )] : []),
  );
}

export function renderConfirmation(card: ConfirmationCard): ViewNode {
  return element("dialog", {
    class: "studio-card studio-semantic-confirmation",
    "aria-labelledby": "dougaka-publish-title",
    "aria-describedby": "dougaka-publish-scope",
  },
    element("h1", { id: "dougaka-publish-title" }, text("公開依頼を記録しますか？")),
    element("dl", {},
      element("dt", {}, text("プロジェクト")),
      element("dd", {}, text(`${card.title}（${card.projectId}）`)),
      element("dt", {}, text("公開範囲")),
      element("dd", {}, text(visibilityLabel(card.visibility) ?? ""))),
    element("p", { id: "dougaka-publish-scope" },
      text("記録先はこのタブです。外部サービスへの公開は別の工程です。")),
    element("div", { class: "studio-actions" },
      element("button", { type: "button", autofocus: "", "data-decision": "cancel" }, text("取り消す")),
      element("button", { type: "button", "data-decision": "approve" }, text("公開依頼を記録"))),
  );
}
