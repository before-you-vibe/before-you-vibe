import test from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createTutor, sqliteTutorBudget } from "../src/tutor.js";
import { nodeResponse } from "../src/worker-response.js";

const code = "test-only-private-code";
const keys = { BYV_PILOT_CODE: code, OPENAI_API_KEY: "test-open", ANTHROPIC_API_KEY: "test-claude", MINIMAX_API_KEY: "test-mini" };
const consentedQuestion = provider => ({
  locale: "it", question: "idea", message: "Which choice fits?", provider,
  consent: { provider, scope: "question" },
});
const question = consentedQuestion("openai");
const advice = { explanation: "Organizza le fatture per mese.", check: "Confronta il totale con il foglio." };
function call(handler, data, headers = {}, origin = "https://example.org") {
  return nodeResponse(new Request(origin + "/api/tutor", data && {
    method: "POST", body: JSON.stringify(data),
    headers: { origin, "content-type": "application/json", "x-byv-pilot": code, ...headers },
  }), handler);
}
const reserve = () => true;
const miniQuestion = consentedQuestion("minimax");
const miniReply = () => Response.json({ stop_reason: "end_turn", content: [{ type: "text", text: JSON.stringify(advice) }] });

for (const [provider, host, key] of [
  ["openai", "https://api.openai.com/v1/responses", "Bearer test-open"],
  ["anthropic", "https://api.anthropic.com/v1/messages", "test-claude"],
  ["minimax", "https://api.minimax.io/anthropic/v1/messages", "Bearer test-mini"],
]) test(provider + " uses the selected contract and returns only visible advice", async () => {
  let calls = 0;
  const handler = createTutor(keys, { reserve, send: async (url, options) => {
    calls++;
    assert.equal(url, host);
    assert.equal(options.redirect, "manual");
    assert.equal(options.headers.authorization || options.headers["x-api-key"], key);
    const body = JSON.parse(options.body);
    const context = JSON.parse(body.input ?? body.messages[0].content);
    assert.equal(context.language, "Italiano");
    assert.equal(context.visitorQuestion, question.message);
    assert.ok(context.choices.length && context.question && context.recipe);
    assert.ok(!options.body.includes(code));
    const text = JSON.stringify(advice);
    if (provider === "openai") {
      assert.equal(body.store, false);
      return Response.json({ status: "completed", output: [{ type: "message", content: [{ type: "output_text", text }] }] });
    }
    if (provider === "minimax") {
      assert.equal(body.model, "MiniMax-M3.1-Flash");
      assert.deepEqual(body.output_config, { effort: "low" });
      assert.equal(options.headers["x-api-key"], undefined);
    } else assert.equal(options.headers["anthropic-version"], "2023-06-01");
    return Response.json({ stop_reason: "end_turn", content: [{ type: "thinking", thinking: "hidden" }, { type: "text", text }] });
  } });
  const response = await call(handler, { ...consentedQuestion(provider), recipe: "dashboard" });
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), advice);
  assert.equal(calls, 1);
});

test("private pilot requires configuration, same origin, code, valid input and quota before any upstream call", async () => {
  const env = { OPENAI_API_KEY: keys.OPENAI_API_KEY };
  let calls = 0;
  const handler = createTutor(env, { reserve: () => false, send: () => { calls++; } });
  assert.deepEqual(await (await call(handler)).json(), { providers: [], requiresCode: true });
  env.BYV_PILOT_CODE = code;
  assert.deepEqual((await (await call(handler)).json()).providers, ["openai"]);
  assert.equal((await call(handler, question, { origin: "https://outside.example" })).status, 403);
  assert.equal((await call(handler, question, { "x-byv-pilot": "" })).status, 401);
  assert.equal((await call(handler, { ...question, answers: { private: "draft" } })).status, 400);
  assert.equal((await call(handler, { ...question, provider: "minimax" })).status, 503);
  assert.equal((await call(handler, question)).status, 429);
  env.BYV_AI_ENABLED = "false";
  assert.equal((await call(handler, question)).status, 503);
  assert.equal(calls, 0);
});

for (const fault of ["timeout", "network", "rate limit", "invalid JSON", "incomplete"]) {
  test("safe fallback on " + fault + " without retry or cross-provider failover", async () => {
    let calls = 0;
    const handler = createTutor(keys, { reserve, timeout: 10, send: async (url, { signal }) => {
      calls++;
      if (fault === "timeout") {
        await new Promise(resolve => setTimeout(resolve, 25));
        signal.throwIfAborted();
      }
      if (fault === "network") throw new TypeError("network failure");
      if (fault === "rate limit") return new Response(null, { status: 429 });
      return Response.json({ status: fault === "incomplete" ? "incomplete" : "completed",
        output: [{ type: "message", content: [{ type: "output_text", text: "bad" }] }] });
    } });
    const first = await call(handler, question);
    assert.equal(first.status, fault === "timeout" ? 504 : 503);
    assert.deepEqual(await first.json(), { error: "unavailable" });
    assert.equal((await call(handler, question)).status, 503);
    assert.equal(calls, 1);
    await call(handler, consentedQuestion("anthropic"));
    assert.equal(calls, 2);
  });
}

