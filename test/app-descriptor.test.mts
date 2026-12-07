import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { readdir, readFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import test from "node:test";
import { fileURLToPath, pathToFileURL } from "node:url";
import {
  ClipRenderJob,
  VideoProject,
  createDougakaProject,
  generateDougakaClip,
  publishDougakaProject,
} from "../sdk/index.js";
import { studioActions } from "../sdk/studio-actions.js";
import { createStudioSession, operations as semanticOperations, studioScreen } from "../semantic/session.mts";

type OperationDescriptor = {
  capability: string;
  service: string;
  operation: string;
  consent: string;
  "data-categories": string[];
  endpoint:
    | { origin: string; method: string; path: string }
    | { origin: string; "browser-action": string };
};

type ClientRuntimeDescriptor = {
  schema: string;
  target: string;
  profile: string;
  entry: string;
  "local-state": {
    adapter: string;
    schema: string;
    version: number;
  };
  workers: unknown[];
  operations: OperationDescriptor[];
};

type StudioContractModule = {
  BROWSER_ACTION_PAYLOAD_MAX_LENGTH: number;
  generationOrigin: string;
  localOrigin: string;
  localCapability: string;
  localService: string;
  runtimeDescriptor: ClientRuntimeDescriptor;
  requestedCapabilities: readonly string[];
  hostSupportedOperations: readonly (readonly [string, string, string])[];
  localSelector: (name: string) => { capability: string; service: string; operation: string };
  canonicalBrowserPayload: (value: unknown) => string;
  assertBrowserActionPayloadBudget: (payload: unknown) => string;
};

type StudioLocalModule = {
  LOCAL_SCHEMA: string;
  LOCAL_VALUE_MAX_CHARS: number;
  DOMAINS: readonly string[];
  createLocalStore: (storage: {
    getItem: (key: string) => string | null;
    setItem: (key: string, value: string) => void;
    removeItem: (key: string) => void;
  }) => {
    read: (domain: string) => { ok: boolean; value?: unknown; errors?: string[] };
    write: (domain: string, value: unknown) => { ok: boolean; errors?: string[] };
  };
};

type ClientRuntimeModule = {
  clientRuntimeProblems: (
    runtime: unknown,
    requestedCapabilities?: readonly string[],
    appOrigins?: string | string[],
  ) => Array<{ field: string; error: string; selector?: string }>;
  createClientConsentHost: (opts?: { document?: unknown }) => { destroy: () => void };
  createClientOperationBroker: (opts: {
    runtime: ClientRuntimeDescriptor;
    requestedCapabilities: readonly string[];
    approvedOperations: readonly OperationDescriptor[];
    hostSupportedOperations: readonly (readonly [string, string, string])[];
    consentHost: { destroy: () => void };
    browserAdapters: Record<string, Record<string, (ctx: { payload: unknown }) => Promise<unknown>>>;
  }) => {
    invoke: (selector: unknown, payload: unknown) => Promise<unknown>;
  };
};

type AppBuildModule = {
  CSP: string;
  verifyAppDescriptor: (
    descriptor: unknown,
    opts: {
      runtimeDescriptor: ClientRuntimeDescriptor;
      requestedCapabilities: readonly string[];
      clientRuntimeProblems: ClientRuntimeModule["clientRuntimeProblems"];
      canonicalBrowserPayload: StudioContractModule["canonicalBrowserPayload"];
      localOrigin: string;
      csp?: string;
    },
  ) => { networkOrigins: string[]; localOrigins: string[] };
  loadAndVerifyAppDescriptor: (
    descriptorPath: string,
    opts: { repo: string; appRoot: string; csp?: string },
  ) => Promise<ClientRuntimeDescriptor>;
};

const repoRoot = resolve(fileURLToPath(new URL("../", import.meta.url)));
const appRoot = join(repoRoot, "app");
const descriptorPath = join(repoRoot, "app-descriptor.json");

async function loadModules() {
  const contractUrl = pathToFileURL(join(repoRoot, "site/studio-contract.js")).href;
  const localUrl = pathToFileURL(join(repoRoot, "site/studio-local.js")).href;
  const runtimeUrl = pathToFileURL(join(appRoot, "vendor/kotoba-client-runtime.js")).href;
  const buildUrl = pathToFileURL(join(appRoot, "scripts/build.mjs")).href;
  const [contract, local, runtime, appBuild] = await Promise.all([
    import(contractUrl) as Promise<StudioContractModule>,
    import(localUrl) as Promise<StudioLocalModule>,
    import(runtimeUrl) as Promise<ClientRuntimeModule>,
    import(buildUrl) as Promise<AppBuildModule>,
  ]);
  return { contract, local, runtime, appBuild };
}

async function listFilesRecursive(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "node_modules" || entry.name === "dist" || entry.name === "gen" || entry.name === "target") {
        continue;
      }
      files.push(...(await listFilesRecursive(full)));
    } else if (entry.isFile()) {
      files.push(full);
    }
  }
  return files;
}

