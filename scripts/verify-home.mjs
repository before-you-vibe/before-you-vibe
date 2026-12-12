// Run with Chrome installed and playwright-core on NODE_PATH. No AI requests.
import assert from "node:assert/strict";
import { once } from "node:events";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import { siteHandler } from "../src/site-handler.js";
import { homeCopy } from "../public/locales/home.js";
import { localPath } from "../public/i18n.js";

const { chromium } = createRequire(import.meta.url)("playwright-core");
let browser, server;
const capture = process.env.BYV_CAPTURE;
try {
  let origin = process.argv[2];
  if (!origin) {
    server = createServer(siteHandler({readAsset: path => readFile(new URL("../public" + path, import.meta.url))}));
    server.listen(0,"127.0.0.1");
    await once(server,"listening");
    origin = "http://127.0.0.1:" + server.address().port;
  }
  browser = await chromium.launch({channel:"chrome"});
  for (const locale of ["it", "en", "es", "pt-BR", "fr"]) {
    if (process.env.BYV_SOCIAL) {
      const preview = await browser.newPage({viewport:{width:1200,height:630}});
      await preview.goto(origin+localPath("/",locale));
      await preview.evaluate(()=>document.fonts.ready);
      const cards = await preview.locator(".paths").boundingBox();
      assert.ok(cards.y+cards.height < 625, locale);
      await preview.screenshot({path:"public/assets/home-"+locale+".png"});
      await preview.close();
      continue;
    }
    for (const width of locale === "it" ? [1440,390,320] : [390]) {
      const page = await browser.newPage({viewport:{width,height:width>1000?900:844},serviceWorkers:"block"});
      page.setDefaultTimeout(12000);
      await page.addInitScript(() => Object.defineProperty(navigator, "clipboard", {value: {
        async writeText(value) { window.copiedText = value; }
      }}));
      const issues = [];
      page.on("pageerror",error=>issues.push(error.message));
      page.on("request",req=>{ if (req.method()!=="GET" || req.url().includes("/api/")) issues.push(req.url()); });
      page.on("response",res=>{if(res.status()>=400)issues.push([res.url(),res.status()]);});
      const c = homeCopy[locale];
      const check = async step => {
        assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth), step);
        if(capture && locale==="it" && width!==320)
          await page.screenshot({fullPage:true,path:capture + "/it-"+width+"-"+step+".png"});
      };
      await page.goto(origin+localPath("/",locale));
      await check("home");
      assert.equal(await page.locator("h1").innerText(),c.headline);
      await page.locator('[data-path="idea"]').press("Enter");
      await page.locator("#description").fill(c.placeholder);
      await page.locator("#flow .primary").click();
      await page.locator("#workflow").waitFor();
      assert.equal(await page.locator("#success").inputValue(),c.examples.events[2]);
      await check("review");
      await page.locator("#success").fill("Test Ada 2");
      await page.locator("#autonomy").selectOption("delegate");
      await page.locator(".suggestions summary").click();
      await page.locator("#later").fill("Test Ada 3");
      await page.locator("#flow .back").click();
      await page.locator("#flow .primary").click();
      assert.equal(await page.locator("#autonomy").inputValue(), "delegate");
      await page.reload();
      assert.equal(await page.locator("#success").inputValue(),"Test Ada 2");
      await page.locator("#flow .primary").click();
      await check("ready");
      const download = async (goal, result) => {
        const [file] = await Promise.all([page.waitForEvent("download",{timeout:30000}),page.locator("#flow .primary").first().click()]);
        const path = await file.path();
        const read = name => execFileSync("unzip",["-p",path,name],{encoding:"utf8"});
        assert.ok(read("PRODUCT_SPEC.md").includes(goal));
        assert.ok(read("FIRST_CHECK.md").includes(result));
        assert.ok(read("skills/before-you-vibe/SKILL.md").includes("VERIFICATION.md"));
        assert.ok(read("START_HERE.md").includes("skills/before-you-vibe/SKILL.md"));
        assert.ok(read("skills/before-you-vibe/SKILL.md").includes("../version-control/SKILL.md"));
        assert.ok(read("skills/version-control/SKILL.md").includes("../../reference/collaboration.md"));
        assert.ok(read("reference/collaboration.md").includes("GitHub Actions"));
        assert.ok(read("reference/dependencies.md").includes("OWASP"));
        assert.ok(read("VERIFICATION.md").includes("V-56a"));
      };
      await download(c.placeholder,"Test Ada 2");
      await page.locator("#flow .primary").last().click();
      await page.getByRole("status").filter({hasText:/\S/}).waitFor();
      const copied = await page.evaluate(()=>window.copiedText);
      for (const part of [c.message, c.placeholder, "Test Ada 2", "Test Ada 3", c.autonomies.delegate[1]]) assert.ok(copied.includes(part));
      await page.selectOption("#task", "repair");
      await page.fill("#observation", "Ada 4");
      await page.locator("#copy-agent").click();
      const fix = await page.evaluate(()=>window.copiedText);
      assert.ok(fix.includes(c.tasks.repair[1]) && fix.includes("Ada 4") && fix.includes("PROJECT_STATE.md"));
      await check("repair");
      await page.getByRole("button",{name:c.reset}).click();
      await page.locator('[data-path="find"]').click();
      await check("interests");
      await page.locator('[data-choice="people"]').click();
      await check("ideas");
      await page.locator('[data-choice="booking"]').click();
      assert.equal(await page.locator("#idea").inputValue(),c.examples.booking[0]);
      await page.locator("#flow .primary").click();
      await download(c.examples.booking[0],c.examples.booking[2]);
      await page.getByRole("button",{name:c.reset}).click();
      await page.locator('[data-path="idea"]').click();
      await page.fill("#description","Archivio Ada <b>1</b>");
      await page.locator("#flow .primary").click();
      await page.locator('[data-choice="search"]').click();
      assert.equal(await page.locator("#idea").inputValue(),"Archivio Ada <b>1</b>");
      await page.locator("#flow .back").click();
      await page.locator('[data-choice="custom"]').click();
      await page.fill("#workflow","A B");
      await page.fill("#success","B C");
      await page.selectOption("#mode","existing");
      await page.locator("#flow .primary").click();
      assert.ok((await page.locator("#flow").innerText()).includes(c.unpackExisting));
      assert.ok((await page.locator("#agent-message").inputValue()).includes(c.upgrade));
      await download("Archivio Ada <b>1</b>", "B C");
      if (locale === "it" && width === 390) {
        await page.locator(".language-menu summary").click();
        await page.locator('[data-locale-switch][hreflang="fr"]').click();
        await page.locator("#agent-message").waitFor({state:"attached"});
        assert.ok((await page.locator("#agent-message").inputValue()).includes("B C"));
        await page.locator("#flow .back").click();
        assert.equal(await page.locator("#mode").inputValue(),"existing");
        assert.equal(await page.locator("#idea").inputValue(),"Archivio Ada <b>1</b>");
      }
      assert.deepEqual(issues,[]);
      console.log(locale,width,"both routes, zip, reload, copy and custom idea OK");
      await page.close();
    }
  }
} finally {
  await browser?.close();
  if(server) { server.closeAllConnections(); server.close(); }
}
