import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { buildKit } from "../public/kit.js";
import { fullStarter } from "../public/starter.js";
import { appExamples, presets } from "../public/presets.js";
import { visible } from "../public/catalog.js";
import { signature } from "../public/decisions.js";
import { createReview, readReview } from "../src/exchange.js";
import { explanations } from "../public/teaching.js";
import { questions } from "../public/catalog.js";

test("the ten recipes have a distinct practice, the full license and a lesson for each question", () => {
  const license = readFileSync(new URL("../LICENSE", import.meta.url), "utf8");
  const practices = new Set();
  assert.equal(fullStarter().LICENSE, license);
  for (const { answers } of Object.values(presets)) {
    const kit = buildKit(answers);
    assert.equal(kit.files.LICENSE, license);
    assert.equal(kit.confirmed.length, 0);
    assert.ok(kit.files["LEARN_THIS_RECIPE.md"].includes("## Storage choice"));
    practices.add(kit.rows.find((r) => r.id === "40").checks[0].action);
  }
  assert.equal(practices.size, 10);
  for (const q of questions.flat()) assert.ok(explanations[q.key], q.key);
});

test("every app type has a distinct real-world example for the catalog and guide", () => {
  assert.deepEqual(Object.keys(appExamples).sort(), Object.keys(presets).sort());
  assert.equal(new Set(Object.values(appExamples)).size, Object.keys(presets).length);
  assert.match(appExamples.crm, /Salesforce.*HubSpot/);
});

test("confirmation is attached to the exact value and note, and proposals require owner review", () => {
  const a = structuredClone(presets.courses.answers);
  const initial = buildKit(a);
  assert.ok(initial.open.some((q) => q.key === "markets"));
  a.notes = { markets: "Italy" };
  a.confirmed = { markets: signature(a, "markets") };
  assert.ok(buildKit(a).confirmed.some((q) => q.key === "markets"));
  assert.equal(buildKit(readReview(createReview(a))).confirmed.length, 0);
  a.notes.markets = "France";
  assert.ok(buildKit(a).suggested.some((q) => q.key === "markets"));
  a.markets = "TBD";
  a.confirmed.markets = signature(a, "markets");
  assert.ok(buildKit(a).open.some((q) => q.key === "markets"));
});

test("the single-device path keeps security and export checks and excludes hosted identity and tenant policies", () => {
  const a = presets.tracker.answers;
  const kit = buildKit(a);
  for (const key of ["indexeddb", "security"])
    assert.ok(kit.files["skills/" + key + "/SKILL.md"]);
  assert.ok(!kit.files["skills/neon/SKILL.md"]);
  assert.ok(!visible(a).some((q) => q.key === "signin"));
  const shared = buildKit({ ...a, access: "Several client workspaces" });
  assert.ok(!shared.files["skills/indexeddb/SKILL.md"]);
  assert.ok(shared.files["skills/identity/SKILL.md"]);
});
