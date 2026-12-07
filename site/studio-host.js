import {
  clientRuntimeProblems, createClientConsentHost,
  createClientOperationBroker,
} from './kotoba-client-runtime.js';
import { installConsentDisplayFix } from './studio-consent.js';
import {
  assertBrowserActionPayloadBudget, generationOrigin, hostSupportedOperations, localOrigin, localSelector, localService,
  requestedCapabilities, runtimeDescriptor, selector,
} from './studio-contract.js';
import {
  artifactDigest, artifactMediaInfo, buildGenerationRequest, jobIdFrom, jobStatusLabel, modelsFor, modes,
} from './studio-core.js';
import {
  detectLocale, formatErrorText, getStudioMessages, localDomainLabel, localPlaceholder, modeLabel, modeTitle,
} from './studio-i18n.js';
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

let locale = detectLocale();
const msg = () => getStudioMessages(locale);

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
installConsentDisplayFix({ dialog: consentDialog, localOrigin, getLocale: () => locale });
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
const state = {
  mode: 'image',
  catalog: null,
  token: '',
  jobs: [],
  selected: null,
  objectUrl: null,
  hasCustomMessage: false,
  hasCustomLocalMessage: false,
};
const $ = id => root.querySelector(`#${id}`);
const el = (tag, cls, text) => {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text != null) node.textContent = text;
  return node;
};

function syncDocumentLocale() {
  const t = msg();
  document.documentElement.lang = locale;
  document.title = t.documentTitle;
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute('content', t.documentDescription);
  const summary = document.querySelector('.dougaka-plan-details > summary');
  if (summary) summary.textContent = t.timelineSummary;
}

root.innerHTML = `<div class="studio-shell">
  <header class="studio-header"><div><p class="studio-kicker">ITONAMI / DOUGAKA</p>
    <h1>Studio</h1><p id="studio-subtitle"></p></div>
    <span id="studio-badge" class="studio-badge"></span></header>
  <nav class="studio-tabs" role="tablist"></nav>
  <div class="studio-grid"><section id="studio-compose" class="studio-card studio-compose">
    <div class="studio-card-head"><h2 id="studio-mode-title"></h2><span id="studio-model-count"></span></div>
    <div class="studio-control"><div class="studio-label-row"><label id="studio-token-label" for="studio-token"></label>
      <span id="studio-token-status" class="studio-token-status"></span></div>
      <div class="studio-inline"><input id="studio-token" type="password" autocomplete="off" spellcheck="false">
      <button id="studio-connect" type="button"></button><button id="studio-disconnect" type="button" disabled></button></div>
      <small id="studio-token-help"></small></div>
    <div class="studio-control"><label id="studio-model-label" for="studio-model"></label>
      <div class="studio-inline"><select id="studio-model"><option value=""></option></select>
      <button id="studio-catalog" type="button"></button></div></div>
    <div class="studio-control"><label id="studio-prompt-label" for="studio-prompt"></label>
      <textarea id="studio-prompt" rows="7" maxlength="12000"></textarea></div>
    <div class="studio-settings"><div class="studio-control"><label id="studio-aspect-label" for="studio-aspect"></label>
      <select id="studio-aspect"><option value="16:9"></option><option value="9:16"></option><option value="1:1"></option></select></div>
      <div class="studio-control"><label id="studio-seconds-label" for="studio-seconds"></label><input id="studio-seconds" type="number" min="1" max="120" value="4"></div>
      <div class="studio-control"><label id="studio-seed-label" for="studio-seed"></label><input id="studio-seed" type="number" min="0" max="2147483647" value="0"></div></div>
    <button id="studio-generate" class="studio-primary" type="button" aria-describedby="studio-generate-hint"></button>
    <small id="studio-generate-hint" class="studio-generate-hint"></small>
    <p id="studio-message" class="studio-message" role="status"></p>
  </section><section id="studio-results" class="studio-card studio-results">
    <div class="studio-card-head"><h2 id="studio-results-heading"></h2><span id="studio-job-count"></span></div>
    <div id="studio-jobs" class="studio-jobs"></div>
    <div class="studio-actions"><button id="studio-refresh" type="button" disabled></button>
      <button id="studio-artifact" type="button" disabled></button>
      <button id="studio-cancel" type="button" disabled></button></div>
    <div id="studio-preview" class="studio-preview" aria-live="polite"></div>
  </section></div>
  <section id="studio-local" class="studio-card studio-local">
    <div class="studio-card-head"><h2 id="studio-local-heading"></h2><span id="studio-local-badge"></span></div>
    <div class="studio-control"><label id="studio-local-domain-label" for="studio-local-domain"></label>
      <select id="studio-local-domain"><option value="project"></option>
      <option value="brand-kit"></option><option value="canvas"></option>
      <option value="marketing"></option></select></div>
    <div class="studio-control"><label id="studio-local-value-label" for="studio-local-value"></label>
      <textarea id="studio-local-value" rows="4" spellcheck="false"></textarea></div>
    <div class="studio-actions"><button id="studio-local-read" type="button"></button>
      <button id="studio-local-save" type="button"></button></div>
    <p id="studio-local-message" class="studio-message" role="status"></p>
  </section>
  <p id="studio-footnote" class="studio-footnote"></p>
</div>`;

