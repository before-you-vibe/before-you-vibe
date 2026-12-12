import { guideCounter } from "./usage-client.js";
import { mountJourneys } from "./journeys.js";
import { guideStage, cleanCheck, revisePrototypeCheck, stageOpening, prototypeSheet } from "./guided-stage.js";
import { cleanDiscovery, discoveryPage, discoverySteps, discoverySummary, recoverDiscoveryStep } from "./discovery.js";
import { discoveryCopy } from "./locales/discovery.js";
import { recordJourneyRoute, safeJourneySearch } from "./journey-resume.js";
import { journeyText } from "./locales/journeys.js";
import { addTurn, acceptTurn } from "./interview.js";
import { firstCheck } from "./first-check.js";
import { showTutor, invited } from "./tutor.js";
import { editorAdvice, stackAdvice } from "./build-profile.js";
import { changeDashboardMode, dashboardModes } from "./dashboard.js";
import { decision, signature } from "./decisions.js";
import { explanations, recipeFor } from "./teaching.js";
import { multiState } from "./multiple.js";
import { stages, active } from "./catalog.js";
import "./app-example.js";
import { appExamples, presets, startingPoints as samples } from "./presets.js";
import {
  cleanAnswers,
  visibleAnswers,
  restoreCursor,
  sequence,
  recipeReviewSteps,
  guidance,
  reviewKey,
} from "./planner.js";
import { worlds } from "./worlds.js";
import { documentLocale, localPath } from "./i18n.js";
import { plannerAnswer, plannerText } from "./planner-copy.js";
import { buildKit, localHandoff } from "./kit.js";
import { kitArchive } from "./kit-archive.js";
import { builderCopy } from "./locales/builder-handoff.js";
import { copyMessage } from "./copy-message.js";

const locale = documentLocale();
const t = (text, values) => plannerText(locale, text, values);
const worldId = document.documentElement.dataset.world;
const world = worlds[worldId];

const el = (tag, text, cls) => {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (cls) node.className = cls;
  return node;
};
function button(label, action, cls = "secondary") {
  const b = el("button", label, cls);
  b.type = "button";
  b.addEventListener("click", action);
  return b;
}
const key = "byv.field-guide.v1";
const languageDraftKey = "byv.language-draft.v1";
function takeLanguageDraft() {
  try {
    const draft = JSON.parse(sessionStorage.getItem(languageDraftKey));
    sessionStorage.removeItem(languageDraftKey);
    if (
      draft?.target === location.href &&
      Date.now() - draft.createdAt < 60_000
    ) return draft;
  } catch {}
}
const languageDraft = takeLanguageDraft();
const screen = document.querySelector("#screen"),
  save = document.querySelector("#save"),
  status = document.querySelector("#status");
const params = new URLSearchParams(location.search);
const depth = document.querySelector("#guide-depth");
let storedDepth;
try {
  storedDepth = sessionStorage.getItem("byv.detail");
} catch {}
depth.value =
  (params.get("detail") || storedDepth) === "detailed" ? "detailed" : "concise";
const depthLabel = depth.closest("label");
depth.onchange = () => {
  try {
    sessionStorage.setItem("byv.detail", depth.value);
  } catch {}
  const url = new URL(location.href);
  url.searchParams.set("detail", depth.value);
  history.replaceState(null, "", url);
  updateExplanation();
  const help = document.querySelector(".mobile-guide-help");
  if (help && depth.value === "detailed" && narrowGuide.matches) help.open = true;
};
const worldSwitch = document.querySelector("[data-world-switch]");
if (worldSwitch) worldSwitch.search = location.search;
let sample = params.get("sample");
let externalKey = new URLSearchParams(location.hash.slice(1)).get("review");
const imported = Object.hasOwn(samples, sample) || Boolean(externalKey);
let stage = !imported && params.get("pilot") !== "1" ? guideStage(params.get("stage")) : null;
let answers = Object.hasOwn(samples, sample)
  ? cleanAnswers(samples[sample])
  : {};
let cursor =
  Object.hasOwn(samples, sample) && !params.has("start") ? reviewKey : "idea";
if (stage === "prototype") cursor = "workflow";
if (stage === "discover") cursor = discoverySteps[0];
const teamDemo = sample === "dashboard" && params.get("scope") === "team";
if (teamDemo) {
  answers = changeDashboardMode(answers, dashboardModes[1]);
  cursor = "dashboardMode";
}
// Separate fresh plans, recipe rehearsals and direct review links in this tab.
function tabKey() {
  const url = new URL(location.href);
  const review = new URLSearchParams(url.hash.slice(1)).get("review");
  if (review) return url.searchParams.get("pilot") === "1" && /^[A-Za-z0-9_-]{43}$/.test(review) ? "byv.tab-interview.v1:" + review : null;
  const recipe = url.searchParams.get("sample");
  return "byv.tab-plan.v1:" + JSON.stringify([
    Object.hasOwn(samples, recipe) ? recipe : "blank",
    url.searchParams.has("start") || !Object.hasOwn(samples, recipe),
    recipe === "dashboard" && url.searchParams.get("scope") === "team",
    ...(stage ? [stage] : []),
    ...(params.get("pilot") === "1" ? ["pilot"] : []),
  ]);
}
let tutorMessage = "";
let savedVersion = null;
try { savedVersion = localStorage.getItem(key); } catch {}
let restored = languageDraft;
if (!restored && tabKey()) {
  try { restored = JSON.parse(sessionStorage.getItem(tabKey())); } catch {}
}
const resumeSaved = params.get("resume") === "saved";
const idleTab = restored && !restored.started && !restored.progressed && !restored.tutorMessage &&
  (!Object.keys(restored.answers || {}).length || Object.hasOwn(samples, sample) &&
    JSON.stringify(restored.answers) === JSON.stringify(restored.initialValues));
