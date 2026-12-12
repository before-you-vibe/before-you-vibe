import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { once } from "node:events";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
import { connector } from "../src/connector.js";
import { buildKit } from "../public/kit.js";
import { restoreCursor, sequence, guidance } from "../public/planner.js";
import { presets } from "../public/presets.js";

test("guided recommendations, export notes and old draft positions use visible decisions", () => {
  const a = {
    idea: "Booking calendar",
    store: "No",
    notes: {
      workflow: "Appointment times use local time.",
      data: "HIDDEN NOTE",
    },
  };
  const path = sequence(a),
    workflow = path.find((s) => s.q.key === "workflow").q;
  assert.equal(
    guidance(workflow, a).choices[0],
    presets.booking.answers.workflow,
  );
  assert.ok(!path.some((s) => s.q.key === "data"));
  assert.equal(restoreCursor({ step: 1 }, a), "access");
  assert.equal(restoreCursor({ cursor: "workflow" }, a), "workflow");
  const kit = buildKit(a);
  assert.match(
    kit.files["PRODUCT_SPEC.md"],
    /Appointment times use local time/,
  );
  assert.doesNotMatch(JSON.stringify(kit), /HIDDEN NOTE/);
  assert.notEqual(kit.revision, buildKit({ ...a, notes: {} }).revision);
});

