import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import {
  NO_SEND_LINES,
  STUDIO_MESSAGES,
  bcp47Tag,
  detectLocale,
  formatErrorText,
  getStudioMessages,
  localDomainLabel,
  localPlaceholder,
  modeLabel,
  modeTitle,
  noSendLine,
  resolveLocale,
} from '../site/studio-i18n.js';
import { buildGenerationRequest, jobStatusLabel } from '../site/studio-core.js';
import { rewriteLocalConsentScopeText } from '../site/studio-consent.js';
import { localOrigin } from '../site/studio-contract.js';

const JAPANESE_CHAR = /[\u3040-\u30ff\u3400-\u9fff\uff00-\uffef]/;

function collectStrings(value, path = '', out = []) {
  if (typeof value === 'string') {
    out.push([path, value]);
  } else if (typeof value === 'function') {
    // Exercise formatters with representative arguments.
    const sample = value.length >= 2 ? value('job_1', 'Running') : value(2);
    out.push([`${path}()`, String(sample)]);
  } else if (value && typeof value === 'object') {
    for (const [key, entry] of Object.entries(value)) {
      collectStrings(entry, path ? `${path}.${key}` : key, out);
    }
  }
  return out;
}

function collectKeyPaths(value, path = '', out = []) {
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    for (const key of Object.keys(value).sort()) {
      collectKeyPaths(value[key], path ? `${path}.${key}` : key, out);
    }
  } else {
    out.push(path);
  }
  return out;
}

test('resolveLocale selects ja or en from BCP-47 tags and ordered preference lists', () => {
  assert.equal(resolveLocale('en-US'), 'en');
  assert.equal(resolveLocale('en-GB'), 'en');
  assert.equal(resolveLocale('en'), 'en');
  assert.equal(resolveLocale('ja-JP'), 'ja');
  assert.equal(resolveLocale('ja_JP'), 'ja');
  assert.equal(resolveLocale('ja'), 'ja');
  assert.equal(resolveLocale(['en-US', 'ja-JP']), 'en');
  assert.equal(resolveLocale(['ja-JP', 'en-US']), 'ja');
  assert.equal(resolveLocale(['fr-FR', 'ja-JP']), 'ja');
  assert.equal(resolveLocale(['fr-FR', 'de-DE']), 'en');
  assert.equal(resolveLocale([]), 'en');
  assert.equal(resolveLocale(null), 'en');
  assert.equal(bcp47Tag('en'), 'en-US');
  assert.equal(bcp47Tag('ja'), 'ja-JP');
});

test('detectLocale inspects navigator.languages, navigator.language, and documentElement.lang', () => {
  assert.equal(detectLocale({ navigatorObj: { languages: ['en-US', 'ja-JP'], language: 'ja-JP' } }), 'en');
  assert.equal(detectLocale({ navigatorObj: { languages: ['ja-JP', 'en-US'], language: 'en-US' } }), 'ja');
  assert.equal(detectLocale({ navigatorObj: { languages: [], language: 'ja-JP' } }), 'ja');
  assert.equal(detectLocale({ navigatorObj: { languages: [], language: 'en-US' } }), 'en');
  assert.equal(detectLocale({ navigatorObj: null, documentObj: { documentElement: { lang: 'ja' } } }), 'ja');
  assert.equal(detectLocale({ navigatorObj: null, documentObj: { documentElement: { lang: 'en' } } }), 'en');
  assert.equal(detectLocale({ navigatorObj: null, documentObj: null }), 'en');
});

test('English and Japanese studio dictionaries have identical key structure and zero Japanese in English', () => {
  assert.deepEqual(collectKeyPaths(STUDIO_MESSAGES.en), collectKeyPaths(STUDIO_MESSAGES.ja));
  const enStrings = collectStrings(STUDIO_MESSAGES.en);
  assert.ok(enStrings.length > 50);
  for (const [path, text] of enStrings) {
    assert.ok(!JAPANESE_CHAR.test(text), `English dictionary ${path} contains Japanese: ${text}`);
    assert.ok(!text.includes('GFTD') && !text.includes('MITHRIL'), `English dictionary ${path} contains disallowed brand`);
  }
  const jaStrings = collectStrings(STUDIO_MESSAGES.ja);
  for (const [path, text] of jaStrings) {
    assert.ok(!text.includes('GFTD') && !text.includes('MITHRIL'), `Japanese dictionary ${path} contains disallowed brand`);
  }
  assert.ok(!JAPANESE_CHAR.test(NO_SEND_LINES.en));
  assert.equal(modeLabel('image', 'en'), 'Image');
  assert.equal(modeLabel('image', 'ja'), '画像');
  assert.equal(modeTitle('video', 'en'), 'Create video');
  assert.equal(modeTitle('video', 'ja'), '動画をつくる');
  assert.equal(localDomainLabel('project', 'en'), 'Project');
  assert.equal(localDomainLabel('project', 'ja'), '企画');
  assert.ok(!JAPANESE_CHAR.test(localPlaceholder('canvas', 'en')));
});

