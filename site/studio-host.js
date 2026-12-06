import {
  clientRuntimeProblems, createClientConsentHost,
  createClientOperationBroker,
} from './kotoba-client-runtime.js';
import { installConsentDisplayFix } from './studio-consent.js';
import { generationOrigin, hostSupportedOperations, localOrigin, localSelector, localService, requestedCapabilities,
  runtimeDescriptor, selector } from './studio-contract.js';
import {
  artifactDigest, artifactMediaInfo, buildGenerationRequest, jobIdFrom, jobStatusLabel, modelsFor, modes,
} from './studio-core.js';
import { DOMAINS, createLocalStore } from './studio-local.js';

const root = document.getElementById('dougaka-studio');
if (!root) throw new Error('Dougaka Studio mount is missing');
const problems = clientRuntimeProblems(runtimeDescriptor, requestedCapabilities);
if (problems.length) throw new Error(`Dougaka runtime declaration invalid: ${JSON.stringify(problems)}`);
// Only operations with a network method are real communication
// destinations; browser-action (local) operations cause no fetch, so
// their inert origin must not appear in the page CSP connect-src.
const networkOrigins = [...new Set(runtimeDescriptor.operations
  .filter((op) => op.endpoint?.method)
  .map((op) => op.endpoint.origin))];
if (networkOrigins.length !== 1 || networkOrigins[0] !== generationOrigin) {
  throw new Error('Dougaka CSP does not match declared services');
}

// The static verified page owns the host policy. Passing the declaration as an
// eligibility ceiling never grants consent: the canonical modal asks again for
// every catalog, submission, status, cancellation and artifact request.
const consentHost = createClientConsentHost();
// The pinned broker's dialog prints the inert local origin for browser-action
// operations and opens the modal synchronously inside the click dispatch;
// studio-consent corrects both at the display layer (vendored runtime stays
// byte-identical — see site/studio-consent.js).
const consentDialog = document.querySelector('dialog.kotoba-client-consent');
if (!consentDialog) throw new Error('Dougaka consent dialog is missing');
installConsentDisplayFix({ dialog: consentDialog, localOrigin });
// Browser-local Higgsfield management state: localStorage behind the same
// per-operation consent broker. Handlers never fetch; the canonical broker
// rejects any undeclared operation before consent is even asked.
const localStore = createLocalStore(window.localStorage);
const localOp = (domain) => async ({ payload }) => {
  if (payload?.mode === 'get') return localStore.read(domain);
  if (payload?.mode === 'set') return localStore.write(domain, payload?.value);
  return { ok: false, errors: ['unknown-mode'] };
};
const broker = createClientOperationBroker({
  runtime: runtimeDescriptor, requestedCapabilities,
  approvedOperations: runtimeDescriptor.operations, hostSupportedOperations, consentHost,
  browserAdapters: { [localService]: Object.fromEntries(DOMAINS.map(domain => [domain, localOp(domain)])) },
});
const state = { mode: 'image', catalog: null, token: '', jobs: [], selected: null, objectUrl: null };
const $ = id => root.querySelector(`#${id}`);
const el = (tag, cls, text) => {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text != null) node.textContent = text;
  return node;
};