class FakeMouseEvent {}
class FakeElement {
  tagName: string;
  ownerDocument: FakeDocument;
  children: FakeElement[] = [];
  className = "";
  textContent = "";
  type = "";
  open = false;
  openCount = 0;
  isConnected = false;
  focused = false;
  private listeners = new Map<string, Array<(ev: unknown) => void>>();

  constructor(tag: string, doc: FakeDocument) {
    this.tagName = tag.toUpperCase();
    this.ownerDocument = doc;
  }

  append(...nodes: FakeElement[]) {
    for (const node of nodes) {
      this.children.push(node);
      node.isConnected = true;
    }
  }

  setAttribute(_k: string, _v: string) {}

  addEventListener(type: string, fn: (ev: unknown) => void) {
    this.listeners.set(type, [...(this.listeners.get(type) ?? []), fn]);
  }

  dispatch(type: string, ev: unknown = {}) {
    for (const fn of this.listeners.get(type) ?? []) fn(ev);
  }

  showModal() {
    this.open = true;
    this.openCount += 1;
  }

  close() {
    if (this.open) {
      this.open = false;
      this.dispatch("close");
    }
  }

  focus() {
    this.focused = true;
  }

  remove() {
    this.isConnected = false;
  }
}

class FakeDocument {
  defaultView = { MouseEvent: FakeMouseEvent };
  body: FakeElement;

  constructor() {
    this.body = new FakeElement("body", this);
    this.body.isConnected = true;
  }

  createElement(tag: string) {
    return new FakeElement(tag, this);
  }
}

