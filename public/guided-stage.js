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

function resultFields(value) {
  return {
    observed: typeof value?.observed === "string" ? value.observed.slice(0, 8000) : "",
    outcome: typeof value?.outcome === "string" && Object.hasOwn(outcomes, value.outcome) ? value.outcome : "not-run",
    ...(typeof value?.rerun === "string" && value.rerun && {rerun: value.rerun.slice(0, 8000)}),
  };
}

function missingEvidence(expectation, run) {
  if (run.outcome === "not-run") return null;
  if (run.outcome !== "blocked" && !expectation?.trim()) return "needExpected";
  return run.observed.trim() ? null : "needObserved";
}

export function cleanCheck(value) {
  const check = resultFields(value);
  if (Array.isArray(value?.previous)) {
    const previous = value.previous
      .filter(run => typeof run?.workflow === "string" && typeof run.success === "string")
      .map(run => ({ workflow: run.workflow.slice(0, 8000), success: run.success.slice(0, 8000), ...resultFields(run) }));
    if (previous.length) check.previous = previous;
  }
  return check;
}

// Keep evidence attached to the task and expectation that the maker actually tried.
export function revisePrototypeCheck(check, answers, key) {
  const changedTask = key === "workflow";
  if (!check.observed && !check.rerun && check.outcome === "not-run" && !(changedTask && answers.success)) return false;
  (check.previous ??= []).push({ workflow: answers.workflow || "", success: answers.success || "", ...resultFields(check) });
  check.observed = "";
  check.outcome = "not-run";
  delete check.rerun;
  if (changedTask) {
    delete answers.success;
    if (answers.confirmed) delete answers.confirmed.success;
  }
  return true;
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

export function stageOpening(stage, locale, value, update, context) {
  const [title, example] = stages[stage].map(text => plannerText(locale, text));
  const body = element("div");
  body.className = "custom-answer stage-opening";
  const hint = element("p", context || example);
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
  const expected = editor("check-expected", answers.success, value => {
    if (updateExpected(value)) {
      observed.value = check.observed;
      observed.setCustomValidity("");
      rerun.value = "";
      result.value = check.outcome;
      include.checked = false;
      notice.textContent = copy.moved;
      showRepair();
      showHistory();
    }
    expected.setCustomValidity("");
  });
  field(k("Expected"), expected);
  const notice = element("div", check.previous?.length && !check.observed ? copy.moved : "");
  notice.className = "hint";
  notice.setAttribute("role", "status");
  sheet.append(notice);
  const observed = editor("check-observed", check.observed, value => {
    check.observed = value;
    observed.setCustomValidity("");
    persist();
  });
  field(k("What I saw or where I got stuck"), observed);
  const result = element("select");
  result.id = "check-outcome";
  const outcomeLabel = value => value === "not-run" ? k(outcomes[value]) : t(outcomes[value]);
  for (const value of Object.keys(outcomes)) result.add(new Option(outcomeLabel(value), value));
  result.value = check.outcome;
  result.onchange = () => {
    check.outcome = result.value;
    expected.setCustomValidity("");
    observed.setCustomValidity("");
    showRepair();
    persist();
  };
  field(k("Status"), result);
  const repair = element("div");
  repair.append(element("h2", copy.repairTitle), element("p", copy.share), element("blockquote", copy.repair));
  const rerun = editor("check-rerun", check.rerun, value => { check.rerun = value; persist(); });
  field(copy.rerun, rerun, repair);
  sheet.append(repair);
  function showRepair() {
    repair.hidden = !["failed", "blocked"].includes(check.outcome) && !check.rerun;
  }
  showRepair();
  const history = element("details");
  history.id = "previous-checks";
  history.append(element("summary", copy.previous));
  const include = element("input");
  include.type = "checkbox";
  const includeLabel = element("label");
  includeLabel.append(include, " " + copy.includePrevious);
  const list = element("ol");
  history.append(includeLabel, list);
  sheet.append(history);
  function rows(task, expected, run) {
    const status = outcomeLabel(run.outcome) + (missingEvidence(expected, run) ? " (" + copy.incomplete + ")" : "");
    return [[k("Action"), task], [k("Expected"), expected], [k("What I saw or where I got stuck"), run.observed],
      [k("Status"), status]];
  }
  function previousRows(run) {
    const fields = rows(run.workflow, run.success, run);
    if (run.rerun) fields.push([copy.rerun, run.rerun]);
    return fields;
  }
  function showHistory() {
    history.hidden = !check.previous?.length;
    list.replaceChildren();
    if (!history.open) return;
    for (const run of check.previous || []) {
      const item = element("li");
      const fields = element("dl");
      for (const [label, value] of previousRows(run)) fields.append(element("dt", label), element("dd", value || "…"));
      item.append(fields);
      list.append(item);
    }
  }
  history.addEventListener("toggle", showHistory);
  showHistory();
  function download() {
    const issue = missingEvidence(answers.success, check);
    if (issue) {
      const field = issue === "needExpected" ? expected : observed;
      field.setCustomValidity(copy[issue]);
      field.reportValidity();
      return;
    }
    const format = (fields, heading) => fields.map(([label, value]) => heading + label + "\n\n" + (value || "…")).join("\n\n");
    let text = "# " + k("Your first check") + "\n\n" + format(rows(answers.workflow, answers.success, check), "## ") +
      (repair.hidden ? "\n" : "\n\n" + correctionMarkdown(locale, check.rerun));
    if (include.checked && check.previous?.length) text += "\n## " + copy.previous + "\n\n" + check.previous.map((run, i) =>
      "### " + (i + 1) + "\n\n" + format(previousRows(run), "#### ")).join("\n\n") + "\n";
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
