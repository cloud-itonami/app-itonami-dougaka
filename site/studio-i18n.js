// Zero-dependency locale resolution and UI copy for Dougaka Studio (en / ja).
// Shared by studio-core.js, studio-consent.js, studio-host.js, and unit tests.

export const SUPPORTED_LOCALES = Object.freeze(['en', 'ja']);

function normalizeTag(tag) {
  return String(tag ?? '').trim().toLowerCase().replaceAll('_', '-');
}

/**
 * Resolve a supported UI locale ('en' | 'ja') from a single BCP-47 tag or an
 * ordered preference list (e.g. navigator.languages). Non-Japanese locales
 * default to 'en'.
 */
export function resolveLocale(candidates) {
  const list = typeof candidates === 'string'
    ? [candidates]
    : candidates && typeof candidates[Symbol.iterator] === 'function'
      ? Array.from(candidates)
      : [];
  for (const raw of list) {
    const tag = normalizeTag(raw);
    if (!tag) continue;
    if (tag === 'ja' || tag.startsWith('ja-')) return 'ja';
    if (tag === 'en' || tag.startsWith('en-')) return 'en';
  }
  return 'en';
}

/**
 * Detect the active UI locale from the runtime environment
 * (navigator.languages -> navigator.language -> documentElement.lang -> 'en').
 */
export function detectLocale({
  navigatorObj = typeof navigator === 'undefined' ? null : navigator,
  documentObj = typeof document === 'undefined' ? null : document,
} = {}) {
  const tags = [];
  if (navigatorObj) {
    if (Array.isArray(navigatorObj.languages)) tags.push(...navigatorObj.languages);
    if (typeof navigatorObj.language === 'string' && navigatorObj.language) tags.push(navigatorObj.language);
  }
  if (tags.length) return resolveLocale(tags);
  const docLang = documentObj?.documentElement?.lang;
  if (typeof docLang === 'string' && docLang.trim()) return resolveLocale(docLang);
  return 'en';
}

export function bcp47Tag(locale) {
  return resolveLocale(locale) === 'ja' ? 'ja-JP' : 'en-US';
}

export const NO_SEND_LINES = Object.freeze({
  ja: '送信: なし（この端末内で完結します。許可しても送信しません）',
  en: 'Transmission: None (stays on this device; allowing sends nothing)',
});

export function noSendLine(locale = 'ja') {
  return NO_SEND_LINES[resolveLocale(locale)];
}

