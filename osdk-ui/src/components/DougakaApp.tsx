import { useState } from "react";
import { useObservableClient, useOsdkAction, useOsdkObjects } from "@osdk/react";
import { useAwaiDesignSystem, type AwaiThemeSelection } from "../awai-theme-runtime";
import {
  ClipRenderJob,
  VideoProject,
  createDougakaProject,
  generateDougakaClip,
  publishDougakaProject,
} from "@itonami/dougaka-sdk";

type Locale = "ja" | "en";

export function DougakaApp() {
  const awaiDs = useAwaiDesignSystem("Asa");
  const [locale, setLocale] = useState<Locale>("ja");
  const [selectedProjectId, setSelectedProjectId] = useState<string>("proj-awai-launch-01");
  const [newTitle, setNewTitle] = useState("");
  const [clipPrompt, setClipPrompt] = useState("");
  const [statusMessage, setStatusMessage] = useState("");

  const observableClient = useObservableClient();
  const projectsQ = useOsdkObjects(VideoProject);
  const jobsQ = useOsdkObjects(ClipRenderJob);

  const createProjectAction = useOsdkAction(createDougakaProject);
  const generateClipAction = useOsdkAction(generateDougakaClip);
  const publishProjectAction = useOsdkAction(publishDougakaProject);

  const projects = projectsQ.data ?? [];
  const jobs = jobsQ.data ?? [];
  const isLoading = projectsQ.isLoading || jobsQ.isLoading;

  const activeProject =
    projects.find((p) => String(p.projectId) === selectedProjectId) ?? projects[0];
  const activeProjectId = String(activeProject?.projectId ?? selectedProjectId);
  const activeJobs = jobs.filter((j) => String(j.projectId) === activeProjectId);

  const t = (ja: string, en: string) => (locale === "ja" ? ja : en);

  async function refreshAll() {
    await Promise.all([
      observableClient.invalidateObjectType("VideoProject"),
      observableClient.invalidateObjectType("ClipRenderJob"),
    ]);
  }

  async function handleCreateProject() {
    const title = newTitle.trim();
    if (!title) return;
    const projectId = `proj-${Date.now().toString(36)}`;
    await createProjectAction.applyAction({ projectId, title });
    setNewTitle("");
    setSelectedProjectId(projectId);
    await refreshAll();
    setStatusMessage(t(`プロジェクト「${title}」を作成しました`, `Created project "${title}"`));
  }

  async function handleGenerateClip() {
    const prompt = clipPrompt.trim();
    if (!prompt || !activeProjectId) return;
    await generateClipAction.applyAction({ projectId: activeProjectId, prompt });
    setClipPrompt("");
    await refreshAll();
    setStatusMessage(t("クリップ生成ジョブをキューへ登録しました", "Queued clip render job"));
  }

  async function handlePublish(visibility: "private" | "aozora") {
    if (!activeProjectId) return;
    await publishProjectAction.applyAction({
      objectToModifyParameter: activeProjectId,
      visibility,
    });
    await refreshAll();
    setStatusMessage(
      t(
        `公開範囲を ${visibility === "aozora" ? "Aozora 公開申請" : "非公開"} に更新しました`,
        `Updated publication visibility to ${visibility}`,
      ),
    );
  }

  return (
    <div className="studio-shell">
      <header className="topbar">
        <div className="brand">
          <div className="badge-icon" aria-hidden="true">動</div>
          <div>
            <h1>{t("動画家 · Dougaka Studio", "Dougaka Studio")}</h1>
            <p className="subtitle">
              {t("Awai OS · Palantir @osdk/react 動画・音声制作スタジオ", "Awai OS · Palantir @osdk/react Media Studio")}
            </p>
          </div>
        </div>
        <div className="topbar-actions">
          <div className="awai-theme-switcher" role="group" aria-label={t("朝・昼・夜テーマ (OSDK)", "Asa / Hiru / Yoru Theme (OSDK)")}>
            {(
              [
                ["Asa", t("朝", "Asa")],
                ["Hiru", t("昼", "Hiru")],
                ["Yoru", t("夜", "Yoru")],
                ["Auto", t("自動", "Auto")],
              ] as Array<[AwaiThemeSelection, string]>
            ).map(([mode, label]) => (
              <button
                key={mode}
                type="button"
                className="awai-theme-pill"
                aria-pressed={awaiDs.selection === mode}
                onClick={() => awaiDs.setThemeSelection(mode)}
              >
                {label}
              </button>
            ))}
            <button
              type="button"
              className="awai-theme-pill"
              aria-pressed={awaiDs.motion === "reduced"}
              title={t("アニメーション軽減", "Toggle reduced motion")}
              onClick={awaiDs.toggleReducedMotion}
            >
              {awaiDs.motion === "reduced" ? t("静止", "Still") : t("動", "Motion")}
            </button>
          </div>
          <span className="pill ok">OSDK React · VideoProject / ClipRenderJob</span>
          <button
            type="button"
            className="btn ghost"
            onClick={() => setLocale((prev) => (prev === "ja" ? "en" : "ja"))}
          >
            {locale === "ja" ? "EN" : "日本語"}
          </button>
        </div>
      </header>

      {statusMessage && (
        <div role="status" className="banner">
          {statusMessage}
        </div>
      )}

      {isLoading ? (
        <div className="card">{t("スタジオを読み込み中…", "Loading studio…")}</div>
      ) : (
        <main className="studio-grid">
          <aside className="card sidebar">
            <h2>{t(`動画プロジェクト (${projects.length})`, `Projects (${projects.length})`)}</h2>
            <div className="form-col">
              <input
                aria-label={t("新規プロジェクト名", "New project title")}
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder={t("新しい動画プロジェクト名…", "New video project title…")}
              />
              <button type="button" className="btn primary" onClick={() => void handleCreateProject()}>
                {t("プロジェクトを作成", "Create Project")}
              </button>
            </div>
            <ul className="project-list">
              {projects.map((p) => {
                const pid = String(p.projectId);
                return (
                  <li key={pid}>
                    <button
                      type="button"
                      className={`project-item ${pid === activeProjectId ? "selected" : ""}`}
                      onClick={() => setSelectedProjectId(pid)}
                    >
                      <div className="row-title">{String(p.title)}</div>
                      <div className="row-meta">
                        {pid} · {String(p.status)} · {String(p.visibility)}
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>

          <section className="main-stage">
            <div className="card preview-card">
              <div className="stage-header">
                <div>
                  <h2>{String(activeProject?.title ?? t("プロジェクト未選択", "No Project"))}</h2>
                  <p className="row-meta">
                    ID: <code>{activeProjectId}</code> · {t("状態", "Status")}:{" "}
                    <strong>{String(activeProject?.status ?? "draft")}</strong> ·{" "}
                    {t("公開", "Visibility")}: <strong>{String(activeProject?.visibility ?? "private")}</strong>
                  </p>
                </div>
                <div className="row-actions">
                  <button type="button" className="btn ghost" onClick={() => void handlePublish("private")}>
                    {t("非公開", "Private")}
                  </button>
                  <button type="button" className="btn primary" onClick={() => void handlePublish("aozora")}>
                    {t("Aozora へ公開依頼", "Request Aozora Publish")}
                  </button>
                </div>
              </div>

              <div className="viewport-canvas" aria-label="Timeline preview">
                <div className="playhead-badge">1080p · 24fps · Local Awai Render</div>
                <div className="timeline-bars">
                  {activeJobs.map((j, idx) => (
                    <div key={String(j.jobId)} className={`clip-bar clip-${idx % 3}`}>
                      <span>#{idx + 1} {String(j.status)}</span>
                      <small>{String(j.prompt).slice(0, 42)}</small>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="card">
              <h2>{t(`クリップ生成キュー (${activeJobs.length})`, `Clip Render Queue (${activeJobs.length})`)}</h2>
              <div className="form-row">
                <input
                  aria-label={t("クリップ生成プロンプト", "Clip generation prompt")}
                  value={clipPrompt}
                  onChange={(e) => setClipPrompt(e.target.value)}
                  placeholder={t("例: 夕暮れの港に青い波が揺れる 4 秒クリップ", "e.g., 4s cinematic dusk harbor wave clip")}
                />
                <button type="button" className="btn primary" onClick={() => void handleGenerateClip()}>
                  {t("クリップを生成", "Generate Clip")}
                </button>
              </div>
              <ul className="job-list">
                {activeJobs.map((j) => (
                  <li key={String(j.jobId)} className="job-row">
                    <div>
                      <div className="row-title">{String(j.prompt)}</div>
                      <div className="row-meta">{String(j.jobId)} · {String(j.projectId)}</div>
                    </div>
                    <span className={`pill ${j.status === "completed" ? "ok" : "warn"}`}>
                      {String(j.status)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </main>
      )}
    </div>
  );
}
