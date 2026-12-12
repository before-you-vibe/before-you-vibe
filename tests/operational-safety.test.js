import { test } from "node:test";
import assert from "node:assert/strict";
import { samples } from "../public/catalog.js";
import { nativeStore, sharedStore } from "../public/decisions.js";
import { locales } from "../public/i18n.js";
import { buildKit } from "../public/kit.js";
import { mentor } from "../public/locales/mentor.js";
import { presets } from "../public/presets.js";
import { approvedPlan, proposal } from "../public/project-plan.js";
import { fullStarter } from "../public/starter.js";

test("the safety reminder appears before the first copyable prompt in all three kit paths", () => {
  for (const locale of Object.keys(locales)) {
    const starter = fullStarter(locale);
    const guided = buildKit(samples.portal, locale).files;
    const quick = buildKit(approvedPlan(proposal(locale, "invoice")), locale).files;
    for (const files of [starter, guided, quick]) {
      const start = files["START_HERE.md"];
      const copyAt = start.indexOf("\n> ");
      assert.ok(copyAt > 0);
      assert.ok(start.slice(0, copyAt).includes(mentor[locale].sharing));
    }
  }
});

test("switching between browser, local and shared persistence replaces the recovery rehearsal", () => {
  const native = { ...samples.tracker, stack: "Keep an existing stack", existing: "Python + SQLite",
    storage: nativeStore, signin: "No" };
  const hosted = { ...native, existing: "Python API + SQLite", storage: sharedStore, signin: "Email link" };
  const recovery = "skills/recovery/SKILL.md";
  const hosting = "skills/hosting/SKILL.md";
  const translatedNative = new Set();
  for (const locale of Object.keys(locales)) {
    const browser = buildKit(presets.tracker.answers, locale).files;
    const offline = buildKit(native, locale).files;
    const server = buildKit(hosted, locale).files;
    const library = fullStarter(locale);
    assert.ok(browser[recovery] && offline[recovery] && server[recovery]);
    assert.doesNotMatch(browser[recovery] + offline[recovery], /webhook/i);
    assert.match(server[recovery], /webhook/i);
    assert.ok(!(hosting in offline));
    for (const path of [recovery, hosting]) {
      const reference = library[path.replace("SKILL.md", "references/browser.md")];
      assert.ok(reference.includes(browser[path].split("\n## ").slice(1).join("\n## ")));
      assert.notEqual(browser[path], server[path]);
    }
    translatedNative.add(offline[recovery].split("\n## ").slice(1).join("\n## "));
  }
  assert.equal(translatedNative.size, Object.keys(locales).length);
});