export const STUDIO_MESSAGES = Object.freeze({
  ja: Object.freeze({
    documentTitle: 'dougaka Studio — Itonami メディア制作',
    documentDescription: '画像・動画・音声を Itonami のモデル基盤で制作します。Murakumo への操作は毎回確認します。timeline の ffmpeg 計画はブラウザ内で作ります。',
    subtitle: '画像・動画・声・音を Itonami のモデル基盤でつくる。',
    badge: 'ブラウザから直接接続 · 操作ごとに確認',
    tabsAriaLabel: '制作モード',
    composeAriaLabel: '生成設定',
    resultsAriaLabel: 'ジョブと作品',
    localAriaLabel: '制作管理（ブラウザ内）',
    modeLabels: Object.freeze({
      image: '画像',
      video: '動画',
      voice: 'ナレーション',
      music: '音楽',
      sfx: '効果音',
    }),
    modeTitles: Object.freeze({
      image: '画像をつくる',
      video: '動画をつくる',
      voice: 'ナレーションをつくる',
      music: '音楽をつくる',
      sfx: '効果音をつくる',
    }),
    tokenLabel: 'Murakumo access token',
    tokenStatusUnset: '未設定',
    tokenStatusReady: '設定済み（タブ内のみ）',
    tokenPlaceholder: 'このタブだけで保持',
    tokenSetButton: '設定',
    tokenClearButton: '解除',
    tokenHelp: 'トークンは保存しません。外部操作の前に送信先と内容を確認できます。',
    modelLabel: 'モデル',
    modelInitialOption: 'カタログを読み込んでください',
    modelSelectOption: 'モデルを選択',
    modelEmptyOption: '対応モデルがありません',
    catalogRefreshButton: 'モデルを更新',
    modelCount: (count) => `${count} 候補モデル`,
    promptLabelDefault: 'プロンプト',
    promptLabelVoice: '読み上げるテキスト',
    promptPlaceholderDefault: '被写体、動き、光、画角を記述',
    promptPlaceholderVoice: '読み上げる文章を入力',
    aspectLabel: '画面比',
    aspectOptions: Object.freeze({
      '16:9': '横 16:9',
      '9:16': '縦 9:16',
      '1:1': '正方形 1:1',
    }),
    secondsLabelDefault: '長さ（秒）',
    secondsLabelVideo: '長さ（秒・最大 5 秒）',
    seedLabel: 'seed',
    generateButton: '生成ジョブを送る',
    generateHintNoCatalogAndToken: 'モデルカタログを更新し、トークンを設定すると生成できます。',
    generateHintNoCatalog: '「モデルを更新」でカタログを読み込んでください。',
    generateHintNoModel: 'この制作モードで利用可能な検証済みモデルがありません。',
    generateHintNoToken: 'Murakumo access token を設定すると生成ジョブを送れます。',
    initialStatusMessage: 'モデルカタログを読み込むと制作を始められます。',
    resultsHeading: 'このタブの制作',
    jobCount: (count) => `${count} 件`,
    jobsEmpty: '生成した作品がここに並びます。',
    refreshJobButton: '状況を更新',
    artifactButton: '結果を確認',
    cancelJobButton: 'ジョブを中止',
    jobErrorPrefix: (line) => `エラー: ${line}`,
    downloadArtifact: '検証済み成果物を保存',
    localHeading: '制作管理',
    localBadge: 'このブラウザだけ · 保存も毎回確認',
    localDomainLabel: '管理対象',
    localDomains: Object.freeze({
      project: '企画',
      'brand-kit': 'ブランド',
      canvas: '構成盤',
      marketing: '広告展開',
    }),
    localValueLabel: '内容（JSON）',
    localPlaceholders: Object.freeze({
      project: '{"name": "秋の短編"}',
      'brand-kit': '{"name": "Itonami", "colors": ["#112233"]}',
      canvas: '{"nodes": [{"id": "n1", "kind": "image", "label": "冒頭"}], "edges": []}',
      marketing: '{"title": "予告", "copy": "告知文", "targets": ["web"]}',
    }),
    localReadButton: '読む',
    localSaveButton: '保存',
    localInitialMessage: '企画・ブランド・構成盤・広告展開は外部に送りません。',
    footnote: 'Murakumo のジョブは外部サービス上で実行されます。生成と結果取得は毎回確認を求めます。画面内の履歴はこのタブを閉じると消えます。',
    timelineSummary: 'timeline から ffmpeg 組み立て計画を作る',
    jobStatuses: Object.freeze({
      submitted: '送信済み',
      queued: '待機中',
      running: '生成中',
      processing: '生成中',
      done: '完了',
      failed: '失敗',
      cancelled: '中止済み',
      canceled: '中止済み',
      unknown: '不明',
    }),
    validationErrors: Object.freeze({
      unsupportedMode: '未対応の生成種別です',
      invalidPrompt: 'プロンプトを 1〜12000 文字で入力してください',
      invalidModel: 'モデルを選択してください',
      invalidSeed: 'seed は 0〜2147483647 の整数です',
      invalidSeconds: '長さは 1〜120 秒で指定してください',
      invalidAspect: '画面比を選択してください',
      videoTooLong: '動画は 1 ジョブ 5 秒までです',
    }),
    errors: Object.freeze({
      localNotApproved: '操作を取り消しました。このブラウザへの読み書きは行っていません。',
      studioNotApproved: '操作を取り消しました。Murakumo には送信していません。',
      consentBusy: '確認ダイアログが開いています。先に現在の確認を完了してください。',
      payloadTooLarge: '保存データが上限（64 KiB）を超えています。内容を小さくしてください。',
      noJsonResponse: (status) => `HTTP ${status}: JSON 応答がありません`,
      selectVerifiedModel: '公開カタログで利用可能なモデルを選択してください',
      tokenRequired: 'Murakumo access token を設定してください',
      missingJobId: 'ジョブ ID のない応答です。再送せず Murakumo 側の履歴を確認してください',
      missingArtifactSha: '成果物の SHA-256 が無いため取得を止めました',
      artifactFetchFailed: (status) => `成果物を取得できません: HTTP ${status}`,
      artifactTooLarge: '成果物が上限（100 MiB）を超えています',
      artifactShaMismatch: '成果物の SHA-256 が一致しません',
      localReadFailed: (reasons) => `読み込めません: ${reasons}`,
      invalidJson: 'JSON ではありません',
      localSaveFailed: (reasons) => `保存できません: ${reasons}`,
    }),
    messages: Object.freeze({
      tokenAlreadySet: 'トークンはすでに設定済みです。変更するには新しい値を入力してください。',
      tokenEmpty: 'トークンを入力してください。',
      tokenSaved: 'トークンをこのタブのメモリに設定しました。',
      tokenCleared: 'トークンを解除しました。',
      catalogUnconfigured: 'Murakumo の生成サービスは未設定です。モデルは選択できません。',
      catalogLoaded: 'モデルカタログを取得しました。実行はジョブ応答で確認します。',
      catalogListLoaded: 'モデル一覧を取得しました。サービスの実行可否は応答に無いため、生成ジョブの結果で確認します。',
      jobSubmitted: (id) => `ジョブ ${id} を受け付けました。状況の更新は手動です。`,
      jobStatus: (id, status) => `ジョブ ${id}: ${status}`,
      jobCancelled: (id) => `ジョブ ${id} を中止しました。`,
      artifactVerified: (id) => `ジョブ ${id} の成果物を SHA-256 で検証しました。`,
      localLoaded: (domain) => `${domain} を読み込みました。外部には送っていません。`,
      localSaved: (domain) => `${domain} をこのブラウザに保存しました。`,
    }),
  }),
  en: Object.freeze({
    documentTitle: 'Dougaka Studio — Itonami Media Studio',
    documentDescription: 'Create images, video, voice, and audio on Itonami\'s model platform. Every Murakumo action asks for confirmation. Timeline ffmpeg plans are built locally in the browser.',
    subtitle: 'Create images, video, voice, and audio on Itonami\'s model platform.',
    badge: 'Direct from browser · Confirm each action',
    tabsAriaLabel: 'Creation modes',
    composeAriaLabel: 'Generation settings',
    resultsAriaLabel: 'Jobs and outputs',
    localAriaLabel: 'Production management (browser-local)',
    modeLabels: Object.freeze({
      image: 'Image',
      video: 'Video',
      voice: 'Voice',
      music: 'Music',
      sfx: 'Sound FX',
    }),
    modeTitles: Object.freeze({
      image: 'Create image',
      video: 'Create video',
      voice: 'Create voiceover',
      music: 'Create music',
      sfx: 'Create sound FX',
    }),
    tokenLabel: 'Murakumo access token',
    tokenStatusUnset: 'Not set',
    tokenStatusReady: 'Set (this tab only)',
    tokenPlaceholder: 'Kept in this tab only',
    tokenSetButton: 'Set',
    tokenClearButton: 'Clear',
    tokenHelp: 'Tokens are never saved. You can review the destination and payload before any external action.',
    modelLabel: 'Model',
    modelInitialOption: 'Load the catalog first',
    modelSelectOption: 'Select a model',
    modelEmptyOption: 'No supported models',
    catalogRefreshButton: 'Refresh models',
    modelCount: (count) => `${count} ${count === 1 ? 'model' : 'models'}`,
    promptLabelDefault: 'Prompt',
    promptLabelVoice: 'Text to speak',
    promptPlaceholderDefault: 'Describe subject, motion, lighting, and framing',
    promptPlaceholderVoice: 'Enter the text to speak',
    aspectLabel: 'Aspect ratio',
    aspectOptions: Object.freeze({
      '16:9': 'Landscape 16:9',
      '9:16': 'Portrait 9:16',
      '1:1': 'Square 1:1',
    }),
    secondsLabelDefault: 'Duration (sec)',
    secondsLabelVideo: 'Duration (sec, max 5s)',
    seedLabel: 'Seed',
    generateButton: 'Submit generation job',
    generateHintNoCatalogAndToken: 'Refresh the model catalog and set a token to generate.',
    generateHintNoCatalog: 'Select "Refresh models" to load the catalog.',
    generateHintNoModel: 'No verified models are available for this mode.',
    generateHintNoToken: 'Set a Murakumo access token to submit generation jobs.',
    initialStatusMessage: 'Load the model catalog to start creating.',
    resultsHeading: 'Session jobs',
    jobCount: (count) => `${count} ${count === 1 ? 'job' : 'jobs'}`,
    jobsEmpty: 'Generated outputs will appear here.',
    refreshJobButton: 'Refresh status',
    artifactButton: 'View result',
    cancelJobButton: 'Cancel job',
    jobErrorPrefix: (line) => `Error: ${line}`,
    downloadArtifact: 'Save verified output',
    localHeading: 'Production management',
    localBadge: 'This browser only · Confirm every save',
    localDomainLabel: 'Category',
    localDomains: Object.freeze({
      project: 'Project',
      'brand-kit': 'Brand kit',
      canvas: 'Storyboard',
      marketing: 'Distribution',
    }),
    localValueLabel: 'Content (JSON)',
    localPlaceholders: Object.freeze({
      project: '{"name": "Autumn Short"}',
      'brand-kit': '{"name": "Itonami", "colors": ["#112233"]}',
      canvas: '{"nodes": [{"id": "n1", "kind": "image", "label": "Opening"}], "edges": []}',
      marketing: '{"title": "Teaser", "copy": "Launch copy", "targets": ["web"]}',
    }),
    localReadButton: 'Load',
    localSaveButton: 'Save',
    localInitialMessage: 'Projects, brand kits, storyboards, and distribution notes stay in this browser.',
    footnote: 'Murakumo jobs run on an external service. Every generation and download asks for confirmation. On-screen history clears when this tab closes.',
    timelineSummary: 'Build an ffmpeg assembly plan from a timeline',
    jobStatuses: Object.freeze({
      submitted: 'Submitted',
      queued: 'Queued',
      running: 'Generating',
      processing: 'Generating',
      done: 'Done',
      failed: 'Failed',
      cancelled: 'Cancelled',
      canceled: 'Cancelled',
      unknown: 'Unknown',
    }),
    validationErrors: Object.freeze({
      unsupportedMode: 'Unsupported generation mode',
      invalidPrompt: 'Enter a prompt between 1 and 12,000 characters',
      invalidModel: 'Select a model',
      invalidSeed: 'Seed must be an integer between 0 and 2,147,483,647',
      invalidSeconds: 'Duration must be between 1 and 120 seconds',
      invalidAspect: 'Select an aspect ratio',
      videoTooLong: 'Video jobs are limited to 5 seconds per job',
    }),
    errors: Object.freeze({
      localNotApproved: 'Action cancelled. Nothing was read from or written to this browser.',
      studioNotApproved: 'Action cancelled. Nothing was sent to Murakumo.',
      consentBusy: 'A confirmation dialog is already open. Complete it first.',
      payloadTooLarge: 'Saved data exceeds the 64 KiB limit. Reduce the content size.',
      noJsonResponse: (status) => `HTTP ${status}: response was not JSON`,
      selectVerifiedModel: 'Select an available model from the published catalog',
      tokenRequired: 'Set a Murakumo access token first',
      missingJobId: 'Response had no job ID. Check your Murakumo history before retrying',
      missingArtifactSha: 'Stopped download because the output had no SHA-256 digest',
      artifactFetchFailed: (status) => `Could not fetch output: HTTP ${status}`,
      artifactTooLarge: 'Output exceeds the 100 MiB limit',
      artifactShaMismatch: 'Output SHA-256 digest did not match',
      localReadFailed: (reasons) => `Could not load: ${reasons}`,
      invalidJson: 'Value is not valid JSON',
      localSaveFailed: (reasons) => `Could not save: ${reasons}`,
    }),
    messages: Object.freeze({
      tokenAlreadySet: 'A token is already set. Enter a new value to replace it.',
      tokenEmpty: 'Enter a token.',
      tokenSaved: 'Token stored in memory for this tab only.',
      tokenCleared: 'Token cleared.',
      catalogUnconfigured: 'Murakumo generation service is not configured. Models cannot be selected.',
      catalogLoaded: 'Loaded the model catalog. Execution availability is confirmed per job.',
      catalogListLoaded: 'Loaded the model list. Service readiness was omitted, so availability is confirmed per job.',
      jobSubmitted: (id) => `Job ${id} submitted. Refresh status manually.`,
      jobStatus: (id, status) => `Job ${id}: ${status}`,
      jobCancelled: (id) => `Job ${id} cancelled.`,
      artifactVerified: (id) => `Verified output for job ${id} with SHA-256.`,
      localLoaded: (domain) => `Loaded ${domain}. Nothing was sent externally.`,
      localSaved: (domain) => `Saved ${domain} in this browser.`,
    }),
  }),
});

