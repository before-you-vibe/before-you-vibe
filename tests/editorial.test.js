import test from "node:test";
import assert from "node:assert/strict";
import { statSync } from "node:fs";
import { readFile, readdir } from "node:fs/promises";
import { accounts, accountIntro, checked, localTools } from "../public/accounts.js";
import { accountArtAlt } from "../public/account-art.js";
import { codingIntro } from "../public/coding-plans.js";
import { locales, localPath } from "../public/i18n.js";
import { accountCopy } from "../public/locales/accounts.js";
import { plannerText } from "../public/planner-copy.js";
import { editorial, editorialMessages, hasEditorialTranslation } from "../src/locales/editorial.js";
import { blogPaths, blogPage } from "../src/blog.js";
import { renderPage } from "../src/world-pages.js";
import { siteHandler, siteLab } from "../src/site-handler.js";
import { nodeResponse } from "../src/worker-response.js";
import { startCopy } from "../src/locales/start.js";

const translatedLocales = Object.keys(locales).filter((locale) => locale !== "en");

test("both world launchers deliver their localized choices before scripts run, with stages only on the guided route", async () => {
  const handler = siteHandler({});
  for (const locale of Object.keys(locales)) {
    for (const world of ["bakery", "shelter"]) {
      const base = localPath("/" + world, locale);
      const page = async suffix => {
        const response = await nodeResponse(new Request("https://example.test" + base + "/start" + suffix), handler);
        assert.equal(response.status, 200);
        assert.equal(response.headers.get("Content-Language"), locale);
        return response.text();
      };
      const menu = await page("");
      assert.ok(menu.includes(startCopy[locale].question));
      assert.equal(menu.match(/data-start-choice=/g)?.length, 4);
      assert.ok(!menu.includes("data-guide-stage="));
      assert.ok(menu.includes('href="' + localPath("/downloads/starter.zip", locale) + '" download'));
      assert.ok(menu.includes('href="' + base + '/connect"'));
      assert.ok(menu.includes('href="' + base + '/guide?start=1&amp;pilot=1"'));
      const guided = await page("?path=guide&detail=detailed");
      assert.ok(guided.includes(startCopy[locale].stage));
      assert.ok(!guided.includes("data-start-choice="));
      for (const stage of ["discover", "idea", "prototype"]) {
        assert.ok(guided.includes('href="' + base + '/guide?start=1&amp;stage=' + stage + '&amp;detail=detailed"'));
      }
    }
  }
});

test("each pilot invitation opens the matching world and discloses the sponsor in the page language", async () => {
  const handler = siteHandler({});
  for (const locale of Object.keys(locales)) {
    for (const path of ["/", "/bakery", "/shelter", "/trust", "/partners"]) {
      const url = new URL(localPath(path, locale), "https://example.test");
      const html = await (await nodeResponse(new Request(url), handler)).text();
      const world = path === "/shelter" ? "shelter" : "bakery";
      const target = localPath("/" + world + "/guide?start=1&amp;pilot=1", locale);
      assert.ok(html.includes(`href="${target}">${editorial(locale, "Open the AI interview with your invitation")}</a>`), url.toString());
      if (path === "/trust") {
        assert.ok(html.includes('id="participate" tabindex="-1"'));
        assert.ok(html.includes('href="https://www.kiarity.com/#contatti"'));
      } else {
        assert.ok(html.includes(editorial(locale, "MiniMax is our first sponsor.")));
        assert.ok(html.includes(`href="${localPath("/trust#participate", locale)}"`));
      }
    }
  }
});

test("editorial and classroom headers share one localized menu and a focusable world destination", async () => {
  const handler = siteHandler({ lab: siteLab({ load: () => null }) });
  for (const locale of Object.keys(locales)) {
    for (const path of [...blogPaths, "/accounts", "/accounts?world=shelter", "/partners", "/learning-lab", "/bakery/guide"]) {
      const url = new URL(localPath(path, locale), "https://example.test");
      const response = await nodeResponse(new Request(url), handler);
      assert.equal(response.status, 200);
      const html = await response.text();
      const header = html.match(/<header\b[^>]*>([\s\S]*?)<\/header>/)?.[1];
      assert.equal(header?.match(/class="explore-menu"/g)?.length, 1, url.toString());
      assert.ok(header.includes(editorial(locale, "Explore BYV")));
      assert.ok(header.includes(`href="${localPath("/#world-heading", locale)}"`));
      assert.ok(html.includes('src="/explore.js"'));
      if (path === "/learning-lab") assert.match(response.headers.get("content-security-policy"), /script-src 'self'/);
    }
    assert.match(renderPage("worlds", undefined, locale), /<h2 id="world-heading" tabindex="-1">/);
  }
});

test("the Excel article opens the localized guided recipe and both catalogs link to the working invoice demo", async () => {
  const handler = siteHandler({});
  async function page(href) {
    const response = await nodeResponse(new Request(new URL(href, "https://example.test")), handler);
    assert.equal(response.status, 200);
    return response.text();
  }
  for (const locale of Object.keys(locales)) {
    const article = await page(localPath("/blog/excel-dashboard-from-pc-to-team", locale));
    const recipe = article.match(/<h1>[^<]+<\/h1>\s*<a class="story-recipe" href="([^"]+)">([^<]+)<\/a>/);
    assert.ok(recipe);
    assert.equal(recipe[2], editorial(locale, "Open the Excel recipe"));
    const guideURL = recipe[1].replaceAll("&amp;", "&");
    assert.equal(guideURL, localPath("/bakery/guide?sample=dashboard&start=1", locale));
    assert.ok((await page(guideURL)).includes(`lang="${locale}"`));
    for (const world of ["bakery", "shelter"]) {
      const portal = await page(localPath("/" + world, locale));
      const exercise = portal.match(/<details class="recipe-check">([\s\S]*?)<\/details>/)[1];
      assert.ok(exercise.includes(`<summary>${editorial(locale, "Read the steps")}</summary>`));
      const demoURL = localPath("/#invoice-heading", locale);
      assert.ok(exercise.includes(`href="${demoURL}">${editorial(locale, "Try it with three invoices")}</a>`));
      assert.ok(exercise.includes(`href="${localPath("/downloads/checks/dashboard.md", locale)}"`));
      const demo = await page(demoURL);
      assert.ok(demo.includes('id="invoice-heading"') && demo.includes('id="demo-month"'));
    }
  }
});

