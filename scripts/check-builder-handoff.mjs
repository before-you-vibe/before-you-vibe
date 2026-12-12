// Used by verify-start-journey.mjs --handoff. The worksheet observations are fictional.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import { builderCopy } from "../public/locales/builder-handoff.js";

export async function verifyBuilderHandoff(browser, origin, viewport) {
  const mobile = viewport.width < 600;
  const context = await browser.newContext({ viewport, isMobile: mobile, hasTouch: mobile, serviceWorkers: "block" });
  try {
    const page = await context.newPage();
    page.setDefaultTimeout(10000);
    const writes = [];
    context.on("request", req => { if (req.method() !== "GET" && req.method() !== "HEAD") writes.push(req.method() + " " + new URL(req.url()).pathname); });
    // Keep this rehearsal off the system clipboard, including on a shared machine.
    await page.addInitScript(allowed => Object.defineProperty(navigator, "clipboard", { value: {
      async writeText(value) {
        if (!allowed) throw new DOMException("Denied", "NotAllowedError");
        window.copiedHandoff = value;
      }
    } }), mobile);
    const failures = [];
    page.on("pageerror", e => failures.push(e.message));
    await page.goto(origin + "/blog/excel-dashboard-from-pc-to-team");
    await page.locator(".invoice-demo summary").press("Enter");
    await page.locator("a[href*='sample=dashboard'][href*='scope=team']").first().click();
    if (!mobile) {
      await page.locator("#own-answer").waitFor();
      const switcher = page.locator("[data-world-switch]");
      await switcher.locator("xpath=ancestor::details/summary").press("Enter");
      await switcher.press("Enter");
    }
    for (let i = 0; i < 3; i++) await page.locator(".dock-next").press("Enter");
    const download = page.locator(".kit-links button.primary");
    const [zip] = await Promise.all([page.waitForEvent("download"), download.press("Enter")]);
    const path = await zip.path();
    const entry = name => execFileSync("unzip", ["-p", path, name], {encoding:"utf8"});
    const setup = entry("START_HERE.md");
    const sheet = entry("FIRST_CHECK.md");
    assert.ok(setup.includes(builderCopy("en").steps[1]));
    assert.ok(sheet.includes("INV-102 from 80 to 90"));
    assert.ok(sheet.includes("two March invoices totaling EUR 210"));
    assert.ok(sheet.includes(builderCopy("en").repair));
    const handoff = page.locator("#kit-handoff");
    assert.ok(await handoff.evaluate(el => el.open && document.activeElement === el.querySelector("summary")));
    const prompt = handoff.locator("textarea");
    assert.equal(await prompt.inputValue(), builderCopy("en").prompt);
    await handoff.getByRole("button").press("Enter");
    await handoff.getByRole("status").filter({ hasText: /\S/ }).waitFor();
    assert.equal(await prompt.evaluate(el => window.copiedHandoff || el.value.slice(el.selectionStart, el.selectionEnd)), builderCopy("en").prompt);

    const world = mobile ? "bakery" : "shelter";
    await page.goto(origin + "/" + world + "/start");
    await page.locator("[data-start-choice=guide]").press("Enter");
    await page.locator("[data-guide-stage=prototype]").press("Enter");
    const action = "Change INV-102 from 80 to 90. Refresh the second session and select March 2026.";
    const expected = "Two invoices, EUR 210.";
    const observed = "Second session still shows two invoices, EUR 200.";
    const rerun = "Same three rows, version B. Second session now shows two invoices, EUR 210. Passed.";
    await page.locator("#own-answer").fill(action);
    await page.locator(".dock-next").press("Enter");
    await page.locator("#check-expected").fill(expected);
    await page.locator("#check-observed").fill(observed);
    await page.locator("#check-outcome").selectOption("failed");
    await page.locator("#check-outcome").focus();
    await page.keyboard.press("Tab");
    assert.ok(await page.locator("#check-rerun").evaluate(el => el === document.activeElement));
    await page.reload();
    const menu = page.locator(".language-menu");
    await menu.locator("summary").press("Enter");
    await menu.locator("[hreflang=fr]").press("Enter");
    await page.waitForURL(url => url.pathname === "/fr/" + world + "/guide");
    assert.equal(await page.locator("#check-expected").inputValue(), expected);
    assert.equal(await page.locator("#check-observed").inputValue(), observed);
    assert.equal(await page.locator("#check-outcome").inputValue(), "failed");
    await page.locator("#check-rerun").fill(rerun);
    await page.reload();
    assert.equal(await page.locator("#check-rerun").inputValue(), rerun);
    const [record] = await Promise.all([page.waitForEvent("download"), page.locator("#download-check").press("Enter")]);
    const text = await readFile(await record.path(), "utf8");
    for (const note of [action, expected, observed, builderCopy("fr").repair, rerun]) assert.ok(text.includes(note), note);

    const revised = "One April invoice, EUR 50.";
    await page.locator("#check-expected").fill(revised);
    assert.equal(await page.locator("#check-observed").inputValue(), "");
    assert.equal(await page.locator("#check-outcome").inputValue(), "not-run");
    await page.locator("#previous-checks summary").press("Enter");
    const originalRun = await page.locator("#previous-checks li").innerText();
    for (const note of [action, expected, observed, rerun]) assert.ok(originalRun.includes(note));
    await page.locator("#check-outcome").selectOption("passed");
    await page.locator("#download-check").press("Enter");
    assert.equal(await page.locator("#check-observed").evaluate(el => document.activeElement === el && el.validationMessage), builderCopy("fr").needObserved);
    await page.locator("#check-observed").fill("April: one invoice, EUR 50.");
    await page.locator(".dock-back").press("Enter");
    await page.locator("#own-answer").fill("Independent booking check");
    await page.locator(".dock-next").press("Enter");
    assert.equal(await page.locator("#check-expected").inputValue(), "");
    assert.equal(await page.locator("#check-observed").inputValue(), "");
    await page.reload();
    const [onlyCurrent] = await Promise.all([page.waitForEvent("download"), page.locator("#download-check").press("Enter")]);
    const currentText = await readFile(await onlyCurrent.path(), "utf8");
    assert.ok(currentText.includes("Independent booking check"));
    assert.ok(!currentText.includes(observed), "A separate check stays private unless included explicitly");
    await page.locator("#previous-checks summary").press("Enter");
    await page.getByRole("checkbox", {name: builderCopy("fr").includePrevious}).check();
    const [changed] = await Promise.all([page.waitForEvent("download"), page.locator("#download-check").press("Enter")]);
    const sections = (await readFile(await changed.path(), "utf8")).split("## " + builderCopy("fr").previous + "\n");
    assert.equal(sections.length, 2);
    assert.ok(sections[0].includes("Independent booking check"));
    for (const note of [expected, observed, rerun, revised]) {
      assert.ok(!sections[0].includes(note));
      assert.ok(sections[1].includes(note));
    }

    if (!mobile) await verifyErase(page, context, origin);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
    assert.deepEqual(writes, [], "Neither exporting nor recording a discrepancy should upload it");
    assert.deepEqual(failures, []);
    console.log(world + " " + viewport.width + "px: team ZIP, keyboard handoff, private failed check, refresh, language switch, separate rerun and Markdown verified.");
  } finally {
    await context.close();
  }
}