function applyStaticStrings() {
  const t = msg();
  syncDocumentLocale();
  $('studio-subtitle').textContent = t.subtitle;
  $('studio-badge').textContent = t.badge;
  root.querySelector('.studio-tabs').setAttribute('aria-label', t.tabsAriaLabel);
  $('studio-compose').setAttribute('aria-label', t.composeAriaLabel);
  $('studio-results').setAttribute('aria-label', t.resultsAriaLabel);
  $('studio-local').setAttribute('aria-label', t.localAriaLabel);
  $('studio-token-label').textContent = t.tokenLabel;
  $('studio-token').placeholder = t.tokenPlaceholder;
  $('studio-connect').textContent = t.tokenSetButton;
  $('studio-disconnect').textContent = t.tokenClearButton;
  $('studio-token-help').textContent = t.tokenHelp;
  $('studio-model-label').textContent = t.modelLabel;
  $('studio-catalog').textContent = t.catalogRefreshButton;
  $('studio-aspect-label').textContent = t.aspectLabel;
  for (const option of $('studio-aspect').options) {
    option.textContent = t.aspectOptions[option.value] ?? option.value;
  }
  $('studio-seed-label').textContent = t.seedLabel;
  $('studio-generate').textContent = t.generateButton;
  if (!state.hasCustomMessage) $('studio-message').textContent = t.initialStatusMessage;
  $('studio-results-heading').textContent = t.resultsHeading;
  $('studio-refresh').textContent = t.refreshJobButton;
  $('studio-artifact').textContent = t.artifactButton;
  $('studio-cancel').textContent = t.cancelJobButton;
  $('studio-local-heading').textContent = t.localHeading;
  $('studio-local-badge').textContent = t.localBadge;
  $('studio-local-domain-label').textContent = t.localDomainLabel;
  for (const option of $('studio-local-domain').options) {
    option.textContent = localDomainLabel(option.value, locale);
  }
  $('studio-local-value-label').textContent = t.localValueLabel;
  $('studio-local-read').textContent = t.localReadButton;
  $('studio-local-save').textContent = t.localSaveButton;
  if (!state.hasCustomLocalMessage) $('studio-local-message').textContent = t.localInitialMessage;
  $('studio-footnote').textContent = t.footnote;
  const download = root.querySelector('.studio-download');
  if (download) download.textContent = t.downloadArtifact;
}