if (!languageDraft && (!restored || idleTab && (resumeSaved || !imported))) {
  try {
    const saved = JSON.parse(savedVersion);
    const sameRoute = saved?.search ? saved.search === safeJourneySearch(location.search) : !imported && !stage && !params.has("pilot");
    if (sameRoute && saved?.answers && !externalKey) restored = {...saved, save:true};
  } catch {}
}
if (resumeSaved) {
  const url = new URL(location.href);
  url.searchParams.delete("resume");
  params.delete("resume");
  history.replaceState(null, "", url);
  if (worldSwitch) worldSwitch.search = url.search;
}
if (restored?.answers) {
  tutorMessage = restored.tutorMessage || "";
  answers = cleanAnswers(restored.answers);
  if (stage === "discover" && discoverySteps.includes(restored.cursor)) {
    cursor = recoverDiscoveryStep(restored.cursor, cleanDiscovery(restored.discovery));
  } else if (stage !== "discover" || !idleTab) {
    cursor = restoreCursor(restored, answers);
  }
  if (restored.save && savedVersion) {
    try {
      const kept = JSON.parse(savedVersion);
      save.checked = kept.cursor === restored.cursor && (kept.tutorMessage || "") === tutorMessage &&
        (kept.stage || null) === stage && JSON.stringify(kept.check) === JSON.stringify(restored.check) &&
        JSON.stringify(kept.discovery) === JSON.stringify(restored.discovery) &&
        JSON.stringify(kept.answers) === JSON.stringify(restored.answers);
    } catch {}
  }
}
if (stage === "prototype" && cursor !== "success") cursor = "workflow";
let check = cleanCheck(restored?.check);
let discovery = cleanDiscovery(restored?.discovery);
let progressed = restored?.progressed === true;
let started = restored?.started === true || progressed;
let countedStart = restored?.countedStart === true;
let countedFinish = restored?.countedFinish === true;
function progressFlags() { return { started, progressed, countedStart, countedFinish }; }
const count = guideCounter();
function interact(event) {
  progressed = true;
  if (!countedStart) countedStart = count("start");
  count(event);
}
let shortReview = Object.hasOwn(presets, sample) && params.has("start") && params.get("route") !== "all" && !externalKey;
function guideSteps() {
  if (shortReview) return recipeReviewSteps(sample, answers);
  const steps = sequence(answers);
  if (!stage || stage === "prototype") return steps;
  const first = stage === "discover" && !discovery.problem
    ? ["idea", "workflow", "audience", "success"] : ["idea", "audience", "workflow", "success"];
  return [...first.map(key => steps.find(step => step.q.key === key)), ...steps.filter(step => !first.includes(step.q.key))];
}
function fullInterview() {
  shortReview = false;
  const url = new URL(location.href);
  url.searchParams.set("route", "all");
  history.replaceState(null, "", url);
}
if (shortReview && cursor !== reviewKey) {
  const steps = guideSteps();
  if (!restored && steps.length) cursor = steps[0].q.key;
  else if (!steps.some(step => step.q.key === cursor)) fullInterview();
}
let initialValues = restored?.initialValues
  ? cleanAnswers(restored.initialValues)
  : structuredClone(answers);
let originalRows;
let ready = false;
function journeySnapshot() {
  return {version:1, world:worldId, locale, answers, initialValues, cursor, sample, short:shortReview,
    depth:depth.value, pilot:params.get("pilot") === "1", tutorMessage, ...stageSnapshot(), ...progressFlags()};
}
function stageSnapshot() {
  return stage ? {stage, ...(stage === "prototype" && {check}), ...(stage === "discover" && {discovery})} : {};
}
function restoreJourney(s) {
  const hasWork = Object.keys(answers).length || stage === "discover" && discovery.problem?.trim();
  if (!ready || (hasWork && !confirm(journeyText(locale, "Replace the open journey with this copy?")))) return false;
  const target = new URL(localPath("/"+s.world+"/guide", s.locale), location.origin);
  target.searchParams.set("start","1");
  if (s.sample) target.searchParams.set("sample",s.sample);
  if (!s.short) target.searchParams.set("route","all");
  if (s.pilot) target.searchParams.set("pilot","1");
  if (s.stage) target.searchParams.set("stage",s.stage);
  target.searchParams.set("detail",s.depth);
  if (s.world !== worldId || s.locale !== locale) {
    try {
      sessionStorage.setItem(languageDraftKey, JSON.stringify({...s, target:target.href, createdAt:Date.now(), save:false}));
      location.assign(target.href);
      return true;
    } catch {
      // Without tab storage, open the snapshot in the current language and world.
      target.pathname = localPath("/"+worldId+"/guide",locale);
    }
  }
  history.replaceState(null,"",target);
  for (const name of [...params.keys()]) params.delete(name);
  target.searchParams.forEach((value,key) => params.set(key,value));
  if (worldSwitch) worldSwitch.search = target.search;
  externalKey = null;
  stage = s.stage || null;
  check = cleanCheck(s.check);
  discovery = cleanDiscovery(s.discovery);
  sample = s.sample; answers = s.answers; initialValues = s.initialValues;
  shortReview = s.short && Object.hasOwn(presets,sample);
  if (shortReview && s.cursor !== reviewKey && !guideSteps().some(step => step.q.key === s.cursor)) fullInterview();
  depth.value = s.depth; save.checked = false; tutorMessage = s.tutorMessage;
  started = true; progressed = s.progressed; countedStart = s.countedStart; countedFinish = s.countedFinish;
  originalRows = undefined;
  go(s.cursor);
  return true;
}

