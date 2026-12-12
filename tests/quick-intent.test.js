import test from "node:test";
import assert from "node:assert/strict";
import { buildKit } from "../public/kit.js";
import { approvedPlan, proposal } from "../public/project-plan.js";
import { locales } from "../public/i18n.js";
import { quality } from "../public/locales/quality.js";

const custom = (locale, fields) => buildKit(approvedPlan({
  ...proposal(locale, "custom"), idea: "Ada", ...fields
}), locale);
const active = (kit, id) => Object.hasOwn(kit.files, "skills/" + id + "/SKILL.md");
const reading = kit => kit.files["reference/data-store.md"].split("\n---\n")[0];

test("the approved action and the result guide the same checks and reading as the idea", () => {
  for (const [locale, workflow, success] of [
    ["it","Condividi file privati tra più aziende in italiano e francese.","A non vede i file di B. Uso SQLite."],
    ["en","Share private files across companies in Italian and French.","A cannot see B's data. Store in SQLite."],
    ["es","Comparte archivos privados entre empresas en italiano y francés.","A no ve los archivos de B. Uso SQLite."],
    ["pt-BR","Compartilhe arquivos privados entre empresas em italiano e francês.","A não vê os arquivos de B. Uso SQLite."],
    ["fr","Partage des fichiers privés entre entreprises en italien et français.","Les données de B restent privées. Utilise SQLite."],
  ]) {
    const kit = custom(locale, {workflow, success});
    for (const skill of ["files","privacy","ownership","localization","data-access","recovery"]) {
      assert.ok(active(kit, skill), locale + " " + skill);
    }
    for (const id of ["07","52","53"]) assert.ok(kit.rows.some(r => r.id === id));
    assert.ok(kit.rows.find(r => r.id === "53").checks[0].expected.includes(quality(locale)("sqlite")));
    assert.match(reading(kit), /storage\/sqlite\.md/);
    assert.ok(kit.open.some(item => item.key === "access"));
    assert.equal(kit.rehearsal[2], success);
  }
});

test("an explicit checkout selects the procedure without selecting a provider or calling it", () => {
  const kit = custom("it", {workflow:"Accetta un pagamento e ricevi un webhook.", success:"Una ricevuta anche al secondo tentativo."});
  assert.ok(active(kit, "payments") && active(kit, "api"));
  assert.ok(kit.open.some(item => item.key === "distribution"));
  assert.doesNotMatch(kit.files["PRODUCT_SPEC.md"], /stripe|paypal/i);
  for (const locale of Object.keys(locales)) {
    assert.ok(!active(buildKit(approvedPlan(proposal(locale,"shop")), locale), "payments"));
  }
});

test("keep exclusions, deferred items and open questions out of active procedures and storage hints", () => {
  for (const [locale, workflow, success] of [
    ["it","SQLite senza login o Stripe.","Tre articoli. Redis e API più avanti."],
    ["en","SQLite without login or Stripe.","Three items. Redis and API later."],
    ["es","SQLite sin login o Stripe.","Tres artículos. Redis y API más adelante."],
    ["pt-BR","SQLite sem login ou Stripe.","Três itens. Redis e API mais tarde."],
    ["fr","SQLite sans login ou Stripe.","Trois articles. Redis et API plus tard."],
  ]) {
    const kit = custom(locale, {workflow, success, later:"Supabase, multi-tenant, i18n", question:"PayPal?"});
    for (const skill of ["identity","payments","api","ownership","localization"]) assert.ok(!active(kit,skill), locale + " " + skill);
    assert.match(reading(kit), /storage\/sqlite\.md/);
    assert.doesNotMatch(reading(kit), /storage\/(cache|supabase)/);
    assert.ok(kit.files["PRODUCT_SPEC.md"].includes("PayPal?"));
  }
});

test("replacing just the result preserves action guidance and retires incompatible sample inputs", () => {
  const invoice = buildKit(approvedPlan({...proposal("it","invoice"), success:"Due importi di agosto."}),"it");
  assert.ok(active(invoice,"privacy"));
  assert.ok(!invoice.files["fixtures/invoices.csv"]);
  const booking = buildKit(approvedPlan({...proposal("it","booking"), success:"Alle 11 la stessa persona non può lavorare in due sedi."}),"it");
  assert.ok(active(booking,"records"));
  assert.ok(booking.rows.some(r => r.id === "08"));
  assert.doesNotMatch(booking.files["FIRST_CHECK.md"],/orario libero delle 9/);
});

test("owner exclusions also override an example's default procedure", () => {
  const anonymous = buildKit(approvedPlan(proposal("it","booking","Prenotare senza login.")),"it");
  assert.ok(!active(anonymous,"identity"));
  assert.ok(active(anonymous,"records") && active(anonymous,"privacy"));
  const mixed = custom("it", {workflow:"Login via Supabase Auth, dati su Firestore.", success:"Ada vede solo il proprio dato."});
  assert.ok(active(mixed, "identity"));
  assert.match(reading(mixed), /storage\/firestore/);
  assert.doesNotMatch(reading(mixed), /storage\/(postgres|supabase)/);
});

test("selected tools and operational risks are discoverable without approving any provider", () => {
  const portfolio = custom("it", {workflow:"Portfolio con login e file PDF privati, da scaricare dopo il pagamento.",success:"Il cliente scarica solo il suo PDF."});
  for (const skill of ["files","identity","privacy","payments"]) assert.ok(active(portfolio,skill),skill);
  const local = custom("it", {workflow:"Salvare spese in IndexedDB",success:"Trovo due spese alla riapertura."});
  assert.ok(active(local,"indexeddb"));
  assert.ok(!active(local,"neon") && !active(local,"hosting"));
  const shared = custom("it", {workflow:"Condividi dati fra aziende in Neon Postgres.",success:"I dati restano separati. Rispetto il budget di hosting."});
  for (const skill of ["ownership","rls","neon","performance","hosting"]) assert.ok(active(shared,skill),skill);
  assert.ok(shared.open.some(item=>item.key==="distribution"));
});
