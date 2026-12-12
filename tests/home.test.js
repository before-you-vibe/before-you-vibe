import test from "node:test";
import assert from "node:assert/strict";
import { renderPage } from "../src/world-pages.js";
import { approvedPlan, interests, proposal, matchIdea, agentMessage, localizeSuggestion } from "../public/project-plan.js";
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

test("every localized discovery title keeps its route, actionable test and a concrete prerequisite", () => {
  for (const [locale, c] of Object.entries(homeCopy)) {
    for (const key of Object.values(interests).flat()) {
      assert.equal(matchIdea(c.examples[key][0]), key, locale);
      assert.ok(c.prerequisites[key].includes(" · "));
      const plan = proposal(locale,key);
      assert.ok(plan.question && plan.later);
      const answers = approvedPlan(plan);
      assert.equal(answers.quick.key, key);
      assert.equal(answers.quick.autonomy, "advise");
      assert.deepEqual(Object.keys(answers.confirmed), ["idea","workflow","success"]);
    }
  }
});

test("actions and exclusions take precedence over a store, restaurant or generic invoice topic", () => {
  for (const [locale, key, phrase] of [
    ["it","showcase","Voglio un sito per il mio negozio di ceramiche con una galleria dei lavori e un pulsante per farmi contattare. Non voglio vendere online."],
    ["it","menu","Vorrei un sito per la mia pizzeria con orari e menù. Niente prenotazioni online."],
    ["en","menu","Restaurant menu and opening hours, no reservations"],
    ["es","showcase","Tienda con galería de trabajos, sin carrito"],
    ["pt-BR","menu","Cardápio da pizzaria sem reservas"],
    ["fr","showcase","Une vitrine avec contact pour ma boutique sans panier"],
    ["it","correction","Ho già una dashboard fatture con SQLite. Vorrei far correggere gli importi a una collega senza che possa cancellare le fatture."],
  ]) {
    assert.equal(matchIdea(phrase), key);
    const answers = approvedPlan(proposal(locale,key,phrase));
    assert.equal(answers.idea,phrase);
    if (key === "correction") {
      assert.equal(answers.quick.mode, "existing");
      assert.match(answers.success,/210/);
    }
  }
  assert.equal(matchIdea("Un sito per il mio negozio"),null);
  assert.equal(matchIdea("Niente prenotazioni"),null);
  assert.equal(matchIdea("A custom menu in my desktop software"),null);
});

test("the handoff works without files and keeps context, mode and next task distinct", () => {
  for (const [locale,c] of Object.entries(homeCopy)) {
    const plan = proposal(locale,"custom","Ada");
    assert.throws(() => approvedPlan(plan));
    Object.assign(plan,{workflow:"A → B",success:"B",mode:"existing", autonomy:"delegate",later:"C", question:"D?"});
    const answers = approvedPlan(plan);
    for (const [task, [,text]] of Object.entries(c.tasks)) {
      const prompt = agentMessage(locale, answers, task, "E");
      for (const value of ["Ada", "A → B", "> B", "> C", "> D?", text, c.autonomies.delegate[1], "PROJECT_STATE.md", c.boundary])
        assert.ok(prompt.includes(value),locale+" "+task+" "+value);
      assert.equal(prompt.includes("> E"),task !== "start");
      assert.doesNotMatch(prompt,/undefined/);
    }
    const invalid = approvedPlan({...plan, key:"__proto__", mode:"other", autonomy:"whatever"});
    assert.equal(invalid.quick.key,"custom");
    assert.equal(invalid.quick.autonomy,"advise");
    assert.equal(invalid.quick.mode,"new");
  }
});

test("switching languages keeps example IDs and edits, including a hand-written matching title", () => {
  const manual = proposal("it","invoice","Un riepilogo delle fatture");
  manual.mode = "existing";
  manual.autonomy = "guide";
  manual.later = "Invia dopo la revisione";
  const switched = localizeSuggestion(manual,"it","es",["idea","later"]);
  assert.equal(switched.idea, manual.idea);
  assert.equal(switched.later, manual.later);
  assert.equal(switched.workflow, homeCopy.es.examples.invoice[1]);
  assert.equal(switched.success, homeCopy.es.examples.invoice[2]);
  assert.equal(switched.key, "invoice");
  assert.equal(switched.mode, "existing");
  assert.equal(switched.autonomy, "guide");
  for (const key of Object.values(interests).flat()) {
    for (const locale of Object.keys(locales)) {
      assert.deepEqual(localizeSuggestion(proposal("en",key), "en", locale),proposal(locale,key));
    }
  }
});