document.addEventListener("click", (event) => {
  const link = event.target.closest("[data-locale-switch], [data-world-switch]");
  if (
    !link ||
    link.origin !== location.origin ||
    !ready ||
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) return;
  event.preventDefault();
  const target = new URL(link.href);
  target.search = location.search;
  target.hash = location.hash;
  // The next guide page consumes this tab-scoped data immediately.
  try {
    sessionStorage.setItem(languageDraftKey, JSON.stringify({
      target: target.href,
      createdAt: Date.now(),
      answers,
      cursor,
      initialValues, tutorMessage,
      ...stageSnapshot(),
      ...progressFlags(), save: save.checked,
    }));
  } catch {
    if (link.hasAttribute("data-world-switch")) {
      status.textContent = t("Your browser could not move this draft. Your answers are still here.");
      alert(status.textContent);
      return;
    }
    const message = t(
      "Your browser cannot carry this draft to the new language. Download the kit first if you want to keep a copy.",
    );
    if (!confirm(message)) return;
  }
  location.assign(target.href);
});
const draftState = document.querySelector("#draft-state");
let tabAvailable = false;
function showDraftState() {
  const message = save.checked ? "Saved on this device" : tabAvailable ? "Draft kept in this tab" : "Draft in memory only";
  if (draftState.textContent !== t(message)) draftState.textContent = t(message);
}
function rememberTab() {
  const id = tabKey();
  tabAvailable = false;
  if (id) {
    try {
      const snapshot = { answers, cursor, initialValues, tutorMessage, ...stageSnapshot(), ...progressFlags(), save: save.checked };
      sessionStorage.setItem(id, JSON.stringify(snapshot));
      if (!externalKey && location.hash !== "#journeys") recordJourneyRoute(id, snapshot, location.search);
      tabAvailable = true;
    } catch {}
  }
  showDraftState();
}
function persist(confirmReplace = false) {
  if (ready && (progressed || tutorMessage.trim() || Object.keys(visibleAnswers(answers)).length ||
    stage === "discover" && discovery.problem?.trim())) started = true;
  if (!save.checked) {
    rememberTab();
    return;
  }
  try {
    if (
      (confirmReplace ? localStorage.getItem(key) !== null : localStorage.getItem(key) !== savedVersion) &&
      !confirm(t("Replace the saved draft on this device with this plan?"))
    ) {
      save.checked = false;
      rememberTab();
      return;
    }
    const serialized = JSON.stringify({ answers, cursor, initialValues, ...stageSnapshot(), ...progressFlags(),
      ...(!externalKey && {search:safeJourneySearch(location.search)}), ...(tutorMessage && { tutorMessage }) });
    localStorage.setItem(key, serialized);
    savedVersion = serialized;
  } catch {
    save.checked = false;
    alert(journeyText(locale, "Device storage is unavailable. Use a private code instead."));
  }
  rememberTab();
}
save.addEventListener("change", () => {
  if (save.checked) {
    persist(true);
  } else {
    try {
      if (localStorage.getItem(key) === savedVersion) localStorage.removeItem(key);
      savedVersion = null;
    } catch {
      alert(
        t("Browser storage is unavailable. Check your browser settings to clear site data."),
      );
    }
    rememberTab();
  }
});
document.querySelector("#erase").addEventListener("click", () => {
  if (!confirm(t("Erase the current answers and device draft? Copies in My journeys will stay available.")))
    return;
  try {
    if (save.checked && localStorage.getItem(key) === savedVersion) localStorage.removeItem(key);
  } catch {
    alert(
      t("Browser storage is unavailable. Check your browser settings to clear site data."),
    );
  }
  try { if (tabKey()) sessionStorage.removeItem(tabKey()); } catch {}
  location.replace(localPath("/" + worldId + "/start", locale));
});
const dock = document.querySelector("#step-controls");
const controls = dock.querySelector(".dock-inner");
const narrowGuide = matchMedia("(max-width: 720px)");
function placeExplanation() {
  const region = document.querySelector("#explanation");
  if (!region) return;
  const help = document.querySelector(".mobile-guide-help");
  if (narrowGuide.matches) {
    help.append(depthLabel, region);
  } else {
    document.querySelector(".question-meta").append(depthLabel);
    document.querySelector(".guide-companion").append(region);
  }
}
narrowGuide.addEventListener("change", placeExplanation);

