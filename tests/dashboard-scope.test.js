import assert from "node:assert/strict";
import test from "node:test";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
import { changeDashboardMode, dashboardModes } from "../public/dashboard.js";
import { decision, signature } from "../public/decisions.js";
import { acceptTurn, addTurn } from "../public/interview.js";
import { buildKit } from "../public/kit.js";
import { cleanAnswers, visibleAnswers } from "../public/planner.js";
import { presets } from "../public/presets.js";
import { workerConnector } from "../src/connector.js";
import { createExchange } from "../src/exchange.js";

const [solo, team] = dashboardModes;

function approvedSolo() {
  const answers = structuredClone(presets.dashboard.answers);
  answers.confirmed = Object.fromEntries(Object.keys(answers).map(key => [key, signature(answers, key)]));
  return answers;
}

test("changing an approved solo recipe proposes the team correction with fresh access and storage choices", () => {
  const before = approvedSolo();
  const teamDraft = changeDashboardMode(before, team);
  for (const key of ["dashboardMode", "access", "store", "workflow", "success"])
    assert.equal(decision({ key }, teamDraft), "Suggested", key);
  assert.equal(teamDraft.store, "Yes");
  assert.equal(teamDraft.access, "One shared group");
  assert.match(teamDraft.workflow, /INV-102.*90/);
  assert.match(teamDraft.success, /210/);
  assert.equal(teamDraft.runtime, undefined);
  assert.equal(teamDraft.confirmed.runtime, undefined);
  assert.equal(decision({ key: "device" }, teamDraft), "Confirmed");
  assert.deepEqual(before, approvedSolo());
  const restored = visibleAnswers(cleanAnswers(JSON.parse(JSON.stringify(teamDraft))));
  assert.deepEqual(buildKit(restored).rehearsal, buildKit(teamDraft).rehearsal);
  for (const locale of ["en", "it", "es", "pt-BR", "fr"]) {
    const [ , action, expected] = buildKit(restored, locale).rehearsal;
    assert.match(action, /INV-102/);
    assert.match(expected, /210/);
  }
  assert.equal(decision({ key: "workflow" }, changeDashboardMode(restored, solo)), "Suggested");
});

test("approving an interview scope change keeps custom answers and notes and only confirms the new mode", () => {
  const before = approvedSolo();
  before.workflow = "Correct a fictional credit note and check both desks.";
  before.notes = { budget: "Discuss a new budget with the owner." };
  for (const key of ["workflow", "budget"]) before.confirmed[key] = signature(before, key);
  const proposal = { explanation: "Two people now correct invoices.", nextQuestion: "Who can edit?",
    check: "Change the March amount and compare both devices.", complete: false, skills: [],
    decision: { key: "dashboardMode", value: team }, extension: null };
  const pending = addTurn(before, "", "Move to team corrections.", proposal);
  assert.equal(buildKit(pending).revision, buildKit(before).revision);
  const after = acceptTurn(pending);
  assert.equal(decision({key: "dashboardMode"}, after), "Confirmed");
  assert.equal(after.workflow, before.workflow);
  assert.deepEqual(after.notes, before.notes);
  for (const key of ["workflow", "budget"]) assert.equal(decision({key}, after), "Confirmed");
  assert.equal(decision({key: "success"}, after), "Suggested");
  assert.match(after.success, /210/);

  const annotated = approvedSolo();
  annotated.notes = { workflow: "The owner still needs the original import check." };
  annotated.confirmed.workflow = signature(annotated, "workflow");
  const changed = changeDashboardMode(annotated, team);
  assert.equal(changed.workflow, annotated.workflow);
  assert.equal(decision({key: "workflow"}, changed), "Confirmed");
});

test("fixed MCP planning can return a previously edited team draft to solo", async () => {
  const client = new Client({ name: "dashboard-scope-trial", version: "1" });
  const exchange = createExchange();
  const transport = new StreamableHTTPClientTransport(new URL("https://example.test/mcp"), {
    fetch: (url, init) => workerConnector(new Request(url, init), exchange),
  });
  const shared = changeDashboardMode(approvedSolo(), team);
  try {
    await client.connect(transport);
    for (const preset of [{}, { preset: "dashboard" }]) {
      for (const explicitPrior of [true, false]) {
        const answers = { ...shared, dashboardMode: solo };
        if (!explicitPrior) answers.confirmed = { ...shared.confirmed, dashboardMode: signature(shared, "dashboardMode") };
        const result = await client.callTool({ name: "plan_next_step", arguments: {
          answers, ...preset, ...(explicitPrior && { previousDashboardMode: team }),
        } });
        assert.ok(!result.isError, JSON.stringify(result));
        const plan = JSON.parse(result.content[0].text);
        assert.equal(plan.answers.store, "No");
        assert.equal(plan.answers.runtime, "In this browser only");
        assert.equal(plan.answers.access, "Just the owner");
        assert.match(plan.answers.success, /200/);
        assert.ok(plan.suggested.includes("dashboardMode"));
      }
    }
  } finally {
    await client.close();
  }
});

test("fixed MCP approval advances one decision, survives export, and rejects hidden or undecided values", async () => {
  const client = new Client({ name: "explicit-approval", version: "1" });
  const exchange = createExchange();
  const transport = new StreamableHTTPClientTransport(new URL("https://example.test/mcp"), {
    fetch: (url, init) => workerConnector(new Request(url, init), exchange),
  });
  const plan = async args => {
    const result = await client.callTool({name: "plan_next_step", arguments: args});
    assert.ok(!result.isError, result.content[0].text);
    return JSON.parse(result.content[0].text);
  };
  try {
    await client.connect(transport);
    const original = await plan({preset: "dashboard", answers: {}});
    assert.deepEqual(original.confirmed, []);
    const current = original.next.key;
    const first = await plan({answers: original.answers, confirmAnswer: current});
    assert.deepEqual(first.confirmed, [current]);
    assert.notEqual(first.next.key, current);
    const restored = await plan({answers: first.answers, confirmAnswer: current});
    assert.deepEqual(restored.confirmed, [current]);
    const letter = await client.callTool({name: "get_kit_file", arguments: {answers: restored.answers, path: "PRODUCT_SPEC.md"}});
    assert.ok(JSON.parse(letter.content[0].text).body.includes(" · Confirmed\n"));
    const edited = await plan({answers: {...first.answers, notes: {[current]: "Revised detail"}}});
    assert.deepEqual(edited.confirmed, []);
    for (const invalid of [
      {answers: first.answers, confirmAnswer: "membership"},
      {answers: {...first.answers, idea: ""}, confirmAnswer: "idea"},
      {answers: {...first.answers, access: "Undecided"}, confirmAnswer: "access"},
    ]) {
      const result = await client.callTool({name: "plan_next_step", arguments: invalid});
      assert.equal(result.isError, true);
    }
  } finally {
    await client.close();
  }
});