test("Node and loopback pilots require per-request consent before quota or provider access", async () => {
  for (const local of [false, true]) {
    const origin = local ? "http://127.0.0.1:8080" : "https://example.org";
    let attempts = 0, sends = 0;
    const handler = createTutor(keys, {
      local,
      reserve() { attempts++; return true; },
      send() { sends++; return miniReply(); },
    });
    for (const missing of [{ ...miniQuestion, consent: undefined }, { ...miniQuestion, interview: {} }]) {
      assert.equal((await call(handler, missing, {}, origin)).status, 403);
    }
    assert.deepEqual([attempts, sends], [0, 0]);
    assert.equal((await call(handler, miniQuestion, {}, origin)).status, 200);
    assert.deepEqual([attempts, sends], [1, 1]);
  }
});

test("the sponsored Worker requires bound consent, admits MiniMax only, and never bills a denied request", async () => {
  let attempts = 0;
  const handler = createTutor(keys, { sponsored: true, reserve() { attempts++; return true; }, send: miniReply });
  assert.deepEqual(await (await call(handler)).json(), { providers: ["minimax"], requiresCode: true });
  assert.equal((await call(handler, { ...question, consent: { provider: "openai", scope: "question" } })).status, 503);
  for (const consent of [undefined, { provider: "anthropic", scope: "question" }, { provider: "minimax", scope: "interview" }]) {
    assert.equal((await call(handler, { ...miniQuestion, consent })).status, 403);
  }
  assert.equal((await call(handler, { ...miniQuestion, interview: {} })).status, 403);
  assert.equal((await call(handler, miniQuestion, { "x-byv-pilot": "" })).status, 401);
  assert.equal(attempts, 0);
  assert.equal((await call(handler, miniQuestion)).status, 200);
  assert.equal(attempts, 1);
});

test("an expired or invalid sponsor end date closes admission before reserving quota", async () => {
  const clock = () => Date.parse("2027-01-01T00:00:00Z");
  const env = { ...keys };
  const handler = createTutor(env, { clock, sponsored: true, reserve, send: miniReply });
  for (const end of ["2027-01-01T00:00:00Z", "2026-12-31T23:59:59Z", "", "invalid", "2027-02-30T00:00:00Z"]) {
    env.BYV_AI_ENDS_AT = end;
    assert.deepEqual((await (await call(handler)).json()).providers, []);
    assert.equal((await call(handler, miniQuestion)).status, 503);
  }
  env.BYV_AI_ENDS_AT = "2027-01-01T00:00:01Z";
  assert.deepEqual((await (await call(handler)).json()).providers, ["minimax"]);
});

test("simultaneous requests above the limit receive 429 before spending an attempt, and released slots accept new work", async () => {
  const firstInFlight = Promise.withResolvers();
  const release = Promise.withResolvers();
  let spent = 0;
  const handler = createTutor({ ...keys, BYV_AI_MAX_CONCURRENT: "1" }, {
    sponsored: true, reserve() { spent++; return true; },
    async send() { firstInFlight.resolve(); await release.promise; return miniReply(); },
  });
  const first = call(handler, miniQuestion);
  await firstInFlight.promise;
  const second = await call(handler, miniQuestion);
  assert.equal(second.status, 429);
  assert.deepEqual(await second.json(), { error: "busy" });
  assert.equal(spent, 1);
  release.resolve();
  assert.equal((await first).status, 200);
  assert.equal((await call(handler, miniQuestion)).status, 200);
  assert.equal(spent, 2);
});

test("the SQL budget reopens the original Worker counter, counts failed calls once and resets at UTC midnight", async () => {
  const dir = await mkdtemp(join(tmpdir(), "byv-tutor-cap-"));
  let db;
  let now = Date.parse("2026-12-02T23:59:59Z");
  let outbound = 0;
  const env = { ...keys, BYV_AI_DAILY_LIMIT: "3" };
  function reopen() {
    db?.close();
    db = new DatabaseSync(join(dir, "durable.sqlite"));
    return createTutor(env, { sponsored: true, clock: () => now,
      reserve: sqliteTutorBudget((sql, ...args) => db.prepare(sql).all(...args)),
      send() { outbound++; return outbound === 1 ? new Response(null, { status: 429 }) : miniReply(); },
    });
  }
  try {
    let handler = reopen();
    db.prepare("INSERT INTO tutor_usage VALUES (1,'2026-12-02',1)").run();
    assert.equal((await call(handler, miniQuestion)).status, 503);
    handler = reopen();
    const responses = await Promise.all(Array.from({ length: 5 }, () => call(handler, miniQuestion)));
    assert.deepEqual(responses.map(r => r.status).sort(), [200, 429, 429, 429, 429]);
    assert.equal(outbound, 2);
    handler = reopen();
    const exhausted = await call(handler, miniQuestion);
    assert.equal(exhausted.status, 429);
    assert.equal(exhausted.headers.get("Retry-After"), "1");
    assert.equal((await exhausted.json()).error, "limit");
    now += 1000;
    assert.equal((await call(handler, miniQuestion)).status, 200);
    now -= 1000;
    assert.equal((await call(handler, miniQuestion)).status, 429);
    assert.equal(outbound, 3);
  } finally { db?.close(); await rm(dir, { recursive: true, force: true }); }
});

