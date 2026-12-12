import { makeCode, readCode, maxCodeLength } from "./journey-code.js";
import { cleanAnswers, restoreCursor } from "./planner.js";
import { documentLocale, locales } from "./i18n.js";
import { startingPoints } from "./presets.js";
import { journeyText } from "./locales/journeys.js";
import { cleanCheck, guideStage } from "./guided-stage.js";
import { cleanDiscovery, discoverySteps, recoverDiscoveryStep } from "./discovery.js";

const t = key => journeyText(documentLocale(), key);
const prefix = "byv.journey.v1:";
export function checkedSnapshot(s) {
  if (s?.version !== 1 || !s.answers || typeof s.answers !== "object" || Array.isArray(s.answers) ||
      !["bakery","shelter"].includes(s.world) || !Object.hasOwn(locales, s.locale) || typeof s.cursor !== "string")
    throw new Error("Invalid journey");
  const answers = cleanAnswers(s.answers);
  const sample = Object.hasOwn(startingPoints,s.sample) ? s.sample : null;
  const stage = !sample && !s.pilot ? guideStage(s.stage) : null;
  const discovery = stage === "discover" ? cleanDiscovery(s.discovery) : null;
  const cursor = stage === "prototype" ? (s.cursor === "success" ? "success" : "workflow")
    : discovery && discoverySteps.includes(s.cursor) ? recoverDiscoveryStep(s.cursor, discovery) : restoreCursor(s, answers);
  return { version:1, world:s.world, locale:s.locale, answers, cursor,
    initialValues:cleanAnswers(s.initialValues), sample, ...(stage && {stage}), ...(stage === "prototype" && {check:cleanCheck(s.check)}),
    ...(discovery && {discovery}),
    short:s.short === true, depth:s.depth === "detailed" ? "detailed" : "concise", pilot:s.pilot === true,
    tutorMessage:typeof s.tutorMessage === "string" ? s.tutorMessage.slice(0,800) : "",
    progressed:s.progressed === true, countedStart:s.countedStart === true, countedFinish:s.countedFinish === true };
}
export function mountJourneys(snapshot, restore) {
  const panel = document.querySelector("#journeys");
  const find = id => panel.querySelector("#"+id);
  const note = find("journey-status");
  const code = find("private-code");
  const generatedCode = find("backup-code");
  const file = find("journey-file");
  const backups = find("backup-result");
  let last;
  let generation = 0;
  function clearSecrets() {
    generation++;
    last = undefined;
    backups.hidden = true;
    code.value = "";
    generatedCode.value = "";
    file.value = "";
    note.textContent = "";
  }
  const summary = panel.querySelector("summary");
  function closePanel() {
    panel.open = false;
    document.querySelector("#stage-title")?.focus({preventScroll:true});
  }
  find("back-to-guide").onclick = closePanel;
  panel.addEventListener("toggle", () => {
    if (panel.open) return;
    clearSecrets();
    delete panel.dataset.recover;
    delete panel.dataset.saved;
    summary.textContent = t("My journeys");
    if (["#journeys", "#saved-journeys"].includes(location.hash)) {
      const url = new URL(location.href);
      url.hash = "";
      history.replaceState(null, "", url);
    }
  });
  function list() {
    const items = find("journey-list");
    items.replaceChildren();
    try {
      const keys = Object.keys(localStorage).filter(k => k.startsWith(prefix)).sort().reverse();
      for (const key of keys) {
        const row = document.createElement("li");
        const date = new Date(Number(key.slice(prefix.length).split(".")[0]));
        if (!Number.isFinite(+date)) continue;
        const when = document.createElement("time");
        let title = "";
        try {
          const saved = JSON.parse(localStorage.getItem(key));
          title = (saved?.answers?.idea || saved?.discovery?.problem || "").slice(0,60);
        } catch {}
        when.textContent = [title, date.toLocaleString(documentLocale())].filter(Boolean).join(" · ");
        row.append(when, " ");
        for (const [label, action] of [["Reopen", async () => {
          if (await restore(checkedSnapshot(JSON.parse(localStorage.getItem(key))))) closePanel();
        }],["Delete", () => {
          if (confirm(t("Delete this saved copy?"))) { localStorage.removeItem(key); list(); }
        }]]) {
          const button = document.createElement("button");
          button.type = "button"; button.className = "small"; button.textContent = t(label);
          button.onclick = () => Promise.resolve().then(action).catch(() => { note.textContent = t("This copy could not be opened."); });
          row.append(button);
        }
        items.append(row);
      }
    } catch { /* A portable export still works when browser storage is disabled. */ }
    find("saved-journeys").hidden = items.childElementCount === 0;
  }
  list();
  window.addEventListener("storage", e => { if (!e.key || e.key.startsWith(prefix)) list(); });
  find("save-journey").onclick = () => {
    try {
      localStorage.setItem(prefix + Date.now()+"."+crypto.randomUUID(), JSON.stringify(snapshot()));
      list(); note.textContent = t("Saved on this device.");
    } catch { note.textContent = t("Device storage is unavailable. Use a private code instead."); }
  };
  find("make-backup").onclick = async () => {
    clearSecrets();
    const id = generation;
    try {
      const result = await makeCode(snapshot());
      if (id !== generation) return;
      last = result; backups.hidden = false;
      generatedCode.value = last.code; generatedCode.focus(); generatedCode.select();
      note.textContent = t("Keep this code somewhere private. Anyone with it can open this copy.");
    } catch { note.textContent = t("Could not create the backup in this browser."); }
  };
  find("copy-code").onclick = async () => {
    try { await navigator.clipboard.writeText(generatedCode.value); note.textContent = t("Copied."); }
    catch { generatedCode.focus(); generatedCode.select(); note.textContent = t("Select and copy the text below."); }
  };
  find("backup-file").onclick = () => {
    if (!last) return;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([last.file],{type:"application/octet-stream"}));
    a.download = "before-you-vibe-journey.byv"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    generatedCode.value = last.key; generatedCode.focus(); generatedCode.select();
    note.textContent = t("Keep this key separately. You need both the file and the key to restore.");
  };
  find("restore-form").onsubmit = async event => {
    event.preventDefault();
    const id = ++generation;
    const selected = file.files[0];
    try {
      if (selected && selected.size > maxCodeLength) throw new Error();
      const s = checkedSnapshot(await readCode(code.value, selected ? await selected.text() : undefined));
      if (generation !== id || !panel.open) return;
      if (await restore(s)) closePanel();
    } catch {
      if (generation === id && panel.open) note.textContent = t("Could not restore. Check the entire code, or select the matching file and key.");
    }
  };
  function syncRecoveryLink() {
    if (location.hash === "#journeys") {
      panel.dataset.recover = "";
      summary.textContent = t("Recover my journey");
      panel.open = true;
      code.focus({ preventScroll:true });
      panel.scrollIntoView({ block:"nearest" });
    } else if (location.hash === "#saved-journeys" && find("journey-list").childElementCount) {
      panel.dataset.saved = "";
      panel.open = true;
      find("journey-list").querySelector("button")?.focus();
    } else if (panel.hasAttribute("data-recover") || panel.hasAttribute("data-saved")) {
      closePanel();
    }
  }
  window.addEventListener("hashchange", syncRecoveryLink);
  syncRecoveryLink();
  // The native fragment jump at load can move focus back to the page body.
  if (document.readyState !== "complete" && ["#journeys", "#saved-journeys"].includes(location.hash)) {
    window.addEventListener("load", () => requestAnimationFrame(() => {
      if (!panel.open || ![document.body, panel, find("saved-journeys")].includes(document.activeElement)) return;
      if (location.hash === "#journeys") code.focus({preventScroll:true});
      if (location.hash === "#saved-journeys") find("journey-list").querySelector("button")?.focus();
    }), { once:true });
  }
}
