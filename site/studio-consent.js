// Consent display patch for Dougaka Studio (dougaka layer only). The canonical
// consent broker behind this dialog (app/vendor/kotoba-client-runtime.js) is
// an immutable pinned upstream copy: it always prints the operation's
// endpoint origin and opens the modal dialog synchronously from inside the
// click's input dispatch. Two device-observed defects are compensated here,
// at the display layer, without touching the pin:
//
//  1. Browser-action (local) operations print the inert
//     https://local.itonami.cloud origin as "Endpoint:", which reads like a
//     network destination. The scope dump is rewritten before the modal
//     opens: the inert endpoint line is dropped and an explicit no-send line
//     takes its place. Allowing still sends nothing — the handler only
//     touches localStorage and never fetches.
//  2. showModal() ran synchronously inside input dispatch; on the Android
//     WebView this intermittently stalls input (ANR "Input dispatching timed
//     out"). The modal open is deferred to the next task so the input
//     pipeline drains first; the consent promise semantics are unchanged.
//  3. The dialog's own words are English only. For a Japanese page they are
//     translated before it shows. Values (service, operation, origin, path)
//     are what the user decides on, so they are never translated or removed.

import { noSendLine, resolveLocale } from './studio-i18n.js';

// One display line stating that even an approval transmits nothing.
export const NO_SEND_LINE = noSendLine('ja');

/**
 * Rewrite the vendored consent scope dump for a browser-action consent:
 * drop the inert `Endpoint: <localOrigin>` line and put the no-send line in
 * its place. Network consents (any other endpoint) return byte-identical.
 */
export function rewriteLocalConsentScopeText(text, localOrigin, locale = 'ja') {
  const lines = String(text).split('\n');
  const index = lines.indexOf(`Endpoint: ${localOrigin}`);
  if (index === -1) return text;
  lines.splice(index, 1, noSendLine(locale));
  return lines.join('\n');
}

const CONSENT_WORDS_JA = Object.freeze({
  'External operation approval': '外部操作の確認',
  'Allow this operation once?': 'この操作を1回だけ許可しますか？',
  'This choice applies only to the displayed operation. Denying sends no request. Browser permissions do not approve subsequent operations.':
    'この選択は表示中の操作だけに適用されます。拒否すると何も送信しません。ブラウザの権限では、次の操作は許可されません。',
  Deny: '拒否',
  'Allow once': '1回だけ許可',
});
const SCOPE_LABELS_JA = Object.freeze({
  Service: 'サービス', Operation: '操作', Capability: '権限', Endpoint: '送信先', Action: '動作',
  'Data categories': 'データの種類', 'Delivery redirects': '転送先',
});

/** Translate the labels before the first colon of each scope line; keep every value as it is. */
export function localizeConsentScopeText(text, locale = 'ja') {
  if (resolveLocale(locale) !== 'ja') return text;
  return String(text).split('\n').map((line) => {
    const at = line.indexOf(': ');
    const label = at === -1 ? undefined : SCOPE_LABELS_JA[line.slice(0, at)];
    return label ? `${label}: ${line.slice(at + 2)}` : line;
  }).join('\n');
}

// The pinned dialog is reused, so remember its own English words and start from them each time.
const originalWords = new WeakMap();
function localizeConsentWords(dialog, locale) {
  const ja = resolveLocale(locale) === 'ja';
  const words = (source) => (ja ? CONSENT_WORDS_JA[source] ?? source : source);
  if (typeof dialog.querySelectorAll === 'function') {
    for (const node of dialog.querySelectorAll('h2, p, button')) {
      if (!originalWords.has(node)) originalWords.set(node, node.textContent);
      node.textContent = words(originalWords.get(node));
    }
  }
  if (typeof dialog.getAttribute === 'function') {
    if (!originalWords.has(dialog)) originalWords.set(dialog, dialog.getAttribute('aria-label'));
    dialog.setAttribute('aria-label', words(originalWords.get(dialog)));
    dialog.setAttribute('lang', ja ? 'ja' : 'en');
  }
}

/**
 * Wrap the canonical consent dialog's showModal: rewrite a browser-action
 * scope dump before it shows, and defer the modal open to the next task so
 * the WebView input pipeline drains before the modal traps input. The
 * synchronous countdown of the runtime (deny.focus/access checks) keeps
 * working: the open only happens once, and a disconnected dialog keeps the
 * runtime's synchronous rejection path.
 */
export function installConsentDisplayFix({ dialog, localOrigin, getLocale = () => 'ja' }) {
  if (!dialog || typeof dialog.showModal !== 'function') {
    throw new TypeError('a consent dialog element is required');
  }
  const open = dialog.showModal.bind(dialog);
  dialog.showModal = () => {
    const scope = typeof dialog.querySelector === 'function'
      ? dialog.querySelector('.kotoba-client-consent-scope')
      : null;
    const locale = getLocale();
    if (scope) {
      const rewritten = rewriteLocalConsentScopeText(scope.textContent ?? '', localOrigin, locale);
      scope.textContent = localizeConsentScopeText(rewritten, locale);
    }
    localizeConsentWords(dialog, locale);
    if (!dialog.isConnected) { open(); return; } // runtime's catch rejects this synchronously
    setTimeout(() => {
      if (!dialog.isConnected || dialog.open) return;
      try { open(); } catch { return; } // a failed open leaves the consent pending; destroy() settles it
      const firstButton = typeof dialog.querySelector === 'function'
        ? dialog.querySelector('button')
        : null;
      firstButton?.focus?.();
    }, 0);
  };
}