test("all three entrances feature the leading blog article after the main choices", () => {
  const latestURL = blogPage("/blog").match(/<h2><a href="([^"]+)"/)[1];
  assert.ok(blogPage(latestURL));
  for (const world of [undefined, "bakery", "shelter"]) {
    const html = renderPage(world ? "portal" : "worlds", world);
    const choices = html.indexOf(world ? "data-start-journey" : 'class="world-grid"');
    const board = html.indexOf('class="editorial-board"');
    assert.ok(choices >= 0 && board > choices);
    assert.ok(html.slice(board).includes(`class="board-story" href="${latestURL}"`));
    assert.ok(html.slice(board).includes('href="/blog">View all articles'));
    assert.ok(html.includes("Explore BYV"));
  }
});

test("each article has its own cover, shared with the index and latest-story boards", () => {
  const cards = [...blogPage("/blog").matchAll(/<article class="story-card"><img src="([^"]+)".*?<h2><a href="([^"]+)"/gs)];
  assert.ok(cards.length >= 2);
  const covers = new Set();
  for (const [, cover, url] of cards) {
    assert.ok(statSync(new URL("../public" + cover, import.meta.url)).isFile());
    assert.ok(blogPage(url).includes(`class="story-cover" src="${cover}"`));
    covers.add(cover);
  }
  assert.equal(covers.size, cards.length);
  for (const world of [undefined, "bakery", "shelter"]) {
    const html = renderPage(world ? "portal" : "worlds", world);
    assert.ok(html.includes(`class="board-cover"><img src="${cards[0][1]}"`));
  }
});

test("every translated page template and article covers its English source copy", async () => {
  const invariant = new Set([
    "Before You Vibe", "Blog", "GitHub", "Roberto Buonanno", "Tom’s Hardware Italy",
    "ChatGPT", "Claude", "Codex CLI", "Google Antigravity", "GitHub Free",
    "Railway Free", "Vercel Hobby", "Render Free", "Cloudflare R2 Standard",
    "Backblaze B2", "Stripe", "PayPal Sandbox", "Square Sandbox",
    "Ada", "Ben", "Invoices", "fixtures/invoices.xlsx", "START_HERE.md",
    "VERIFICATION.md", "VERIFICATION.md · V-07b / V-07c", "V-40a",
    "{{name}} · Before You Vibe", 'codex mcp add before-you-vibe --url "{{mcpEndpoint}}"',
  ]);
  const plannerLabels = new Set([
    "Just me and a workbook", "My team shares corrections", "Keep an existing stack",
  ]);
  const missing = [];
  for (const directory of ["views", "blog"]) {
    const url = new URL(`../src/${directory}/`, import.meta.url);
    for (const name of await readdir(url)) {
      if (!name.endsWith(".html")) continue;
      const html = await readFile(new URL(name, url), "utf8");
      for (const message of editorialMessages(html)) {
        if (!/[a-z]/i.test(message) || invariant.has(message) || /^{{\w+}}$|^INV-\d+$/.test(message)) continue;
        for (const locale of translatedLocales) {
          const exists = plannerLabels.has(message)
            ? plannerText(locale, message) !== message
            : hasEditorialTranslation(locale, message);
          if (!exists) missing.push(`${locale} ${directory}/${name}: ${message}`);
        }
      }
    }
  }
  assert.deepEqual(missing, []);
});

test("every provider detail is localized in the online and offline account guide", () => {
  const messages = [accountIntro, checked, localTools, codingIntro];
  for (const provider of accounts) {
    messages.push(
      ...(provider.name.includes(" · ") && provider.category !== "coding" ? [provider.name] : []),
      provider.offer, provider.pro, provider.con, provider.limit, ...provider.steps,
      ...provider.links.map(([label]) => label), accountArtAlt[provider.id],
    );
  }
  for (const locale of translatedLocales) {
    const unchanged = messages.filter((message) => accountCopy(locale, message) === message);
    assert.deepEqual(unchanged, [], `missing ${locale} account translations`);
  }
});

test("app connector setup uses the same language in the endpoint, command, and Cursor link", () => {
  for (const locale of Object.keys(locales)) {
    const html = renderPage("connect", "bakery", locale);
    const endpoint = html.match(/<pre>(https?:[^<]+)<\/pre>/)?.[1];
    assert.equal(new URL(endpoint).searchParams.get("lang"), locale === "en" ? null : locale);
    assert.ok(html.includes(`codex mcp add before-you-vibe --url "${endpoint}"`));
    const encoded = html.match(/&amp;config=([^"]+)/)?.[1];
    const config = JSON.parse(Buffer.from(decodeURIComponent(encoded), "base64").toString("utf8"));
    assert.equal(config.url, endpoint);
  }
});