root.innerHTML = `<div class="studio-shell">
  <header class="studio-header"><div><p class="studio-kicker">ITONAMI / DOUGAKA</p>
    <h1>Studio</h1><p>画像・動画・声・音を Itonami のモデル基盤でつくる。</p></div>
    <span class="studio-badge">ブラウザから直接接続 · 操作ごとに確認</span></header>
  <nav class="studio-tabs" role="tablist" aria-label="制作モード"></nav>
  <div class="studio-grid"><section class="studio-card studio-compose" aria-label="生成設定">
    <div class="studio-card-head"><h2 id="studio-mode-title">画像をつくる</h2><span id="studio-model-count"></span></div>
    <div class="studio-control"><div class="studio-label-row"><label for="studio-token">Murakumo access token</label>
      <span id="studio-token-status" class="studio-token-status">未設定</span></div>
      <div class="studio-inline"><input id="studio-token" type="password" autocomplete="off" spellcheck="false" placeholder="このタブだけで保持">
      <button id="studio-connect" type="button">設定</button><button id="studio-disconnect" type="button" disabled>解除</button></div>
      <small>トークンは保存しません。外部操作の前に送信先と内容を確認できます。</small></div>
    <div class="studio-control"><label for="studio-model">モデル</label>
      <div class="studio-inline"><select id="studio-model"><option value="">カタログを読み込んでください</option></select>
      <button id="studio-catalog" type="button">モデルを更新</button></div></div>
    <div class="studio-control"><label id="studio-prompt-label" for="studio-prompt">プロンプト</label>
      <textarea id="studio-prompt" rows="7" maxlength="12000" placeholder="被写体、動き、光、画角を記述"></textarea></div>
    <div class="studio-settings"><div class="studio-control"><label for="studio-aspect">画面比</label>
      <select id="studio-aspect"><option value="16:9">横 16:9</option><option value="9:16">縦 9:16</option><option value="1:1">正方形 1:1</option></select></div>
      <div class="studio-control"><label id="studio-seconds-label" for="studio-seconds">長さ（秒）</label><input id="studio-seconds" type="number" min="1" max="120" value="4"></div>
      <div class="studio-control"><label for="studio-seed">seed</label><input id="studio-seed" type="number" min="0" max="2147483647" value="0"></div></div>
    <button id="studio-generate" class="studio-primary" type="button" aria-describedby="studio-generate-hint">生成ジョブを送る</button>
    <small id="studio-generate-hint" class="studio-generate-hint"></small>
    <p id="studio-message" class="studio-message" role="status">モデルカタログを読み込むと制作を始められます。</p>
  </section><section class="studio-card studio-results" aria-label="ジョブと作品">
    <div class="studio-card-head"><h2>このタブの制作</h2><span id="studio-job-count">0 件</span></div>
    <div id="studio-jobs" class="studio-jobs"><p class="studio-empty">生成した作品がここに並びます。</p></div>
    <div class="studio-actions"><button id="studio-refresh" type="button" disabled>状況を更新</button>
      <button id="studio-artifact" type="button" disabled>結果を確認</button>
      <button id="studio-cancel" type="button" disabled>ジョブを中止</button></div>
    <div id="studio-preview" class="studio-preview" aria-live="polite"></div>
  </section></div>
  <section class="studio-card studio-local" aria-label="制作管理（ブラウザ内）">
    <div class="studio-card-head"><h2>制作管理</h2><span>このブラウザだけ · 保存も毎回確認</span></div>
    <div class="studio-control"><label for="studio-local-domain">管理対象</label>
      <select id="studio-local-domain"><option value="project">企画</option>
      <option value="brand-kit">ブランド</option><option value="canvas">構成盤</option>
      <option value="marketing">広告展開</option></select></div>
    <div class="studio-control"><label for="studio-local-value">内容（JSON）</label>
      <textarea id="studio-local-value" rows="4" spellcheck="false" placeholder='{"name": "秋の短編"}'></textarea></div>
    <div class="studio-actions"><button id="studio-local-read" type="button">読む</button>
      <button id="studio-local-save" type="button">保存</button></div>
    <p id="studio-local-message" class="studio-message" role="status">企画・ブランド・構成盤・広告展開は外部に送りません。</p>
  </section>
  <p class="studio-footnote">Murakumo のジョブは外部サービス上で実行されます。生成と結果取得は毎回確認を求めます。画面内の履歴はこのタブを閉じると消えます。</p>
</div>`;

