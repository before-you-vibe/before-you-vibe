// With Chrome installed and playwright-core on NODE_PATH, run this script locally
// or pass the deployed origin. BYV_START_SCREENSHOTS may point to an evidence folder.
// Set BYV_START_LOCALE to repeat a single language after a localized correction.
import assert from "node:assert/strict";
import { once } from "node:events";
import { mkdir, readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { join } from "node:path";
import { questions } from "../public/catalog.js";
import { localPath, locales } from "../public/i18n.js";
import { plannerText } from "../public/planner-copy.js";
import { startCopy } from "../src/locales/start.js";
import { siteHandler } from "../src/site-handler.js";
import { verifyBuilderHandoff } from "./check-builder-handoff.mjs";

const { chromium } = createRequire(import.meta.url)("playwright-core");
const sizes = [{ width: 390, height: 844 }, { width: 1440, height: 900 }];
const stages = ["discover", "idea", "prototype"];
const capture = process.env.BYV_START_SCREENSHOTS;
const handoffOnly = process.argv.includes("--handoff");
const remote = process.argv.slice(2).find(arg => arg !== "--handoff");
const languages = process.env.BYV_START_LOCALE ? [process.env.BYV_START_LOCALE] : Object.keys(locales);
for (const language of languages) assert.ok(Object.hasOwn(locales, language), "Unsupported test language: " + language);
const headings = new Map();
const fileNames = new Map();

async function clickable(link) {
  await link.scrollIntoViewIfNeeded();
  const box = await link.boundingBox();
  assert.ok(box && box.width >= 44 && box.height >= 44, "Expected a touch target of at least 44px");
  await link.click({ trial: true });
}

async function keyboardChoices(page, selector) {
  const count = await page.locator(selector).count();
  const visited = new Set();
  for (let i = 0; i < 24 && visited.size < count; i++) {
    await page.keyboard.press("Tab");
    const focused = page.locator(selector + ":focus");
    if (await focused.count()) visited.add(await focused.getAttribute("href"));
  }
  assert.equal(visited.size, count, "Tab must reach every choice");
}

async function checkLayout(page, selector, viewport) {
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "Horizontal overflow");
  if (viewport.width === 390) {
    await page.setViewportSize({ width: 320, height: 568 });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "Horizontal overflow at 320px");
    for (const link of await page.locator(selector).all()) await clickable(link);
    await page.setViewportSize(viewport);
    await page.evaluate(() => window.scrollTo(0, 0));
  }
}

function zipEntries(bytes) {
  // The last 22 bytes of the site's ZIP contain its central directory location and count.
  const end = bytes.length - 22;
  assert.equal(bytes.readUInt32LE(end), 0x06054b50);
  let offset = bytes.readUInt32LE(end + 16);
  const names = [];
  for (let i = 0; i < bytes.readUInt16LE(end + 10); i++) {
    assert.equal(bytes.readUInt32LE(offset), 0x02014b50);
    const length = bytes.readUInt16LE(offset + 28);
    names.push(bytes.toString("utf8", offset + 46, offset + 46 + length));
    offset += 46 + length + bytes.readUInt16LE(offset + 30) + bytes.readUInt16LE(offset + 32);
  }
  return names;
}

async function downloadKit(page, link, locale) {
  const expected = "byv-starter" + (locale === "en" ? "" : "-" + locale.toLowerCase()) + ".zip";
  const [download] = await Promise.all([page.waitForEvent("download"), link.click()]);
  assert.equal(download.suggestedFilename(), expected);
  assert.equal(await download.failure(), null);
  const entries = zipEntries(await readFile(await download.path()));
  assert.ok(entries.includes("START_HERE.md"), "The post-download instruction must name a root file in this ZIP");
  assert.ok(entries.length > 14);
  fileNames.set(locale, expected);
  const hint = page.locator("#download-next-step");
  await hint.waitFor();
  assert.match(await hint.innerText(), /START_HERE\.md/);
}

async function screenshot(page, name) {
  if (capture) await page.screenshot({ path: join(capture, name + ".png"), animations: "disabled" });
}