test('studio-core validation, voice locale, and job statuses localize cleanly', () => {
  const base = { prompt: 'Sunset shoreline', model: 'wan2.2-ti2v-5b', seconds: 4, aspect: '16:9', seed: 7 };
  assert.equal(buildGenerationRequest({ ...base, mode: 'voice', locale: 'en-US' }).params.locale, 'en-US');
  assert.equal(buildGenerationRequest({ ...base, mode: 'voice', locale: 'ja-JP' }).params.locale, 'ja-JP');

  for (const bad of [
    { ...base, mode: 'invalid', locale: 'en' },
    { ...base, mode: 'video', prompt: '', locale: 'en' },
    { ...base, mode: 'video', model: '../bad', locale: 'en' },
    { ...base, mode: 'video', seed: -1, locale: 'en' },
    { ...base, mode: 'video', seconds: 6, locale: 'en' },
    { ...base, mode: 'music', seconds: 999, locale: 'en' },
    { ...base, mode: 'image', aspect: '4:3', locale: 'en' },
  ]) {
    assert.throws(
      () => buildGenerationRequest(bad),
      (err) => err instanceof Error && !JAPANESE_CHAR.test(err.message),
      `English error must contain no Japanese for ${JSON.stringify(bad)}`,
    );
  }

  for (const status of ['submitted', 'queued', 'running', 'processing', 'done', 'failed', 'cancelled', 'canceled', '']) {
    const enLabel = jobStatusLabel(status, 'en');
    const jaLabel = jobStatusLabel(status, 'ja');
    assert.ok(enLabel.length > 0 && !JAPANESE_CHAR.test(enLabel), `en status ${status} => ${enLabel}`);
    assert.ok(jaLabel.length > 0, `ja status ${status} => ${jaLabel}`);
  }
});

test('consent no-send line and error formatter localize cleanly without hardcoded Japanese in en', () => {
  const scope = `Service: dougaka-local\nEndpoint: ${localOrigin}\nAction: project`;
  const enScope = rewriteLocalConsentScopeText(scope, localOrigin, 'en-US');
  assert.ok(enScope.includes(noSendLine('en')));
  assert.ok(!JAPANESE_CHAR.test(enScope));
  const jaScope = rewriteLocalConsentScopeText(scope, localOrigin, 'ja-JP');
  assert.ok(jaScope.includes(noSendLine('ja')));

  for (const msg of [
    'client operation was not approved',
    'trusted consent UI is unavailable or busy',
    'browser operation payload exceeds budget',
  ]) {
    const enStudio = formatErrorText(new Error(msg), { target: 'studio', locale: 'en' });
    const enLocal = formatErrorText(new Error(msg), { target: 'local', locale: 'en' });
    assert.ok(!JAPANESE_CHAR.test(enStudio), `en studio error: ${enStudio}`);
    assert.ok(!JAPANESE_CHAR.test(enLocal), `en local error: ${enLocal}`);
  }
});

test('studio-host.js contains no hardcoded Japanese copy and syncs document lang/title/summary', async () => {
  const host = await readFile(new URL('../site/studio-host.js', import.meta.url), 'utf8');
  assert.ok(!JAPANESE_CHAR.test(host), 'studio-host.js must delegate all Japanese copy to studio-i18n.js');
  assert.ok(host.includes('document.documentElement.lang = locale'), 'studio-host.js updates html[lang]');
  assert.ok(host.includes("window.addEventListener('languagechange'"), 'studio-host.js reacts to languagechange');
  assert.ok(host.includes('.dougaka-plan-details > summary'), 'studio-host.js localizes timeline summary');
  assert.equal(getStudioMessages('en').documentTitle, 'Dougaka Studio — Itonami Media Studio');
});
