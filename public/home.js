import { documentLocale, localPath } from "./i18n.js";
import { homeCopy } from "./locales/home.js";
import { interests, matchIdea, proposal, approvedPlan, candidates, agentMessage, localizeSuggestion } from "./project-plan.js";
import { isUncertain } from "./decisions.js";
import { copyMessage } from "./copy-message.js";

const locale = documentLocale();
const c = homeCopy[locale];
const entrance = document.querySelector("#entrance");
const flow = document.querySelector("#flow");
const storage = "byv.first-plan.v1";
let draft = {};
try { draft = JSON.parse(sessionStorage.getItem(storage)) || {}; } catch {}
if (!draft || typeof draft !== "object" || Array.isArray(draft)) draft = {};
if (draft.plan && draft.lang !== locale) {
  const approved = draft.approved === JSON.stringify(draft.plan);
  draft.plan = localizeSuggestion(draft.plan, draft.lang, locale, draft.edited);
  if (approved) draft.approved = JSON.stringify(draft.plan);
  draft.lang = locale;
  persist();
}
const resume = node("a", c.resumeLink);
resume.href = "#review";
entrance.querySelector(".shortcut").prepend(resume);
function persist() {
  try { sessionStorage.setItem(storage, JSON.stringify(draft)); } catch {}
}
function node(tag, text, cls) {
  const item = document.createElement(tag);
  if (text) item.textContent = text;
  if (cls) item.className = cls;
  return item;
}
function button(text, fn, cls = "primary") {
  const b = node("button", text, cls);
  b.type = "button";
  b.onclick = fn;
  return b;
}
function go(step, replace = false) {
  persist();
  history[replace ? "replaceState" : "pushState"](null, "", location.pathname + (step ? "#" + step : ""));
  render();
}
for (const link of entrance.querySelectorAll("[data-path]")) {
  link.onclick = event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    go(link.dataset.path);
  };
}
function start(title, parent) {
  const h = node("h1", title);
  h.tabIndex = -1;
  flow.append(button("← " + c.back, () => go(parent, true), "back"), h);
}
function choice(title, summary, fn, key) {
  const b = button("", fn, "choice");
  b.dataset.choice = key;
  b.append(node("strong", title));
  if (summary) b.append(node("span", summary));
  flow.append(b);
  return b;
}
function input(label, id, container, key, required = true, parent = flow) {
  const group = node("label", label);
  const field = node("textarea");
  field.id = id;
  field.rows = id === "description" ? 4 : 2;
  field.maxLength = 800;
  field.required = required;
  field.value = container[key] || "";
  field.oninput = () => {
    field.setCustomValidity("");
    container[key] = field.value;
    if (container === draft.plan) {
      draft.edited ||= [];
      if (!draft.edited.includes(key)) draft.edited.push(key);
    }
    persist();
  };
  group.append(field);
  parent.append(group);
  return field;
}
function options(title, id, items, state, key, parent, change = () => {}) {
  const block = node("label", title);
  const select = node("select");
  select.id = id;
  for (const [value,[name]] of Object.entries(items)) {
    const option = node("option", name);
    option.value = value;
    select.append(option);
  }
  select.value = state[key];
  select.onchange = () => {
    state[key] = select.value;
    change();
    persist();
  };
  block.append(select);
  parent.append(block);
  return select;
}
function validate(field) {
  field.setCustomValidity(!field.value.trim() || isUncertain(field.value) ? c.invalid : "");
  return field.reportValidity();
}
function review(key, from) {
  const description = from === "pick" ? "" : draft.description;
  // Backtracking to the same suggestion must not overwrite edits or the chosen autonomy.
  if (draft.plan?.key === key && draft.from === "idea" && from === "idea" && draft.source !== description) {
    draft.source = description;
    draft.plan.idea = description;
    draft.approved = null;
  } else if (draft.plan?.key !== key || draft.source !== description) {
    const plan = proposal(locale, key, description);
    if (draft.plan?.autonomy) plan.autonomy = draft.plan.autonomy;
    if (from === "intent" && draft.plan?.idea === description) plan.mode = draft.plan.mode;
    draft.plan = plan;
    draft.source = description;
    draft.lang = locale;
    draft.edited = description ? ["idea"] : [];
    draft.approved = null;
    draft.task = "start";
    draft.notes = {};
  }
  draft.from = from;
  go("review");
}
function describe() {
  start(c.idea, "");
  const field = input(c.hint, "description", draft, "description");
  field.placeholder = c.placeholder;
  flow.append(button(c.go + " →", () => {
    if (isUncertain(field.value)) return go("find");
    if (!validate(field)) return;
    const match = matchIdea(field.value);
    if (match) review(match, "idea");
    else go("intent");
  }), button(c.unknown, () => go("find"), "minor"));
}
function find() {
  start(c.find, "");
  for (const key of Object.keys(interests)) {
    choice(c[key], "", () => { draft.interest = key; go("pick"); }, key);
  }
  flow.append(button(c.known, () => go("idea"), "minor"));
}
function pick() {
  if (!Object.hasOwn(interests, draft.interest)) return go("find", true);
  start(c.pick, "find");
  flow.append(node("p", c[draft.interest], "lead"));
  for (const key of interests[draft.interest]) {
    const [title, summary] = c.examples[key];
    const b = choice(title, summary, () => review(key, "pick"), key);
    b.append(node("small", c.prerequisites[key]));
  }
  flow.append(button(c.other, () => go("find"), "minor"));
}
function intent() {
  if (!draft.description?.trim()) return go("idea", true);
  start(c.intent, "idea");
  flow.append(node("p", draft.description, "lead"));
  const suggested = candidates(draft.description);
  const alternatives = ["save", "search", "tasks", "showcase"];
  const actions = suggested.length > 1 ? suggested : alternatives;
  for (const key of [...new Set([...actions, "custom", "demo"])]) {
    choice(key === "demo" ? c.unsure : c.examples[key][0], "", () => review(key, "intent"), key);
  }
}
function edit() {
  if (!draft.plan || !["pick","idea","intent"].includes(draft.from)) return go("idea", true);
  start(c.review, draft.from);
  flow.append(node("p", c.edit, "lead"));
  const plan = draft.plan;
  if (!Object.hasOwn(c.modes, plan.mode)) plan.mode = "new";
  if (!Object.hasOwn(c.autonomies, plan.autonomy)) plan.autonomy = "advise";
  const fields = ["idea", "workflow", "success"].map((key, i) =>
    input([c.project, c.action, c.result][i], key, plan, key));
  const guidance = node("details", "", "suggestions");
  const summary = node("summary", c.adjust);
  const preview = node("div");
  const later = node("div", "", "decisions");
  for (const [label, key] of [[c.later, "later"], [c.question, "question"]]) {
    const field = input(label, key, plan, key, false, later);
    const line = node("p");
    const display = () => {
      line.hidden = !field.value.trim();
      line.replaceChildren(node("strong", label), " · " + field.value.trim());
    };
    display();
    field.addEventListener("input", display);
    preview.append(line);
  }
  guidance.append(summary, later);
  const box = node("div", "", "hints");
  // Keep the summary text visible while the two optional editors are collapsed.
  box.append(preview, guidance);
  guidance.ontoggle = () => { preview.hidden = guidance.open; };
  flow.append(box);
  const controls = node("div", "", "plan-settings");
  const help = node("p", c.autonomies[plan.autonomy][1], "mode-help");
  help.id = "autonomy-help";
  options(c.mode, "mode", c.modes, plan, "mode", controls);
  const autonomy = options(c.autonomy, "autonomy", c.autonomies, plan, "autonomy", controls, () => {
    help.textContent = c.autonomies[plan.autonomy][1];
  });
  autonomy.setAttribute("aria-describedby", help.id);
  flow.append(controls, help);
  flow.append(button(c.accept + " →", () => {
    if (!fields.every(validate)) return;
    draft.approved = JSON.stringify(plan);
    go("ready");
  }), button(c.choose, () => {
    if (!validate(fields[0])) return;
    draft.description = fields[0].value;
    go("intent");
  }, "minor"));
}
function ready() {
  if (!draft.approved || draft.approved !== JSON.stringify(draft.plan)) return go("review", true);
  let answers;
  try { answers = approvedPlan(draft.plan); } catch { return go("review", true); }
  start(c.ready, "review");
  flow.append(node("p", answers.idea, "lead"));
  const status = node("p");
  status.setAttribute("role", "status");
  const download = button(c.download + " ↓", async () => {
    download.disabled = true;
    try {
      const [{buildKit}, {kitArchive}] = await Promise.all([import("./kit.js"), import("./kit-archive.js")]);
      const kit = buildKit(answers, locale);
      const link = node("a");
      link.download = "byv-kit.zip";
      link.href = URL.createObjectURL(kitArchive(kit.files));
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    } catch { status.textContent = c.retry; }
    finally { download.disabled = false; }
  });
  const selected = answers.quick.mode === "existing" ? c.unpackExisting : c.unpack;
  flow.append(download, node("p", "1. " + selected));
  if (!Object.hasOwn(c.tasks, draft.task)) draft.task = "start";
  draft.notes ||= {};
  const actions = node("div", "", "next-step");
  const note = node("div");
  const preview = node("details", "", "preview");
  const field = node("textarea");
  field.id = "agent-message";
  field.readOnly = true;
  field.rows = 7;
  field.setAttribute("aria-label", c.paste);
  preview.append(node("summary", c.reveal), field);
  function message() {
    field.value = agentMessage(locale, answers, draft.task, draft.notes[draft.task] || "");
    status.textContent = "";
  }
  function next() {
    note.replaceChildren();
    if (draft.task !== "start") {
      const area = input(c.note, "observation", draft.notes, draft.task, false, note);
      area.addEventListener("input", message);
    }
    message();
  }
  options(c.resume, "task", c.tasks, draft, "task", actions, next);
  next();
  const copy = button(c.copy, async () => {
    await copyMessage(field, status, c.copied, c.select);
    if (status.textContent === c.select) {
      preview.open = true;
      field.focus();
      field.select();
    }
  });
  copy.id = "copy-agent";
  actions.append(note, preview);
  const tools = node("a", c.tools, "minor");
  tools.href = localPath("/accounts", locale);
  flow.append(node("p", "2. " + c.paste), actions, copy, status, tools,
    button(c.reset, () => { draft = {}; go("", true); }, "minor"));
}
const screens = {idea: describe, find, pick, intent, review: edit, ready};
function render(focus = true) {
  const step = location.hash.slice(1);
  if (["presets","community","world-heading","invoice-heading","example-heading"].includes(step)) {
    location.replace(localPath("/explore", locale) + location.hash);
    return;
  }
  resume.hidden = !draft.plan;
  resume.href = draft.approved && draft.approved === JSON.stringify(draft.plan) ? "#ready" : "#review";
  entrance.hidden = Object.hasOwn(screens, step);
  flow.hidden = !entrance.hidden;
  flow.replaceChildren();
  if (entrance.hidden) screens[step]();
  if (focus) {
    (entrance.hidden ? flow : entrance).querySelector("h1")?.focus({preventScroll:true});
    window.scrollTo(0,0);
  }
}
window.addEventListener("hashchange", () => render());
render(false);