test("MiniMax cannot return a partial reply or expose reasoning even when a visible block parses", async () => {
  const handler = createTutor(keys, { sponsored: true, reserve, send: () => Response.json({
    stop_reason: "max_tokens", content: [{ type: "thinking", thinking: "internal" }, { type: "text", text: JSON.stringify(advice) }],
  }) });
  const error = await call(handler, miniQuestion);
  assert.equal(error.status, 503);
  assert.equal(error.headers.get("X-BYV-Tutor-Failure"), "token-limit");
  assert.deepEqual(await error.json(), { error: "unavailable" });
});

test("authorized diagnostics contain only failure categories and numeric provider status, including during cooldown", async () => {
  const fakeSecret = "sensitive-freeform-fixture";
  for (const [category, content, status, numericCode] of [
    ["provider-redirect", null, 302],
    ["provider-error", { base_resp: { status_code: 1008, status_msg: fakeSecret } }, 403, 1008],
    ["provider-error", { base_resp: { status_code: 2013, status_msg: fakeSecret } }, 200, 2013],
    ["response-format", null, 200],
    ["incomplete", { stop_reason: fakeSecret }, 200],
    ["empty-text", { stop_reason: "end_turn", content: [{ type: "thinking", thinking: fakeSecret }] }, 200],
    ["reply-json", { stop_reason: "end_turn", content: [{ type: "text", text: fakeSecret }] }, 200],
    ["reply-schema", { stop_reason: "end_turn", content: [{ type: "text", text: JSON.stringify({ check: fakeSecret }) }] }, 200],
  ]) {
    let sends = 0;
    const handler = createTutor(keys, { sponsored: true, reserve, send() { sends++; return Response.json(content, { status }); } });
    const bad = await call(handler, miniQuestion);
    assert.equal(bad.headers.get("X-BYV-Tutor-Failure"), category);
    assert.equal(bad.headers.get("X-BYV-Upstream-Status"), String(status));
    assert.equal(bad.headers.get("X-BYV-Upstream-Code"), numericCode ? String(numericCode) : null);
    assert.ok(!JSON.stringify([...bad.headers]).includes(fakeSecret));
    assert.deepEqual(await bad.json(), { error: "unavailable" });
    const cooling = await call(handler, miniQuestion);
    assert.equal(cooling.headers.get("X-BYV-Tutor-Failure"), "cooldown");
    assert.equal(cooling.headers.get("X-BYV-Tutor-Cause"), category);
    assert.ok(Number(cooling.headers.get("Retry-After")) > 0);
    const noCode = await call(handler, miniQuestion, { "x-byv-pilot": "" });
    assert.equal(noCode.headers.get("X-BYV-Tutor-Cause"), null);
    assert.equal(sends, 1);
  }
});

import { createHash } from "node:crypto";
test("ten personal invitations have independent UTC quotas, survive rotation and fail closed", async () => {
  const tokens = Array.from({length:10}, (_,i) => "fictional-test-invitation-" + i);
  const digest = value => createHash("sha256").update(value).digest("hex");
  const seats = tokens.map(digest);
  const env = {...keys, BYV_PRIVATE_LINKS:"true", BYV_AI_DAILY_LIMIT:"30"};
  const db = new DatabaseSync(":memory:");
  let sends = 0, now = Date.UTC(2026,11,12,23,59);
  const handler = createTutor(env, {sponsored:true, clock:()=>now,
    reserve:sqliteTutorBudget((sql,...values)=>db.prepare(sql).all(...values)),
    send: () => { sends++; return miniReply(); }});
  const send = token => call(handler, miniQuestion, {"x-byv-pilot":token});
  try {
    for (const invalid of [undefined,"", "[]", JSON.stringify([...seats,seats[0]]),JSON.stringify(seats.map(()=>seats[0]))]) {
      env.BYV_PILOT_HASHES=invalid;
      assert.equal((await send(code)).status,503);
    }
    env.BYV_PILOT_HASHES=JSON.stringify(seats);
    assert.equal((await send(code)).status,401);
    for(const token of tokens) {
      for(let i=0;i<30;i++) assert.equal((await send(token)).status,200);
      assert.equal((await send(token)).status,429);
    }
    assert.equal(sends,300);
    seats[0]=null;
    seats[9]=digest("rotated");
    env.BYV_PILOT_HASHES=JSON.stringify(seats);
    assert.equal((await send(tokens[0])).status,401);
    assert.equal((await send(tokens[9])).status,401);
    assert.equal((await send("rotated")).status,429);
    now+=60_000;
    assert.equal((await send("rotated")).status,200);
    assert.equal((await send(tokens[1])).status,200);
    assert.equal(sends,302);
    assert.equal(db.prepare("SELECT count(*) n FROM tutor_usage").get().n,10);
  } finally { db.close(); }
});
