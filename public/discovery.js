import { discoveryCopy } from "./locales/discovery.js";

export const discoverySteps = ["discover-problem", "discover-context", "discover-cost", "discover-result"];
const options = {
  existing: ["works", "unsure", "insufficient"],
  frequency: ["rare", "repeat"],
  impact: ["small", "material"],
};

export function cleanDiscovery(value) {
  const clean = {};
  for (const key of ["problem", "workaround"]) {
    if (typeof value?.[key] === "string") clean[key] = value[key].slice(0, 8000);
  }
  for (const [key, values] of Object.entries(options)) {
    if (values.includes(value?.[key])) clean[key] = value[key];
  }
  return clean;
}

export function recoverDiscoveryStep(cursor, notes) {
  if (!notes.problem?.trim()) return discoverySteps[0];
  if (cursor === discoverySteps[0]) return cursor;
  if (!notes.workaround?.trim() || !notes.existing) return discoverySteps[1];
  if (cursor === discoverySteps[1]) return cursor;
  return notes.frequency && notes.impact ? cursor : discoverySteps[2];
}

export function discoveryRecommendation(notes) {
  if (notes.existing === "works") return "reuse";
  if (notes.frequency === "rare" && notes.impact === "small") return "pause";
  if (notes.frequency === "repeat" && notes.impact === "material" && notes.existing === "insufficient") return "prototype";
  return "verify";
}

function element(tag, text) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  return node;
}

export function discoverySummary(locale, notes) {
  const copy = discoveryCopy[locale];
  const summary = element("dl");
  summary.className = "discovery-summary";
  summary.append(
    element("dt", copy.resultLabel), element("dd", notes.problem),
    element("dt", copy.workaroundLabel), element("dd", notes.workaround),
  );
  return summary;
}

export function discoveryPage(cursor, locale, notes, persist) {
  const copy = discoveryCopy[locale];
  const form = element("form");
  form.id = "discovery-form";
  const isProblem = cursor === discoverySteps[0];
  const isContext = cursor === discoverySteps[1];
  if (cursor === discoverySteps[3]) {
    const recommendation = discoveryRecommendation(notes);
    const body = element("div");
    body.id = "discovery-result";
    body.dataset.recommendation = recommendation;
    body.append(element("p", copy[recommendation + "Advice"]), discoverySummary(locale, notes));
    return { title: copy[recommendation + "Title"], body, canPlan: recommendation === "prototype" };
  }
  if (isProblem || isContext) {
    const key = isProblem ? "problem" : "workaround";
    const hint = element("p", isProblem ? copy.problemHint : copy.contextHint);
    hint.id = "discovery-hint";
    const input = element("textarea");
    input.id = isProblem ? "own-answer" : "discovery-workaround";
    input.value = notes[key] || "";
    input.required = true;
    input.rows = 3;
    input.maxLength = 8000;
    input.setAttribute("aria-labelledby", "stage-title");
    input.setAttribute("aria-describedby", hint.id);
    input.addEventListener("input", () => {
      notes[key] = input.value;
      persist();
    });
    form.addEventListener("submit", (event) => {
      if (input.value.trim()) return;
      event.preventDefault();
      input.value = "";
      input.reportValidity();
    });
    form.append(hint, input);
  }
  function choices(key) {
    const group = element("fieldset");
    group.append(element("legend", copy[key]));
    for (const value of options[key]) {
      const label = element("label");
      const input = element("input");
      input.type = "radio";
      input.name = key;
      input.value = value;
      input.required = true;
      input.checked = notes[key] === value;
      input.addEventListener("change", () => {
        notes[key] = input.value;
        persist();
      });
      label.append(input, copy[value]);
      group.append(label);
    }
    return group;
  }
  if (isContext) form.append(choices("existing"));
  if (cursor === discoverySteps[2]) form.append(choices("frequency"), choices("impact"));
  const title = isProblem ? copy.problemTitle : isContext ? copy.contextTitle : copy.costTitle;
  return { title, body: form, form };
}
