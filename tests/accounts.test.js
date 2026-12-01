import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { accounts, accountMarkdown } from "../public/accounts.js";
import { accountArtAlt } from "../public/account-art.js";
import { renderPage } from "../src/world-pages.js";

test("each account has setup guidance, costs, sources and one illustrated workflow per edition", () => {
  const ids = accounts.map(p => p.id);
  assert.deepEqual([...new Set(ids)].sort(), Object.keys(accountArtAlt).sort());
  assert.equal(ids.length, new Set(ids).size);
  const offline = accountMarkdown();
  for (const world of ["bakery", "shelter"]) {
    const page = renderPage("accounts", world);
    assert.ok(page.includes(`data-world="${world}"`));
    assert.doesNotMatch(page, /undefined|\{\{\w+\}\}/);
    for (const p of accounts) {
      for (const text of [p.name, p.offer, p.pro, p.con]) {
        assert.ok(typeof text === "string" && text.length > 0, p.id);
        assert.ok(offline.includes(text), p.id);
      }
      assert.ok(p.steps.length >= 2 && p.links.length >= 1, p.id);
      const src = `/assets/account-${world}-${p.id}.svg`;
      assert.ok(page.includes(`src="${src}"`));
      const svg = readFileSync(new URL("../public" + src, import.meta.url), "utf8");
      assert.match(svg, /<svg[\s>]/);
      assert.ok(accountArtAlt[p.id].length > 20);
    }
  }
});

test("the comparison groups keep GitHub alone and distinguish paid agents from free infrastructure", () => {
  const by = category => accounts.filter(p => p.category === category).map(p => p.id);
  assert.deepEqual(by("source"), ["github"]);
  for (const id of ["railway", "vercel", "render"]) assert.ok(by("hosting").includes(id));
  for (const id of ["neon", "supabase", "aiven"]) assert.ok(by("database").includes(id));
  for (const id of ["codex", "claude", "gemini"]) assert.ok(by("coding").includes(id));
  assert.match(accountMarkdown(), /only subscription we recommend/);
});
