import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { after, before, test } from "node:test";
import { chromium } from "playwright-core";

const dist = new URL("../app/dist/", import.meta.url);
const origin = "http://localhost";

let browser;
before(async () => {
  assert.ok(existsSync(new URL("index.html", dist)), "Run pnpm run build before the browser tests");
  browser = await chromium.launch(process.env.CHROME_BIN
    ? { executablePath: process.env.CHROME_BIN }
    : { channel: "chrome" });
  console.log(`Headless Chrome ${browser.version()}`);
});
after(async () => { await browser?.close(); });

async function waitForAppReady(page) {
  await page.waitForFunction(() => (
    Boolean(document.querySelector("#dougaka-studio .studio-shell"))
    && Boolean(document.querySelector('#dougaka-semantic-studio[data-screen="dougaka.studio"]'))
    && Boolean(document.querySelector("#app .dougaka"))
  ));
}

async function openApp(t, { locale = "en-US" } = {}) {
  const page = await browser.newPage({ locale });
  t.after(() => page.close());

  const outsideRequests = [];
  const pageErrors = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));

  await page.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    if (url.origin !== origin) {
      outsideRequests.push(url.href);
      return route.abort();
    }
    const file = url.pathname === "/" ? "index.html" : url.pathname.slice(1);
    if (!/^[a-zA-Z0-9._-]+(?:\/[a-zA-Z0-9._-]+)*\.(?:html|js|mjs|css|json|cljs)$/.test(file) || file.split("/").includes("..")) {
      return route.fulfill({ status: 404 });
    }
    const target = new URL(file, dist);
    if (!existsSync(target)) return route.fulfill({ status: 404 });
    if (file.endsWith(".cljs")) {
      return route.fulfill({ path: fileURLToPath(target), contentType: "text/plain; charset=utf-8" });
    }
    return route.fulfill({ path: fileURLToPath(target) });
  });

  await page.goto(origin);
  await waitForAppReady(page);

  return { page, outsideRequests, pageErrors };
}

test("Studio tabs, token state, and browser-local project storage enforce consent and persist across reload", async (t) => {
  const { page, outsideRequests, pageErrors } = await openApp(t);

  assert.equal(await page.locator('.studio-tabs [role="tab"]').count(), 5);
  assert.equal(await page.locator('.studio-tab[data-mode="image"]').getAttribute("aria-selected"), "true");
  assert.equal(await page.locator("#studio-mode-title").textContent(), "Create image");

  await page.locator('.studio-tab[data-mode="video"]').click();
  assert.equal(await page.locator("#studio-mode-title").textContent(), "Create video");
  assert.equal(await page.locator("#studio-seconds").isEnabled(), true);
  assert.equal(await page.locator("#studio-seconds").getAttribute("max"), "5");

  await page.locator('.studio-tab[data-mode="voice"]').click();
  assert.equal(await page.locator("#studio-mode-title").textContent(), "Create voiceover");
  assert.equal(await page.locator("#studio-aspect").isDisabled(), true);
  assert.equal(await page.locator("#studio-seed").isDisabled(), true);

  await page.locator("#studio-token").fill("ephemeral-test-token");
  await page.locator("#studio-connect").click();
  assert.equal(await page.locator("#studio-token").inputValue(), "");
  assert.equal(await page.locator("#studio-token-status").getAttribute("data-state"), "ready");
  assert.equal(await page.locator("#studio-disconnect").isEnabled(), true);
  assert.equal(await page.locator("#studio-generate").isDisabled(), true);
  await page.locator("#studio-disconnect").click();
  assert.equal(await page.locator("#studio-token-status").getAttribute("data-state"), "empty");

  const payload = JSON.stringify({ name: "Autumn Short", notes: "offline-only" });
  await page.locator("#studio-local-value").fill(payload);
  await page.locator("#studio-local-save").click();

  const dialog = page.locator("dialog.kotoba-client-consent[open]");
  await dialog.waitFor({ state: "visible" });
  const denyScope = await dialog.locator(".kotoba-client-consent-scope").textContent();
  assert.match(denyScope, /Service: dougaka-local/);
  assert.match(denyScope, /Operation: project/);
  assert.match(denyScope, /Capability: media\/project/);
  assert.match(denyScope, /Transmission: None \(stays on this device; allowing sends nothing\)/);
  assert.doesNotMatch(denyScope, /local\.itonami\.cloud|Endpoint:/);

  await dialog.getByRole("button", { name: "Deny" }).click();
  await dialog.waitFor({ state: "hidden" });
  assert.equal(await page.locator("#studio-local-message").getAttribute("data-tone"), "error");
  assert.equal(
    await page.locator("#studio-local-message").textContent(),
    "Action cancelled. Nothing was read from or written to this browser.",
  );
  assert.equal(await page.evaluate(() => localStorage.getItem("itonami.dougaka.v1:project")), null);

  await page.locator("#studio-local-save").click();
  await dialog.waitFor({ state: "visible" });
  await dialog.getByRole("button", { name: "Allow once" }).click();
  await dialog.waitFor({ state: "hidden" });
  assert.equal(await page.locator("#studio-local-message").getAttribute("data-tone"), "info");
  assert.equal(await page.locator("#studio-local-message").textContent(), "Saved project in this browser.");

  await page.reload();
  await waitForAppReady(page);
  assert.equal(await page.locator("#studio-local-value").inputValue(), "");

  await page.locator("#studio-local-read").click();
  await dialog.waitFor({ state: "visible" });
  const readScope = await dialog.locator(".kotoba-client-consent-scope").textContent();
  assert.match(readScope, /Transmission: None/);
  assert.doesNotMatch(readScope, /local\.itonami\.cloud|Endpoint:/);
  await dialog.getByRole("button", { name: "Allow once" }).click();
  await dialog.waitFor({ state: "hidden" });

  assert.deepEqual(JSON.parse(await page.locator("#studio-local-value").inputValue()), {
    name: "Autumn Short",
    notes: "offline-only",
  });
  assert.equal(await page.locator("#studio-local-message").textContent(), "Loaded project. Nothing was sent externally.");

  assert.deepEqual(pageErrors, []);
  assert.equal(outsideRequests.length, 0, `Unexpected outside requests: ${outsideRequests.join(", ")}`);
});

