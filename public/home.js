import { documentLocale, localPath } from "./i18n.js";
import { homeCopy } from "./locales/home.js";
import { interests, matchIdea, proposal, approvedPlan } from "./project-plan.js";
import { isUncertain } from "./decisions.js";
import { copyMessage } from "./copy-message.js";

const locale = documentLocale();
const c = homeCopy[locale];
const entrance = document.querySelector("#entrance");
const flow = document.querySelector("#flow");
const storage = "byv.first-plan.v1";
let draft = {};
try { draft = JSON.parse(sessionStorage.getItem(storage)) || {}; } catch {}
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
}
function input(label, id, container, key) {
  const group = node("label", label);
  const field = node("textarea");
  field.id = id;
  field.rows = id === "description" ? 4 : 2;
  field.maxLength = 800;
  field.required = true;
  field.value = container[key] || "";
  field.oninput = () => {
    field.setCustomValidity("");
    container[key] = field.value;
    persist();
  };
  group.append(field);
  flow.append(group);
  return field;
}
function validate(field) {
  field.setCustomValidity(!field.value.trim() || isUncertain(field.value) ? c.invalid : "");
  return field.reportValidity();
}
function review(key, from) {
  draft.from = from;
  draft.plan = proposal(locale, key, from === "pick" ? "" : draft.description);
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
    choice(title, summary, () => review(key, "pick"), key);
  }
  flow.append(button(c.other, () => go("find"), "minor"));
}
function intent() {
  if (!draft.description?.trim()) return go("idea", true);
  start(c.intent, "idea");
  flow.append(node("p", draft.description, "lead"));
  for (const key of ["save", "search", "booking", "tasks", "portfolio", "demo"]) {
    choice(key === "demo" ? c.unsure : c.examples[key][0], "", () => review(key, "intent"), key);
  }
}
function edit() {
  if (!draft.plan || !["pick","idea","intent"].includes(draft.from)) return go("idea", true);
  start(c.review, draft.from);
  flow.append(node("p", c.edit, "lead"));
  const fields = ["idea", "workflow", "success"].map((key, i) =>
    input([c.project, c.action, c.result][i], key, draft.plan, key));
  flow.append(button(c.accept + " →", () => {
    if (fields.every(validate)) go("ready");
  }), button(c.choose, () => {
    if (!validate(fields[0])) return;
    draft.description = fields[0].value;
    go("intent");
  }, "minor"));
}
function ready() {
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
  const label = node("label", "2. " + c.paste);
  const field = node("textarea");
  field.id = "agent-message";
  field.readOnly = true;
  field.rows = 4;
  field.value = c.message;
  label.append(field);
  const copy = button(c.copy, () => copyMessage(field, status, c.copied, c.select));
  const tools = node("a", c.tools, "minor");
  tools.href = localPath("/accounts", locale);
  flow.append(download, node("p", "1. " + c.unpack), label, copy, status, tools,
    button(c.reset, () => { draft = {}; go("", true); }, "minor"));
}
const screens = {idea: describe, find, pick, intent, review: edit, ready};
function render(focus = true) {
  const step = location.hash.slice(1);
  if (["presets","community","world-heading","invoice-heading","example-heading"].includes(step)) {
    location.replace(localPath("/explore", locale) + location.hash);
    return;
  }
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
