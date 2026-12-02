import test from "node:test";
import assert from "node:assert/strict";
import { recordJourneyRoute, resumeJourneySearch, safeJourneySearch } from "../public/journey-resume.js";
import { presets } from "../public/presets.js";

class MemoryStorage {
  getItem(key) { return this[key] ?? null; }
  setItem(key, value) { this[key] = String(value); }
  removeItem(key) { delete this[key]; }
}

test("world entries resume meaningful drafts on their own route and keep private request parameters out of links", () => {
  const session = new MemoryStorage();
  const device = new MemoryStorage();
  const sessionProperty = Object.getOwnPropertyDescriptor(globalThis, "sessionStorage");
  const deviceProperty = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
  Object.defineProperty(globalThis, "sessionStorage", { configurable: true, value: session });
  Object.defineProperty(globalThis, "localStorage", { configurable: true, value: device });
  try {
    const empty = { answers: {}, cursor: "idea" };
    const ideaKey = 'byv.tab-plan.v1:["blank",true,false,"idea"]';
    const idea = { answers: { idea: "A reading list" }, cursor: "workflow" };
    assert.equal(resumeJourneySearch(), null);
    assert.equal(safeJourneySearch("?pilot=1&token=private&detail=detailed"), "?start=1&pilot=1&detail=detailed");
    session.setItem(ideaKey, JSON.stringify(idea));
    recordJourneyRoute(ideaKey, idea, "?start=1&stage=idea");
    const recipeKey = 'byv.tab-plan.v1:["dashboard",true,false]';
    const recipe = { answers: presets.dashboard.answers, initialValues: presets.dashboard.answers };
    session.setItem(recipeKey, JSON.stringify(recipe));
    recordJourneyRoute(recipeKey, recipe, "?sample=dashboard&start=1");
    assert.equal(resumeJourneySearch(), "?start=1&stage=idea");
    session.removeItem(ideaKey);
    const blankKey = 'byv.tab-plan.v1:["blank",true,false]';
    session.setItem(blankKey, JSON.stringify(empty));
    assert.equal(resumeJourneySearch(), null);
    session.setItem(blankKey, JSON.stringify({ ...idea, tutorMessage: "Unsent question" }));
    assert.equal(resumeJourneySearch(), "?start=1&pilot=1");
    session.removeItem(blankKey);
    device.setItem("byv.field-guide.v1", JSON.stringify({ ...idea, search: "?start=1&stage=prototype" }));
    assert.equal(resumeJourneySearch(), "?start=1&stage=prototype&resume=saved");
    device.removeItem("byv.field-guide.v1");
    device.setItem("byv.journey.v1:1.id", JSON.stringify({ version: 1, ...idea }));
    assert.equal(resumeJourneySearch(), "?start=1#saved-journeys");
  } finally {
    if (sessionProperty) Object.defineProperty(globalThis, "sessionStorage", sessionProperty);
    else delete globalThis.sessionStorage;
    if (deviceProperty) Object.defineProperty(globalThis, "localStorage", deviceProperty);
    else delete globalThis.localStorage;
  }
});