const setMessage = (message, error = false) => {
  const node = $('studio-message');
  node.textContent = message;
  node.dataset.tone = error ? 'error' : 'info';
};
const errorText = (error, target = 'studio') => {
  const message = error instanceof Error ? error.message : String(error);
  if (message.includes('client operation was not approved')) {
    return target === 'local'
      ? '操作を取り消しました。このブラウザへの読み書きは行っていません。'
      : '操作を取り消しました。Murakumo には送信していません。';
  }
  if (message.includes('trusted consent UI is unavailable or busy')) {
    return '確認ダイアログが開いています。先に現在の確認を完了してください。';
  }
  if (message.includes('browser operation payload exceeds budget')) {
    return '保存データが上限（64 KiB）を超えています。内容を小さくしてください。';
  }
  return message;
};
const LOCAL_PLACEHOLDERS = Object.freeze({
  project: '{"name": "秋の短編"}',
  'brand-kit': '{"name": "GFTD", "colors": ["#112233"]}',
  canvas: '{"nodes": [{"id": "n1", "kind": "image", "label": "冒頭"}], "edges": []}',
  marketing: '{"title": "予告", "copy": "告知文", "targets": ["web"]}',
});
const MAX_ARTIFACT_BYTES = 100 * 1024 * 1024;
const jobPath = (job, suffix = '') => `${generationOrigin}/api/v1/generation/jobs/${encodeURIComponent(job.id)}${suffix}`;

async function invokeLocal(domain, body) {
  return broker.invoke(localSelector(domain), body);
}

async function invoke(name, url, method = 'GET', body = undefined) {
  const headers = { accept: 'application/json' };
  if (state.token && name !== 'catalog') headers.authorization = `Bearer ${state.token}`;
  if (body !== undefined) headers['content-type'] = 'application/json';
  const input = new Request(url, {
    method, headers, body: body === undefined ? undefined : JSON.stringify(body),
    mode: 'cors', credentials: 'omit', redirect: 'error', referrerPolicy: 'no-referrer',
  });
  return broker.invoke(selector(name), { input });
}

async function jsonResponse(response) {
  if (response.ok && response.status === 204) return {};
  let body;
  try { body = await response.json(); } catch { throw new Error(`HTTP ${response.status}: JSON 応答がありません`); }
  if (!response.ok) {
    const reason = body?.error?.message ?? body?.error ?? body?.message ?? response.statusText;
    throw new Error(`HTTP ${response.status}: ${typeof reason === 'string' ? reason : JSON.stringify(reason)}`);
  }
  return body;
}

const tabButtons = new Map();
function initTabs() {
  const nav = root.querySelector('.studio-tabs');
  nav.replaceChildren();
  const modeIds = Object.keys(modes);
  for (const [id, mode] of Object.entries(modes)) {
    const button = el('button', 'studio-tab', mode.label);
    button.type = 'button'; button.dataset.mode = id;
    button.setAttribute('role', 'tab');
    button.addEventListener('click', () => { state.mode = id; renderMode(); });
    button.addEventListener('keydown', (event) => {
      const idx = modeIds.indexOf(id);
      let next = null;
      if (event.key === 'ArrowRight') next = modeIds[(idx + 1) % modeIds.length];
      else if (event.key === 'ArrowLeft') next = modeIds[(idx - 1 + modeIds.length) % modeIds.length];
      else if (event.key === 'Home') next = modeIds[0];
      else if (event.key === 'End') next = modeIds.at(-1);
      if (!next) return;
      event.preventDefault();
      state.mode = next;
      renderMode();
      tabButtons.get(next)?.focus();
    });
    tabButtons.set(id, button);
    nav.append(button);
  }
}

function renderTabs() {
  for (const [id, button] of tabButtons) {
    const active = id === state.mode;
    button.className = active ? 'studio-tab is-active' : 'studio-tab';
    button.setAttribute('aria-selected', active ? 'true' : 'false');
    button.tabIndex = active ? 0 : -1;
  }
}

