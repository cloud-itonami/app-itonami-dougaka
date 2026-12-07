// Static build: dist/ is the whole dougaka Studio UI for the Tauri v3 shell.
// The existing Studio and timeline UI sources are copied verbatim.
// The root pnpm toolchain bundles the TypeScript Semantic Studio entry.
// The pinned client runtime and kotoba.lang.text source come from
// app/vendor/ (sha-verified against vendor/PINS.json, which records the
// site/site.edn pins). The shell (src/index.html) mirrors site/dougaka/
// page.cljc: same mount ids, same script order, same CSP — the web site
// build (scripts/build-site.cljc) stays canonical for the web; this build
// exists because the Tauri shell needs a dist/ without kbb/sibling
// checkouts at APK build time.
import { mkdir, copyFile, readFile, writeFile, rm } from "node:fs/promises";
import { existsSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { resolve, join, dirname } from "node:path";
import { createHash } from "node:crypto";
import { execFile } from "node:child_process";
import { promisify } from "node:util";

export const TAURI = "3.0.0-alpha.6";
// Same policy as site/dougaka/page.cljc, plus the Tauri IPC bridge.
// connect-src names exactly the declared network origins (studio-host.js
// asserts only method-bearing operations are destinations) plus 'self'
// (scittle fetches its own sources same-origin) and the Tauri IPC bridge;
// the inert browser-action local origin is deliberately not named.
// Scittle needs 'unsafe-eval'/'unsafe-inline', media previews need blob:.
export const CSP = "default-src 'none'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data:; media-src blob:; connect-src 'self' ipc: http://ipc.localhost https://generation.murakumo.cloud; object-src 'none'; frame-src 'none'; base-uri 'none'; form-action 'none'";

const sha = (bytes) => createHash("sha256").update(bytes).digest("hex");

export function verifyAppDescriptor(descriptor, {
  runtimeDescriptor,
  requestedCapabilities,
  clientRuntimeProblems,
  canonicalBrowserPayload,
  localOrigin,
  csp = CSP,
}) {
  const problems = clientRuntimeProblems(descriptor, requestedCapabilities);
  if (problems.length) {
    throw new Error(`app-descriptor.json violates closed-world kotoba.app.client-runtime.v1: ${JSON.stringify(problems)}`);
  }
  if (canonicalBrowserPayload(descriptor) !== canonicalBrowserPayload(runtimeDescriptor)) {
    throw new Error("app-descriptor.json drifted from site/studio-contract.js runtimeDescriptor");
  }
  const connectMatch = csp.match(/(?:^|;\s*)connect-src\s+([^;]+)/);
  if (!connectMatch) throw new Error("CSP is missing connect-src directive");
  const connectSources = new Set(connectMatch[1].trim().split(/\s+/));
  const networkOrigins = [...new Set(descriptor.operations
    .filter((op) => op.endpoint?.method)
    .map((op) => op.endpoint.origin))];
  for (const origin of networkOrigins) {
    if (!connectSources.has(origin)) {
      throw new Error(`CSP connect-src is missing declared network origin: ${origin}`);
    }
  }
  const localOrigins = [...new Set(descriptor.operations
    .filter((op) => Object.hasOwn(op.endpoint ?? {}, "browser-action"))
    .map((op) => op.endpoint.origin))];
  for (const origin of localOrigins) {
    if (connectSources.has(origin)) {
      throw new Error(`CSP connect-src must not include inert browser-action origin: ${origin}`);
    }
  }
  if (localOrigin && connectSources.has(localOrigin)) {
    throw new Error(`CSP connect-src must not include inert local origin: ${localOrigin}`);
  }
  return { networkOrigins, localOrigins };
}

export async function loadAndVerifyAppDescriptor(descriptorPath, { repo, appRoot, csp = CSP }) {
  if (!existsSync(descriptorPath)) {
    throw new Error(`app-descriptor.json is missing: ${descriptorPath}`);
  }
  const raw = await readFile(descriptorPath, "utf8");
  let descriptor;
  try {
    descriptor = JSON.parse(raw);
  } catch (err) {
    throw new Error(`app-descriptor.json is invalid JSON: ${err.message}`);
  }
  const runtimeMod = await import(pathToFileURL(resolve(appRoot, "vendor/kotoba-client-runtime.js")).href);
  const contractMod = await import(pathToFileURL(resolve(repo, "site/studio-contract.js")).href);
  verifyAppDescriptor(descriptor, {
    runtimeDescriptor: contractMod.runtimeDescriptor,
    requestedCapabilities: contractMod.requestedCapabilities,
    clientRuntimeProblems: runtimeMod.clientRuntimeProblems,
    canonicalBrowserPayload: contractMod.canonicalBrowserPayload,
    localOrigin: contractMod.localOrigin,
    csp,
  });
  return descriptor;
}

export async function build(appRoot = fileURLToPath(new URL("../", import.meta.url))) {
  const repo = resolve(appRoot, "..");
  const out = resolve(appRoot, "dist");
  const meta = JSON.parse(await readFile(resolve(appRoot, "package.json"), "utf8"));

  const pins = JSON.parse(await readFile(resolve(appRoot, "vendor/PINS.json"), "utf8"));
  for (const [name, digest] of Object.entries(pins.files)) {
    if (sha(await readFile(resolve(appRoot, "vendor", name))) !== digest) throw new Error(`canonical runtime pin drift: ${name}`);
  }

  const descriptorPath = resolve(repo, "app-descriptor.json");
  await loadAndVerifyAppDescriptor(descriptorPath, { repo, appRoot, csp: CSP });

  const conf = JSON.parse(await readFile(resolve(appRoot, "src-tauri/tauri.conf.json"), "utf8"));
  const expect = (what, got, want) => { if (got !== want) throw new Error(`${what} is ${JSON.stringify(got)}, package.json gives ${JSON.stringify(want)}`); };
  expect("tauri.conf.json identifier", conf.identifier, meta.itonami?.id);
  expect("tauri.conf.json productName", conf.productName, meta.itonami?.title);
  expect("tauri.conf.json window title", conf.app?.windows?.[0]?.title, meta.itonami?.title);
  expect("tauri.conf.json version", conf.version, meta.version);
  expect("tauri.conf.json csp", conf.app?.security?.csp, CSP);

  const sources = {};
  const copy = async (from, to, sourceKey = null) => {
    const bytes = await readFile(from);
    if (sourceKey) sources[sourceKey] = sha(bytes);
    await mkdir(dirname(to), { recursive: true });
    await writeFile(to, bytes);
  };

  await rm(out, { recursive: true, force: true });
  await mkdir(out, { recursive: true });

  // Scittle vendor stack (site/vendor, in site.edn order).
  const vendor = ["react.production.min.js", "react-dom.production.min.js", "scittle.js", "scittle.reagent.js", "scittle.re-frame.js"];
  for (const name of vendor) await copy(resolve(repo, "site/vendor", name), join(out, "vendor", name), `site/vendor/${name}`);

  // Copy the pinned runtime and text source.
  await copy(resolve(appRoot, "vendor/kotoba-client-runtime.js"), join(out, "kotoba-client-runtime.js"));
  await copy(resolve(appRoot, "vendor/kotoba-client-consent.css"), join(out, "kotoba-client-consent.css"));
  await copy(resolve(appRoot, "vendor/kotoba/lang/text.cljs"), join(out, "kotoba/lang/text.cljs"));

  // Stage git-tracked app-descriptor.json on the shipping surface.
  await copy(descriptorPath, join(out, "app-descriptor.json"), "app-descriptor.json");

  // Repo's own UI sources: ClojureScript (.cljc -> .cljs) and studio modules.
  for (const name of ["core", "ingest", "export", "view"]) {
    await copy(resolve(repo, `src/dougaka/${name}.cljc`), join(out, `dougaka/${name}.cljs`), `src/dougaka/${name}.cljc`);
  }
  await copy(resolve(repo, "site/app.cljc"), join(out, "app.cljs"), "site/app.cljc");
  for (const name of ["studio-contract.js", "studio-i18n.js", "studio-core.js", "studio-local.js", "studio-consent.js", "studio-host.js", "studio.css"]) {
    await copy(resolve(repo, "site", name), join(out, name), `site/${name}`);
  }
  await promisify(execFile)(process.execPath, [join(repo, "scripts/build-semantic.mts"), join(out, "semantic-studio.js")]);

  const index = (await readFile(resolve(appRoot, "src/index.html"), "utf8"))
    .replaceAll("{{CSP}}", CSP)
    .replaceAll("{{TITLE}}", meta.itonami.title.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])));
  if (index.includes("{{")) throw new Error("index.html has an unfilled placeholder");
  // External-request zero (scripts/build-site.cljc rule): every src/href is relative.
  const refs = [...index.matchAll(/(?:src|href)="([^"]*)"/g)].map((m) => m[1]);
  const bad = refs.filter((r) => !r.startsWith("./"));
  if (bad.length) throw new Error(`external or absolute reference: ${JSON.stringify(bad)}`);
  await writeFile(join(out, "index.html"), index);

  const names = ["app-descriptor.json", "index.html", "studio.css", "kotoba-client-consent.css", "studio-host.js", "semantic-studio.js", "studio-consent.js", "studio-contract.js", "studio-i18n.js", "studio-core.js", "studio-local.js", "kotoba-client-runtime.js", "kotoba/lang/text.cljs", "dougaka/core.cljs", "dougaka/ingest.cljs", "dougaka/export.cljs", "dougaka/view.cljs", "app.cljs", ...vendor.map((v) => `vendor/${v}`)];
  const files = {};
  for (const name of names) {
    if (!existsSync(join(out, name))) throw new Error(`dist is missing ${name}`);
    files[name] = sha(await readFile(join(out, name)));
  }
  const release = { schema: "awai.app.artifact.v1", id: meta.itonami.id, source: meta.itonami.source, title: meta.itonami.title, version: meta.version, tauri: TAURI, runtimePins: pins, sources, files };
  await writeFile(join(out, "release.json"), JSON.stringify(release, null, 2) + "\n");
  return { release };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { release } = await build();
  console.log(`${release.title} (${release.id}) static build: ${Object.keys(release.files).length} pinned files from ${Object.keys(release.sources).length} sources`);
}
