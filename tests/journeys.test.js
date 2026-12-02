import test from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { makeCode, readCode } from "../public/journey-code.js";
import { checkedSnapshot } from "../public/journeys.js";
import { buildKit } from "../public/kit.js";
import { presets } from "../public/presets.js";
import { addTurn, acceptTurn } from "../public/interview.js";
import { usageStore, usageHandler } from "../src/usage.js";
import { nodeResponse } from "../src/worker-response.js";
import { renderPage } from "../src/world-pages.js";
import { locales } from "../public/i18n.js";
import { journeyText } from "../public/locales/journeys.js";

test("the recovery form precedes saved copies and creation tools in both planners and every language", () => {
  for (const locale of Object.keys(locales)) {
    for (const world of ["bakery", "shelter"]) {
      const html = renderPage("guide", world, locale);
      const fields = ["private-code", "recover-journey", "journey-list", "save-journey", "make-backup", "backup-code"];
      const positions = fields.map(id => html.indexOf('id="' + id + '"'));
      assert.ok(positions.every((position, i) => position >= 0 && (!i || position > positions[i - 1])));
      assert.ok(html.includes('<label for="private-code">' + journeyText(locale, "Paste your private code or file key") + "</label>"));
      assert.match(html, /<textarea id="backup-code"[^>]*readonly/);
    }
  }
});

test("both private recovery formats reproduce a confirmed interview and reject mismatched or corrupt inputs", async () => {
  let answers = structuredClone(presets.dashboard.answers);
  const proposal = {decision:{key:"workflow",value:"Display quarterly totals"},skills:["security"],extension:null,
    nextQuestion:"What first?",complete:false,check:"Compare with Excel.",explanation:"Keep a sample."};
  answers = acceptTurn(addTurn(answers,"Why?", "Fictional workbook",proposal));
  answers = addTurn(answers,"Next?","Wait for my approval",{...proposal, complete:true});
  const original = checkedSnapshot({version:1,world:"shelter",locale:"it",answers,initialValues:presets.dashboard.answers,
    cursor:"workflow",depth:"detailed",sample:"dashboard",pilot:true,short:true,tutorMessage:"Unsent",countedFinish:true});
  const a = await makeCode(original), b = await makeCode(original);
  assert.notEqual(a.code,b.code);
  for (const value of [await readCode(a.code), await readCode(a.key,a.file)]) {
    const copy = checkedSnapshot(value);
    assert.deepEqual(copy,original);
    assert.deepEqual(buildKit(copy.answers,"it").files, buildKit(answers,"it").files);
  }
  assert.ok(!a.code.includes("Fictional"));
  await assert.rejects(readCode(a.key,b.file));
  await assert.rejects(readCode(a.code.slice(0,-8)));
  await assert.rejects(readCode(a.key));
  assert.throws(() => checkedSnapshot({version:2}));
});

test("a portable prototype journey preserves the test sheet and reopens at the right step", async () => {
  const snapshot = { version:1, world:"bakery", locale:"it", stage:"prototype", cursor:"success",
    answers:{workflow:"Prenota una stanza", success:"Una conferma"}, check:{observed:"Due conferme",outcome:"failed",rerun:"Versione B, una conferma",
      previous:[{workflow:"Mostra il calendario",success:"Tre stanze",observed:"Due stanze",outcome:"failed",rerun:"Tre stanze dopo la correzione"}]} };
  const restored = checkedSnapshot(await readCode((await makeCode(snapshot)).code));
  assert.equal(restored.stage, "prototype");
  assert.equal(restored.cursor, "success");
  assert.deepEqual(restored.answers, snapshot.answers);
  assert.deepEqual(restored.check, snapshot.check);
  const invalid = checkedSnapshot({...snapshot, cursor:"review", check:{outcome:"invented"}});
  assert.equal(invalid.cursor, "workflow");
  assert.deepEqual(invalid.check, {observed:"",outcome:"not-run"});
  assert.equal(checkedSnapshot({...snapshot,pilot:true}).stage, undefined);
  assert.equal(checkedSnapshot({...snapshot,sample:"portal"}).stage, undefined);
});

test("only opted-in fixed events persist as daily aggregates, with suppressed low counts", async () => {
  const db = new DatabaseSync(":memory:");
  let now = Date.UTC(2026,11,1);
  const store = usageStore((sql,...params) => db.prepare(sql).all(...params), () => now);
  const post = (body,extra = {}) => nodeResponse(new Request("https://example.test/api/usage", {
    method:"POST",headers:{"Content-Type":"application/json",origin:"https://example.test",...extra},body:JSON.stringify(body)}), usageHandler(store));
  assert.equal((await post({event:"turn",text:"private"})).status,400);
  assert.equal((await post({event:"turn"},{origin:"https://other.test"})).status,403);
  assert.equal((await post({event:"unknown"})).status,400);
  await post({event:"turn"},{dnt:"1"});
  await post({event:"turn"},{"sec-gpc":"1"});
  await Promise.all(Array.from({length:6}, () => post({event:"turn"})));
  store.record("mcp","turn");
  store.record("web","finish");
  assert.equal(store.report().totals.turn,null);
  now += 86400000;
  assert.equal(store.report().totals.turn,7);
  assert.equal(store.report().totals.finish,null);
  assert.equal(db.prepare("SELECT count(*) AS n FROM guide_counts").get().n,3);
  assert.deepEqual(db.prepare("PRAGMA table_info(guide_counts)").all().map(x=>x.name), ["day","channel","event","n"]);
  now += 7*86400000;
  assert.equal(store.report().totals.turn,null);
  assert.equal(store.report().weeks[1].totals.turn,7);
  db.close();
});