const setMessage = (message, error = false) => {
  state.hasCustomMessage = true;
  const node = $('studio-message');
  node.textContent = message;
  node.dataset.tone = error ? 'error' : 'info';
};
const errorText = (error, target = 'studio') => formatErrorText(error, { target, locale });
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
  try { body = await response.json(); } catch { throw new Error(msg().errors.noJsonResponse(response.status)); }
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
  for (const id of modeIds) {
    const button = el('button', 'studio-tab', modeLabel(id, locale));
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
    button.textContent = modeLabel(id, locale);
    button.className = active ? 'studio-tab is-active' : 'studio-tab';
    button.setAttribute('aria-selected', active ? 'true' : 'false');
    button.tabIndex = active ? 0 : -1;
  }
}

function updateGenerateState() {
  const t = msg();
  const select = $('studio-model');
  const hasModel = Boolean(select.value);
  const hasToken = Boolean(state.token);
  $('studio-disconnect').disabled = !hasToken;
  const tokenStatus = $('studio-token-status');
  tokenStatus.textContent = hasToken ? t.tokenStatusReady : t.tokenStatusUnset;
  tokenStatus.dataset.state = hasToken ? 'ready' : 'empty';
  $('studio-generate').disabled = !hasModel || !hasToken;
  const hint = $('studio-generate-hint');
  if (!state.catalog && !hasToken) hint.textContent = t.generateHintNoCatalogAndToken;
  else if (!state.catalog) hint.textContent = t.generateHintNoCatalog;
  else if (!hasModel) hint.textContent = t.generateHintNoModel;
  else if (!hasToken) hint.textContent = t.generateHintNoToken;
  else hint.textContent = '';
}

function renderMode() {
  const t = msg();
  renderTabs();
  $('studio-mode-title').textContent = modeTitle(state.mode, locale);
  $('studio-prompt-label').textContent = state.mode === 'voice' ? t.promptLabelVoice : t.promptLabelDefault;
  $('studio-prompt').placeholder = state.mode === 'voice' ? t.promptPlaceholderVoice : t.promptPlaceholderDefault;
  const secondsInput = $('studio-seconds');
  secondsInput.disabled = ['image', 'voice'].includes(state.mode);
  secondsInput.max = state.mode === 'video' ? '5' : '120';
  if (state.mode === 'video' && Number(secondsInput.value) > 5) secondsInput.value = '5';
  $('studio-seconds-label').textContent = state.mode === 'video' ? t.secondsLabelVideo : t.secondsLabelDefault;
  $('studio-aspect').disabled = ['voice', 'music', 'sfx'].includes(state.mode);
  $('studio-seed').disabled = state.mode === 'voice';
  const models = modelsFor(state.catalog, state.mode);
  const select = $('studio-model'); const previous = select.value;
  select.replaceChildren();
  const placeholderOption = !state.catalog
    ? t.modelInitialOption
    : models.length
      ? t.modelSelectOption
      : t.modelEmptyOption;
  select.append(el('option', null, placeholderOption));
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
  $('studio-model-count').textContent = t.modelCount(
    models.filter(model => ['production', 'verified'].includes(model.status)).length,
  );
  updateGenerateState();
}

