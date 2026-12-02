import test from "node:test";
import assert from "node:assert/strict";
import { renderPage } from "../src/world-pages.js";
import { worlds } from "../public/worlds.js";
import { fullStarter } from "../public/starter.js";
import { buildKit } from "../public/kit.js";
import { presets } from "../public/presets.js";
import { questions } from "../public/catalog.js";
import { suggestions, rooms } from "../public/shelter.js";
import { playbooks } from "../public/playbooks.js";
import { locales, localPath } from "../public/i18n.js";
import { posix } from "node:path";
import { kitArchive } from "../public/kit-archive.js";
import { siteHandler } from "../src/site-handler.js";
import { nodeResponse } from "../src/worker-response.js";
import { kitText } from "../public/kit-copy.js";
import { builderCopy } from "../public/locales/builder-handoff.js";

test("all worlds serve the same catalog of complete, distinct app kits", () => {
  assert.ok(Object.keys(presets).length >= 10);
  for (const id of Object.keys(worlds)) {
    const html = renderPage("portal", id);
    const links = [...html.matchAll(/href="\/downloads\/([a-z]+)\.zip"/g)].map(
      (m) => m[1],
    );
    assert.deepEqual(links, ["starter", ...Object.keys(presets)]);
    assert.ok(html.includes('data-start-journey href="/' + id + '/start"'));
    assert.ok(renderPage("worlds").includes('href="/' + id + '"'));
  }
  const full = fullStarter(),
    revisions = new Set();
  for (const key of Object.keys(playbooks))
    assert.ok(full["skills/" + key + "/SKILL.md"]);
  assert.match(full["reference/schema.sql"], /FORCE ROW LEVEL SECURITY/);
  for (const entry of Object.values(presets)) {
    const kit = buildKit(entry.answers);
    revisions.add(kit.revision);
    assert.equal(kit.confirmed.length, 0);
    assert.ok(kit.open.every((q) => ["markets", "budget"].includes(q.key)));
    assert.ok(
      kit.files["VERIFICATION.md"].includes(entry.answers.expectedRecovery),
    );
    for (const key of Object.keys(playbooks))
      assert.equal(
        Object.keys(kit.files).filter((p) =>
          p.endsWith("skills/" + key + "/SKILL.md"),
        ).length,
        1,
      );
  }
  assert.equal(revisions.size, Object.keys(presets).length);
});
test("the earliest draft includes the whole technical reference and preserves custom decisions", () => {
  const kit = buildKit({
    idea: "A private tool",
    access: "Rotating guest passes",
  });
  assert.match(kit.files["PRODUCT_SPEC.md"], /Rotating guest passes/);
  assert.ok(kit.open.some((q) => q.key === "access"));
  assert.ok(kit.files["reference/skills/neon/SKILL.md"]);
  assert.ok(kit.files["skills/security/SKILL.md"]);
  for (const q of questions.flat())
    assert.ok(q.options?.length || suggestions[q.key]?.length);
  assert.equal(rooms.length, 6);
});

