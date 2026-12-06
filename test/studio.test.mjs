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
