import test from "node:test";
import assert from "node:assert/strict";
import { interviewContext, addTurn, acceptTurn } from "../public/interview.js";
import { cleanAnswers, visibleAnswers } from "../public/planner.js";
import { buildKit } from "../public/kit.js";
import { presets } from "../public/presets.js";
import { dashboardModes } from "../public/dashboard.js";
import { createTutor } from "../src/tutor.js";
import { nodeResponse } from "../src/worker-response.js";

const first = { explanation:"Two colleagues need shared corrections.", check:"Compare March on both devices.",
  nextQuestion:"Who is allowed to correct an invoice?", complete:false,
  decision:{key:"dashboardMode",value:dashboardModes[1]},skills:["workflow"],extension:null };
const extra = { explanation:"Record the manager's approval.", check:"Reopen the approved correction in both sessions.",
  nextQuestion:"", complete:true, decision:{key:"project",value:"Only a manager approves a correction."},skills:["workflow"],
  extension:{title:"Approval procedure",instruction:"Store the approving manager and the correction together.",targetSkill:"workflow"} };
test("an interview-selected skill uses the same existing-stack procedure as a linked requirement", () => {
  const answers = { ...presets.portal.answers, stack: "Keep an existing stack", existing: "Laravel, MySQL, PayPal", files: "No" };
  const proposal = { ...extra, skills: ["payments"], extension: null };
  const added = acceptTurn(addTurn(answers, "How will customers pay?", "Use our provider.", proposal));
  const linked = { ...answers, distribution: "Paid service" };
  for (const locale of ["en", "it", "es", "pt-BR", "fr"]) {
    const path = "skills/payments/SKILL.md";
    const selectedBody = buildKit(added, locale).files[path];
    const requiredBody = buildKit(linked, locale).files[path];
    assert.ok(selectedBody);
    assert.equal(selectedBody.split("---")[1], requiredBody.split("---")[1]);
    assert.doesNotMatch(selectedBody, /Stripe Checkout Sessions/);
  }
});
test("only approved turns affect artifacts and revision; edits supersede the affected supplemental skills",()=>{
  const base=presets.dashboard.answers;
  const draft=addTurn(base,"Who uses it?","Two colleagues",first);
  assert.deepEqual(buildKit(draft),buildKit(base));
  const yes=acceptTurn(draft);
  assert.equal(yes.store,"Yes");
  assert.ok(yes.confirmed.dashboardMode);
  assert.equal(acceptTurn(yes),yes);
  assert.throws(()=>acceptTurn({...draft,workflow:"Changed while pending"}),/changed/);
  const pack=acceptTurn(addTurn(yes,first.nextQuestion,"A manager",extra));
  const kit=buildKit(pack);
  assert.match(kit.files["PRODUCT_SPEC.md"],/Only a manager/);
  assert.match(kit.files["VERIFICATION.md"],/Reopen the approved correction/);
  const ext=Object.keys(kit.files).find(path=>path.startsWith("skills/project-interview-"));
  assert.match(kit.files[ext],/approving manager/);
  assert.ok(kit.files["skills/workflow/SKILL.md"].includes("project-interview-"));
  assert.deepEqual(buildKit(visibleAnswers(cleanAnswers(JSON.parse(JSON.stringify(pack))))),kit);
  assert.ok(!buildKit(base).files["skills/workflow/SKILL.md"].includes("project-interview-"));
  const revised=acceptTurn(addTurn(pack,"Who now?","Two reviewers",{...extra,replaces:2,decision:{key:"project",value:"Two reviewers approve."},extension:null}));
  assert.ok(!buildKit(revised).files["PRODUCT_SPEC.md"].includes("Only a manager"));
  assert.ok(!Object.keys(buildKit(revised).files).some(path=>path.includes("/project-interview-")));
  assert.throws(()=>addTurn(base,"x","x",{...first,skills:["../../test"]}));
  assert.throws(()=>addTurn(base,"x","x",{...first,decision:{key:"access",value:"not a category"}}));
});
for (const provider of ["openai","anthropic","minimax"]) test(provider+" receives active choices, previous conversation and skill catalog",async()=>{
  const answers=acceptTurn(addTurn(presets.dashboard.answers,"Who uses it?","Two colleagues",first));
  answers.notes={workflow:"Check the current selection"};
  const ctx=interviewContext(answers,"workflow","it","Next");
  assert.equal(ctx.recentConversation[0].message,"Two colleagues");
  let actual;
  const code="test-code-private-1234";
  const handler=createTutor({BYV_PILOT_CODE:code,[provider.toUpperCase()+"_API_KEY"]:"fixture"},{reserve:()=>true,send:async(_,options)=>{
    const req=JSON.parse(options.body);
    actual=JSON.parse(req.input??req.messages[0].content);
    const text=JSON.stringify(extra);
    if (provider==="minimax") assert.deepEqual(req.output_config,{effort:"medium"});
    return Response.json(provider==="openai"?{status:"completed",output:[{type:"message",content:[{type:"output_text",text}]}]}:{stop_reason:"end_turn",content:[{type:"text",text}]});
  }});
  const r=await nodeResponse(new Request("https://example.test/api/tutor",{method:"POST",headers:{origin:"https://example.test","content-type":"application/json","x-byv-pilot":code},body:JSON.stringify({
    provider,locale:"it",question:"workflow",message:"Next",interview:answers,selection:["current choice"],
  })}),handler);
  assert.equal(r.status,200);
  assert.deepEqual(await r.json(),extra);
  assert.equal(actual.route.find(q=>q.key==="workflow").note,"Check the current selection");
  assert.equal(actual.route.find(q=>q.key==="dashboardMode").state,"Confirmed");
  assert.deepEqual(actual.selection,["current choice"]);
  assert.ok(actual.skillCatalog.some(s=>s.id==="workflow"));assert.ok(!JSON.stringify(actual).includes(code));
});