function updateGenerateState() {
  const select = $('studio-model');
  const hasModel = Boolean(select.value);
  const hasToken = Boolean(state.token);
  $('studio-disconnect').disabled = !hasToken;
  const tokenStatus = $('studio-token-status');
  tokenStatus.textContent = hasToken ? '設定済み（タブ内のみ）' : '未設定';
  tokenStatus.dataset.state = hasToken ? 'ready' : 'empty';
  $('studio-generate').disabled = !hasModel || !hasToken;
  const hint = $('studio-generate-hint');
  if (!state.catalog && !hasToken) hint.textContent = 'モデルカタログを更新し、トークンを設定すると生成できます。';
  else if (!state.catalog) hint.textContent = '「モデルを更新」でカタログを読み込んでください。';
  else if (!hasModel) hint.textContent = 'この制作モードで利用可能な検証済みモデルがありません。';
  else if (!hasToken) hint.textContent = 'Murakumo access token を設定すると生成ジョブを送れます。';
  else hint.textContent = '';
}

function renderMode() {
  renderTabs();
  $('studio-mode-title').textContent = `${modes[state.mode].label}をつくる`;
  $('studio-prompt-label').textContent = state.mode === 'voice' ? '読み上げるテキスト' : 'プロンプト';
  $('studio-prompt').placeholder = state.mode === 'voice' ? '読み上げる文章を入力' : '被写体、動き、光、画角を記述';
  const secondsInput = $('studio-seconds');
  secondsInput.disabled = ['image', 'voice'].includes(state.mode);
  secondsInput.max = state.mode === 'video' ? '5' : '120';
  if (state.mode === 'video' && Number(secondsInput.value) > 5) secondsInput.value = '5';
  $('studio-seconds-label').textContent = state.mode === 'video' ? '長さ（秒・最大 5 秒）' : '長さ（秒）';
  $('studio-aspect').disabled = ['voice', 'music', 'sfx'].includes(state.mode);
  $('studio-seed').disabled = state.mode === 'voice';
  const models = modelsFor(state.catalog, state.mode);
  const select = $('studio-model'); const previous = select.value;
  select.replaceChildren();
  select.append(el('option', null, models.length ? 'モデルを選択' : '対応モデルがありません'));
  select.firstChild.value = '';
  for (const model of models) {
    const opt = el('option', null, `${model.id} · ${model.status}`);
    opt.value = model.id;
    opt.disabled = !['production', 'verified'].includes(model.status);
    select.append(opt);
  }
  if (models.some(model => model.id === previous && ['production', 'verified'].includes(model.status)))
    select.value = previous;
  else {
    const preferred = models.find(model => ['production', 'verified'].includes(model.status));
    select.value = preferred?.id ?? '';
  }
  $('studio-model-count').textContent = `${models.filter(model => ['production', 'verified'].includes(model.status)).length} 候補モデル`;
  updateGenerateState();
}

function renderJobs() {
  $('studio-job-count').textContent = `${state.jobs.length} 件`;
  const list = $('studio-jobs');
  const hadJobFocus = document.activeElement instanceof HTMLElement && list.contains(document.activeElement);
  list.replaceChildren();
  if (!state.jobs.length) list.append(el('p', 'studio-empty', '生成した作品がここに並びます。'));
  let selectedButton = null;
  for (const job of state.jobs) {
    const isSelected = job.id === state.selected;
    const button = el('button', isSelected ? 'studio-job is-selected' : 'studio-job');
    button.type = 'button';
    button.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
    button.append(el('strong', null, `${modes[job.mode].label} · ${job.model}`));
    button.append(el('span', 'studio-job-status', jobStatusLabel(job.status)));
    const detailError = job.detail?.error;
    const errorLine = typeof detailError === 'string' ? detailError : detailError?.message;
    button.append(el('small', null, errorLine ? `エラー: ${errorLine}` : job.prompt.slice(0, 100)));
    button.addEventListener('click', () => {
      state.selected = job.id;
      if (state.objectUrl) URL.revokeObjectURL(state.objectUrl);
      state.objectUrl = null;
      $('studio-preview').replaceChildren();
      renderJobs();
    });
    if (isSelected) selectedButton = button;
    list.append(button);
  }
  if (hadJobFocus && selectedButton) selectedButton.focus();
  const selected = state.jobs.find(job => job.id === state.selected);
  $('studio-refresh').disabled = !selected;
  $('studio-cancel').disabled = !selected || ['done', 'failed', 'cancelled', 'canceled'].includes(selected.status);
  $('studio-artifact').disabled = !selected || selected.status !== 'done' || !artifactDigest(selected.detail);
}