test("Murakumo catalog refresh shows canonical consent prompt and denying it attempts no outside request", async (t) => {
  const { page, outsideRequests, pageErrors } = await openApp(t);

  await page.locator("#studio-catalog").click();

  const dialog = page.locator("dialog.kotoba-client-consent[open]");
  await dialog.waitFor({ state: "visible" });
  const scopeText = await dialog.locator(".kotoba-client-consent-scope").textContent();
  assert.match(scopeText, /Service: murakumo-generation/);
  assert.match(scopeText, /Operation: catalog/);
  assert.match(scopeText, /Capability: media\/generation/);
  assert.match(scopeText, /Endpoint: https:\/\/generation\.murakumo\.cloud/);
  assert.match(scopeText, /Action: GET \/api\/v1\/generation\/catalog/);
  assert.doesNotMatch(scopeText, /Transmission: None/);

  await dialog.getByRole("button", { name: "Deny" }).click();
  await dialog.waitFor({ state: "hidden" });

  await page.waitForFunction(() => document.querySelector("#studio-message")?.dataset?.tone === "error");
  assert.equal(
    await page.locator("#studio-message").textContent(),
    "Action cancelled. Nothing was sent to Murakumo.",
  );
  assert.equal(await page.locator("#studio-model").inputValue(), "");
  assert.equal(await page.locator("#studio-generate").isDisabled(), true);

  assert.deepEqual(pageErrors, []);
  assert.equal(outsideRequests.length, 0, `Unexpected outside requests: ${outsideRequests.join(", ")}`);
});