test("app-descriptor.json exists, passes closed-world kotoba.app.client-runtime.v1, and rejects VM metadata or drift (AWAI-4309 §2)", async () => {
  const { contract, runtime, appBuild } = await loadModules();
  assert.ok(existsSync(descriptorPath), "git-tracked app-descriptor.json must exist at repo root");

  const descriptor = JSON.parse(await readFile(descriptorPath, "utf8")) as ClientRuntimeDescriptor;
  assert.deepEqual(
    Object.keys(descriptor).sort(),
    ["entry", "local-state", "operations", "profile", "schema", "target", "workers"],
    "descriptor must contain exact closed-world top-level keys without VM metadata",
  );
  assert.deepEqual(runtime.clientRuntimeProblems(descriptor, contract.requestedCapabilities), []);
  assert.equal(
    contract.canonicalBrowserPayload(descriptor),
    contract.canonicalBrowserPayload(contract.runtimeDescriptor),
    "app-descriptor.json must match site/studio-contract.js runtimeDescriptor 1:1",
  );

  // Fail-closed negative controls (G1 FAIL on missing descriptor, VM metadata, or drift).
  const withVmMetadata = { ...descriptor, vm: { gpu: "vulkan" } };
  assert.ok(
    runtime.clientRuntimeProblems(withVmMetadata, contract.requestedCapabilities).some((p) => p.error === "invalid-keys"),
    "VM metadata must be rejected by closed-world client-runtime.v1",
  );
  assert.throws(
    () => appBuild.verifyAppDescriptor(withVmMetadata, {
      runtimeDescriptor: contract.runtimeDescriptor,
      requestedCapabilities: contract.requestedCapabilities,
      clientRuntimeProblems: runtime.clientRuntimeProblems,
      canonicalBrowserPayload: contract.canonicalBrowserPayload,
      localOrigin: contract.localOrigin,
      csp: appBuild.CSP,
    }),
    /closed-world/,
  );

  const driftedOps = { ...descriptor, operations: descriptor.operations.slice(0, -1) };
  assert.throws(
    () => appBuild.verifyAppDescriptor(driftedOps, {
      runtimeDescriptor: contract.runtimeDescriptor,
      requestedCapabilities: contract.requestedCapabilities,
      clientRuntimeProblems: runtime.clientRuntimeProblems,
      canonicalBrowserPayload: contract.canonicalBrowserPayload,
      localOrigin: contract.localOrigin,
      csp: appBuild.CSP,
    }),
    /drifted/,
  );

  const nonEachConsent = {
    ...descriptor,
    operations: descriptor.operations.map((op, i) => (i === 0 ? { ...op, consent: "once" } : op)),
  };
  assert.ok(
    runtime.clientRuntimeProblems(nonEachConsent, contract.requestedCapabilities).some((p) => p.error === "invalid-operation"),
    "non-each-operation consent must fail closed",
  );

  await assert.rejects(
    () => appBuild.loadAndVerifyAppDescriptor(join(repoRoot, "missing-app-descriptor.json"), {
      repo: repoRoot,
      appRoot,
      csp: appBuild.CSP,
    }),
    /app-descriptor\.json is missing/,
  );
});