async function run(button, action, { target = 'studio' } = {}) {
  button.disabled = true;
  try { await action(); }
  catch (error) {
    const text = errorText(error, target);
    if (target === 'local') setLocalMessage(text, true);
    else setMessage(text, true);
  }
  finally {
    button.disabled = false;
    updateGenerateState();
    renderJobs();
  }
}

function applyToken() {
  const nextToken = $('studio-token').value.trim();
  if (!nextToken) {
    setMessage(state.token
      ? 'トークンはすでに設定済みです。変更するには新しい値を入力してください。'
      : 'トークンを入力してください。', !state.token);
    return;
  }
  state.token = nextToken;
  $('studio-token').value = '';
  setMessage('トークンをこのタブのメモリに設定しました。');
  updateGenerateState();
}

$('studio-connect').addEventListener('click', applyToken);
$('studio-token').addEventListener('keydown', (event) => {
  if (event.key === 'Enter') { event.preventDefault(); applyToken(); }
});
$('studio-disconnect').addEventListener('click', () => {
  state.token = ''; $('studio-token').value = ''; setMessage('トークンを解除しました。'); updateGenerateState();
});
$('studio-catalog').addEventListener('click', event => run(event.currentTarget, async () => {
  const catalog = await jsonResponse(await invoke('catalog', `${generationOrigin}/api/v1/generation/catalog`));
  state.catalog = catalog; renderMode();
  const message = catalog.configured === false
    ? 'Murakumo の生成サービスは未設定です。モデルは選択できません。'
    : catalog.configured === true
      ? 'モデルカタログを取得しました。実行はジョブ応答で確認します。'
      : 'モデル一覧を取得しました。サービスの実行可否は応答に無いため、生成ジョブの結果で確認します。';
  setMessage(message, catalog.configured === false);
}));
$('studio-model').addEventListener('change', updateGenerateState);
$('studio-generate').addEventListener('click', event => run(event.currentTarget, async () => {
  const model = $('studio-model').value;
  if (!modelsFor(state.catalog, state.mode).some(entry => entry.id === model && ['production', 'verified'].includes(entry.status)))
    throw new Error('公開カタログで利用可能なモデルを選択してください');
  if (!state.token) throw new Error('Murakumo access token を設定してください');
  const prompt = $('studio-prompt').value.trim();
  const seconds = $('studio-seconds').disabled ? 4 : $('studio-seconds').value;
  const seed = $('studio-seed').disabled ? 0 : $('studio-seed').value;
  const body = buildGenerationRequest({ mode: state.mode, prompt, model,
    seconds, aspect: $('studio-aspect').value, seed });
  const result = await jsonResponse(await invoke('submit', `${generationOrigin}/api/v1/generation`, 'POST', body));
  const id = jobIdFrom(result);
  if (!id) throw new Error('ジョブ ID のない応答です。再送せず Murakumo 側の履歴を確認してください');
  state.jobs.unshift({ id, mode: state.mode, model, prompt, status: result.status ?? 'submitted', detail: result });
  state.selected = id; renderJobs(); setMessage(`ジョブ ${id} を受け付けました。状況の更新は手動です。`);
}));
$('studio-refresh').addEventListener('click', event => run(event.currentTarget, async () => {
  const job = state.jobs.find(item => item.id === state.selected);
  if (!job) return;
  const detail = await jsonResponse(await invoke('status', jobPath(job)));
  job.status = String(detail.status ?? 'unknown'); job.detail = detail;
  renderJobs(); setMessage(`ジョブ ${job.id}: ${jobStatusLabel(job.status)}`);
}));
$('studio-cancel').addEventListener('click', event => run(event.currentTarget, async () => {
  const job = state.jobs.find(item => item.id === state.selected);
  if (!job) return;
  await jsonResponse(await invoke('cancel', jobPath(job), 'DELETE'));
  job.status = 'cancelled'; renderJobs(); setMessage(`ジョブ ${job.id} を中止しました。`);
}));
$('studio-artifact').addEventListener('click', event => run(event.currentTarget, async () => {
  const job = state.jobs.find(item => item.id === state.selected);
  if (!job || job.status !== 'done') return;
  const expected = artifactDigest(job.detail);
  if (!expected) throw new Error('成果物の SHA-256 が無いため取得を止めました');
  const response = await invoke('artifact', jobPath(job, '/artifact'));
  if (!response.ok) throw new Error(`成果物を取得できません: HTTP ${response.status}`);
  const declaredLength = Number(response.headers.get('content-length') ?? 0);
  if (declaredLength > MAX_ARTIFACT_BYTES) throw new Error('成果物が上限（100 MiB）を超えています');
  const bytes = await response.arrayBuffer();
  if (bytes.byteLength > MAX_ARTIFACT_BYTES) throw new Error('成果物が上限（100 MiB）を超えています');
  const actual = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', bytes)),
    byte => byte.toString(16).padStart(2, '0')).join('');
  if (actual !== expected) throw new Error('成果物の SHA-256 が一致しません');
  if (state.objectUrl) URL.revokeObjectURL(state.objectUrl);
  const { mime, ext } = artifactMediaInfo(job.mode, response.headers.get('content-type') ?? '');
  state.objectUrl = URL.createObjectURL(new Blob([bytes], { type: mime }));
  const preview = $('studio-preview'); preview.replaceChildren();
  const media = el(job.mode === 'image' ? 'img' : job.mode === 'video' ? 'video' : 'audio');
  media.src = state.objectUrl;
  if (job.mode === 'image') media.alt = `${modes[job.mode].label}: ${job.prompt.slice(0, 80)}`;
  else media.controls = true;
  if (job.mode === 'video') media.playsInline = true;
  preview.append(media);
  const link = el('a', 'studio-download', '検証済み成果物を保存');
  link.href = state.objectUrl;
  link.download = `${job.id}.${ext}`;
  preview.append(link); setMessage(`ジョブ ${job.id} の成果物を SHA-256 で検証しました。`);
}));