export function getStudioMessages(locale = 'ja') {
  return STUDIO_MESSAGES[resolveLocale(locale)];
}

export function modeLabel(mode, locale = 'ja') {
  const dict = getStudioMessages(locale);
  return dict.modeLabels[mode] ?? String(mode ?? '');
}

export function modeTitle(mode, locale = 'ja') {
  const dict = getStudioMessages(locale);
  return dict.modeTitles[mode] ?? modeLabel(mode, locale);
}

export function localDomainLabel(domain, locale = 'ja') {
  const dict = getStudioMessages(locale);
  return dict.localDomains[domain] ?? String(domain ?? '');
}

export function localPlaceholder(domain, locale = 'ja') {
  const dict = getStudioMessages(locale);
  return dict.localPlaceholders[domain] ?? dict.localPlaceholders.project;
}

export function formatErrorText(error, { target = 'studio', locale = 'ja' } = {}) {
  const dict = getStudioMessages(locale);
  const message = error instanceof Error ? error.message : String(error);
  if (message.includes('client operation was not approved')) {
    return target === 'local' ? dict.errors.localNotApproved : dict.errors.studioNotApproved;
  }
  if (message.includes('trusted consent UI is unavailable or busy')) {
    return dict.errors.consentBusy;
  }
  if (message.includes('browser operation payload exceeds budget')) {
    return dict.errors.payloadTooLarge;
  }
  return message;
}
