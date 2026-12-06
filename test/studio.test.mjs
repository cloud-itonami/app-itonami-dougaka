import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { artifactDigest, artifactMediaInfo, buildGenerationRequest, jobIdFrom, jobStatusLabel, modelsFor } from '../site/studio-core.js';
import { generationOrigin, localOrigin, runtimeDescriptor, requestedCapabilities } from '../site/studio-contract.js';

test('Murakumo catalog determines selectable modes without a bundled model guess', () => {
  assert.deepEqual(modelsFor(null, 'video'), []);
  const catalog = { configured: true, modalities: { video: [{ models: [
    { id: 'wan2.2-ti2v-5b', status: 'verified' }, { id: 'broken-model', status: 'broken' },
  ] }] } };
  assert.deepEqual(modelsFor(catalog, 'video'), [
    { id: 'wan2.2-ti2v-5b', status: 'verified' }, { id: 'broken-model', status: 'broken' },
  ]);
  assert.deepEqual(modelsFor({ ...catalog, configured: false }, 'video'), []);
  const { configured: _ignored, ...oldCatalog } = catalog;
  assert.equal(modelsFor(oldCatalog, 'video').length, 2);
  const withHosted = { ...catalog, modalities: { video: [{ models: [
    { id: 'local', status: 'verified', 'hosted?': false },
    { id: 'hosted-provider', status: 'production', 'hosted?': true },
  ] }] } };
  assert.deepEqual(modelsFor(withHosted, 'video'), [{ id: 'local', status: 'verified' }]);
});

test('generation requests have Murakumo modality shapes', () => {
  const base = { prompt: '夕方の海岸を走る', model: 'wan2.2-ti2v-5b', seconds: 4, aspect: '9:16', seed: 7 };
  assert.deepEqual(buildGenerationRequest({ ...base, mode: 'video' }), {
    type: 'video', model: base.model, input: { prompt: base.prompt },
    params: { frames: 97, seed: 7 },
  });
  assert.deepEqual(buildGenerationRequest({ ...base, mode: 'voice' }), {
    type: 'voice', model: base.model, input: { text: base.prompt }, params: { locale: 'ja-JP' },
  });
  assert.equal(buildGenerationRequest({ ...base, mode: 'music' }).params.sound_kind, 'music');
  assert.equal(buildGenerationRequest({ ...base, mode: 'sfx' }).params.sound_kind, 'sfx');
  assert.equal(buildGenerationRequest({ ...base, mode: 'image' }).params.width, 736);
  assert.throws(() => buildGenerationRequest({ ...base, mode: 'video', model: '../x' }), /モデル/);
  assert.throws(() => buildGenerationRequest({ ...base, mode: 'video', prompt: '' }), /プロンプト/);
  assert.throws(() => buildGenerationRequest({ ...base, mode: 'video', seconds: 6 }), /5 秒/);
});

test('job and artifact identities fail closed', () => {
  assert.equal(jobIdFrom({ jobId: 'job_123' }), 'job_123');
  assert.equal(jobIdFrom({ jobId: '../admin' }), null);
  assert.equal(artifactDigest({ artifacts: [{ contentHash: `sha256:${'a'.repeat(64)}` }] }), 'a'.repeat(64));
  assert.equal(artifactDigest({ artifacts: [{ contentHash: 'md5:123' }] }), null);
  assert.deepEqual(artifactMediaInfo('image', 'image/jpeg; charset=binary'), { mime: 'image/jpeg', ext: 'jpg' });
  assert.deepEqual(artifactMediaInfo('music', 'audio/mpeg'), { mime: 'audio/mpeg', ext: 'mp3' });
  assert.deepEqual(artifactMediaInfo('video', ''), { mime: 'video/mp4', ext: 'mp4' });
  assert.deepEqual(artifactMediaInfo('image', 'text/html'), { mime: 'image/png', ext: 'png' });
  assert.equal(jobStatusLabel('running'), '生成中');
  assert.equal(jobStatusLabel('done'), '完了');
  assert.equal(jobStatusLabel('cancelled'), '中止済み');
  assert.equal(jobStatusLabel('custom-state'), 'custom-state');
});