function renderJobs() {
  const t = msg();
  $('studio-job-count').textContent = t.jobCount(state.jobs.length);
  const list = $('studio-jobs');
  const hadJobFocus = document.activeElement instanceof HTMLElement && list.contains(document.activeElement);
  list.replaceChildren();
  if (!state.jobs.length) list.append(el('p', 'studio-empty', t.jobsEmpty));
  let selectedButton = null;
  for (const job of state.jobs) {
    const isSelected = job.id === state.selected;
    const button = el('button', isSelected ? 'studio-job is-selected' : 'studio-job');
    button.type = 'button';
    button.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
    button.append(el('strong', null, `${modeLabel(job.mode, locale)} · ${job.model}`));
    button.append(el('span', 'studio-job-status', jobStatusLabel(job.status, locale)));
    const detailError = job.detail?.error;
    const errorLine = typeof detailError === 'string' ? detailError : detailError?.message;
    button.append(el('small', null, errorLine ? t.jobErrorPrefix(errorLine) : job.prompt.slice(0, 100)));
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
  const t = msg();
  const nextToken = $('studio-token').value.trim();
  if (!nextToken) {
    setMessage(state.token ? t.messages.tokenAlreadySet : t.messages.tokenEmpty, !state.token);
    return;
  }
  state.token = nextToken;
  $('studio-token').value = '';
  setMessage(t.messages.tokenSaved);
  updateGenerateState();
}

$('studio-connect').addEventListener('click', applyToken);
$('studio-token').addEventListener('keydown', (event) => {
  if (event.key === 'Enter') { event.preventDefault(); applyToken(); }
});
$('studio-disconnect').addEventListener('click', () => {
  state.token = ''; $('studio-token').value = ''; setMessage(msg().messages.tokenCleared); updateGenerateState();
});
$('studio-catalog').addEventListener('click', event => run(event.currentTarget, async () => {
  const catalog = await jsonResponse(await invoke('catalog', `${generationOrigin}/api/v1/generation/catalog`));
  state.catalog = catalog; renderMode();
  const t = msg();
  const message = catalog.configured === false
    ? t.messages.catalogUnconfigured
    : catalog.configured === true
      ? t.messages.catalogLoaded
      : t.messages.catalogListLoaded;
  setMessage(message, catalog.configured === false);
}));
$('studio-model').addEventListener('change', updateGenerateState);
$('studio-generate').addEventListener('click', event => run(event.currentTarget, async () => {
  const t = msg();
  const model = $('studio-model').value;
  if (!modelsFor(state.catalog, state.mode).some(entry => entry.id === model && ['production', 'verified'].includes(entry.status)))
    throw new Error(t.errors.selectVerifiedModel);
  if (!state.token) throw new Error(t.errors.tokenRequired);
  const prompt = $('studio-prompt').value.trim();
  const seconds = $('studio-seconds').disabled ? 4 : $('studio-seconds').value;
  const seed = $('studio-seed').disabled ? 0 : $('studio-seed').value;
  const body = buildGenerationRequest({ mode: state.mode, prompt, model,
    seconds, aspect: $('studio-aspect').value, seed, locale });
  const result = await jsonResponse(await invoke('submit', `${generationOrigin}/api/v1/generation`, 'POST', body));
  const id = jobIdFrom(result);
  if (!id) throw new Error(t.errors.missingJobId);
  state.jobs.unshift({ id, mode: state.mode, model, prompt, status: result.status ?? 'submitted', detail: result });
  state.selected = id; renderJobs(); setMessage(t.messages.jobSubmitted(id));
}));
$('studio-refresh').addEventListener('click', event => run(event.currentTarget, async () => {
  const job = state.jobs.find(item => item.id === state.selected);
  if (!job) return;
  const detail = await jsonResponse(await invoke('status', jobPath(job)));
  job.status = String(detail.status ?? 'unknown'); job.detail = detail;
  renderJobs(); setMessage(msg().messages.jobStatus(job.id, jobStatusLabel(job.status, locale)));
}));
$('studio-cancel').addEventListener('click', event => run(event.currentTarget, async () => {
  const job = state.jobs.find(item => item.id === state.selected);
  if (!job) return;
  await jsonResponse(await invoke('cancel', jobPath(job), 'DELETE'));
  job.status = 'cancelled'; renderJobs(); setMessage(msg().messages.jobCancelled(job.id));
}));
$('studio-artifact').addEventListener('click', event => run(event.currentTarget, async () => {
  const t = msg();
  const job = state.jobs.find(item => item.id === state.selected);
  if (!job || job.status !== 'done') return;
  const expected = artifactDigest(job.detail);
  if (!expected) throw new Error(t.errors.missingArtifactSha);
  const response = await invoke('artifact', jobPath(job, '/artifact'));
  if (!response.ok) throw new Error(t.errors.artifactFetchFailed(response.status));
  const declaredLength = Number(response.headers.get('content-length') ?? 0);
  if (declaredLength > MAX_ARTIFACT_BYTES) throw new Error(t.errors.artifactTooLarge);
  const bytes = await response.arrayBuffer();
  if (bytes.byteLength > MAX_ARTIFACT_BYTES) throw new Error(t.errors.artifactTooLarge);
  const actual = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', bytes)),
    byte => byte.toString(16).padStart(2, '0')).join('');
  if (actual !== expected) throw new Error(t.errors.artifactShaMismatch);
  if (state.objectUrl) URL.revokeObjectURL(state.objectUrl);
  const { mime, ext } = artifactMediaInfo(job.mode, response.headers.get('content-type') ?? '');
  state.objectUrl = URL.createObjectURL(new Blob([bytes], { type: mime }));
  const preview = $('studio-preview'); preview.replaceChildren();
  const media = el(job.mode === 'image' ? 'img' : job.mode === 'video' ? 'video' : 'audio');
  media.src = state.objectUrl;
  if (job.mode === 'image') media.alt = `${modeLabel(job.mode, locale)}: ${job.prompt.slice(0, 80)}`;
  else media.controls = true;
  if (job.mode === 'video') media.playsInline = true;
  preview.append(media);
  const link = el('a', 'studio-download', t.downloadArtifact);
  link.href = state.objectUrl;
  link.download = `${job.id}.${ext}`;
  preview.append(link); setMessage(t.messages.artifactVerified(job.id));
}));