test("app-descriptor.json aligns 1:1 across blueprint.edn, aiueos/dougaka.edn, studio-contract, ontology/OSDK, site, and app build", async () => {
  const { contract, local, appBuild } = await loadModules();
  const descriptor = JSON.parse(await readFile(descriptorPath, "utf8")) as ClientRuntimeDescriptor;

  // 1. Operations & local-state alignment with site/studio-contract.js and site/studio-local.js.
  assert.equal(descriptor["local-state"].adapter, "localstorage");
  assert.equal(descriptor["local-state"].schema, local.LOCAL_SCHEMA);
  assert.equal(descriptor["local-state"].version, 1);
  assert.equal(local.LOCAL_VALUE_MAX_CHARS, contract.BROWSER_ACTION_PAYLOAD_MAX_LENGTH);
  assert.equal(contract.BROWSER_ACTION_PAYLOAD_MAX_LENGTH, 65536);

  const externalOps = descriptor.operations.filter((op) => "method" in op.endpoint);
  const localOps = descriptor.operations.filter((op) => "browser-action" in op.endpoint);
  assert.equal(externalOps.length + localOps.length, descriptor.operations.length);
  assert.deepEqual(
    externalOps.map((op) => [op.capability, op.service, op.operation, "method" in op.endpoint ? op.endpoint.method : "", "path" in op.endpoint ? op.endpoint.path : ""]),
    [
      ["media/generation", "murakumo-generation", "catalog", "GET", "/api/v1/generation/catalog"],
      ["media/generation", "murakumo-generation", "submit", "POST", "/api/v1/generation"],
      ["media/generation", "murakumo-generation", "status", "GET", "/api/v1/generation/jobs/:jobId"],
      ["media/generation", "murakumo-generation", "cancel", "DELETE", "/api/v1/generation/jobs/:jobId"],
      ["media/generation", "murakumo-generation", "artifact", "GET", "/api/v1/generation/jobs/:jobId/artifact"],
    ],
  );
  assert.deepEqual(
    localOps.map((op) => op.operation),
    [...local.DOMAINS],
    "browser-action operations must match site/studio-local.js DOMAINS 1:1",
  );
  assert.ok(descriptor.operations.every((op) => op.consent === "each-operation"));
  assert.deepEqual(
    descriptor.operations.map((op) => [op.capability, op.service, op.operation]),
    contract.hostSupportedOperations,
  );

  // 2. blueprint.edn and aiueos/dougaka.edn alignment (pure core guest stays effect-free / network false).
  const blueprint = await readFile(join(repoRoot, "blueprint.edn"), "utf8");
  const aiueosEdn = await readFile(join(repoRoot, "aiueos/dougaka.edn"), "utf8");
  assert.match(blueprint, /:itonami\.blueprint\/id\s+"app-itonami-dougaka"/);
  assert.match(blueprint, /:network\s+false/);
  assert.match(blueprint, /:guest\s+"aiueos\/dougaka_core\.cljc"/);
  assert.match(blueprint, /:descriptor\s+"aiueos\/dougaka\.edn"/);
  assert.match(blueprint, /:capabilities\s+\[\]/);
  assert.match(aiueosEdn, /:aiueos\/component\s+:app\/dougaka/);
  assert.match(aiueosEdn, /:aiueos\/trust\s+:untrusted/);
  assert.match(aiueosEdn, /:aiueos\/source\s+"dougaka_core\.cljc"/);
  assert.match(aiueosEdn, /:aiueos\/imports\s+#\{\}/);
  assert.match(aiueosEdn, /:aiueos\/effects\s+#\{\}/);

  // 3. ontology/dougaka.mts <-> sdk/index.ts & sdk/studio-actions.ts <-> semantic/session.mts alignment.
  const ontologySrc = await readFile(join(repoRoot, "ontology/dougaka.mts"), "utf8");
  assert.equal(VideoProject.apiName, "VideoProject");
  assert.equal(ClipRenderJob.apiName, "ClipRenderJob");
  assert.equal(createDougakaProject.unsanitizedApiName, "create-dougaka-project");
  assert.equal(generateDougakaClip.unsanitizedApiName, "generate-dougaka-clip");
  assert.equal(publishDougakaProject.unsanitizedApiName, "publish-dougaka-project");
  for (const apiName of [
    VideoProject.apiName,
    ClipRenderJob.apiName,
    createDougakaProject.unsanitizedApiName,
    generateDougakaClip.unsanitizedApiName,
    publishDougakaProject.unsanitizedApiName,
  ]) {
    assert.ok(
      ontologySrc.includes(`apiName: "${apiName}"`),
      `ontology/dougaka.mts must declare apiName "${apiName}" matching generated SDK`,
    );
  }
  assert.match(ontologySrc, /maxLength:\s*12000/, "ontology/dougaka.mts prompt maxLength must stay 12000");
  assert.deepEqual(Object.keys(studioActions).sort(), [
    createDougakaProject.unsanitizedApiName,
    generateDougakaClip.unsanitizedApiName,
    publishDougakaProject.unsanitizedApiName,
  ].sort());
  assert.equal(studioActions["create-dougaka-project"].targetObjectApiName, VideoProject.apiName);
  assert.equal(studioActions["generate-dougaka-clip"].targetObjectApiName, ClipRenderJob.apiName);
  assert.equal(studioActions["publish-dougaka-project"].targetObjectApiName, VideoProject.apiName);
  assert.equal(semanticOperations["dougaka.project.create"].definition.unsanitizedApiName, createDougakaProject.unsanitizedApiName);
  assert.equal(semanticOperations["dougaka.clip.generate"].definition.unsanitizedApiName, generateDougakaClip.unsanitizedApiName);
  assert.equal(semanticOperations["dougaka.project.publish"].definition.unsanitizedApiName, publishDougakaProject.unsanitizedApiName);
  assert.equal(studioScreen, "dougaka.studio");
  const session = createStudioSession(() => "2026-12-07T00:00:00.000Z");
  assert.equal(session.screen().auditMeta.route, "local");

  const promptParam = studioActions["generate-dougaka-clip"].parameters.find((p) => p.name === "prompt");
  assert.equal(promptParam?.maxLength, 12000);
  const studioCore = await readFile(join(repoRoot, "site/studio-core.js"), "utf8");
  const studioHost = await readFile(join(repoRoot, "site/studio-host.js"), "utf8");
  assert.ok(studioCore.includes("text.length > 12000"), "studio-core.js prompt maxLength matches ontology 12000");
  assert.ok(studioHost.includes('maxlength="12000"'), "studio-host.js prompt maxlength matches ontology 12000");

  // 4. App metadata, site/site.edn, web page CSP, and Tauri CSP alignment.
  const appPkg = JSON.parse(await readFile(join(appRoot, "package.json"), "utf8")) as {
    itonami: { id: string; source: string; title: string };
  };
  const tauriConf = JSON.parse(await readFile(join(appRoot, "src-tauri/tauri.conf.json"), "utf8")) as {
    identifier: string;
    productName: string;
    app: { security: { csp: string } };
  };
  assert.equal(appPkg.itonami.id, "network.itonami.dougaka");
  assert.equal(appPkg.itonami.source, "app-itonami-dougaka");
  assert.equal(tauriConf.identifier, appPkg.itonami.id);
  assert.equal(tauriConf.app.security.csp, appBuild.CSP);

  const siteEdn = await readFile(join(repoRoot, "site/site.edn"), "utf8");
  assert.ok(
    siteEdn.includes('{:from "app-descriptor.json" :to "app-descriptor.json"}'),
    "site/site.edn must stage app-descriptor.json on the web shipping surface",
  );
  const webPage = await readFile(join(repoRoot, "site/dougaka/page.cljc"), "utf8");
  assert.ok(webPage.includes(contract.generationOrigin), "web CSP must name declared generation origin");
  assert.ok(!webPage.includes(contract.localOrigin), "web CSP must exclude inert local origin");
  assert.ok(!appBuild.CSP.includes(contract.localOrigin), "Tauri CSP must exclude inert local origin");

  // 5. If app/dist/app-descriptor.json already exists, verify dist/ parity immediately.
  const distDescriptorPath = join(appRoot, "dist/app-descriptor.json");
  if (existsSync(distDescriptorPath)) {
    const distRaw = await readFile(distDescriptorPath, "utf8");
    const rootRaw = await readFile(descriptorPath, "utf8");
    assert.equal(distRaw, rootRaw, "app/dist/app-descriptor.json must stay byte-identical to root app-descriptor.json");
  }
});

test("65536 JS string.length browser-action payload boundary holds identically in UI contract and pinned runtime with zero consent/side-effects on overflow (AWAI-4309 §3)", async () => {
  const { contract, local, runtime } = await loadModules();
  const studioHost = await readFile(join(repoRoot, "site/studio-host.js"), "utf8");
  assert.ok(
    studioHost.includes("assertBrowserActionPayloadBudget"),
    "studio-host.js must enforce shared assertBrowserActionPayloadBudget before invoking browser-action consent",
  );

  // Set up the real pinned broker with a fake DOM and counting localStorage.
  const prevDoc = globalThis.document;
  const doc = new FakeDocument();
  (globalThis as unknown as { document: unknown }).document = doc;
  try {
    const consentHost = runtime.createClientConsentHost({ document: doc });
    const dialog = doc.body.children.find((el) => el.tagName === "DIALOG");
    assert.ok(dialog, "consent dialog must be mounted");
    const buttons = dialog.children.filter((el) => el.tagName === "BUTTON");
    const allow = buttons[1];

    const backing = new Map<string, string>();
    const storage = {
      writes: 0,
      getItem: (key: string) => (backing.has(key) ? backing.get(key)! : null),
      setItem: (key: string, value: string) => {
        storage.writes += 1;
        backing.set(key, String(value));
      },
      removeItem: (key: string) => {
        backing.delete(key);
      },
    };
    const store = local.createLocalStore(storage);
    const broker = runtime.createClientOperationBroker({
      runtime: contract.runtimeDescriptor,
      requestedCapabilities: contract.requestedCapabilities,
      approvedOperations: contract.runtimeDescriptor.operations,
      hostSupportedOperations: contract.hostSupportedOperations,
      consentHost,
      browserAdapters: {
        [contract.localService]: {
          project: async ({ payload }) => {
            const req = payload as { mode?: string; value?: unknown };
            if (req.mode === "get") return store.read("project");
            if (req.mode === "set") return store.write("project", req.value);
            return { ok: false, errors: ["unknown-mode"] };
          },
        },
      },
    });

    // Helper to build a valid project save envelope whose canonical JSON string.length is EXACTLY targetLength.
    const makePayloadWithCanonicalLength = (
      targetLength: number,
      fillUnit: string,
      prefix = "",
    ): { mode: "set"; value: { name: string; settings: { blob: string } } } => {
      const skeleton = { mode: "set" as const, value: { name: "budget", settings: { blob: "" } } };
      const baseLen = contract.canonicalBrowserPayload(skeleton).length;
      const prefixEscapedLen = JSON.stringify(prefix).length - 2;
      const unitEscapedLen = JSON.stringify(fillUnit).length - 2;
      const remaining = targetLength - baseLen - prefixEscapedLen;
      assert.ok(remaining >= 0, `targetLength ${targetLength} too small for prefix`);
      const count = Math.floor(remaining / unitEscapedLen);
      const pad = "a".repeat(remaining - count * unitEscapedLen);
      const payload = {
        mode: "set" as const,
        value: { name: "budget", settings: { blob: `${prefix}${fillUnit.repeat(count)}${pad}` } },
      };
      assert.equal(contract.canonicalBrowserPayload(payload).length, targetLength);
      return payload;
    };

    const cases: Array<{ label: string; fillUnit: string; prefix: string }> = [
      { label: "ASCII", fillUnit: "x", prefix: "" },
      { label: "escaped quotes", fillUnit: '"', prefix: 'quote-"-test-' },
      { label: "Japanese BMP Unicode (3 UTF-8 bytes, 1 JS code unit)", fillUnit: "あ", prefix: "日本語" },
      { label: "Emoji surrogate pairs (4 UTF-8 bytes, 2 JS code units)", fillUnit: "🎬", prefix: "clip-" },
    ];

    // Seed an existing saved project to prove overflow never overwrites prior saved state.
    assert.deepEqual(store.write("project", { name: "prior-saved" }), { ok: true });
    const writesAfterSeed = storage.writes;

    for (const c of cases) {
      const p65535 = makePayloadWithCanonicalLength(65535, c.fillUnit, c.prefix);
      const p65536 = makePayloadWithCanonicalLength(65536, c.fillUnit, c.prefix);
      const p65537 = makePayloadWithCanonicalLength(65537, c.fillUnit, c.prefix);

      if (c.fillUnit === "あ") {
        // UTF-8 byte length is > 196 KiB while JS string.length is strictly 65536 — must still be ALLOWED.
        assert.ok(Buffer.byteLength(contract.canonicalBrowserPayload(p65536), "utf8") > 190000);
      }

      // Shared UI contract agrees at 65535 (allow), 65536 (allow), 65537 (reject).
      assert.equal(contract.assertBrowserActionPayloadBudget(p65535).length, 65535, `${c.label} 65535 allowed`);
      assert.equal(contract.assertBrowserActionPayloadBudget(p65536).length, 65536, `${c.label} 65536 allowed`);
      assert.throws(
        () => contract.assertBrowserActionPayloadBudget(p65537),
        /browser operation payload exceeds budget/,
        `${c.label} 65537 rejected by UI contract`,
      );

      // Pinned broker agrees at 65537: rejects BEFORE consent dialog opens, zero writes, preserves prior state.
      const opensBefore: number = dialog.openCount;
      const writesBefore: number = storage.writes;
      const draftSnapshot = JSON.stringify(p65537.value);
      await assert.rejects(
        () => broker.invoke(contract.localSelector("project"), p65537),
        /browser operation payload exceeds budget/,
        `${c.label} 65537 rejected by pinned runtime`,
      );
      assert.equal(dialog.open, false, `${c.label} overflow must not open consent dialog`);
      assert.equal(dialog.openCount, opensBefore, `${c.label} overflow must never invoke showModal()`);
      assert.equal(storage.writes, writesBefore, `${c.label} overflow must cause zero storage writes`);
      assert.equal(JSON.stringify(p65537.value), draftSnapshot, `${c.label} overflow must preserve edited draft`);
      assert.deepEqual(store.read("project"), { ok: true, value: { name: "prior-saved" } });

      // Pinned broker allows exact boundary 65535 and 65536 once approved.
      for (const [len, payload] of [[65535, p65535], [65536, p65536]] as const) {
        const pending = broker.invoke(contract.localSelector("project"), payload);
        assert.equal(dialog.open, true, `${c.label} ${len} opens consent dialog`);
        const ev = new FakeMouseEvent();
        Object.assign(ev, { isTrusted: true, currentTarget: allow });
        allow.dispatch("click", ev);
        assert.deepEqual(await pending, { ok: true }, `${c.label} ${len} saves cleanly`);
      }

      // Restore prior-saved baseline for next case.
      assert.deepEqual(store.write("project", { name: "prior-saved" }), { ok: true });
    }

    assert.ok(storage.writes > writesAfterSeed);
    consentHost.destroy();
  } finally {
    (globalThis as unknown as { document: unknown }).document = prevDoc;
  }
});

test("shipping surface contains zero research-only models (Qwen-Image), zero jp-go-dds/dads-, and zero .cljk files (AWAI-4309 §5)", async () => {
  const shippingDirs = ["aiueos", "app/android", "app/scripts", "app/src", "app/src-tauri/src", "ontology", "scripts", "sdk", "semantic", "site", "src"];
  const files: string[] = [
    descriptorPath,
    join(repoRoot, "blueprint.edn"),
    join(appRoot, "package.json"),
    join(appRoot, "src-tauri/tauri.conf.json"),
  ];
  for (const rel of shippingDirs) {
    const abs = join(repoRoot, rel);
    if (existsSync(abs)) files.push(...(await listFilesRecursive(abs)));
  }

  for (const file of files) {
    assert.ok(!file.endsWith(".cljk"), `forbidden .cljk file on shipping surface: ${file}`);
    if (file.includes("/vendor/")) continue;
    const content = await readFile(file, "utf8");
    assert.ok(!/qwen[-_\s]?image/i.test(content), `research-only model Qwen-Image leaked into ${file}`);
    assert.ok(!/jp-go-dds|\bdads-|dds\.css/i.test(content), `forbidden jp-go-dds/dads- reference in ${file}`);
  }

  // Verify unverified/hosted models are blocked from selection on the shipping UI.
  const studioCore = await readFile(join(repoRoot, "site/studio-core.js"), "utf8");
  const studioHost = await readFile(join(repoRoot, "site/studio-host.js"), "utf8");
  assert.ok(studioCore.includes("model?.['hosted?'] !== true"), "studio-core.js filters out hosted models");
  assert.ok(
    studioHost.includes("opt.disabled = !['production', 'verified'].includes(model.status)"),
    "studio-host.js disables unverified models in UI selection",
  );
});