test("official MCP client can plan, retrieve a consented draft once, and propose a separate browser review", async () => {
  const server = createServer((req, res) =>
    connector(req, res, new URL(req.url, "http://localhost").pathname),
  );
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const base = "http://127.0.0.1:" + server.address().port;
  const client = new Client({ name: "byv-release-test", version: "1.0.0" });
  const localizedClient = new Client({ name: "byv-locale-test", version: "1.0.0" });
  const call = async (name, args = {}) => {
    const result = await client.callTool({ name, arguments: args });
    assert.ok(!result.isError, JSON.stringify(result));
    return JSON.parse(result.content[0].text);
  };
  try {
    await client.connect(
      new StreamableHTTPClientTransport(new URL(base + "/mcp")),
    );
    assert.ok((await client.listTools()).tools.some(tool => tool.name === "adaptive_interview"));
    assert.deepEqual(
      (await call("list_app_kits")).map((p) => p.id),
      Object.keys(presets),
    );
    assert.equal(
      (await call("plan_next_step", { answers: { idea: "Booking calendar" } }))
        .next.key,
      "audience",
    );
    const guided = await call("plan_next_step", {
      answers: {
        idea: "Learning platform",
        audience: ["Learners", "Instructors"],
      },
      question: "audience",
    });
    assert.equal(guided.answers.audience, "Learners\nInstructors");
    assert.deepEqual(guided.next.recommended, ["Learners", "Instructors"]);
    const french = await call("plan_next_step", {
      answers: { idea: "Learning platform" },
      question: "audience",
      locale: "fr",
    });
    assert.notEqual(french.next.question, guided.next.question);
    assert.deepEqual(french.next.recommended, ["Learners", "Instructors"]);
    assert.equal(french.next.choiceLabels.length, french.next.choices.length);
    const portuguese = await call("list_app_kits", { locale: "pt-BR" });
    assert.match(new URL(portuguese[0].download).pathname, /^\/pt-br\/downloads\//);
    const adaptive = (args) => call("adaptive_interview", args);
    const context = await adaptive({action:"context", answers:{}, preset:"dashboard"});
    const discovery = await adaptive({action:"propose", answers:{}, message:"I have no idea yet.",
      proposal:{explanation:"Let's start with something familiar.", check:"", nextQuestion:"What do you often write down?",
        complete:false, decision:null, skills:[], extension:null}});
    assert.equal(discovery.pendingApproval, false);
    assert.equal(discovery.nextQuestion, "What do you often write down?");
    const browserDraft = structuredClone(discovery.answers);
    browserDraft.interview[0].provider = "minimax";
    const resumed = await adaptive({action:"context", answers:browserDraft});
    assert.equal(resumed.answers.interview[0].provider, "minimax");
    const proposal = {explanation:"The owner wants a correction log.", check:"Reopen the changed invoice.",
      complete:true, nextQuestion:"", decision:{key:"project",value:"Keep a correction log."}, skills:["workflow"],
      extension:{title:"Invoice changes",instruction:"Record the previous invoice amount."}};
    const pending = await adaptive({action:"propose",answers:context.answers,askedQuestion:"Which changes matter?",message:"Invoice corrections",proposal});
    assert.equal(pending.pendingApproval, true);
    assert.equal(pending.revision, context.revision);
    const approved = await adaptive({action:"confirm",answers:pending.answers});
    assert.equal(approved.pendingApproval, false);
    const custom = await call("get_kit_file", {answers:approved.answers, path:"skills/project-interview-1/SKILL.md"});
    assert.match(custom.body,/previous invoice amount/);
    const adaptiveReview = await call("open_plan_review", {answers:approved.answers});
    assert.equal(new URL(adaptiveReview.review_url).searchParams.get("pilot"),"1");
    const token = new URLSearchParams(new URL(adaptiveReview.review_url).hash.slice(1)).get("review");
    const imported = await fetch(base + "/api/review",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({key:token})});
    assert.equal(buildKit((await imported.json()).answers).revision, approved.revision);
    const frenchReview = await call("open_plan_review", { answers: {}, locale: "fr" });
    assert.equal(new URL(frenchReview.review_url).pathname, "/fr/guide");
    const accountGuide = await call("get_kit_file", {
      answers: {},
      path: "FREE_ACCOUNTS.md",
    });
    assert.match(accountGuide.body, /Railway/);
    const sqliteGuide = await call("get_kit_file", {
      answers: {}, path: "reference/storage/sqlite.md",
    });
    assert.match(sqliteGuide.body, /EXPLAIN QUERY PLAN/);
    const { approval_url, receipt } = await call("request_browser_draft");
    assert.equal(
      (await call("read_shared_draft", { receipt })).state,
      "awaiting_user",
    );
    const key = new URLSearchParams(new URL(approval_url).hash.slice(1)).get(
      "share",
    );
    assert.notEqual(key, receipt);
    const post = (path, payload, origin) =>
      fetch(base + path, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(origin ? { origin } : {}),
        },
        body: JSON.stringify(payload),
      });
    assert.equal(
      (
        await post(
          "/api/share",
          { key, answers: {} },
          "https://unrelated.example",
        )
      ).status,
      403,
    );
    const input = {
      idea: "An appointment calendar",
      store: "No",
      data: "Hidden record",
      notes: { idea: "Staff only" },
    };
    assert.equal(
      (await post("/api/share", { key, answers: input })).status,
      200,
    );
    assert.equal(
      (await post("/api/share", { key, answers: input })).status,
      400,
    );
    const shared = await call("read_shared_draft", { receipt });
    assert.equal(shared.answers.idea, input.idea);
    assert.equal(shared.answers.data, undefined);
    assert.equal(
      (
        await client.callTool({
          name: "read_shared_draft",
          arguments: { receipt },
        })
      ).isError,
      true,
    );
    const proposed = { ...shared.answers, workflow: "Book a slot" };
    const file = await call("get_kit_file", {
      answers: proposed,
      path: "PRODUCT_SPEC.md",
    });
    assert.equal(file.body, buildKit(proposed).files["PRODUCT_SPEC.md"]);
    const { review_url } = await call("open_plan_review", {
      answers: proposed,
    });
    const reviewKey = new URLSearchParams(
      new URL(review_url).hash.slice(1),
    ).get("review");
    const review = await (await post("/api/review", { key: reviewKey })).json();
    assert.deepEqual(review.answers, proposed);
    await localizedClient.connect(new StreamableHTTPClientTransport(new URL(base + "/mcp?lang=fr")));
    const result = await localizedClient.callTool({ name: "list_app_kits", arguments: {} });
    assert.ok(!result.isError);
    const kits = JSON.parse(result.content[0].text);
    assert.match(new URL(kits[0].download).pathname, /^\/fr\/downloads\//);
  } finally {
    await localizedClient.close();
    await client.close();
    await new Promise((resolve) => server.close(resolve));
  }
});

test("recommended checkboxes preserve old prose and an explicitly cleared answer", async () => {
  const { multiState } = await import("../public/multiple.js");
  const answers = { idea: "Learning platform" };
  const path = sequence(answers);
  const advice = guidance(path.find((s) => s.q.key === "audience").q, answers);
  assert.equal(advice.mode, "multiple");
  assert.deepEqual(advice.recommended, ["Learners", "Instructors"]);
  assert.deepEqual(
    multiState(undefined, "", advice).picked,
    advice.recommended,
  );
  assert.deepEqual(multiState("", "", advice).picked, []);
  assert.deepEqual(
    multiState("Learners\nVolunteer tutors", "Evening pilot", advice),
    { picked: ["Learners"], custom: "Volunteer tutors\nEvening pilot" },
  );
  assert.equal(
    guidance(path.find((s) => s.q.key === "access").q, answers).mode,
    "single",
  );
});
