import test from "node:test";
import assert from "node:assert/strict";
import { presets } from "../public/presets.js";
import { recipeReviewSteps, sequence } from "../public/planner.js";
import { decision, signature } from "../public/decisions.js";
import { changeDashboardMode, dashboardModes } from "../public/dashboard.js";
import { renderPage } from "../src/world-pages.js";
import { locales } from "../public/i18n.js";

test("every recipe has a short review of visible decisions; skipped questions retain their status", () => {
  for (const [id, preset] of Object.entries(presets)) {
    const answers = structuredClone(preset.answers);
    const steps = recipeReviewSteps(id, answers);
    assert.ok(steps.length > 0 && steps.length <= 3, id);
    const keys = steps.map(s => s.q.key);
    assert.equal(new Set(keys).size, keys.length);
    const all = sequence(answers);
    const untouched = all.filter(s => !keys.includes(s.q.key));
    const before = untouched.map(s => decision(s.q, answers));
    for (const { q } of steps) {
      assert.ok(all.some(s => s.q.key === q.key));
      (answers.confirmed ??= {})[q.key] = signature(answers, q.key);
    }
    assert.deepEqual(untouched.map(s => decision(s.q, answers)), before);
  }
});

test("all three Excel scopes start with the audience decision and retain the applicable workflow", () => {
  for (const mode of dashboardModes) {
    const a = changeDashboardMode(presets.dashboard.answers, mode);
    assert.deepEqual(recipeReviewSteps("dashboard", a).map(s => s.q.key), ["dashboardMode", "workflow", "success"]);
    assert.ok(a.workflow && a.success);
  }
});

test("the public evidence page and recipe cards reflect the actual catalog in every language", () => {
  for (const locale of Object.keys(locales)) {
    const count = Object.keys(presets).length;
    assert.ok(renderPage("trust", undefined, locale).includes(`<b>${count}</b>`));
    for (const world of ["bakery", "shelter"]) {
      assert.equal(renderPage("portal", world, locale).match(/class="kit-outcome"/g).length, count);
      assert.ok(renderPage("guide", world, locale).includes("data-world-switch"));
    }
  }
});
