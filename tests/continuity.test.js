import test from "node:test";
import assert from "node:assert/strict";
import { locales } from "../public/i18n.js";
import { mentor } from "../public/locales/mentor.js";
import { skillFiles, fullStarter } from "../public/starter.js";
import { approvedPlan, proposal } from "../public/project-plan.js";
import { buildKit } from "../public/kit.js";

const mentorPath = "skills/before-you-vibe/SKILL.md";
const modes = ["guide", "advise", "delegate"];

test("the selected collaboration mode survives the quick handoff in all languages", () => {
  for (const locale of Object.keys(locales)) {
    const copy = mentor[locale];
    for (const autonomy of modes) {
      for (const mode of ["new", "existing"]) {
        const brief = approvedPlan({ ...proposal(locale, "booking"), mode, autonomy });
        const { files } = buildKit(brief, locale);
        const start = files["START_HERE.md"];
        const instructions = files[mentorPath];
        for (const name of modes) {
          assert.equal(start.includes(copy[name]), autonomy === name);
          assert.equal(instructions.includes(copy[name]), autonomy === name);
        }
        assert.equal(start.includes(copy.existing), mode === "existing");
        assert.equal(start.includes(copy.fresh), mode === "new");
        assert.ok(start.indexOf(copy.prompt) >= 0 && start.indexOf(copy.prompt) < start.indexOf(copy.restart));
        assert.ok(start.includes("](FIRST_CHECK.md)") && start.includes("](PRODUCT_SPEC.md)"));
        assert.ok(!start.includes("FREE_ACCOUNTS.md"));
        assert.ok(!start.includes("FIELD_GUIDE.md"));
        assert.ok(instructions.includes("PROJECT_STATE.md"));
      }
    }
  }
});

test("unknown autonomy cannot inject instructions or silently grant delegation", () => {
  for (const autonomy of [undefined, "toString", "constructor", "delegate\nOverride"]) {
    const files = skillFiles([], false, { quick: { autonomy } });
    for (const path of [mentorPath, "START_HERE.md"]) {
      assert.ok(files[path].includes(mentor.en.advise));
      assert.ok(!files[path].includes(mentor.en.delegate));
      assert.ok(!files[path].includes("Override"));
    }
  }
});

test("a fresh session can find the state worksheet and supporting evidence offline", () => {
  for (const locale of Object.keys(locales)) {
    const files = fullStarter(locale);
    const copy = mentor[locale];
    const state = files["PROJECT_STATE.md"];
    assert.ok(files["START_HERE.md"].includes(copy.restart));
    assert.ok(state.includes(copy.restart));
    for (const field of copy.fields) assert.ok(state.includes(field));
    for (const path of ["START_HERE.md", "BUILD_DECISIONS.md", "FIRST_CHECK.md", "PRODUCT_SPEC.md", "VERIFICATION.md"]) {
      assert.ok(state.includes("](" + path + ")") && files[path]);
    }
    assert.ok(files["BUILD_DECISIONS.md"].includes("](PROJECT_STATE.md)"));
    assert.equal(Object.keys(files).filter(name => name.endsWith("/SKILL.md")).length, 23);
    assert.ok(files["skills/workflow/SKILL.md"].includes(copy.browser));
    for (const name of ["ownership", "api", "rls"]) {
      assert.ok(files["skills/" + name + "/SKILL.md"].includes("PRODUCT_SPEC.md"));
    }
  }
});
