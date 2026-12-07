// The static app declares only the Murakumo generation protocol service.
// The canonical validator and consent broker are copied from the pinned
// wasm-webcomponent revision during the build, never reimplemented here.
export const generationOrigin = 'https://generation.murakumo.cloud';
const service = 'murakumo-generation';
const capability = 'media/generation';
const operation = (name, method, path, categories) => ({
  capability,
  service,
  operation: name,
  consent: 'each-operation',
  'data-categories': categories,
  endpoint: { origin: generationOrigin, method, path },
});

// Browser-local Higgsfield management state. These operations cause no fetch:
// the endpoint carries a browser-action and an inert origin that is never
// requested. The origin must still be a valid https origin that differs
// from the app origin, so the consent screen names the local service
// instead of implying a network call. It is deliberately NOT in the page
// CSP connect-src (studio-host.js only treats method-bearing operations
// as communication destinations).
export const localOrigin = 'https://local.itonami.cloud';
export const localCapability = 'media/project';
export const localService = 'dougaka-local';
const localOperation = (name, categories) => ({
  capability: localCapability,
  service: localService,
  operation: name,
  consent: 'each-operation',
  'data-categories': categories,
  endpoint: { origin: localOrigin, 'browser-action': name },
});

export const runtimeDescriptor = Object.freeze({
  schema: 'kotoba.app.client-runtime.v1',
  target: 'browser',
  profile: 'trusted-page-v1',
  entry: 'index.html',
  'local-state': { adapter: 'localstorage', schema: 'itonami.dougaka.v1', version: 1 },
  workers: [],
  operations: [
    operation('catalog', 'GET', '/api/v1/generation/catalog', []),
    operation('submit', 'POST', '/api/v1/generation', ['prompt', 'model', 'generation-settings', 'access-token']),
    operation('status', 'GET', '/api/v1/generation/jobs/:jobId', ['job-id', 'access-token']),
    operation('cancel', 'DELETE', '/api/v1/generation/jobs/:jobId', ['job-id', 'access-token']),
    operation('artifact', 'GET', '/api/v1/generation/jobs/:jobId/artifact', ['job-id', 'access-token']),
    localOperation('project', ['project-name', 'project-settings']),
    localOperation('brand-kit', ['brand-name', 'brand-assets']),
    localOperation('canvas', ['canvas-state']),
    localOperation('marketing', ['marketing-copy', 'share-targets']),
  ],
});

export const requestedCapabilities = Object.freeze([capability, localCapability]);
export const hostSupportedOperations = Object.freeze(runtimeDescriptor.operations.map(
  ({ capability: cap, service: svc, operation: name }) => [cap, svc, name]
));
export const selector = (name) => ({ capability, service, operation: name });
export const localSelector = (name) => ({ capability: localCapability, service: localService, operation: name });

// Shared browser-action payload budget matching pinned kotoba-client-runtime.js:
// canonical sorted-key JSON measured in JavaScript string.length (UTF-16 code units),
// never raw textarea character counts or UTF-8 byte lengths.
export const BROWSER_ACTION_PAYLOAD_MAX_LENGTH = 65536;

function isPlainRecord(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

export function isPlainBrowserPayload(value, depth = 0, ancestors = new Set()) {
  if (depth > 16) return false;
  if (value === null || typeof value === 'boolean' || typeof value === 'string') return true;
  if (typeof value === 'number') return Number.isFinite(value);
  if (typeof value !== 'object' || ancestors.has(value)) return false;
  if (!Array.isArray(value) && ![Object.prototype, null].includes(Object.getPrototypeOf(value))) return false;
  const descriptors = Object.getOwnPropertyDescriptors(value);
  if (Object.values(descriptors).some((descriptor) => descriptor.get || descriptor.set)) return false;
  const next = new Set(ancestors);
  next.add(value);
  return Object.values(value).every((child) => isPlainBrowserPayload(child, depth + 1, next));
}

export function canonicalBrowserPayload(value) {
  if (Array.isArray(value)) return `[${value.map(canonicalBrowserPayload).join(',')}]`;
  if (isPlainRecord(value)) {
    return `{${Object.keys(value).sort().map((key) => `${JSON.stringify(key)}:${canonicalBrowserPayload(value[key])}`).join(',')}}`;
  }
  return JSON.stringify(value);
}

export function assertBrowserActionPayloadBudget(payload) {
  if (!isPlainBrowserPayload(payload)) {
    throw new TypeError('browser operation requires bounded plain data');
  }
  const json = canonicalBrowserPayload(payload);
  if (typeof json !== 'string' || json.length > BROWSER_ACTION_PAYLOAD_MAX_LENGTH) {
    throw new Error('browser operation payload exceeds budget');
  }
  return json;
}
