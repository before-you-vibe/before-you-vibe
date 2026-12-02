import test from "node:test";
import assert from "node:assert/strict";
import { statSync } from "node:fs";
import { readFile, readdir } from "node:fs/promises";
import { accounts, accountIntro, checked, localTools } from "../public/accounts.js";
import { accountArtAlt } from "../public/account-art.js";
import { codingIntro } from "../public/coding-plans.js";
import { locales } from "../public/i18n.js";
import { accountCopy } from "../public/locales/accounts.js";
import { plannerText } from "../public/planner-copy.js";
import { editorialMessages, hasEditorialTranslation } from "../src/locales/editorial.js";
import { blogPage } from "../src/blog.js";
import { renderPage } from "../src/world-pages.js";

const translatedLocales = Object.keys(locales).filter((locale) => locale !== "en");

test("all three entrances feature the leading blog article after the main choices", () => {
  const latestURL = blogPage("/blog").match(/<h2><a href="([^"]+)"/)[1];
  assert.ok(blogPage(latestURL));
  for (const world of [undefined, "bakery", "shelter"]) {
    const html = renderPage(world ? "portal" : "worlds", world);
    const choices = html.indexOf(world ? 'class="entry-options"' : 'class="world-grid"');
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