test('all external operations are bounded to the independent generation origin', () => {
  assert.deepEqual(requestedCapabilities, ['media/generation', 'media/project']);
  assert.deepEqual(runtimeDescriptor.operations.map(x => [x.operation, x.endpoint.method, x.endpoint.path]), [
    ['catalog', 'GET', '/api/v1/generation/catalog'],
    ['submit', 'POST', '/api/v1/generation'],
    ['status', 'GET', '/api/v1/generation/jobs/:jobId'],
    ['cancel', 'DELETE', '/api/v1/generation/jobs/:jobId'],
    ['artifact', 'GET', '/api/v1/generation/jobs/:jobId/artifact'],
    ['project', undefined, undefined],
    ['brand-kit', undefined, undefined],
    ['canvas', undefined, undefined],
    ['marketing', undefined, undefined],
  ]);
  assert.ok(runtimeDescriptor.operations.every(x => x.consent === 'each-operation'));
  const fetchOps = runtimeDescriptor.operations.filter(x => !('browser-action' in x.endpoint));
  assert.ok(fetchOps.every(x => x.endpoint.origin === generationOrigin));
  assert.deepEqual([...new Set(fetchOps.map(x => x.endpoint.origin))], [generationOrigin]);
});

test('browser-local management operations cause no fetch', () => {
  const localOps = runtimeDescriptor.operations.filter(x => 'browser-action' in x.endpoint);
  assert.deepEqual(localOps.map(x => x.operation), ['project', 'brand-kit', 'canvas', 'marketing']);
  assert.ok(localOps.every(x => x.service === 'dougaka-local' && x.capability === 'media/project'));
  assert.ok(localOps.every(x => x.endpoint.origin === localOrigin && x.endpoint['browser-action'] === x.operation));
  assert.ok(localOrigin !== generationOrigin);
});

test('studio host re-enables buttons, routes local errors locally, and preserves keyboard accessibility', async () => {
  const host = await readFile(new URL('../site/studio-host.js', import.meta.url), 'utf8');
  const css = await readFile(new URL('../site/studio.css', import.meta.url), 'utf8');
  assert.ok(host.includes('button.disabled = false;'), 'run() must re-enable buttons in finally');
  assert.ok(host.includes("{ target: 'local' }"), 'local read/save must route errors to local status');
  assert.ok(host.includes('role="tablist"'), 'mode tabs declare tablist role');
  assert.ok(host.includes("aria-pressed"), 'job selection exposes aria-pressed state');
  assert.ok(host.includes('media.alt ='), 'image artifact preview sets alt text');
  assert.ok(!css.includes('outline: none'), 'studio.css must not strip focus outlines with outline: none');
  assert.ok(css.includes(':focus-visible'), 'studio.css must provide visible keyboard focus styles');
});