async function verifyErase(page, context, origin) {
  const autosave = () => page.evaluate(() => localStorage.getItem("byv.field-guide.v1"));
  const erase = async tab => {
    await tab.locator(".draft-tools").filter({ has: tab.locator("#erase") }).locator("summary").press("Enter");
    await tab.locator("#erase").press("Enter");
    await tab.waitForURL(url => url.pathname.endsWith("/start"));
  };
  page.on("dialog", dialog => dialog.accept());
  await page.locator("#save").check();
  const first = await autosave();
  assert.ok(first.includes("Independent booking check"));
  await page.locator("#journeys > summary").press("Enter");
  await page.locator("#save-journey").press("Enter");
  await page.locator("#back-to-guide").press("Enter");

  const other = await context.newPage();
  other.on("dialog", dialog => dialog.accept());
  const otherURL = origin + "/bakery/guide?start=1&stage=idea";
  await other.goto(otherURL);
  await other.locator("#own-answer").fill("Unrelated unsaved idea");
  await erase(other);
  assert.equal(await autosave(), first);
  await other.goto(otherURL);
  await other.locator("#own-answer").fill("Newer idea saved elsewhere");
  await other.locator("#save").check();
  const newer = await autosave();
  assert.ok(newer.includes("Newer idea saved elsewhere"));
  await erase(page);
  assert.equal(await autosave(), newer);
  await erase(other);
  assert.equal(await autosave(), null);
  await page.goto(origin + "/fr/shelter/guide?start=1#saved-journeys");
  await page.locator("#journey-list button").first().press("Enter");
  await page.locator("#previous-checks summary").press("Enter");
  await page.locator("#previous-checks li").first().waitFor();
  assert.equal(await page.locator("#previous-checks li").count(), 2, "Private recovery retains both earlier checks");
  await other.close();
}
