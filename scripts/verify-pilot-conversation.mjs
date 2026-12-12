// Run with Chrome installed and playwright-core available locally or on NODE_PATH.
// An optional site origin exercises the deployed frontend with the same simulated replies.
import assert from "node:assert/strict";
import { once } from "node:events";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { plannerText } from "../public/planner-copy.js";
import { siteHandler } from "../src/site-handler.js";

const { chromium } = createRequire(import.meta.url)("playwright-core");
const t = (text) => plannerText("it", text, { provider: "MiniMax" });
const idea = "non so cosa fare";
const answer = "Perdo tempo a cercare le ricevute degli acquisti.";
const first = { explanation: "Possiamo partire da una tua abitudine.", nextQuestion: "Quale attività ti fa perdere tempo?",
  check: "", complete: false, skills: [], decision: null, extension: null };
const second = { ...first, explanation: "Ti capita di cercare le ricevute dopo un acquisto.",
  nextQuestion: "Quando ti serve ritrovare una ricevuta?", check: "Ritrova una ricevuta fittizia.", skills: ["workflow"] };

async function reloadLegacyTurn(page) {
  // v1.0 wrote turns without a provider and required a check even for an exploratory question.
  await page.evaluate(() => {
    const key = Object.keys(sessionStorage).find(key => key.startsWith("byv.tab-plan.v1:"));
    const saved = JSON.parse(sessionStorage.getItem(key));
    const first = saved.answers.interview[0];
    delete first.provider;
    first.proposal.check = "Verifica quale attività richiede tempo.";
    first.proposal.skills = ["workflow"];
    sessionStorage.setItem(key, JSON.stringify(saved));
  });
  await page.reload();
}

