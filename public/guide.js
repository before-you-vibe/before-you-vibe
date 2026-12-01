import { stages, active, questions } from "./catalog.js";
import { startingPoints as samples, presets } from "./presets.js";
import { rooms, suggestions } from "./shelter.js";
import { buildKit, handoff } from "./kit.js";
import { zip } from "./zip.js";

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
const labels = [...stages, "Review & export"];
const sample = new URLSearchParams(location.search).get("sample");
const isSample = Object.hasOwn(samples, sample);
let answers = isSample ? { ...samples[sample] } : {},
  step = isSample ? stages.length : 0;
let original = buildKit(answers);
if (!isSample) {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (
      saved &&
      typeof saved === "object" &&
      saved.answers &&
      typeof saved.answers === "object"
    ) {
      for (const q of questions.flat())
        if (typeof saved.answers[q.key] === "string")
          answers[q.key] = saved.answers[q.key].slice(0, 8000);
      if (Number.isInteger(saved.step))
        step = Math.min(Math.max(saved.step, 0), stages.length);
      save.checked = true;
      original = buildKit(answers);
    }
  } catch {
    status.textContent =
      "Local saving is unavailable. You can still download your kit.";
  }
}
function persist(confirmReplace = false) {
  if (!save.checked) return;
  try {
    if (
      confirmReplace &&
      localStorage.getItem(key) &&
      !confirm("Replace the saved draft on this device with this example?")
    ) {
      save.checked = false;
      return;
    }
    localStorage.setItem(key, JSON.stringify({ answers, step }));
  } catch {
    save.checked = false;
    alert(
      "This browser could not save the draft. Download your kit to keep a copy.",
    );
  }
}
save.addEventListener("change", () => {
  if (save.checked) {
    persist(isSample);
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
  customFields.clear();
  initialValues = {};
  original = buildKit(answers);
  history.replaceState(null, "", "/guide");
  go(0);
});
function go(i) {
  step = i;
  persist();
  render();
  const h = document.querySelector("#stage-title");
  h.focus();
  h.scrollIntoView({ block: "nearest" });
}
function nav() {
  const menu = document.querySelector("#stage-list");
  menu.replaceChildren();
  labels.forEach((name, i) => {
    const b = button("", () => go(i), "");
    b.className = "map-room map-room-" + i;
    const roomName = el("strong", rooms[i][0]);
    if (step === i) {
      const keeper = el("img");
      keeper.src = "/assets/crew-" + i + ".webp";
      keeper.alt = "";
      keeper.className = "map-keeper";
      b.append(keeper);
    }
    b.append(roomName, el("span", name));
    b.setAttribute("aria-label", rooms[i][0] + " · " + name);
    if (step === i) b.setAttribute("aria-current", "step");
    menu.append(b);
  });
}
function download() {
  const kit = buildKit(answers),
    url = URL.createObjectURL(zip(kit.files)),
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
const customFields = new Set();
function field(q) {
  const box = el("div", undefined, "field"),
    label = el("label", q.title),
    hint = el("span", q.hint, "hint");
  label.htmlFor = "q-" + q.key;
  hint.id = "hint-" + q.key;
  const choices = q.options || suggestions[q.key] || [];
  const select = el("select");
  select.id = label.htmlFor;
  select.setAttribute("aria-describedby", hint.id);
  const empty = el("option", "Choose a suggestion or leave open");
  empty.value = "";
  select.append(empty);
  for (const option of choices) select.append(el("option", option));
  const custom = el("option", "Write my own answer");
  custom.value = "__custom";
  select.append(custom);
  const editor = el("textarea"),
    customLabel = el("label", "Your own answer");
  editor.id = select.id + "-custom";
  customLabel.htmlFor = editor.id;
  editor.rows = 2;
  editor.maxLength = 8000;
  const current = answers[q.key] || "";
  select.value =
    customFields.has(q.key) || (current && !choices.includes(current))
      ? "__custom"
      : current;
  editor.value = current;
  editor.hidden = customLabel.hidden = select.value !== "__custom";
  editor.addEventListener("input", () => {
    answers[q.key] = editor.value;
    persist();
  });
  select.addEventListener("change", () => {
    if (select.value === "__custom") {
      customFields.add(q.key);
      if (q.options) {
        answers[q.key] = "";
        persist();
        render();
        document.getElementById(editor.id)?.focus();
        return;
      }
      editor.hidden = customLabel.hidden = false;
      editor.value = answers[q.key] || "";
      editor.focus();
      return;
    }
    customFields.delete(q.key);
    answers[q.key] = select.value;
    persist();
    render();
    document.getElementById(select.id)?.focus();
  });
  box.append(label, hint, select, customLabel, editor);
  return box;
}
function diff(kit) {
  const changed = kit.rows
    .filter((row) => {
      const prev = original.rows.find((r) => r.id === row.id);
      return (
        !prev ||
        JSON.stringify(prev) !== JSON.stringify(row) ||
        row.keys.some((k) => (initialValues[k] || "") !== (answers[k] || ""))
      );
    })
    .map((r) => "REQ-" + r.id);
  for (const r of original.rows)
    if (!kit.rows.some((n) => n.id === r.id))
      changed.push("REQ-" + r.id + " removed");
  return changed;
}
let initialValues = { ...answers };
function review() {
  const kit = buildKit(answers),
    changed = diff(kit);
  screen.append(
    el(
      "p",
      kit.open.length
        ? kit.open.length + " open questions. You can download a draft now."
        : "All interview questions answered. Review your choices before handing them off.",
    ),
  );
  if (changed.length)
    screen.append(
      el(
        "p",
        "Requirements changed since opening this guide: " + changed.join(", "),
        "hint",
      ),
    );
  const log = el("details");
  log.append(el("summary", "Decision log · edit an answer"));
  stages.forEach((title, i) => {
    const block = el("div");
    block.append(el("h3", title));
    for (const q of active(answers, i)) {
      block.append(el("strong", q.title), el("p", answers[q.key] || "Open"));
    }
    block.append(button("Edit " + title, () => go(i), "small"));
    log.append(block);
  });
  screen.append(log);
  if (kit.open.length) {
    const open = el("details");
    open.append(el("summary", "Open questions"));
    const list = el("ul", undefined, "review-list");
    for (const q of kit.open) list.append(el("li", q.title));
    open.append(list);
    screen.append(open);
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
  screen.append(
    h,
    label,
    select,
    preview,
    button("Download kit (.zip)", download, "primary"),
    el("h3", "Use it with your coding agent"),
    el(
      "p",
      "Unzip the kit in your project. Open that folder in your agent and send this instruction.",
    ),
    el("pre", handoff),
  );
}
function render() {
  nav();
  screen.replaceChildren(
    el(
      "p",
      "Station " + String(step + 1).padStart(2, "0") + " / 06",
      "step-label",
    ),
  );
  const h = el("h2", rooms[step][0] + " · " + labels[step]);
  h.id = "stage-title";
  h.tabIndex = -1;
  screen.append(h);
  const [, person, role, advice, example] = rooms[step];
  const panel = el("div", undefined, "crew-panel");
  const portrait = el("img");
  portrait.src = "/assets/crew-" + step + ".webp";
  portrait.alt = "";
  portrait.width = 92;
  portrait.height = 92;
  const dialogue = el("div");
  dialogue.append(el("strong", person + " · " + role), el("p", advice));
  const extra = el("details");
  extra.append(
    el("summary", "Ask " + person + " for an example"),
    el("p", example),
  );
  dialogue.append(extra);
  const backdrop = el("img");
  backdrop.className = "room-backdrop";
  backdrop.src = "/assets/room-" + step + ".webp";
  backdrop.alt = "";
  panel.append(backdrop, portrait, dialogue);
  screen.append(panel);
  if (step === stages.length) {
    review();
    return;
  }
  if (step === 0) {
    const d = el("details");
    d.append(el("summary", "Start with a worked example"));
    const p = el(
      "p",
      "Explore a fictional brief and edit its decisions. Opens a separate guide.",
    );
    d.append(p);
    for (const [name, { title }] of Object.entries(presets)) {
      const a = el("a", title, "quiet");
      a.href = "/guide?sample=" + name;
      a.target = "_blank";
      a.rel = "noopener";
      d.append(a, " ");
    }
    screen.append(d);
  }
  for (const q of active(answers, step)) screen.append(field(q));
  const actions = el("div", undefined, "toolbar");
  if (step) actions.append(button("Back", () => go(step - 1)));
  actions.append(
    button(
      step === stages.length - 1 ? "Review handoff" : "Continue",
      () => go(step + 1),
      "primary",
    ),
    button("Download draft", download, "small"),
  );
  screen.append(actions);
}
render();