test("every decision and skill can be followed offline in the starter and all recipe editions", () => {
  for (const locale of Object.keys(locales)) {
    const starter = fullStarter(locale);
    for (const files of [starter, ...Object.values(presets).map(({ answers }) => buildKit(answers, locale).files)]) {
      const copy = builderCopy(locale);
      assert.ok(files["START_HERE.md"].includes(copy.steps[1]));
      assert.ok(files["START_HERE.md"].includes(copy.prompt));
      assert.ok(files["FIRST_CHECK.md"].includes(copy.repair));
      assert.ok(files["FIRST_CHECK.md"].includes(copy.rerun));
      const decisions = files["BUILD_DECISIONS.md"];
      assert.equal(decisions.match(/^## \d+\. /gm)?.length, 10);
      assert.ok(files["START_HERE.md"].includes("](BUILD_DECISIONS.md)"));
      assert.ok(files["PRODUCT_SPEC.md"].includes("BUILD_DECISIONS.md"));
      for (const [name, body] of Object.entries(files).filter(([name]) => name.endsWith(".md"))) {
        for (const [, target] of body.matchAll(/\]\(([^)\s]+)\)/g)) {
          if (/^(?:[a-z]+:|#)/i.test(target)) continue;
          const path = posix.join(posix.dirname(name), target.split("#")[0]);
          assert.ok(Object.hasOwn(files, path), locale + " " + name + " → " + target);
        }
      }
    }
    const log = starter["VERIFICATION.md"];
    for (const id of Object.keys(presets)) {
      assert.match(starter["lessons/" + id + ".md"], /\(\.\.\/VERIFICATION\.md#v-40a\)/);
    }
    assert.match(log, /^## V-40a$/m);
  }
});

test("the complete library gives an existing project the guided procedure and keeps optional provider steps in linked files", () => {
  const answers = { ...presets.shop.answers, stack: "Keep an existing stack", existing: "Python, SQLite, PayPal" };
  for (const locale of Object.keys(locales)) {
    const full = fullStarter(locale);
    const guided = buildKit(answers, locale).files;
    for (const [key, provider] of [["payments", "stripe"], ["hosting", "railway"], ["records", "postgres-drizzle"]]) {
      const path = "skills/" + key + "/SKILL.md";
      assert.equal(full[path].split("---")[1], guided[path].split("---")[1]);
      assert.equal(full[path].slice(full[path].indexOf("\n## ")), guided[path].slice(guided[path].indexOf("\n## ")));
      assert.ok(full[path].includes("](references/" + provider + ".md)"));
      assert.ok(full["skills/" + key + "/references/" + provider + ".md"]);
    }
    const local = buildKit(presets.dashboard.answers, locale).files;
    const browser = full["skills/security/references/browser.md"];
    assert.ok(browser.includes(local["skills/security/SKILL.md"].split("\n## ").slice(1).join("\n## ")));
    assert.ok(full["VERIFICATION.md"].includes("](skills/payments/SKILL.md)"));
  }
});

test("localized download URLs deliver the corresponding archive and language on GET and HEAD", async () => {
  const handler = siteHandler({});
  for (const locale of Object.keys(locales)) {
    for (const id of ["starter", ...Object.keys(presets)]) {
      const url = new URL(localPath("/downloads/" + id + ".zip", locale), "https://example.test");
      const response = await nodeResponse(new Request(url), handler);
      assert.equal(response.status, 200);
      assert.equal(response.headers.get("content-language"), locale);
      assert.equal(response.headers.get("content-type"), "application/zip");
      const files = id === "starter" ? fullStarter(locale) : buildKit(presets[id].answers, locale).files;
      const expected = await kitArchive(files).arrayBuffer();
      assert.deepEqual(new Uint8Array(await response.arrayBuffer()), new Uint8Array(expected));
      const head = await nodeResponse(new Request(url, { method: "HEAD" }), handler);
      assert.equal(head.headers.get("content-length"), String(expected.byteLength));
      assert.equal((await head.arrayBuffer()).byteLength, 0);
    }
  }
});

test("the stand-alone check sheets match the exported rehearsals and open without a planner session", async () => {
  const handler = siteHandler({});
  for (const locale of Object.keys(locales)) {
    for (const id of ["custom", ...Object.keys(presets)]) {
      const url = new URL(localPath("/downloads/checks/" + id + ".md", locale), "https://example.test");
      const response = await nodeResponse(new Request(url), handler);
      const body = await response.text();
      assert.equal(response.status, 200);
      assert.equal(response.headers.get("content-language"), locale);
      assert.match(response.headers.get("content-disposition"), /attachment/);
      assert.ok(body.includes(kitText(locale, "What I saw or where I got stuck")));
      assert.ok(body.includes(builderCopy(locale).repair));
      if (id === "custom") assert.equal(body.split("\n…").length - 1, 3);
      else for (const step of buildKit(presets[id].answers, locale).rehearsal) assert.ok(body.includes(step));
      if (id === "dashboard") assert.ok(body.includes(localPath("/downloads/dashboard.zip", locale)));
      const head = await nodeResponse(new Request(url, { method: "HEAD" }), handler);
      assert.equal(Number(head.headers.get("content-length")), Buffer.byteLength(body));
      assert.equal(await head.text(), "");
    }
    const missing = await nodeResponse(new Request(new URL(localPath("/downloads/checks/missing.md", locale),
      "https://example.test"), { headers: { accept: "text/html" } }), handler);
    assert.equal(missing.status, 404);
    assert.ok((await missing.text()).includes('href="' + localPath("/bakery#presets", locale) + '"'));
  }
});