function go(next) {
  cursor = next;
  persist();
  render();
  const heading = document.querySelector("#stage-title");
  heading.focus({ preventScroll: true });
  const scroller = document.querySelector(".guide-scroll");
  scroller.scrollTop = 0;
  if (heading.getBoundingClientRect().bottom > scroller.clientHeight)
    heading.scrollIntoView({ block: "start" });
}
function download(reviewed = false) {
  const kit = buildKit(answers, locale),
    url = URL.createObjectURL(kitArchive(kit.files, locale)),
    link = el("a");
  link.href = url;
  link.download = "byv-guided-" + kit.revision + ".zip";
  document.body.append(link);
  link.click();
  link.remove();
  count("export");
  if (reviewed === true && progressed && !countedFinish) { countedFinish = count("finish"); persist(); }
  setTimeout(() => URL.revokeObjectURL(url), 30000);
  status.textContent =
    t("Kit downloaded. Extract it into its own folder and open START_HERE.md.");
  const handoff = document.querySelector("#kit-handoff");
  if (reviewed === true && handoff) {
    handoff.open = true;
    handoff.querySelector("summary").focus();
  }
}
document.querySelector("#draft").addEventListener("click", download);
function field(q, choices) {
  const group = el("fieldset", undefined, "answer-group");
  const category = Boolean(q.options);
  const idea = q.key === "idea";
  const legend = el("legend", t(category ? "Choose the closest option and add any details below" : "Choose an answer or write your own"));
  if (idea) legend.className = "sr";
  group.append(legend);
  const initialAnswer = q.key === "agentPlan" && answers[q.key] === "Cursor / Grok Build"
    ? "Grok Build (formerly Cursor)" : answers[q.key];
  const preset =
    q.key === "idea" &&
    Object.values(presets).find(
      (entry) => entry.answers.idea === initialAnswer,
    );
  const selected = preset
    ? preset.title
    : choices.includes(initialAnswer)
      ? initialAnswer
      : "";
  const ownText = answers.notes?.[q.key] || (!selected ? initialAnswer || "" : "");
  const fieldLabel = pick => idea && !pick ? t("Describe your idea in one sentence") :
    t(category || idea ? "Extra details (optional)" : "Your own answer or extra detail");
  const label = el("label", fieldLabel(selected));
  label.htmlFor = "own-answer";
  const editor = el("textarea");
  editor.id = label.htmlFor;
  editor.rows = 2;
  editor.maxLength = 8000;
  const displayedText = selected ? ownText : plannerAnswer(locale, q.key, ownText);
  editor.value = displayedText;
  const radios = [];
  function storeAnswer() {
    const before = { ...answers };
    if (answers.confirmed) delete answers.confirmed[q.key];
    const pick = radios.find((r) => r.checked)?.value || "";
    const entered = editor.value === displayedText ? ownText : editor.value;
    answers[q.key] =
      preset && pick === preset.title ? initialAnswer : pick || (category ? "" : entered);
    if (q.key === "dashboardMode" && pick) answers = changeDashboardMode(before, pick);
    if (idea) {
      const target = Object.values(presets).find(entry => entry.title === pick);
      const old = Object.values(presets).find(entry => [entry.title, entry.answers.idea].includes(before.idea));
      if (old !== target) {
        for (const k of new Set([...Object.keys(old?.answers || {}), ...Object.keys(target?.answers || {})])) {
          if (k === "idea" || before.notes?.[k] || before.confirmed?.[k]) continue;
          if (before[k] !== undefined && before[k] !== old?.answers[k]) continue;
          if (target?.answers[k] === undefined) delete answers[k];
          else answers[k] = target.answers[k];
        }
      }
      label.textContent = fieldLabel(pick);
    }
    answers.notes ??= {};
    if ((pick || category) && entered.trim()) answers.notes[q.key] = entered;
    else delete answers.notes[q.key];
    persist();
  }
  const custom = el("div", undefined, "custom-answer");
  custom.append(label, editor);
  let options = group;
  if (idea) {
    const examples = el("details", undefined, "idea-examples");
    examples.open = Boolean(selected);
    options = el("div", undefined, "answer-group");
    examples.append(el("summary", t("Choose an example")), options);
    group.append(custom, examples);
  }
  for (const text of category ? choices : [...choices, ""]) {
    const item = el("label", undefined, "answer-option"),
      input = el("input");
    input.type = "radio";
    input.name = "decision";
    input.value = text;
    input.checked = text ? selected === text : !selected && Boolean(ownText);
    input.addEventListener("change", () => {
      storeAnswer();
      if (q.key === "idea") updateExplanation();
      if (!text) editor.focus();
    });
    radios.push(input);
    item.append(input, el("span", plannerAnswer(locale, q.key, text) || t("Use my own answer")));
    const example = q.key === "idea" && Object.entries(presets).find(([, entry]) => entry.title === text);
    if (example) {
      const row = el("div", undefined, "app-type-row");
      const info = el("app-example", t(appExamples[example[0]]));
      info.dataset.title = t(text);
      row.append(item, info);
      options.append(row);
    } else {
      options.append(item);
    }
  }
  editor.addEventListener("input", () => {
    if (!category && !radios.some((r) => r.checked)) radios.at(-1).checked = true;
    storeAnswer();
  });
  if (!idea) group.append(custom);
  return group;
}
function multiField(q, advice) {
  const group = el("fieldset", undefined, "answer-group");
  group.append(el("legend", t("Choose any that apply")));
  const { picked, custom } = multiState(
    answers[q.key],
    answers.notes?.[q.key],
    advice,
  );
  const displayedCustom = plannerAnswer(locale, q.key, custom);
  const boxes = [];
  const editor = el("textarea");
  editor.id = "own-answer";
  editor.rows = 2;
  function commit() {
    if (answers.confirmed) delete answers.confirmed[q.key];
    const values = boxes.filter((box) => box.checked).map((box) => box.value);
    const entered = editor.value === displayedCustom ? custom : editor.value;
    answers[q.key] = values.length ? values.join("\n") : entered;
    answers.notes ??= {};
    if (values.length && entered.trim())
      answers.notes[q.key] = entered;
    else delete answers.notes[q.key];
    persist();
  }
  if (advice.recommended.length) {
    group.append(
      el(
        "p",
        t(advice.reason) + " " + t("Review the marked choices before continuing."),
        "multi-info",
      ),
    );
  }
  for (const choice of advice.choices) {
    const label = el("label", undefined, "answer-option");
    const box = el("input");
    box.type = "checkbox";
    box.value = choice;
    box.checked = picked.includes(choice);
    box.onchange = commit;
    boxes.push(box);
    label.append(box, el("span", plannerAnswer(locale, q.key, choice)));
    if (advice.recommended.includes(choice))
      label.append(el("small", t("Recommended"), "choice-recommendation"));
    group.append(label);
  }
  const actions = el("div", undefined, "multi-actions");
  function select(values) {
    for (const box of boxes) box.checked = values.includes(box.value);
    commit();
    group.dispatchEvent(new Event("change", { bubbles: true }));
  }
  if (advice.selectAll)
    actions.append(button(t("Select all"), () => select(advice.choices), "small"));
  actions.append(button(t("Clear choices"), () => select([]), "small"));
  if (advice.recommended.length)
    actions.append(
      button(t("Use recommended"), () => select(advice.recommended), "small"),
    );
  const label = el("label", t("Your own answer or extra detail"));
  label.htmlFor = editor.id;
  editor.maxLength = 8000;
  editor.value = displayedCustom;
  editor.oninput = commit;
  const extra = el("div", undefined, "custom-answer");
  extra.append(label, editor);
  group.append(actions, extra);
  return { group, commit };
}
function diff(kit) {
  originalRows ??= buildKit(initialValues, locale).rows;
  const changed = kit.rows
    .filter((row) => {
      const prev = originalRows.find((r) => r.id === row.id);
      return (
        !prev ||
        JSON.stringify(prev) !== JSON.stringify(row) ||
        row.keys.some(
          (k) =>
            (initialValues[k] || "") !== (answers[k] || "") ||
            initialValues.notes?.[k] !== answers.notes?.[k] ||
            initialValues.confirmed?.[k] !== answers.confirmed?.[k],
        )
      );
    })
    .map((r) => "REQ-" + r.id);
  for (const r of originalRows)
    if (!kit.rows.some((n) => n.id === r.id))
      changed.push(t("{id} removed", { id: "REQ-" + r.id }));
  return changed;
}
function review(content) {
  const kit = buildKit(answers, locale),
    changed = diff(kit);
  const evidence = el("details");
  evidence.append(el("summary", t("Decisions and files")));
  evidence.append(
    el(
      "p",
      t("{confirmed} confirmed · {suggested} suggested · {open} undecided. You can prototype with fictional data. Review outstanding decisions before inviting real users. Implementation checks still need evidence.", {
        confirmed: kit.confirmed.length,
        suggested: kit.suggested.length,
        open: kit.open.length,
      }),
    ),
  );
  if (changed.length)
    evidence.append(
      el(
        "p",
        t("Requirements changed since opening this guide: {changes}", { changes: changed.join(", ") }),
        "hint",
      ),
    );
  content.append(el("h2", t("Your first build")), el("p", plannerAnswer(locale, "workflow", answers.workflow) || kit.rehearsal[1]));
  content.append(el("h2", t("Try this in the preview")));
  const steps = el("ol");
  for (const step of kit.rehearsal) steps.append(el("li", step));
  content.append(steps, el("h2", t("Use it with your coding agent")));
  const routes = el("div", undefined, "kit-links");
  const connect = el("a", t("Connect your AI"));
  connect.href = localPath("/" + worldId + "/connect", locale);
  connect.target = "_blank";
  connect.rel = "noopener";
  routes.append(button(t("Download kit (.zip)"), () => download(true), "primary"), connect);
  const local = el("details");
  local.id = "kit-handoff";
  local.className = "chat-starter";
  const instructions = el("ol");
  for (const step of builderCopy(locale).steps) instructions.append(el("li", step));
  const field = el("textarea");
  field.readOnly = true;
  field.rows = 5;
  field.value = localHandoff(locale);
  field.setAttribute("aria-label", t("Use it with your coding agent"));
  const copyStatus = el("p");
  copyStatus.setAttribute("role", "status");
  const labels = document.body.dataset;
  local.append(el("summary", t("Use the downloaded kit")), instructions, field,
    button(labels.copy, () => copyMessage(field, copyStatus, labels.copied, labels.select)), copyStatus);
  content.append(routes, local);
  evidence.append(el("p", editorAdvice(answers, locale)), el("p", stackAdvice(answers, locale)));
  const log = el("details");
  log.append(el("summary", t("Decision log · edit an answer")));
  stages.forEach((title, i) => {
    const block = el("div");
    block.append(el("h3", t(title)));
    for (const q of active(answers, i)) {
      block.append(
        el("strong", t(decision(q, answers)) + " · " + t(q.title)),
        el(
          "p",
          [plannerAnswer(locale, q.key, answers[q.key]) || t("Open"), answers.notes?.[q.key]]
            .filter(Boolean)
            .join(" · "),
        ),
        button(t("Edit answer"), () => { if (shortReview) fullInterview(); go(q.key); }, "small"),
      );
    }

    log.append(block);
  });
  evidence.append(log);
  if (kit.open.length) {
    const open = el("details");
    open.append(el("summary", t("Open questions")));
    const list = el("ul", undefined, "review-list");
    for (const q of kit.open) list.append(el("li", t(q.title)));
    open.append(list);
    evidence.append(open);
  }
  const label = el("label", t("Preview a file"));
  label.htmlFor = "preview";
  const select = el("select", undefined, "preview-select");
  select.id = "preview";
  for (const path of [
    "PRODUCT_SPEC.md",
    "VERIFICATION.md",
    ...Object.keys(kit.files).filter(
      (k) => !["PRODUCT_SPEC.md", "VERIFICATION.md"].includes(k),
    ),
  ])
    select.append(el("option", path));
  const preview = el("pre", kit.files[select.value]);
  preview.tabIndex = 0;
  select.onchange = () => {
    preview.textContent = kit.files[select.value];
  };
  const h = el("h3", t("Your handoff files"));
  if (shortReview) evidence.querySelector("summary").after(button(t("Review every question"), () => { fullInterview(); go("idea"); }, "small"));
  evidence.append(h, label, select, preview);
  content.append(evidence);
}
function updateExplanation() {
  const region = document.querySelector("#explanation");
  if (!region) return;
  region.replaceChildren();
  if (depth.value !== "detailed") return;
  const panel = el("aside", undefined, "learning-note");
  panel.append(el("h2", t("Why this matters")));
  if (cursor === reviewKey) {
    panel.append(el("p", t("Open the decision log to see what you confirmed and what still needs an answer. Preview VERIFICATION.md, pick one check and ask your agent to show you the result before inviting real users.")));
  } else {
    const { q, room } = sequence(answers).find((step) => step.q.key === cursor);
    panel.append(el("p", t(explanations[q.key])));
    const lesson = recipeFor(answers);
    if (lesson)
      panel.append(
        el("strong", t(lesson[0])),
        el("p", t(lesson[room === 4 ? 4 : room === 2 ? 2 : 1])),
        el("p", t("Try it: {step}", { step: t(lesson[3]) })),
      );
    const technology = el("details");
    technology.append(el("summary", t("Technology choices and trade-offs")));
    technology.append(el("p", stackAdvice(answers, locale)));
    panel.append(technology);
  }
  region.append(panel);
}
let stopTutor;
function previousIdea() {
  try {
    const ordinary = JSON.parse(sessionStorage.getItem('byv.tab-plan.v1:["blank",true,false]'));
    if (ordinary?.answers?.idea?.trim()) return ordinary.answers.idea;
  } catch {}
  try {
    const saved = JSON.parse(savedVersion);
    if (!saved?.stage && !new URLSearchParams(saved?.search).has("sample")) return saved?.answers?.idea?.trim() || "";
  } catch {}
  return "";
}
function stageSelectorLink() {
  const link = el("a", t("Back"), "dock-back secondary");
  const paramsWithDetail = depth.value === "detailed" ? "&detail=detailed" : "";
  link.href = localPath("/" + worldId + "/start?path=guide" + paramsWithDetail, locale);
  return link;
}

