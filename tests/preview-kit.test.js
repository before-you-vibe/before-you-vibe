import test from "node:test";
import assert from "node:assert/strict";
import { dirname, join } from "node:path/posix";
import { interests, matchIdea, proposal, approvedPlan } from "../public/project-plan.js";
import { kitText } from "../public/kit-copy.js";
import { quality } from "../public/locales/quality.js";
import { locales } from "../public/i18n.js";
import { buildKit } from "../public/kit.js";
import { samples } from "../public/catalog.js";
import { nativeStore, sharedStore, nativeRuntime } from "../public/decisions.js";
import { kitArchive } from "../public/kit-archive.js";

const active = kit => Object.keys(kit.files).filter(p => p.startsWith("skills/")).map(p=>p.split("/")[1]);
const row = (kit,id) => kit.rows.find(item=>item.id===id);
const quick = (locale, key, custom) => buildKit(approvedPlan(proposal(locale,key,custom)),locale);

test("50 project starters keep a usable, unrun first rehearsal with all offline links intact", async () => {
  for (const locale of Object.keys(locales)) {
    const sets = new Set();
    for (const key of Object.values(interests).flat()) {
      const plan = proposal(locale,key);
      const kit = quick(locale,key);
      const log = kit.files["VERIFICATION.md"];
      assert.equal(matchIdea(plan.idea), key);
      assert.equal(row(kit,"40").missing.length,0);
      assert.ok(log.includes("V-40a") && log.includes(kitText(locale,"Not run")));
      assert.ok(!log.includes(kitText(locale,"Blocked by open inputs")));
      assert.ok(!kit.files["PRODUCT_SPEC.md"].includes(kitText(locale,"Undecided")));
      assert.ok(kit.open.some(item=>item.key==="access"));
      assert.equal(kit.confirmed.length,3);
      sets.add(active(kit).join("/"));
      for (const [file, body] of Object.entries(kit.files)) {
        if (!file.endsWith(".md")) continue;
        assert.doesNotMatch(body,/\bundefined\b|\[object Object\]/);
        for (const [,url] of body.matchAll(/\]\(([^)]+)\)/g)) {
          if (/^https?:/.test(url)) continue;
          const path = join(dirname(file),url.split("#")[0]);
          assert.ok(Object.hasOwn(kit.files,path), file+" → "+path);
        }
      }
      if (key === "invoice") {
        assert.match(kit.files["fixtures/invoices.csv"],/INV-102/);
        const zip = Buffer.from(await kitArchive(kit.files).arrayBuffer());
        assert.ok(zip.includes("fixtures/invoices.xlsx"));
      }
    }
    assert.ok(sets.size >= 5, locale);
  }
});

test("invoices use the new permission and keep the prior result as a baseline", () => {
  const idea = "Ho già una dashboard fatture con SQLite. Vorrei far correggere gli importi a una collega senza che possa cancellare le fatture.";
  const k = quick("it", matchIdea(idea), idea);
  assert.match(k.rehearsal[0],/200/);
  assert.match(k.rehearsal[2],/210.*50.*non può cancellare/);
  assert.ok(row(k,"30"));
  assert.ok(row(k,"53").checks[0].expected.includes(quality("it")("sqlite")));
  assert.ok(!active(k).includes("rls"));
});

test("a modified outcome wins over fixtures and defaults, and autonomy changes the revision", () => {
  const original = proposal("it","invoice");
  const input = approvedPlan({...original, success:"Ho i codici di agosto"});
  const k = buildKit(input,"it");
  assert.ok(!k.files["fixtures/invoices.csv"]);
  assert.doesNotMatch(k.files["FIRST_CHECK.md"],/200 euro/);
  assert.notEqual(k.revision,buildKit(approvedPlan({...original,success:input.success,autonomy:"delegate"}),"it").revision);
  assert.equal(k.rehearsal[2],input.success);
});

