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

test("all worlds serve the same catalog of complete, distinct app kits", () => {
  assert.ok(Object.keys(presets).length >= 10);
  for (const id of Object.keys(worlds)) {
    const html = renderPage("portal", id);
    const links = [...html.matchAll(/href="\/downloads\/([a-z]+)\.zip"/g)].map(
      (m) => m[1],
    );
    assert.deepEqual(links, ["starter", ...Object.keys(presets)]);
    assert.ok(html.includes('href="/' + id + '/guide?start=1"'));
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
