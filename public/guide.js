import { editorAdvice, stackAdvice } from "./build-profile.js";
import { changeDashboardMode } from "./dashboard.js";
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
  guidance,
  reviewKey,
} from "./planner.js";
import { worlds } from "./worlds.js";
const worldId = document.documentElement.dataset.world;
const world = worlds[worldId];
import { buildKit, handoff } from "./kit.js";
import { kitArchive } from "./kit-archive.js";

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
};
const sample = params.get("sample");
const externalKey = new URLSearchParams(location.hash.slice(1)).get("review");
const imported = Object.hasOwn(samples, sample) || Boolean(externalKey);
let answers = Object.hasOwn(samples, sample)
  ? cleanAnswers(samples[sample])
  : {};
let cursor =
  Object.hasOwn(samples, sample) && !params.has("start") ? reviewKey : "idea";
if (!imported) {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (saved?.answers) {
      answers = cleanAnswers(saved.answers);
      cursor = restoreCursor(saved, answers);
      save.checked = true;
    }
  } catch {
    status.textContent =
      "Device storage is unavailable. You can still download your kit.";
  }
}
let original = buildKit(answers);
function persist(confirmReplace = false) {
  if (!save.checked) return;
  try {
    if (
      confirmReplace &&
      localStorage.getItem(key) &&
      !confirm("Replace the saved draft on this device with this plan?")
    ) {
      save.checked = false;
      return;
    }
    localStorage.setItem(key, JSON.stringify({ answers, cursor }));
  } catch {
    save.checked = false;
    alert(
      "This browser could not save the draft. Download your kit to keep a copy.",
    );
  }
}
save.addEventListener("change", () => {
  if (save.checked) {
    persist(imported);
  } else {
    try {
      localStorage.removeItem(key);
    } catch {
      alert(
        "Browser storage is unavailable. Check your browser settings to clear site data.",
      );
    }
  }
});
document.querySelector("#erase").addEventListener("click", () => {
  if (!confirm("Erase the current answers and any saved draft on this device?"))
    return;
  try {
    localStorage.removeItem(key);
  } catch {
    alert(
      "Browser storage is unavailable. Check your browser settings to clear site data.",
    );
  }
  save.checked = false;
  answers = {};

  initialValues = {};
  original = buildKit(answers);
  history.replaceState(null, "", "/" + worldId + "/guide?start=1");
  go("idea");
});
const dock = document.querySelector("#step-controls");
const controls = dock.querySelector(".dock-inner");
const narrowGuide = matchMedia("(max-width: 720px)");
function placeExplanation() {
  const region = document.querySelector("#explanation");
  if (!region) return;
  if (narrowGuide.matches) document.querySelector("#stage-title").after(region);
  else document.querySelector(".guide-companion").append(region);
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
function download() {
  const kit = buildKit(answers),
    url = URL.createObjectURL(kitArchive(kit.files)),
    link = el("a");
  link.href = url;
  link.download = "byv-guided-" + kit.revision + ".zip";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
  status.textContent =
    "Kit downloaded. Unzip it in your project folder and use the starting instruction.";
}
document.querySelector("#draft").addEventListener("click", download);
function field(q, choices) {
  const group = el("fieldset", undefined, "answer-group");
  group.append(el("legend", "Choose an answer or write your own"));
  const initialAnswer = answers[q.key];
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
  const ownText = selected
    ? answers.notes?.[q.key] || ""
    : answers[q.key] || "";
  const label = el("label", "Your own answer or extra detail");
  label.htmlFor = "own-answer";
  const editor = el("textarea");
  editor.id = label.htmlFor;
  editor.rows = 2;
  editor.maxLength = 8000;
  editor.value = ownText;
  const radios = [];
  function storeAnswer() {
    const before = { ...answers };
    if (answers.confirmed) delete answers.confirmed[q.key];
    const pick = radios.find((r) => r.checked)?.value || "";
    answers[q.key] =
      preset && pick === preset.title ? initialAnswer : pick || editor.value;
    if (q.key === "dashboardMode" && pick) answers = changeDashboardMode(before, pick);
    if (q.key === "idea" && pick && pick !== selected) {
      const target = Object.values(presets).find(entry => entry.title === pick);
      const old = Object.values(presets).find(entry => [entry.title, entry.answers.idea].includes(before.idea));
      if (target) {
        for (const k of new Set([...Object.keys(old?.answers || {}), ...Object.keys(target.answers)])) {
          if (k === "idea" || before.notes?.[k] || before.confirmed?.[k]) continue;
          if (before[k] !== undefined && before[k] !== old?.answers[k]) continue;
          if (target.answers[k] === undefined) delete answers[k];
          else answers[k] = target.answers[k];
        }
      }
    }
    answers.notes ??= {};
    if (pick && editor.value.trim()) answers.notes[q.key] = editor.value;
    else delete answers.notes[q.key];
    persist();
  }
  for (const text of [...choices, ""]) {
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
    item.append(input, el("span", text || "Use my own answer"));
    const example = q.key === "idea" && Object.entries(presets).find(([, entry]) => entry.title === text);
    if (example) {
      const row = el("div", undefined, "app-type-row");
      const info = el("app-example", appExamples[example[0]]);
      info.dataset.title = text;
      row.append(item, info);
      group.append(row);
    } else {
      group.append(item);
    }
  }
  editor.addEventListener("input", () => {
    if (!radios.some((r) => r.checked)) radios.at(-1).checked = true;
    storeAnswer();
  });
  const custom = el("div", undefined, "custom-answer");
  custom.append(label, editor);
  group.append(custom);
  return group;
}
function multiField(q, advice) {
  const group = el("fieldset", undefined, "answer-group");
  group.append(el("legend", "Choose any that apply"));
  const { picked, custom } = multiState(
    answers[q.key],
    answers.notes?.[q.key],
    advice,
  );
  const boxes = [];
  const editor = el("textarea");
  editor.id = "own-answer";
  editor.rows = 2;
  function commit() {
    if (answers.confirmed) delete answers.confirmed[q.key];
    const values = boxes.filter((box) => box.checked).map((box) => box.value);
    answers[q.key] = values.length ? values.join("\n") : editor.value;
    answers.notes ??= {};
    if (values.length && editor.value.trim())
      answers.notes[q.key] = editor.value;
    else delete answers.notes[q.key];
    persist();
  }
  if (advice.recommended.length) {
    group.append(
      el(
        "p",
        advice.reason + " Review the marked choices before continuing.",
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
    label.append(box, el("span", choice));
    if (advice.recommended.includes(choice))
      label.append(el("small", "Recommended", "choice-recommendation"));
    group.append(label);
  }
  const actions = el("div", undefined, "multi-actions");
  function select(values) {
    for (const box of boxes) box.checked = values.includes(box.value);
    commit();
    group.dispatchEvent(new Event("change", { bubbles: true }));
  }
  if (advice.selectAll)
    actions.append(button("Select all", () => select(advice.choices), "small"));
  actions.append(button("Clear choices", () => select([]), "small"));
  if (advice.recommended.length)
    actions.append(
      button("Use recommended", () => select(advice.recommended), "small"),
    );
  const label = el("label", "Your own answer or extra detail");
  label.htmlFor = editor.id;
  editor.maxLength = 8000;
  editor.value = custom;
  editor.oninput = commit;
  const extra = el("div", undefined, "custom-answer");
  extra.append(label, editor);
  group.append(actions, extra);
  return { group, commit };
}
function diff(kit) {
  const changed = kit.rows
    .filter((row) => {
      const prev = original.rows.find((r) => r.id === row.id);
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
  for (const r of original.rows)
    if (!kit.rows.some((n) => n.id === r.id))
      changed.push("REQ-" + r.id + " removed");
  return changed;
}
let initialValues = structuredClone(answers);
function review(content) {
  const kit = buildKit(answers),
    changed = diff(kit);
  content.append(
    el(
      "p",
      kit.confirmed.length +
        " confirmed · " +
        kit.suggested.length +
        " suggested · " +
        kit.open.length +
        " undecided. You can prototype with fictional data. Review outstanding decisions before inviting real users. Implementation checks still need evidence.",
    ),
  );
  if (changed.length)
    content.append(
      el(
        "p",
        "Requirements changed since opening this guide: " + changed.join(", "),
        "hint",
      ),
    );
  content.append(el("h2", "Your first build"), el("p", editorAdvice(answers)), el("p", stackAdvice(answers)), el("h3", "Try this in the preview"));
  const steps = el("ol");
  for (const step of kit.rehearsal) steps.append(el("li", step));
  content.append(steps);
  const log = el("details");
  log.append(el("summary", "Decision log · edit an answer"));
  stages.forEach((title, i) => {
    const block = el("div");
    block.append(el("h3", title));
    for (const q of active(answers, i)) {
      block.append(
        el("strong", decision(q, answers) + " · " + q.title),
        el(
          "p",
          [answers[q.key] || "Open", answers.notes?.[q.key]]
            .filter(Boolean)
            .join(" · "),
        ),
        button("Edit answer", () => go(q.key), "small"),
      );
    }

    log.append(block);
  });
  content.append(log);
  if (kit.open.length) {
    const open = el("details");
    open.append(el("summary", "Open questions"));
    const list = el("ul", undefined, "review-list");
    for (const q of kit.open) list.append(el("li", q.title));
    open.append(list);
    content.append(open);
  }
  const label = el("label", "Preview a file");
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
  const h = el("h3", "Your handoff files");
  content.append(
    h,
    label,
    select,
    preview,
    el("h3", "Use it with your coding agent"),
    el(
      "p",
      "Unzip the kit in your project. Open that folder in your agent and send this instruction.",
    ),
    el("pre", handoff),
  );
}
function updateExplanation() {
  const region = document.querySelector("#explanation");
  if (!region) return;
  region.replaceChildren();
  if (depth.value !== "detailed") return;
  const panel = el("aside", undefined, "learning-note");
  panel.append(el("h2", "Why this matters"));
  if (cursor === reviewKey) {
    panel.append(el("p", "Open the decision log to see what you confirmed and what still needs an answer. Preview VERIFICATION.md, pick one check and ask your agent to show you the result before inviting real users."));
  } else {
    const { q, room } = sequence(answers).find((step) => step.q.key === cursor);
    panel.append(el("p", explanations[q.key]));
    const lesson = recipeFor(answers);
    if (lesson)
      panel.append(
        el("strong", lesson[0]),
        el("p", lesson[room === 4 ? 4 : room === 2 ? 2 : 1]),
        el("p", "Try it: " + lesson[3]),
      );
    const technology = el("details");
    technology.append(el("summary", "Technology choices and trade-offs"));
    technology.append(el("p", stackAdvice(answers)));
    panel.append(technology);
  }
  region.append(panel);
}
function render() {
  const path = sequence(answers),
    index = path.findIndex((s) => s.q.key === cursor);
  const isReview = cursor === reviewKey,
    room = isReview ? stages.length : path[index].room;
  const [name, person, role] = world.rooms[room];
  screen.replaceChildren();
  controls.replaceChildren();
  dock.hidden = false;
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
  caption.append(el("span", person + " · " + role));
  scene.append(art, caption);
  scene.append(el("p", world.rooms[room][3], "crew-advice"));
  const content = el("div", undefined, "question-content");
  const tag = el(
    "p",
    isReview
      ? "Final step · " + name
      : "Question " + (index + 1) + " of " + path.length + " · " + name,
    "kicker",
  );
  const progress = el("progress");
  progress.max = path.length + 1;
  progress.value = isReview ? path.length + 1 : index + 1;
  progress.setAttribute("aria-label", "Planner progress");
  const title = el(
    "h1",
    isReview ? "Review your plan and download the kit." : path[index].q.title,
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
  layout.append(content, companion);
  screen.append(layout);
  placeExplanation();
  updateExplanation();
  const back = button("Back", () => {
    const live = sequence(answers);
    const previous = isReview ? live.at(-1) : live[live.findIndex(step => step.q.key === cursor) - 1];
    if (previous) go(previous.q.key);
  }, "dock-back secondary");
  back.disabled = !isReview && index === 0;
  controls.append(back);
  if (isReview) {
    review(content);
    controls.append(button("Download kit (.zip)", download, "dock-next primary"));
    return;
  }
  const q = path[index].q,
    advice = guidance(q, answers);
  const multi = advice.mode === "multiple" ? multiField(q, advice) : null;
  content.append(
    el("p", advice.tip, "question-tip"),
    multi ? multi.group : field(q, advice.choices),
  );
  const current = el(
    "p",
    "Decision: " + decision(q, answers),
    "decision-status",
  );
  current.setAttribute("role", "status");
  current.tabIndex = -1;
  controls.append(current);
  if (["editor", "agentPlan"].includes(q.key)) {
    const route = el("p", editorAdvice(answers), "learning-note");
    route.setAttribute("aria-live", "polite");
    content.append(route);
    for (const event of ["input", "change"]) content.addEventListener(event, () => { route.textContent = editorAdvice(answers); });
  }
  content.addEventListener("input", () =>
    queueMicrotask(() => {
      current.textContent = "Decision: " + decision(q, answers);
    }),
  );
  content.addEventListener("change", () =>
    queueMicrotask(() => {
      current.textContent = "Decision: " + decision(q, answers);
    }),
  );
  const decisions = el("div", undefined, "dock-decisions");
  decisions.append(
    button("Confirm my choice", () => {
      if (!Object.hasOwn(answers, q.key)) multi?.commit();
      if (decision(q, answers) === "Undecided") {
        current.textContent = "Choose an answer first";
        const firstInput = content.querySelector(".answer-option input");
        firstInput?.focus();
        return;
      }
      (answers.confirmed ??= {})[q.key] = signature(answers, q.key);
      persist();
      current.textContent = "Decision: Confirmed";
    }),
  );
  function advance() {
    const live = sequence(answers);
    const position = live.findIndex(step => step.q.key === cursor);
    go(live[position + 1]?.q.key || reviewKey);
  }
  decisions.append(button("Leave undecided", () => {
    answers[q.key] = "";
    if (answers.notes) delete answers.notes[q.key];
    if (answers.confirmed) delete answers.confirmed[q.key];
    advance();
  }, "dock-skip"));
  controls.append(
    decisions,
    button(index === path.length - 1 ? "Review handoff" : "Continue", () => {
      if (!Object.hasOwn(answers, q.key)) multi?.commit();
      advance();
    }, "dock-next primary"),
  );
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
  if (externalKey) {
    try {
      const response = await fetch("/api/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: externalKey }),
      });
      if (!response.ok) throw new Error();
      answers = cleanAnswers((await response.json()).answers);
      cursor = reviewKey;
      initialValues = structuredClone(answers);
      original = buildKit(answers);
    } catch {
      screen.textContent =
        "This review link has expired. Ask your connected AI to open a fresh plan review.";
      document.querySelector(".draft-tools").hidden = true;
      return;
    }
  }
  render();
}
start();