function renderDiscovery() {
  const copy = discoveryCopy[locale];
  const step = discoverySteps.indexOf(cursor);
  const { title, body, form, canPlan } = discoveryPage(cursor, locale, discovery, persist);
  const content = el("div", undefined, "question-content guided-opening discovery");
  const heading = el("h1", title);
  heading.id = "stage-title";
  heading.tabIndex = -1;
  content.append(heading, body);
  screen.append(content);

  if (form) {
    controls.append(step === 0 ? stageSelectorLink() : button(t("Back"), () => go(discoverySteps[step - 1]), "dock-back secondary"));
    const next = el("button", t("Continue"), "dock-next primary");
    next.type = "submit";
    next.setAttribute("form", form.id);
    form.addEventListener("submit", (event) => {
      if (event.defaultPrevented) return;
      event.preventDefault();
      go(discoverySteps[step + 1]);
    });
    controls.append(next);
    return;
  }

  controls.append(button(copy.reconsider, () => go(discoverySteps[0]), "dock-back secondary"));
  if (canPlan) {
    controls.append(button(copy.plan, () => go("idea"), "dock-next primary"));
  } else {
    controls.append(button(copy.plan, () => go("idea"), "secondary"));
    const finish = el("a", copy.finish, "dock-next primary");
    finish.href = localPath("/", locale);
    controls.append(finish);
  }
}

