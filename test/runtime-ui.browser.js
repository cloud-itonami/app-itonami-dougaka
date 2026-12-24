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

async function openApp(t, { locale = "en-US", viewport = { width: 1280, height: 800 } } = {}) {
  const page = await browser.newPage({ locale, viewport });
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
  assert.equal(await page.evaluate(() => localStorage.getItem("itonami.dougaka.v1/local/project")), null);

  await page.locator("#studio-local-save").click();
  await dialog.waitFor({ state: "visible" });
  await dialog.getByRole("button", { name: "Allow once" }).click();
  await dialog.waitFor({ state: "hidden" });
  assert.equal(await page.locator("#studio-local-message").getAttribute("data-tone"), "info");
  assert.equal(await page.locator("#studio-local-message").textContent(), "Saved project in this browser.");
  assert.notEqual(await page.evaluate(() => localStorage.getItem("itonami.dougaka.v1/local/project")), null);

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

/** WCAG contrast of an element's text against its own background, with the opacity it is drawn at. */
const contrast = (locator) => locator.evaluate((node) => {
  const style = getComputedStyle(node);
  const rgb = (value) => value.match(/[\d.]+/g).slice(0, 3).map(Number);
  if (style.backgroundImage !== "none" || style.opacity !== "1") return 0;
  const light = (value) => {
    const [r, g, b] = rgb(value).map((c) => (c / 255 <= 0.04045 ? c / 255 / 12.92 : ((c / 255 + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const [a, b] = [light(style.color), light(style.backgroundColor)].sort((x, y) => y - x);
  return (a + 0.05) / (b + 0.05);
});
const background = (locator) => locator.evaluate((node) => getComputedStyle(node).backgroundColor.match(/[\d.]+/g).slice(0, 3).map(Number));

for (const [locale, words] of Object.entries({
  "ja-JP": {
    title: "この操作を1回だけ許可しますか？", deny: "拒否", allow: "1回だけ許可", label: "外部操作の確認", lang: "ja",
    scope: ["サービス: murakumo-generation", "操作: catalog", "権限: media/generation", "送信先: https://generation.murakumo.cloud", "動作: GET /api/v1/generation/catalog"],
  },
  "en-US": {
    title: "Allow this operation once?", deny: "Deny", allow: "Allow once", label: "External operation approval", lang: "en",
    scope: ["Service: murakumo-generation", "Operation: catalog", "Capability: media/generation", "Endpoint: https://generation.murakumo.cloud", "Action: GET /api/v1/generation/catalog"],
  },
})) {
  test(`the consent dialog is dark and speaks ${locale}, each time it opens`, async (t) => {
    const { page, outsideRequests, pageErrors } = await openApp(t, { locale });
    const dialog = page.locator("dialog.kotoba-client-consent[open]");
    for (let opened = 0; opened < 2; opened++) {
      await page.locator("#studio-catalog").click();
      await dialog.waitFor({ state: "visible" });
      assert.equal(await dialog.locator("h2").textContent(), words.title);
      assert.deepEqual(await dialog.locator("button").allTextContents(), [words.deny, words.allow]);
      assert.equal(await dialog.getAttribute("aria-label"), words.label);
      assert.equal(await dialog.getAttribute("lang"), words.lang);
      const scope = (await dialog.locator(".kotoba-client-consent-scope").textContent()).split("\n");
      assert.deepEqual(scope.slice(0, 5), words.scope, "labels follow the language; values never change");
      assert.ok(Math.max(...await background(dialog)) < 64, "no white dialog on the dark page");
      for (const part of ["h2", "p", "button >> nth=0", "button >> nth=1", ".kotoba-client-consent-scope"]) {
        const node = dialog.locator(part);
        const own = await node.evaluate((n) => getComputedStyle(n).backgroundColor !== "rgba(0, 0, 0, 0)");
        if (own) assert.ok(await contrast(node) >= 4.5, `${part} is readable`);
        else assert.ok(Math.min(...await node.evaluate((n) => getComputedStyle(n).color.match(/\d+/g).slice(0, 3).map(Number))) > 150, `${part} is light text`);
      }
      await dialog.getByRole("button", { name: words.deny, exact: true }).click();
      await dialog.waitFor({ state: "hidden" });
    }
    assert.deepEqual(pageErrors, []);
    assert.equal(outsideRequests.length, 0);
  });
}

test("a Japanese device-only consent says that nothing is sent, and Allow still works", async (t) => {
  const { page, outsideRequests } = await openApp(t, { locale: "ja-JP" });
  await page.locator("#studio-local-value").fill('{"name":"x"}');
  await page.locator("#studio-local-save").click();
  const dialog = page.locator("dialog.kotoba-client-consent[open]");
  await dialog.waitFor({ state: "visible" });
  const scope = await dialog.locator(".kotoba-client-consent-scope").textContent();
  assert.match(scope, /送信: なし/);
  assert.doesNotMatch(scope, /送信先:|local\.itonami\.cloud/);
  await dialog.getByRole("button", { name: "1回だけ許可" }).click();
  await page.waitForFunction(() => localStorage.getItem("itonami.dougaka.v1/local/project") !== null);
  assert.equal(outsideRequests.length, 0);
});

test("disabled submit buttons stay readable and the JSON box shows its last line", async (t) => {
  for (const viewport of [{ width: 390, height: 844 }, { width: 1280, height: 800 }]) {
    const { page } = await openApp(t, { viewport });
    for (const button of await page.locator("button.studio-primary:disabled").all()) {
      assert.ok(await contrast(button) >= 4.5, await button.textContent());
    }
    const box = page.locator("#studio-local-value");
    await box.fill('{\n  "name": "Autumn Short",\n  "notes": "offline"\n}');
    const hidden = await box.evaluate((node) => node.scrollHeight - node.clientHeight);
    assert.ok(hidden <= 0, `${hidden}px of the JSON box is cut off at ${viewport.width}px`);
  }
});