test("OSDK Semantic Studio creates a project, queues a clip, and enforces publish confirmation card", async (t) => {
  const { page, outsideRequests, pageErrors } = await openApp(t);

  const semantic = page.locator("#dougaka-semantic-studio");
  assert.equal(await semantic.locator('[data-screen-status="empty"]').isVisible(), true);
  assert.equal(await semantic.locator('[data-submit="dougaka.clip.generate"]').isDisabled(), true);
  assert.equal(await semantic.locator('[data-submit="dougaka.project.publish"]').isDisabled(), true);
  assert.equal(
    await semantic.locator('[data-action="dougaka.clip.generate"] [data-disabled-reason]').textContent(),
    "A draft project is required.",
  );

  await semantic.locator("#dougaka-project-create-projectId").fill("proj-ui-1");
  await semantic.locator("#dougaka-project-create-title").fill("Harbor Dusk");
  await semantic.locator('[data-submit="dougaka.project.create"]').click();

  assert.equal(await semantic.locator('[data-screen-status="ready"]').isVisible(), true);
  assert.match(await semantic.locator("[data-projects]").textContent(), /Harbor Dusk/);
  assert.match(await semantic.locator("[data-projects]").textContent(), /proj-ui-1 · Draft · 0 queued/);
  assert.equal(await semantic.locator('[data-submit="dougaka.clip.generate"]').isEnabled(), true);
  assert.equal(await semantic.locator('[data-submit="dougaka.project.publish"]').isEnabled(), true);
  assert.equal(await semantic.locator("#dougaka-clip-generate-projectId").inputValue(), "proj-ui-1");
  assert.equal(await semantic.locator("#dougaka-project-publish-projectId").inputValue(), "proj-ui-1");

  await semantic.locator("#dougaka-clip-generate-prompt").fill("Slow pan over lantern boats");
  await semantic.locator('[data-submit="dougaka.clip.generate"]').click();
  assert.match(await semantic.locator("[data-projects]").textContent(), /proj-ui-1 · Draft · 1 queued/);
  assert.equal(await semantic.locator("[data-action-status]").textContent(), "Generation request recorded in this tab.");

  await semantic.locator("#dougaka-project-publish-visibility").selectOption("aozora");
  await semantic.locator('[data-submit="dougaka.project.publish"]').click();

  const confirmDialog = page.locator("dialog.studio-semantic-confirmation[open]");
  const anyConfirmDialog = page.locator("dialog.studio-semantic-confirmation");
  await confirmDialog.waitFor({ state: "visible" });
  const confirmText = await confirmDialog.innerText();
  assert.match(confirmText, /Harbor Dusk \(proj-ui-1\)/);
  assert.match(confirmText, /Aozora/);

  await confirmDialog.locator('[data-decision="cancel"]').click();
  await anyConfirmDialog.waitFor({ state: "detached" });
  assert.equal(await semantic.locator("[data-action-status]").textContent(), "Publication request cancelled.");
  assert.match(await semantic.locator("[data-projects]").textContent(), /proj-ui-1 · Draft · 1 queued/);

  await semantic.locator('[data-submit="dougaka.project.publish"]').click();
  await confirmDialog.waitFor({ state: "visible" });
  await confirmDialog.locator('[data-decision="approve"]').click();
  await anyConfirmDialog.waitFor({ state: "detached" });
  assert.equal(await semantic.locator("[data-action-status]").textContent(), "Publication request recorded in this tab.");
  assert.match(
    await semantic.locator("[data-projects]").textContent(),
    /proj-ui-1 · Publication requested \(Aozora\) · 1 queued/,
  );

  assert.deepEqual(pageErrors, []);
  assert.equal(outsideRequests.length, 0, `Unexpected outside requests: ${outsideRequests.join(", ")}`);
});

test("Timeline ffmpeg assembly planner builds and persists a local plan without network access", async (t) => {
  const { page, outsideRequests, pageErrors } = await openApp(t);

  await page.locator("details.dougaka-plan-details > summary").click();
  const planner = page.locator("#app .dougaka");
  await planner.waitFor({ state: "visible" });

  await planner.getByRole("button", { name: "Load sample" }).click();
  await page.waitForFunction(() => document.querySelector("#dougaka-text")?.value?.trim()?.startsWith("{"));

  await planner.locator("#dougaka-aspect").selectOption("landscape");
  await planner.getByRole("button", { name: "Build plan" }).click();

  await planner.locator(".dougaka-facts").waitFor({ state: "visible" });
  assert.equal(
    await planner.locator('.dougaka-notice[data-tone="ok"]').textContent(),
    "Validation OK. No missing scene frames.",
  );
  assert.match(await planner.locator(".dougaka-facts").textContent(), /landscape 1280x720/);
  assert.ok((await planner.locator(".dougaka-table tbody tr").count()) >= 1);
  assert.match(await planner.locator(".dougaka-pre").textContent(), /ffmpeg/);

  await page.reload();
  await waitForAppReady(page);
  await page.locator("details.dougaka-plan-details > summary").click();
  await planner.locator(".dougaka-facts").waitFor({ state: "visible" });
  assert.match(await planner.locator(".dougaka-facts").textContent(), /landscape 1280x720/);
  assert.match(await planner.locator(".dougaka-pre").textContent(), /ffmpeg/);

  assert.deepEqual(pageErrors, []);
  assert.equal(outsideRequests.length, 0, `Unexpected outside requests: ${outsideRequests.join(", ")}`);
});