const setLocalMessage = (message, error = false) => {
  state.hasCustomLocalMessage = true;
  const node = $('studio-local-message');
  node.textContent = message;
  node.dataset.tone = error ? 'error' : 'info';
};

const syncLocalPlaceholder = () => {
  const domain = $('studio-local-domain').value;
  $('studio-local-value').placeholder = localPlaceholder(domain, locale);
};
$('studio-local-domain').addEventListener('change', syncLocalPlaceholder);

$('studio-local-read').addEventListener('click', event => run(event.currentTarget, async () => {
  const t = msg();
  const domain = $('studio-local-domain').value;
  const result = await invokeLocal(domain, { mode: 'get' });
  if (!result?.ok) throw new Error(t.errors.localReadFailed((result?.errors ?? ['unknown']).join(', ')));
  $('studio-local-value').value = result.value == null ? '' : JSON.stringify(result.value, null, 2);
  setLocalMessage(t.messages.localLoaded(domain));
}, { target: 'local' }));
$('studio-local-save').addEventListener('click', event => run(event.currentTarget, async () => {
  const t = msg();
  const domain = $('studio-local-domain').value;
  let value;
  try { value = JSON.parse($('studio-local-value').value || 'null'); }
  catch { throw new Error(t.errors.invalidJson); }
  const payload = { mode: 'set', value };
  assertBrowserActionPayloadBudget(payload);
  const result = await invokeLocal(domain, payload);
  if (!result?.ok) throw new Error(t.errors.localSaveFailed((result?.errors ?? ['unknown']).join(', ')));
  setLocalMessage(t.messages.localSaved(domain));
}, { target: 'local' }));

window.addEventListener('languagechange', () => {
  const next = detectLocale();
  if (next === locale) return;
  locale = next;
  applyStaticStrings();
  syncLocalPlaceholder();
  renderMode();
  renderJobs();
});

window.addEventListener('pagehide', () => {
  state.token = '';
  if (state.objectUrl) URL.revokeObjectURL(state.objectUrl);
  consentHost.destroy();
}, { once: true });

initTabs();
applyStaticStrings();
syncLocalPlaceholder();
renderMode();
renderJobs();