test("a booking shared across salons adds distinct separation, conflict, language and engine tests", () => {
  const idea = "Tre saloni indipendenti con prenotazioni. Alcune parrucchiere lavorano in due sedi. Uso SQLite, italiano e francese.";
  const k = quick("it",matchIdea(idea),idea);
  assert.match(k.rehearsal[0], /due sessioni/);
  for (const id of ["07","08","52","53"]) assert.ok(row(k,id), id);
  assert.match(row(k,"08").checks[0].expected,/altra risorsa resta disponibile/);
  const solo = quick("it","booking","Prenotare in un salone");
  assert.ok(!row(solo,"07") && !row(solo,"08"));
  assert.ok(!active(quick("it","quiz")).includes("records"));
});

test("local files, local memory, static pages and a remote SQLite service have distinct requirements", () => {
  const base = {...samples.tracker, idea:"Registro spese", stack:"Keep an existing stack", existing:"Python + SQLite", distribution:"Internal tool", signin:"Nessun login"};
  for (const a of [base, {...base,storage:nativeStore}, {...base,store:"No",runtime:nativeRuntime},
      {...base,access:"Public readers",store:"No",idea:"Vetrina artigiano",existing:"HTML"}]) {
    const kit = buildKit(a, "it");
    for (const skill of ["api","identity","operations","indexeddb"]) assert.ok(!active(kit).includes(skill), skill);
    assert.ok(active(kit).includes("security"));
    if (a.access === "Just the owner") assert.ok(!active(kit).includes("hosting"));
  }
  const online = buildKit({...base,storage:sharedStore,existing:"Python API + SQLite",signin:"Email link"});
  assert.ok(active(online).includes("api") && active(online).includes("identity"));
});

test("using Supabase for identity alone does not impose PostgreSQL on Firestore", () => {
  const kit = buildKit({...samples.portal, stack:"Keep an existing stack",existing:"Supabase Auth, Firestore for records"});
  assert.ok(!row(kit,"32"));
  assert.ok(row(kit,"53").checks[0].expected.includes(quality("en")("firestore")));
  assert.doesNotMatch(kit.files["reference/data-store.md"].split("\n---\n")[0], /supabase|postgres/);
});

test("excluded engines stay out of both the suggested reading and the first checks", () => {
  for (const [locale, idea] of [
    ["it","Spese offline con SQLite, senza Supabase o Redis."],
    ["en","Expenses in SQLite without Supabase or Redis."],
    ["es","Gastos con SQLite sin Supabase o Redis."],
    ["pt-BR","Gastos com SQLite sem Supabase ou Redis."],
    ["fr","Dépenses avec SQLite sans Supabase ou Redis."],
  ]) {
    const k = quick(locale,"expenses",idea);
    assert.match(k.files["reference/data-store.md"].split("\n---\n")[0], /storage\/sqlite/);
    assert.doesNotMatch(k.files["reference/data-store.md"].split("\n---\n")[0], /storage\/(supabase|postgres|cache)/);
    assert.equal(row(k,"53").checks[0].expected, [quality(locale)("data-access"),quality(locale)("sqlite")].join(" "));
  }
  assert.ok(!row(quick("it","expenses","Le spese in una schermata. Non voglio usare SQLite."), "53"));
});

test("single group and end-of-session revocation agree across the permission tests", () => {
  const a = {...samples.portal, stack:"Keep an existing stack", existing:"Supabase", access:"One shared group",remove:"At the end of the current session"};
  const k = buildKit(a);
  for (const id of ["07","32"]) assert.ok(row(k,id).checks.some(c=>c.action.includes("End the existing session")));
  assert.doesNotMatch(row(k,"32").checks[0].start,/Two fictional workspaces/);
  assert.doesNotMatch(k.files["reference/storage/supabase.md"], /on its next request/);
  assert.doesNotMatch(k.files["LEARN_THIS_RECIPE.md"],/loses Acme access in the current session/);
});