const setLocalMessage = (message, error = false) => {
  const node = $('studio-local-message');
  node.textContent = message;
  node.dataset.tone = error ? 'error' : 'info';
};

const syncLocalPlaceholder = () => {
  const domain = $('studio-local-domain').value;
  $('studio-local-value').placeholder = LOCAL_PLACEHOLDERS[domain] ?? LOCAL_PLACEHOLDERS.project;
};
$('studio-local-domain').addEventListener('change', syncLocalPlaceholder);

$('studio-local-read').addEventListener('click', event => run(event.currentTarget, async () => {
  const domain = $('studio-local-domain').value;
  const result = await invokeLocal(domain, { mode: 'get' });
  if (!result?.ok) throw new Error(`読み込めません: ${(result?.errors ?? ['unknown']).join(', ')}`);
  $('studio-local-value').value = result.value == null ? '' : JSON.stringify(result.value, null, 2);
  setLocalMessage(`${domain} を読み込みました。外部には送っていません。`);
}, { target: 'local' }));
$('studio-local-save').addEventListener('click', event => run(event.currentTarget, async () => {
  const domain = $('studio-local-domain').value;
  let value;
  try { value = JSON.parse($('studio-local-value').value || 'null'); }
  catch { throw new Error('JSON ではありません'); }
  const result = await invokeLocal(domain, { mode: 'set', value });
  if (!result?.ok) throw new Error(`保存できません: ${(result?.errors ?? ['unknown']).join(', ')}`);
  setLocalMessage(`${domain} をこのブラウザに保存しました。`);
}, { target: 'local' }));

window.addEventListener('pagehide', () => {
  state.token = '';
  if (state.objectUrl) URL.revokeObjectURL(state.objectUrl);
  consentHost.destroy();
}, { once: true });
initTabs(); syncLocalPlaceholder(); renderMode(); renderJobs();
