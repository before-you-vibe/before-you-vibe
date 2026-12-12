import test from "node:test";
import assert from "node:assert/strict";
import { locales } from "../public/i18n.js";
import { buildKit } from "../public/kit.js";
import { fullStarter } from "../public/starter.js";
import { samples } from "../public/catalog.js";
import { proposal, approvedPlan } from "../public/project-plan.js";
import { addTurn, acceptTurn } from "../public/interview.js";
import { quality } from "../public/locales/quality.js";

const path = "skills/version-control/SKILL.md";
const library = "reference/collaboration.md";

test("the mentor reaches one portable version skill and its on-demand provider guidance in every kit", () => {
  const versions = new Set(), references = new Set(), dependencies = new Set();
  for (const locale of Object.keys(locales)) {
    const full = fullStarter(locale);
    const quick = buildKit(approvedPlan(proposal(locale, "quiz")),locale);
    const existing = buildKit(approvedPlan({...proposal(locale, "stock"), mode:"existing"}),locale);
    const shared = buildKit(samples.portal, locale);
    const early = buildKit({idea:"Local sketch", workflow:"Check my draft"},locale);
    for (const files of [full, quick.files, existing.files, shared.files, early.files]) {
      assert.deepEqual(Object.keys(files).filter(name=>name.endsWith("/version-control/SKILL.md")), [path]);
      assert.ok(files["skills/before-you-vibe/SKILL.md"].includes("](../version-control/SKILL.md)"));
      assert.ok(files["BUILD_DECISIONS.md"].includes("](" + path + ")"));
      assert.ok(files["START_HERE.md"].includes("](" + path + ")"));
      assert.ok(files[path].includes("](../../reference/collaboration.md)"));
      for (const id of ["architecture", "security"]) {
        assert.match(files["skills/"+id+"/SKILL.md"], /\(\.\.\/\.\.\/reference\/dependencies\.md\)/);
      }
      for (const host of ["github.com/", "gitlab.com/", "atlassian.com/bitbucket"]) assert.ok(files[library].includes(host));
      assert.ok(files[library] === full[library]);
      assert.match(files[path], /GitHub, GitLab, Bitbucket/);
      assert.match(files[path], /PROJECT_STATE\.md/);
    }
    for (const kit of [quick,existing,shared,early]) {
      const row = kit.rows.find(item=>item.id==="56");
      assert.equal(row.skill,"version-control");
      assert.deepEqual(row.missing,[]);
      assert.doesNotMatch(Object.values(row.checks[0]).join(" "), /Git|commit|push|merge/);
      assert.equal(row.checks[0].expected, quality(locale)("version-control"));
      assert.ok(kit.files["VERIFICATION.md"].includes(row.checks[0].expected));
      assert.ok(kit.files["VERIFICATION.md"].includes("V-56a"));
    }
    assert.equal(quick.rows[0].id,"40");
    assert.ok(quick.open.some(field=>field.key==="access"));
    assert.doesNotMatch(quick.files["FIRST_CHECK.md"], /GitHub|GitLab|Bitbucket/);
    assert.ok(!quick.files["skills/hosting/SKILL.md"]);
    versions.add(full[path]);
    references.add(full[library]);
    dependencies.add(full["reference/dependencies.md"]);
  }
  for (const set of [versions,references,dependencies]) assert.equal(set.size,Object.keys(locales).length);
});

test("an accepted Git extension remains linked when data and service decisions are still open", () => {
  const instruction = "Review the local changes with the project owner.";
  const suggestion = {
    explanation: "Preserve the current version.", nextQuestion: "", complete: true,
    check: "The draft still opens.", skills: ["version-control"],
    decision: {key:"project",value:"Keep a local recovery point."},
    extension: {title:"Local review",instruction,targetSkill:"version-control"}
  };
  const brief = acceptTurn(addTurn({idea:"A notebook"}, "How?", "Locally.", suggestion));
  const {files,open} = buildKit(brief);
  assert.ok(open.some(field=>field.key==="access"));
  assert.ok(files[path].includes("../project-interview-1/SKILL.md"));
  assert.ok(files["skills/project-interview-1/SKILL.md"].includes(instruction));
  assert.ok(!files["reference/"+path]);
  assert.ok(!files["skills/hosting/SKILL.md"]);
});
