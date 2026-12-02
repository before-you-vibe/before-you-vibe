import { kitText } from "./kit-copy.js";
import { plannerText } from "./planner-copy.js";
import { builderCopy } from "./locales/builder-handoff.js";
import { correctionMarkdown } from "./first-check.js";

const stages = {
  discover: ["What did you do by hand several times this week?", "For example, I copied amounts from receipts into a spreadsheet."],
  idea: ["What would you like the first version to help you do?", "For example, I want to find an unpaid invoice without opening every file."],
  prototype: ["What should someone be able to do with your prototype?", "Choose one task you can try with fictional data, such as booking a free slot."],
};
const outcomes = { "not-run": "Not run", passed: "It worked", failed: "The result was different", blocked: "I got stuck" };

export const guideStage = value => typeof value === "string" && Object.hasOwn(stages, value) ? value : null;

export function cleanCheck(value) {
  return {
    observed: typeof value?.observed === "string" ? value.observed.slice(0, 8000) : "",
    outcome: Object.hasOwn(outcomes, value?.outcome) ? value.outcome : "not-run",
    ...(typeof value?.rerun === "string" && value.rerun && {rerun: value.rerun.slice(0, 8000)}),
  };
}

function element(tag, text) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  return node;
}

function editor(id, value, change) {
  const input = element("textarea");
  input.id = id;
  input.rows = 3;
  input.maxLength = 8000;
  input.value = value || "";
  input.oninput = () => change(input.value);
  return input;
}

export function stageOpening(stage, locale, value, update) {
  const [title, example] = stages[stage].map(text => plannerText(locale, text));
  const body = element("div");
  body.className = "custom-answer stage-opening";
  const hint = element("p", example);
  hint.id = "stage-example";
  const input = editor("own-answer", value, update);
  input.required = true;
  input.setAttribute("aria-labelledby", "stage-title");
  input.setAttribute("aria-describedby", hint.id);
  body.append(hint, input);
  return {title, body, input};
}

export function prototypeSheet(locale, answers, check, updateExpected, persist) {
  const t = text => plannerText(locale, text);
  const k = text => kitText(locale, text);
  const sheet = element("section");
  const copy = builderCopy(locale);
  sheet.id = "prototype-check";
  sheet.className = "custom-answer";
  const task = element("p", answers.workflow);
  task.className = "check-task";
  sheet.append(task, element("p", t("Write what you expect, try the task with fictional data, then record what you see.")));
  function field(label, input, container = sheet) {
    const title = element("label", label);
    title.htmlFor = input.id;
    container.append(title, input);
  }
  field(k("Expected"), editor("check-expected", answers.success, value => {
    updateExpected(value);
    result.value = check.outcome;
    showRepair();
  }));
  field(k("What I saw or where I got stuck"), editor("check-observed", check.observed, value => { check.observed = value; persist(); }));
  const result = element("select");
  result.id = "check-outcome";
  for (const [value, label] of Object.entries(outcomes)) result.add(new Option(value === "not-run" ? k(label) : t(label), value));
  result.value = check.outcome;
  result.onchange = () => { check.outcome = result.value; showRepair(); persist(); };
  field(k("Status"), result);
  const repair = element("div");
  repair.append(element("h2", copy.repairTitle), element("p", copy.share), element("blockquote", copy.repair));
  field(copy.rerun, editor("check-rerun", check.rerun, value => { check.rerun = value; persist(); }), repair);
  sheet.append(repair);
  function showRepair() {
    repair.hidden = !["failed", "blocked"].includes(check.outcome) && !check.rerun;
  }
  showRepair();
  function download() {
    const fields = [[k("Action"), answers.workflow], [k("Expected"), answers.success],
      [k("What I saw or where I got stuck"), check.observed], [k("Status"), result.selectedOptions[0].text]];
    const text = "# " + k("Your first check") + "\n\n" + fields.map(([label, value]) => "## " + label + "\n\n" + (value || "…")).join("\n\n") +
      (repair.hidden ? "\n" : "\n\n" + correctionMarkdown(locale, check.rerun));
    const link = element("a");
    link.href = URL.createObjectURL(new Blob([text], {type:"text/markdown;charset=utf-8"}));
    link.download = "FIRST_CHECK.md";
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 5000);
  }
  return {body: sheet, title: k("Your first check"), download};
}