async function conversation(browser, origin, startInPlanner) {
  const viewport = startInPlanner ? { width: 1280, height: 800 } : { width: 390, height: 844 };
  const context = await browser.newContext({ viewport, serviceWorkers: "block" });
  try {
    const page = await context.newPage();
    page.setDefaultTimeout(7500);
    const posts = [];
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await context.route("**/api/tutor", async route => {
      const request = route.request();
      if (request.method() === "GET") return route.fulfill({ json: { providers: ["minimax"], requiresCode: true } });
      posts.push({ body: request.postDataJSON(), code: request.headers()["x-byv-pilot"] });
      if (posts.at(-1).body.consent.scope === "question") return route.fulfill({ json: {
        explanation: "Una ricevuta contiene il totale dell’acquisto.", check: "Cerca il totale su una ricevuta fittizia.",
      } });
      if (posts.length === 2) return route.fulfill({ status: 503, json: { error: "unavailable" } });
      return route.fulfill({ json: posts.length === 1 ? first : second });
    });
    const token = "z".repeat(43);
    await page.goto(origin + "/it/bakery/guide?start=1&pilot=1#invite=" + token);
    await page.waitForURL(url => !url.hash);
    assert.ok(!page.url().includes(token));
    const panel = page.locator(".tutor-panel");
    const btn = (name) => panel.getByRole("button", { name: t(name), exact: true });
    const code = panel.getByLabel(t("Pilot access code"), { exact: true });
    const consent = panel.getByRole("checkbox", { name: t("I agree to share this context with {provider} for this request."), exact: true });
    const composer = panel.getByRole("textbox", { name: t("Your first message"), exact: true });
    assert.ok(await code.isHidden());
    if (startInPlanner) await page.locator("#own-answer").fill(idea);
    else await composer.fill(idea);
    assert.ok(await btn("Start conversation").isDisabled());
    assert.equal(posts.length, 0);
    await consent.check();
    await btn("Start conversation").click();

    const question = panel.locator("#tutor-question");
    await question.filter({ hasText: first.nextQuestion }).waitFor();
    assert.ok(await question.evaluate(el => document.activeElement === el), "The new question must receive focus");
    assert.ok(await question.evaluate(el => {
      const rect = el.getBoundingClientRect();
      return el.contains(document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2));
    }), "The focused question must be visible above other controls");
    const reply = panel.getByRole("textbox", { name: t("Your reply to {provider}"), exact: true });
    assert.ok(await panel.locator(".tutor-conversation").getByText(idea, { exact: true }).isVisible());
    await page.keyboard.press("Tab");
    assert.ok(await reply.evaluate(el => document.activeElement === el), "Tab from the question must reach its reply field");
    assert.ok((await reply.getAttribute("aria-describedby") || "").split(/\s+/).includes("tutor-question"));
    assert.ok(!(await consent.isChecked()));
    assert.ok(await btn("Send reply").isDisabled());
    assert.ok(await btn("Confirm proposal in my kit").isHidden(), "An exploratory question needs no kit decision");
    assert.ok(posts[0].body.message === idea || posts[0].body.interview.idea === idea, "The visitor’s idea must be sent");
    assert.deepEqual(posts[0].body.interview.interview ?? [], []);
    if (startInPlanner) {
      await reloadLegacyTurn(page);
      await question.filter({ hasText: first.nextQuestion }).waitFor();
      assert.ok(await panel.getByText(t("Assistant"), { exact: true }).isVisible(), "The old provider is unknown");
      assert.ok(await reply.isVisible());
      assert.equal(await code.inputValue(), "");
      assert.ok(await code.isHidden());
      assert.equal(posts.length, 1, "Reload must not start a new interview");
    }

    await reply.fill("   ");
    await consent.check();
    assert.ok(await btn("Send reply").isDisabled(), "An empty follow-up cannot be sent");
    await reply.fill(answer);
    assert.ok(!(await consent.isChecked()), "Editing a message must invalidate the prior consent");
    await consent.check();
    await btn("Send reply").click();
    await panel.getByRole("status").filter({ hasText: t("AI is unavailable. Continue with this question in the standard guide.") }).waitFor();
    assert.equal(await reply.inputValue(), answer);
    assert.deepEqual(await question.textContent(), first.nextQuestion);
    assert.ok(!(await consent.isChecked()));
    assert.ok(await btn("Send reply").isDisabled());
    if (startInPlanner) {
      await page.reload();
      await reply.waitFor();
      assert.equal(await reply.inputValue(), answer, "An unsent retry survives refresh");
      assert.equal(await code.inputValue(), "");
      assert.ok(!(await consent.isChecked()));
      assert.equal(posts.length, 2, "Reload cannot retry a failed provider call");
      assert.ok(await code.isHidden());
    }
    await consent.check();
    await btn("Send reply").click();
    await question.filter({ hasText: second.nextQuestion }).waitFor();
    assert.equal(await reply.inputValue(), "");
    assert.ok(!(await consent.isChecked()));
    assert.ok(await btn("Send reply").isDisabled());
    assert.equal(posts.length, 3);
    assert.deepEqual(posts[1], posts[2], "Retry must send exactly the failed message and its existing history");
    for (const { body, code } of posts) {
      assert.equal(code, token);
      assert.ok(!JSON.stringify(body).includes(token));
      assert.equal(body.provider, "minimax");
      assert.deepEqual(body.consent, { provider: "minimax", scope: "interview" });
    }
    assert.equal(posts[2].body.message, answer);
    const turns = posts[2].body.interview.interview;
    assert.equal(turns.length, 1);
    assert.equal(turns[0].proposal.nextQuestion, first.nextQuestion);
    assert.equal(turns[0].provider, startInPlanner ? undefined : "minimax");
    assert.equal(turns[0].accepted, false);
    const thread = panel.locator(".tutor-conversation");
    assert.ok(await thread.getByText(answer, { exact: true }).isVisible());
    assert.ok(await thread.getByText(second.explanation, { exact: true }).isVisible());
    assert.ok(await thread.getByText("MiniMax", { exact: true }).last().isVisible());
    const kit = panel.locator(".tutor-kit");
    assert.ok(!(await kit.evaluate(el => el.open)));
    assert.ok(await btn("Confirm proposal in my kit").isHidden());
    await kit.locator("summary").click();
    assert.ok(await btn("Confirm proposal in my kit").isVisible());
    assert.ok(await btn("Review my kit").isVisible());
    await kit.locator("summary").click();
    const historySummary = panel.locator("summary").filter({ hasText: t("Earlier messages") });
    await historySummary.click();
    const history = historySummary.locator("..");
    assert.ok(await history.getByText(first.nextQuestion, { exact: true }).isVisible());
    assert.ok(await panel.evaluate(el => el.scrollWidth <= el.clientWidth + 1), "Conversation exceeds the viewport");

    if (startInPlanner) {
      await panel.locator("summary").filter({ hasText: t("Conversation settings") }).click();
      const adaptive = panel.getByRole("checkbox", { name: t("Personalized interview") });
      await adaptive.uncheck();
      const note = panel.getByRole("textbox", { name: t("What would you like help with? (optional)") });
      await note.fill("Che cos’è una ricevuta?");
      await consent.check();
      await btn("Ask {provider}").click();
      await panel.getByText("Una ricevuta contiene il totale dell’acquisto.", { exact: true }).waitFor();
      assert.equal(posts.length, 4);
      assert.deepEqual(posts[3].body.consent, { provider: "minimax", scope: "question" });
      assert.ok(!("interview" in posts[3].body));
      await adaptive.check();
      await question.filter({ hasText: second.nextQuestion }).waitFor();
    }
    await kit.locator("summary").click();
    await btn("Review my kit").click();
    await page.getByRole("heading", { name: t("Review your plan and download the kit."), exact: true }).waitFor();
    assert.ok(await page.locator(".kit-links").getByRole("button", { name: t("Download kit (.zip)") }).isVisible());
    assert.ok(await page.locator("#step-controls").isVisible());
    await page.locator("#step-controls").getByRole("button", { name: t("Back") }).click();
    assert.ok(await page.locator(".answer-group").first().isVisible(), "Return from review must restore manual controls");
    assert.deepEqual(errors, []);
    console.log(`${viewport.width}px, ${startInPlanner ? "planner idea" : "first chat message"}: two turns, retry, consent, history, keyboard and kit verified.`);
  } finally {
    await context.close();
  }
}

let server, browser;
try {
  let origin;
  if (process.argv[2]) origin = new URL(process.argv[2]).origin;
  else {
    const readAsset = path => readFile(new URL("../public" + path, import.meta.url));
    server = createServer(siteHandler({ readAsset }));
    server.listen(0, "127.0.0.1");
    await once(server, "listening");
    origin = "http://127.0.0.1:" + server.address().port;
  }
  browser = await chromium.launch({ channel: "chrome" });
  await conversation(browser, origin, false);
  await conversation(browser, origin, true);
} finally {
  await browser?.close();
  if (server?.listening) await new Promise(resolve => server.close(resolve));
}
