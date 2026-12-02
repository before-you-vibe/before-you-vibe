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

test("all recipes have a distinct practice, the full license and a lesson for each question", () => {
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
  assert.equal(practices.size, Object.keys(presets).length);
  for (const q of questions.flat()) assert.ok(explanations[q.key], q.key);
});

test("every app type has a distinct real-world example for the catalog and guide", () => {
  assert.deepEqual(
    Object.keys(appExamples).sort(),
    Object.keys(presets).sort(),
  );
  assert.equal(
    new Set(Object.values(appExamples)).size,
    Object.keys(presets).length,
  );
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

test("every recipe keeps an existing team stack in active skills and gives the owner a preview exercise", () => {
  for (const { answers } of Object.values(presets)) {
    const kit = buildKit({
      ...answers,
      stack: "Keep an existing stack",
      existing: "Laravel, PHP and MySQL",
      agentPlan: "Claude",
      editor: "Inside my existing editor",
    });
    const start = kit.files["START_HERE.md"];
    assert.match(start, /Laravel, PHP and MySQL/);
    assert.match(start, /existing Claude account/);
    assert.match(start, /usual editor/);
    const active = Object.entries(kit.files)
      .filter(([name]) => name.startsWith("skills/"))
      .map(([, body]) => body)
      .join("\n");
    assert.doesNotMatch(
      active,
      /drizzle-kit|pg_restore|next-intl|railway up|better-auth|CREATE POLICY|auth\.api\.getSession/,
    );
    assert.match(kit.files["FIRST_CHECK.md"], /V-40a/);
    assert.ok(kit.files["VERIFICATION.md"].includes(kit.rehearsal[2]));
  }
});

import { changeDashboardMode, dashboardModes } from "../public/dashboard.js";
import { invoiceWorkbook } from "../public/kit-archive.js";
test("dashboard choices move from ephemeral input to shared edits and private exports", () => {
  const local = presets.dashboard.answers;
  const shared = changeDashboardMode(local, dashboardModes[1]);
  const privatePlan = changeDashboardMode(shared, dashboardModes[2]);
  const baseKit = buildKit(local);
  assert.ok(baseKit.files["fixtures/invoices.csv"]);
  assert.match(baseKit.files["FIRST_CHECK.md"], /EUR 200/);
  assert.ok(invoiceWorkbook().byteLength > 1000);
  for (const key of ["identity", "records", "rls", "neon"])
    assert.ok(!baseKit.files["skills/" + key + "/SKILL.md"]);
  assert.ok(!visible(local).some((q) => q.key === "signin"));
  assert.match(buildKit(shared).files["FIRST_CHECK.md"], /EUR 210/);
  assert.match(
    buildKit(privatePlan).files["FIRST_CHECK.md"],
    /Ben has INV-102/,
  );
  assert.ok(buildKit(privatePlan).files["skills/ownership/SKILL.md"]);
  assert.equal(
    changeDashboardMode(
      { ...local, workflow: "My custom import" },
      dashboardModes[1],
    ).workflow,
    "My custom import",
  );
  assert.equal(changeDashboardMode(privatePlan, dashboardModes[0]).store, "No");
});
