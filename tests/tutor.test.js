import test from "node:test";
import assert from "node:assert/strict";
import { createTutor } from "../src/tutor.js";
import { nodeResponse } from "../src/worker-response.js";

const code = "test-only-private-code";
const keys = { BYV_PILOT_CODE: code, OPENAI_API_KEY: "test-open", ANTHROPIC_API_KEY: "test-claude", MINIMAX_API_KEY: "test-mini" };
const question = { locale: "it", question: "idea", message: "Which choice fits?", provider: "openai" };
const advice = { explanation: "Organizza le fatture per mese.", check: "Confronta il totale con il foglio." };
function call(handler, data, headers = {}) {
  const origin = "https://example.org";
  return nodeResponse(new Request(origin + "/api/tutor", data && {
    method: "POST", body: JSON.stringify(data),
    headers: { origin, "content-type": "application/json", "x-byv-pilot": code, ...headers },
  }), handler);
}
const reserve = () => true;

for (const [provider, host, key] of [
  ["openai", "https://api.openai.com/v1/responses", "Bearer test-open"],
  ["anthropic", "https://api.anthropic.com/v1/messages", "test-claude"],
  ["minimax", "https://api.minimax.io/anthropic/v1/messages", "test-mini"],
]) test(provider + " uses the selected contract and returns only visible advice", async () => {
  let calls = 0;
  const handler = createTutor(keys, { reserve, send: async (url, options) => {
    calls++;
    assert.equal(url, host);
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
    assert.equal(options.headers["anthropic-version"], "2023-06-01");
    return Response.json({ content: [{ type: "thinking", thinking: "hidden" }, { type: "text", text }] });
  } });
  const response = await call(handler, { ...question, recipe: "dashboard", provider });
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
    assert.equal(first.status, 503);
    assert.deepEqual(await first.json(), { error: "unavailable" });
    assert.equal((await call(handler, question)).status, 503);
    assert.equal(calls, 1);
    await call(handler, { ...question, provider: "anthropic" });
    assert.equal(calls, 2);
  });
}