async function checkRoute(browser, origin, world, locale, viewport) {
  const base = localPath("/" + world, locale);
  const start = origin + base + "/start";
  const mobile = viewport.width < 600;
  const context = await browser.newContext({ viewport, locale, isMobile: mobile, hasTouch: mobile, serviceWorkers: "block" });
  const id = [world, locale, viewport.width].join("-");
  let currentStep = "world home";
  try {
    const page = await context.newPage();
    page.setDefaultTimeout(7500);
    // Exercise both clipboard outcomes without writing to the host's clipboard.
    await page.addInitScript(allowed => Object.defineProperty(navigator, "clipboard", { value: {
      async writeText(text) {
        if (!allowed) throw new DOMException("Unavailable", "NotAllowedError");
        window.testCopy = text;
      },
    } }), mobile);
    const errors = [];
    const writes = [];
    page.on("pageerror", error => errors.push(error.message));
    await context.route("**/api/tutor", route => {
      if (route.request().method() === "GET") {
        if (remote) return route.continue();
        return route.fulfill({ json: { providers: ["minimax"], requiresCode: true } });
      }
      writes.push(route.request().method());
      return route.abort();
    });
    await page.goto(origin + base);
    const launch = page.locator("main [data-start-journey]");
    assert.equal(await launch.getAttribute("href"), base + "/start");
    assert.ok(await page.locator("[data-resume-journey]").isHidden());
    const initial = await launch.boundingBox();
    assert.ok(initial && initial.y >= 0 && initial.y < viewport.height, "The primary action should be visible on landing");
    await clickable(launch);
    await launch.click();
    await page.waitForURL(start);
    assert.equal(await page.locator("html").getAttribute("lang"), locale);
    assert.equal(await page.locator("html").getAttribute("data-world"), world);
    const heading = await page.getByRole("heading", { level: 1 }).innerText();
    headings.set(locale, heading.trim());
    assert.equal(heading.trim(), startCopy[locale].question);
    const choice = name => page.locator('[data-start-choice="' + name + '"]');
    const choices = page.locator("main [data-start-choice]");
    assert.equal(await choices.count(), 4);
    assert.equal(await page.locator("[data-guide-stage]:visible").count(), 0);
    await checkLayout(page, "[data-start-choice]", viewport);
    if (locale === "it") await screenshot(page, id + "-start");
    currentStep = "four choices";
    for (const key of ["guide", "pilot", "assistant", "kit"]) {
      const link = choice(key);
      const label = await link.innerText();
      for (const part of startCopy[locale][key]) assert.ok(label.includes(part));
      await clickable(link);
    }
    if (locale === "it") await keyboardChoices(page, "[data-start-choice]");
    currentStep = "download";
    assert.equal(await choice("kit").getAttribute("href"), localPath("/downloads/starter.zip", locale));
    await downloadKit(page, choice("kit"), locale);
    assert.equal(page.url(), start);
    currentStep = "external assistant";
    await choice("assistant").click();
    await page.waitForURL(origin + base + "/connect");
    assert.ok(await page.getByText("ChatGPT", { exact: true }).first().isVisible());
    await page.locator(".chat-starter summary").click();
    assert.equal(await page.locator("#assistant-prompt").inputValue(), startCopy[locale].prompt);
    await page.locator("#copy-assistant-prompt").click();
    await page.locator("#prompt-status").filter({hasText: /\S/}).waitFor();
    const copied = await page.evaluate(() => {
      const field = document.querySelector("#assistant-prompt");
      return window.testCopy ?? field.value.slice(field.selectionStart, field.selectionEnd);
    });
    assert.equal(copied, startCopy[locale].prompt);
    await page.goBack();
    currentStep = "pilot";
    await choice("pilot").click();
    await page.waitForURL(url => url.pathname === base + "/guide" && url.searchParams.get("pilot") === "1");
    await page.locator(".tutor-panel input[type=password]").waitFor();
    assert.equal(await page.locator("[data-guide-stage]").count(), 0);
    await page.goBack();
    currentStep = "guided stage selector";
    await choice("guide").click();
    const stageSelector = page.locator("main [data-guide-stage]");
    const stageURL = page.url();
    assert.equal(new URL(stageURL).searchParams.get("path"), "guide");
    assert.equal(await stageSelector.count(), 3);
    assert.equal((await page.getByRole("heading", {level:1}).innerText()).trim(), startCopy[locale].stage);
    for (const href of await page.locator("[data-locale-switch]").evaluateAll(links => links.map(a => a.href))) {
      assert.equal(new URL(href).searchParams.get("path"), "guide", "Language change should retain the guided choice");
    }
    assert.equal(await page.locator("[data-start-choice]:visible").count(), 0);
    await checkLayout(page, "[data-guide-stage]", viewport);
    if (locale === "it") await screenshot(page, id + "-stage");
    for (const link of await stageSelector.all()) await clickable(link);
    if (locale === "it") await keyboardChoices(page, "[data-guide-stage]");
    const prompts = [];
    for (const stage of stages) {
      currentStep = stage;
      await page.locator('[data-guide-stage="' + stage + '"]').click();
      await page.waitForURL(url => url.pathname === base + "/guide" && url.searchParams.get("stage") === stage);
      await page.locator("#own-answer").waitFor();
      assert.equal(await page.locator("html").getAttribute("lang"), locale);
      const title = await page.locator("#stage-title").innerText();
      assert.ok(title.trim());
      prompts.push(title);
      if (locale === "it" && stage !== "prototype") {
        await page.locator("#own-answer").fill("Raccogliere le ricevute di una prova");
        await page.locator(".dock-next").click();
        const nextTitle = stage === "discover" ? "Which part of that task would you like an app to handle?"
          : questions.flat().find(question => question.key === "audience").title;
        await page.getByRole("heading", {level: 1, name: plannerText(locale, nextTitle), exact: true}).waitFor();
      }
      if (locale === "it" && stage === "prototype") {
        await page.locator("#own-answer").fill("Ritrovare una ricevuta fittizia");
        await page.locator(".dock-next").click();
        await page.locator("#prototype-check").waitFor();
        await page.locator("#check-expected").fill("Un documento visibile");
        await page.locator("#check-outcome").selectOption("passed");
        await page.locator("#check-expected").fill("Una ricevuta visibile");
        assert.equal(await page.locator("#check-outcome").inputValue(), "not-run", "Editing the expectation requires a fresh result");
        await page.locator("#check-observed").fill("Due ricevute visibili");
        await page.locator("#check-outcome").selectOption("failed");
        const [exported] = await Promise.all([page.waitForEvent("download"), page.locator("#download-check").click()]);
        const report = await readFile(await exported.path(), "utf8");
        for (const note of ["Ritrovare una ricevuta fittizia", "Una ricevuta visibile", "Due ricevute visibili"]) assert.ok(report.includes(note));
      }
      await page.goBack();
      await page.waitForURL(stageURL);
    }
    assert.equal(new Set(prompts).size, 3, "Each stage needs its own opening question");
    await page.goBack();
    await page.waitForURL(start);
    if (locale === "it") {
      currentStep = "resume";
      await page.goto(origin + base);
      const resume = page.locator("[data-resume-journey]");
      await resume.waitFor();
      await resume.click();
      await page.locator("#prototype-check").waitFor();
      assert.equal(await page.locator("#check-observed").inputValue(), "Due ricevute visibili");
    }
    assert.deepEqual(errors, []);
    assert.deepEqual(writes, [], "No choice can start an inference request");
    console.log(id + " passed");
  } catch (error) {
    throw new Error(id + " · " + currentStep + ": " + error.message, { cause: error });
  } finally {
    await context.close();
  }
}

let browser, server;
try {
  if (capture) await mkdir(capture, { recursive: true });
  let origin;
  if (remote) origin = new URL(remote).origin;
  else {
    const readAsset = path => readFile(new URL("../public" + path, import.meta.url));
    server = createServer(siteHandler({ readAsset }));
    server.listen(0, "127.0.0.1");
    await once(server, "listening");
    origin = "http://127.0.0.1:" + server.address().port;
  }
  browser = await chromium.launch({ channel: "chrome" });
  for (const viewport of sizes) {
    await verifyBuilderHandoff(browser, origin, viewport);
    if (handoffOnly) continue;
    for (const locale of languages) {
      for (const world of ["bakery", "shelter"]) await checkRoute(browser, origin, world, locale, viewport);
    }
  }
  if (!handoffOnly) {
    assert.equal(new Set(headings.values()).size, languages.length, "Each language needs a localized launch heading");
    assert.equal(fileNames.size, languages.length);
  }
} finally {
  await browser?.close();
  if (server?.listening) await new Promise(resolve => server.close(resolve));
}
