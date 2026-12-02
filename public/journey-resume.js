import { startingPoints } from "./presets.js";

const pointerKey = "byv.guide-resume.v1";
const tabPrefix = "byv.tab-plan.v1:";

// A public guide link only carries routing options. Project answers stay in the draft.
export function safeJourneySearch(search) {
  const source = new URLSearchParams(typeof search === "string" ? search : "");
  const query = new URLSearchParams();
  const sample = source.get("sample");
  if (Object.hasOwn(startingPoints, sample)) query.set("sample", sample);
  if (!query.has("sample") || source.has("start")) query.set("start", "1");
  if (sample === "dashboard" && source.get("scope") === "team") query.set("scope", "team");
  const stage = source.get("stage");
  if (["discover", "idea", "prototype"].includes(stage)) query.set("stage", stage);
  if (source.get("route") === "all") query.set("route", "all");
  if (source.get("pilot") === "1") {
    query.set("pilot", "1");
    if (source.get("interview") === "1") query.set("interview", "1");
  }
  const detail = source.get("detail");
  if (detail === "detailed" || detail === "concise") query.set("detail", detail);
  return "?" + query.toString();
}

function hasDraft(snapshot, sample) {
  if (!snapshot?.answers || typeof snapshot.answers !== "object" || Array.isArray(snapshot.answers)) return false;
  if (snapshot.started === true || snapshot.progressed === true ||
      (typeof snapshot.tutorMessage === "string" && snapshot.tutorMessage.trim()) || snapshot.answers.interview?.length) return true;
  const original = sample && (snapshot.initialValues || startingPoints[sample]);
  return Object.entries(snapshot.answers).some(([key, value]) => {
    if (!value || (typeof value === "object" && !Object.keys(value).length)) return false;
    return !original || JSON.stringify(value) !== JSON.stringify(original[key]);
  });
}

export function recordJourneyRoute(tabKey, snapshot, search) {
  if (!tabKey?.startsWith(tabPrefix)) return;
  const route = safeJourneySearch(search);
  if (hasDraft(snapshot, new URLSearchParams(route).get("sample")))
    sessionStorage.setItem(pointerKey, JSON.stringify({ tabKey, search: route }));
}

function read(storage, key) {
  try { return JSON.parse(storage.getItem(key)); } catch { return null; }
}

function legacySearch(key, snapshot) {
  try {
    const [recipe, start, team, stage] = JSON.parse(key.slice(tabPrefix.length));
    if (recipe !== "blank" && !Object.hasOwn(startingPoints, recipe)) return null;
    if (!hasDraft(snapshot, recipe === "blank" ? null : recipe)) return null;
    const query = new URLSearchParams(snapshot.search);
    if (recipe !== "blank") query.set("sample", recipe);
    if (start) query.set("start", "1");
    if (team) query.set("scope", "team");
    if (stage) query.set("stage", stage);
    if (snapshot.answers.interview?.length || snapshot.tutorMessage) query.set("pilot", "1");
    return safeJourneySearch(query.toString());
  } catch { return null; }
}

export function resumeJourneySearch() {
  try {
    const pointer = read(sessionStorage, pointerKey);
    if (pointer?.tabKey?.startsWith(tabPrefix)) {
      const search = safeJourneySearch(pointer.search);
      if (hasDraft(read(sessionStorage, pointer.tabKey), new URLSearchParams(search).get("sample"))) return search;
    }
    // Tabs that predate route recording can still hold a guide or a recipe in progress.
    for (const key of Object.keys(sessionStorage).reverse()) {
      if (!key.startsWith(tabPrefix)) continue;
      const search = legacySearch(key, read(sessionStorage, key));
      if (search) return search;
    }
  } catch { /* Tab storage may be unavailable. */ }
  try {
    const saved = read(localStorage, "byv.field-guide.v1");
    if (hasDraft(saved)) {
      const fallback = saved.answers.interview?.length || saved.tutorMessage ? "?start=1&pilot=1" : "?start=1";
      return safeJourneySearch(saved.search || fallback) + "&resume=saved";
    }
    if (Object.keys(localStorage).some(key => key.startsWith("byv.journey.v1:") && read(localStorage, key)?.version === 1))
      return "?start=1#saved-journeys";
  } catch { /* A visitor can always start or use a private recovery code. */ }
  return null;
}
