import test from "node:test";
import assert from "node:assert/strict";
import { renderPage } from "../src/world-pages.js";
import { approvedPlan, interests, proposal, matchIdea } from "../public/project-plan.js";
import { homeCopy } from "../public/locales/home.js";
import { locales } from "../public/i18n.js";
import { buildKit } from "../public/kit.js";

test("the public home has two starting points in every locale, with a direct skills download", () => {
  for (const locale of Object.keys(locales)) {
    const page = renderPage("home",undefined,locale);
    assert.deepEqual([...page.matchAll(/data-path="(.*?)"/g)].map(m=>m[1]),["idea","find"]);
    assert.ok(page.includes(homeCopy[locale].known) && page.includes(homeCopy[locale].unknown));
    assert.match(page,/href="\/downloads\/starter.zip" download/);
    assert.doesNotMatch(page,/\{\{|pilot=1|MiniMax|world-grid|editorial-board/);
    assert.equal(matchIdea(homeCopy[locale].placeholder),"events");
  }
});
test("each interest offers distinct projects with an editable test recorded in the download", () => {
  for (const locale of Object.keys(locales)) {
    for (const pair of Object.values(interests)) {
      assert.equal(new Set(pair).size,2);
      for (const key of pair) {
        const plan = proposal(locale,key);
        const kit = buildKit(approvedPlan(plan),locale);
        assert.equal(kit.confirmed.length,3);
        assert.ok(kit.open.some(field=>field.key==="access"));
        assert.ok(kit.files["PRODUCT_SPEC.md"].includes(plan.idea));
        assert.ok(kit.files["FIRST_CHECK.md"].includes(plan.workflow));
        assert.ok(kit.files["FIRST_CHECK.md"].includes(plan.success));
        assert.ok(kit.files["VERIFICATION.md"].includes(plan.success));
      }
    }
  }
});
test("custom ideas and edits survive the handoff, ambiguity and uncertainty do not silently set scope",()=>{
  assert.equal(matchIdea("Un gestionale per la mia palestra"),"members");
  assert.equal(matchIdea("Prenotazioni della palestra"),"booking");
  assert.equal(matchIdea("Inventario e fatture"),null);
  assert.equal(matchIdea("Archivio Ada"),null);
  const plan=proposal("it","search","Archivio Ada");
  plan.success="Ada è unica";
  const answers=approvedPlan({...plan,access:"Private",budget:"500"});
  assert.equal(answers.idea,"Archivio Ada");
  assert.equal(answers.budget,undefined);
  assert.equal(answers.access,undefined);
  assert.ok(buildKit(answers,"it").files["FIRST_CHECK.md"].includes(plan.success));
  assert.throws(()=>approvedPlan({...plan,idea:"Non lo so"}));
});