function stagedPage() {
  const isSheet = stage === "prototype" && cursor === "success";
  const answerKey = stage === "prototype" ? "workflow" : "idea";
  const fromDiscovery = stage === "discover" && Boolean(discovery.problem?.trim());
  const update = (key, value) => {
    if (answers[key] === value) return false;
    const archived = stage === "prototype" && revisePrototypeCheck(check, answers, key);
    answers[key] = value;
    if (answers.confirmed) delete answers.confirmed[key];
    persist();
    return archived;
  };
  const page = isSheet
    ? prototypeSheet(locale, answers, check, value => update("success",value), persist)
    : stageOpening(fromDiscovery ? "idea" : stage, locale, answers[answerKey], value => update(answerKey,value),
      fromDiscovery ? discoveryCopy[locale].prototypeAdvice : undefined);
  const content = el("div", undefined, "question-content guided-opening");
  const heading = el("h1", page.title);
  heading.id = "stage-title";
  heading.tabIndex = -1;
  content.append(heading);
  if (fromDiscovery) content.append(discoverySummary(locale, discovery));
  content.append(page.body);
  if (stage === "idea" && !answers.idea) {
    const idea = previousIdea();
    if (idea) {
      const reuse = button(t("Use the idea from my draft"), () => {
        if (!page.input.value.trim()) {
          page.input.value = idea;
          page.input.dispatchEvent(new Event("input"));
        }
        page.input.focus();
      }, "small");
      page.input.addEventListener("input", () => { reuse.hidden = Boolean(page.input.value.trim()); });
      page.body.append(reuse);
    }
  }
  const layout = el("div", undefined, "question-layout");
  const scene = el("aside", undefined, "guide-companion guided-opening-art");
  const art = el("img");
  art.src = "/assets/" + world.roomArt + "-0.webp";
  art.alt = "";
  art.width = 456;
  art.height = 386;
  scene.append(art);
  layout.append(content, scene);
  screen.append(layout);

  const back = isSheet ? button(t("Back"), () => go("workflow"), "dock-back secondary")
    : fromDiscovery ? button(t("Back"), () => go(discoverySteps.at(-1)), "dock-back secondary") : stageSelectorLink();
  if (isSheet) {
    const download = button(t("Download my check"), page.download, "dock-next primary");
    download.id = "download-check";
    controls.append(back, download);
    return;
  }
  const next = button(t("Continue"), () => {
    if (!page.input.value.trim()) { page.input.value = ""; page.input.reportValidity(); return; }
    if (decision({key:answerKey}, answers) !== "Undecided") (answers.confirmed ??= {})[answerKey] = signature(answers, answerKey);
    interact("decision");
    go(stage === "prototype" ? "success" : guideSteps()[1].q.key);
  }, "dock-next primary");
  controls.append(back, next);
}
function render() {
  stopTutor?.();
  screen.replaceChildren();
  controls.replaceChildren();
  dock.hidden = false;
  const isDiscovery = stage === "discover" && discoverySteps.includes(cursor);
  dock.classList.toggle("discovery-dock", isDiscovery);
  if (isDiscovery) {
    renderDiscovery();
    return;
  }
  if (stage && (cursor === "idea" || stage === "prototype")) {
    stagedPage();
    return;
  }
  const path = guideSteps(),
    index = path.findIndex((s) => s.q.key === cursor);
  const isReview = cursor === reviewKey,
    room = isReview ? stages.length : path[index].room;
  const [name, person, role] = world.rooms[room];
  const layout = el("div", undefined, "question-layout"),
    scene = el("aside", undefined, "scene"),
    art = el("img");
  art.src = "/assets/" + world.roomArt + "-" + room + ".webp";
  art.alt = "";
  art.width = 456;
  art.height = 386;
  const caption = el("div", undefined, "scene-caption");
  if (world.portraitArt) {
    const crew = el("img");
    crew.src = "/assets/" + world.portraitArt + "-" + room + ".webp";
    crew.alt = "";
    crew.className = "speaker";
    caption.append(crew);
  }
  caption.append(el("span", person + " · " + t(role)));
  scene.append(art, caption);
  scene.append(el("p", t(world.rooms[room][3]), "crew-advice"));
  const content = el("div", undefined, "question-content");
  const tag = el(
    "p",
    isReview
      ? t("Final step · {name}", { name: t(name) })
      : t("Question {current} of {total} · {name}", { current: index + 1, total: path.length, name: t(name) }),
    "kicker",
  );
  const progress = el("progress");
  progress.max = path.length + 1;
  progress.value = isReview ? path.length + 1 : index + 1;
  progress.setAttribute("aria-label", t("Planner progress"));
  const title = el(
    "h1",
    isReview ? t("Review your plan and download the kit.") : stage === "discover" && !discovery.problem && cursor === "workflow"
      ? t("Which part of that task would you like an app to handle?") : t(path[index].q.title),
  );
  title.id = "stage-title";
  title.tabIndex = -1;
  const explanation = el("div");
  explanation.id = "explanation";
  const meta = el("div", undefined, "question-meta");
  meta.append(tag, depthLabel);
  content.append(meta, progress, title);
  const companion = el("div", undefined, "guide-companion");
  companion.append(scene, explanation);
  const mobileHelp = el("details", undefined, "mobile-guide-help");
  const tipSummary = el("summary", t("Guide notes"));
  const guideIcon = el("img");
  guideIcon.alt = "";
  guideIcon.src = world.portraitArt ? "/assets/" + world.portraitArt + "-" + room + ".webp" : art.src;
  tipSummary.prepend(guideIcon);
  mobileHelp.append(tipSummary, el("p", t(world.rooms[room][3])));
  content.append(mobileHelp);
  if (shortReview && !isReview) {
    const tools = el("div", undefined, "quick-review");
    tools.append(el("strong", t(presets[sample].title)));
    const preview = el("details");
    preview.append(el("summary", t("Key decisions")));
    const choices = el("ul");
    for (const { q } of path) choices.append(el("li", t(q.title)));
    preview.append(choices);
    tools.append(preview, button(t("Review every question"), () => { fullInterview(); go("idea"); }, "small"));
    content.append(tools);
  }
  layout.append(content, companion);
  screen.append(layout);
  placeExplanation();
  updateExplanation();
  const back = button(t("Back"), () => {
    const live = guideSteps();
    const previous = isReview ? live.at(-1) : live[live.findIndex(step => step.q.key === cursor) - 1];
    if (previous) go(previous.q.key);
  }, "dock-back secondary");
  back.disabled = !isReview && index === 0;
  controls.append(back);
  if (params.get("pilot") === "1" && (invited || ["localhost", "127.0.0.1"].includes(location.hostname))) {
    const getRecipe = () => Object.keys(presets).find(key =>
      [presets[key].title, presets[key].answers.idea].includes(answers.idea));
    stopTutor = showTutor(content, { locale, question: isReview ? "idea" : path[index].q.key, isReview, getRecipe,
      getAnswers: () => visibleAnswers(answers),
      draft: {get: () => tutorMessage, set: text => { tutorMessage = text; persist(); }},
      onTurn(asked, message, proposal, provider) { answers = addTurn(answers, asked, message, proposal, provider); interact("turn"); persist(); },
      onApprove() {
        answers = acceptTurn(answers); interact("decision");
        if (cursor !== reviewKey && !guideSteps().some(step => step.q.key === cursor)) cursor = reviewKey;
        persist(); render();
      },
      onReview: () => go(reviewKey),
    });
  }
  if (isReview) {
    review(content);
    controls.append(button(t("Download kit (.zip)"), () => download(true), "dock-next primary"));
    return;
  }
  const q = path[index].q,
    advice = guidance(q, answers, locale);
  const multi = advice.mode === "multiple" ? multiField(q, advice) : null;
  content.append(el("p", t(advice.tip), "question-tip"));
  mobileHelp.insertBefore(el("p", t(advice.tip)), tipSummary.nextSibling);

  const answerField = multi ? multi.group : field(q, advice.choices);
  if (q.key === "idea") (content.querySelector(".tutor-panel") || title).after(answerField);
  else content.append(answerField);
  if (["dashboardMode", "storage", "store", "runtime"].includes(q.key)) {
    const compare = el("a", t("Compare free developer tools"));
    compare.href = localPath("/accounts?world=" + worldId + (q.key === "runtime" ? "#hosting" : "#database"), locale);
    compare.target = "_blank";
    compare.rel = "noopener";
    content.append(compare);
  }
  if (q.key === "dashboardMode") {
    const outcome = el("p", undefined, "learning-note");
    outcome.setAttribute("aria-live", "polite");
    const update = () => { outcome.textContent = [stackAdvice(answers, locale), firstCheck(recipeFor(answers), answers, locale)[2]].join(" "); };
    update();
    content.addEventListener("change", update);
    content.append(outcome);
  }
  if (q.key === "remove" && recipeFor(answers)?.[0] === presets.portal.title) {
    const trial = el("a", t("See the client portal trial"));
    trial.href = localPath("/trust#checks", locale);
    trial.target = "_blank";
    trial.rel = "noopener";
    content.append(trial);
  }
  const current = el(
    "p",
    t("Decision: {status}", { status: t(decision(q, answers)) }),
    "decision-status",
  );
  current.setAttribute("role", "status");
  current.tabIndex = -1;
  controls.append(current);
  if (["editor", "agentPlan"].includes(q.key)) {
    const route = el("p", editorAdvice(answers, locale), "learning-note");
    route.setAttribute("aria-live", "polite");
    content.append(route);
    for (const event of ["input", "change"]) content.addEventListener(event, () => { route.textContent = editorAdvice(answers, locale); });
  }
  content.addEventListener("input", () =>
    queueMicrotask(() => {
      current.textContent = t("Decision: {status}", { status: t(decision(q, answers)) });
    }),
  );
  content.addEventListener("change", () =>
    queueMicrotask(() => {
      current.textContent = t("Decision: {status}", { status: t(decision(q, answers)) });
    }),
  );
  const decisions = el("div", undefined, "dock-decisions");
  function advance() {
    interact("decision");
    const live = guideSteps();
    const position = live.findIndex(step => step.q.key === cursor);
    go(live[position + 1]?.q.key || reviewKey);
  }
  decisions.append(button(t("I don’t know yet"), () => {
    answers[q.key] = "";
    if (answers.confirmed) delete answers.confirmed[q.key];
    advance();
  }, "dock-skip"));
  const next = button(t("Confirm and continue"), () => {
    if (!Object.hasOwn(answers, q.key)) multi?.commit();
    if (decision(q, answers) === "Undecided") {
      current.textContent = t(q.options ? "Choose a category or leave this open." : "Add an answer or leave this open.");
      current.focus();
      return;
    }
    (answers.confirmed ??= {})[q.key] = signature(answers, q.key);
    advance();
  }, "dock-next primary");
  controls.append(decisions, next);
}

const channel =
  typeof BroadcastChannel === "function"
    ? new BroadcastChannel("byv.share.v1")
    : null;
if (channel)
  channel.onmessage = (event) => {
    if (
      event.data?.type === "request" &&
      typeof event.data.nonce === "string"
    ) {
      channel.postMessage({
        type: "snapshot",
        nonce: event.data.nonce,
        cursor,
        answers: visibleAnswers(answers),
      });
    }
  };
async function start() {
  if (externalKey && !restored?.answers) {
    try {
      const response = await fetch("/api/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: externalKey, locale }),
      });
      if (!response.ok) throw new Error();
      answers = cleanAnswers((await response.json()).answers);
      cursor = reviewKey;
      initialValues = structuredClone(answers);
      originalRows = undefined;
    } catch {
      screen.textContent =
        t("This review link has expired. Ask your connected AI to open a fresh plan review.");
      document.querySelectorAll(".draft-tools").forEach(panel => { panel.hidden = true; });
      return;
    }
  }
  render();
  rememberTab();
  ready = true;
  mountJourneys(journeySnapshot, restoreJourney);
}
start();