test('compact landscape viewport CSS prevents 1280x800 bottom clipping while preserving scroll clearance and touch targets (DG2)', async () => {
  const css = await readFile(new URL('../site/studio.css', import.meta.url), 'utf8');
  const page = await readFile(new URL('../site/dougaka/page.cljc', import.meta.url), 'utf8');

  assert.match(css, /body\s*\{[^}]*margin:\s*0;/, 'body resets default 8px margin');
  assert.ok(page.includes(':name "theme-color" :content "#0c0d12"'), 'page.cljc mirrors dark theme-color metadata');

  const mediaStart = css.indexOf('@media (min-width: 761px) and (max-height: 860px)');
  assert.ok(mediaStart >= 0, 'studio.css defines @media (min-width: 761px) and (max-height: 860px)');
  const mediaOpen = css.indexOf('{', mediaStart);
  let depth = 0;
  let mediaEnd = -1;
  for (let i = mediaOpen; i < css.length; i += 1) {
    if (css[i] === '{') depth += 1;
    else if (css[i] === '}') {
      depth -= 1;
      if (depth === 0) {
        mediaEnd = i;
        break;
      }
    }
  }
  assert.ok(mediaEnd > mediaOpen, 'compact landscape media query block is well-formed');
  const block = css.slice(mediaOpen + 1, mediaEnd);

  for (const selector of [
    '.studio-shell',
    '.studio-header',
    '.studio-tabs',
    '.studio-card',
    '.studio-control',
    '.studio-control textarea',
    '.studio-primary',
    '.dougaka-plan-details',
  ]) {
    assert.ok(block.includes(selector), `compact landscape block styles ${selector}`);
  }
  assert.ok(block.includes('padding-block-end:'), 'compact landscape block preserves bottom scroll clearance');
  assert.ok(css.includes('.studio-shell') && css.includes('padding-block-end:'), 'base .studio-shell declares bottom scroll clearance');

  // Verify interactive targets are never shrunk below WCAG 2.2 AA 44px.
  const minBlockSizes = [...block.matchAll(/min-block-size:\s*(\d+)px/g)].map((m) => Number(m[1]));
  assert.ok(minBlockSizes.every((px) => px >= 44), `compact min-block-size values stay >= 44px: ${minBlockSizes}`);

  // Verify explicit textarea height overrides rows="7" and fits primary controls above y=800
  // on 1280x800 landscape screens (even accounting for Android system-bar insets leaving ~720px).
  const pxOf = (re, label) => {
    const match = block.match(re);
    assert.ok(match, `compact landscape block sets ${label}`);
    return Number(match[1]);
  };
  const shellTop = pxOf(/\.studio-shell\s*\{[^}]*padding-block-start:\s*max\((\d+)px/, '.studio-shell padding-block-start');
  const headerBottom = pxOf(/\.studio-header\s*\{[^}]*margin-bottom:\s*(\d+)px/, '.studio-header margin-bottom');
  const tabsBottom = pxOf(/\.studio-tabs\s*\{[^}]*margin-bottom:\s*(\d+)px/, '.studio-tabs margin-bottom');
  const cardPadY = pxOf(/\.studio-card\s*\{[^}]*padding:\s*(\d+)px/, '.studio-card vertical padding');
  const cardHeadBottom = pxOf(/\.studio-card-head\s*\{[^}]*margin-bottom:\s*(\d+)px/, '.studio-card-head margin-bottom');
  const controlBottom = pxOf(/\.studio-control\s*\{[^}]*margin-bottom:\s*(\d+)px/, '.studio-control margin-bottom');
  const textareaHeight = pxOf(/\.studio-control textarea\s*\{[^}]*height:\s*(\d+)px/, '.studio-control textarea height');
  const primaryMin = pxOf(/\.studio-primary\s*\{[^}]*min-block-size:\s*(\d+)px/, '.studio-primary min-block-size');

  // Conservative upper-bound estimate (48px coarse targets + labels + helper lines):
  const headerHeight = 76 + headerBottom;
  const tabsHeight = 49 + tabsBottom;
  const composeControlsHeight =
    cardPadY + 2 + (24 + cardHeadBottom) +
    (22 + 48 + 20 + controlBottom) + // token
    (22 + 48 + controlBottom) +      // model
    (22 + textareaHeight + controlBottom) + // prompt
    (22 + 48 + controlBottom);       // 画面比 / 長さ (秒) / seed
  const settingsBottomY = shellTop + headerHeight + tabsHeight + composeControlsHeight;
  const generateBottomY = settingsBottomY + primaryMin;
  assert.ok(settingsBottomY <= 640, `settings row must clear y=800 with room to spare (got ${settingsBottomY}px)`);
  assert.ok(generateBottomY <= 700, `primary submit button must stay visible inside 1280x800 landscape viewport (got ${generateBottomY}px)`);
});
