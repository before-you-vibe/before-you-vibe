// The tutor can display advice. The planner exclusively owns answers, cursor and storage.
import { plannerText } from "./planner-copy.js";

const names = { anthropic: "Anthropic", openai: "OpenAI", minimax: "MiniMax" };
let configuration;
let preferred = "";
let accessCode = "";
function availability() {
  configuration ??= fetch("/api/tutor", { cache: "no-store", signal: AbortSignal.timeout(4000) })
    .then(async r => {
      if (!r.ok) throw new Error("unavailable");
      return await r.json();
    }).catch(() => ({ providers: [] }));
  return configuration;
}
export function showTutor(parent, { locale, question, getRecipe }) {
  const t = key => plannerText(locale, key);
  const panel = document.createElement("details");
  panel.className = "tutor-panel";
  const summary = document.createElement("summary");
  summary.textContent = t("AI pilot");
  const box = document.createElement("div");
  const status = document.createElement("p");
  status.setAttribute("role", "status");
  box.append(status);
  panel.append(summary, box);
  parent.append(panel);
  let controller;
  let initialized = false;
  function stop() {
    controller?.abort();
    controller = undefined;
  }
  const fallback = () => t("AI is unavailable. Continue with this question in the standard guide.");
  panel.addEventListener("toggle", async () => {
    if (!panel.open || initialized) return;
    initialized = true;
    status.textContent = t("Checking available providers…");
    const config = await availability();
    if (!panel.isConnected) return;
    const configured = Object.keys(names).filter(key => config.providers?.includes(key));
    if (!configured.length) {
      status.textContent = fallback();
      initialized = false;
      configuration = undefined;
      return;
    }
    function field(title, node) {
      const label = document.createElement("label");
      label.append(t(title), node);
      box.append(label);
    }
    const provider = document.createElement("select");
    provider.append(new Option(t("Choose a provider"), ""));
    for (const id of configured) provider.append(new Option(names[id], id));
    if (configured.includes(preferred)) provider.value = preferred;
    field("AI provider", provider);
    const code = document.createElement("input");
    if (config.requiresCode) {
      code.type = "password";
      code.autocomplete = "off";
      code.maxLength = 256;
      code.value = accessCode;
      code.oninput = () => { accessCode = code.value; };
      field("Pilot access code", code);
    }
    const message = document.createElement("textarea");
    message.rows = 2;
    message.maxLength = 800;
    field("What would you like help with? (optional)", message);
    const disclosure = document.createElement("p");
    disclosure.textContent = t("Send this planner question, the recipe name if selected, and your optional message to the provider you choose.");
    const ask = document.createElement("button");
    ask.type = "button";
    ask.className = "secondary";
    const result = document.createElement("div");
    result.setAttribute("aria-live", "polite");
    function reset() {
      stop();
      preferred = provider.value;
      ask.disabled = !provider.value;
      ask.textContent = provider.value ? t("Ask {provider}").replace("{provider}", names[provider.value]) : t("Ask for guidance");
      status.textContent = "";
      result.replaceChildren();
    }
    let selectedRecipe = getRecipe();
    parent.addEventListener("change", () => {
      if (getRecipe() !== selectedRecipe) {
        selectedRecipe = getRecipe();
        reset();
      }
    });
    provider.onchange = reset;
    message.oninput = reset;
    box.append(disclosure, ask, status, result);
    reset();
    ask.onclick = async () => {
      if (config.requiresCode && !code.value) {
        status.textContent = t("Enter the pilot access code.");
        code.focus();
        return;
      }
      stop();
      const active = new AbortController();
      controller = active;
      ask.disabled = true;
      result.replaceChildren();
      status.textContent = t("Asking your provider… You can keep using the guide.");
      try {
        const response = await fetch("/api/tutor", { method: "POST",
          signal: AbortSignal.any([active.signal, AbortSignal.timeout(15000)]),
          headers: { "content-type": "application/json", ...(config.requiresCode && { "x-byv-pilot": code.value }) },
          body: JSON.stringify({ provider: provider.value, locale, question, recipe: getRecipe(), message: message.value }),
        });
        if (active.signal.aborted || !panel.isConnected) return;
        if (response.status === 401) {
          status.textContent = t("Check the pilot access code. The standard guide is ready.");
          return;
        }
        if (!response.ok) throw new Error("unavailable");
        const data = await response.json();
        if (typeof data.explanation !== "string" || typeof data.check !== "string") throw new Error("invalid");
        if (active.signal.aborted || !panel.isConnected) return;
        status.textContent = "";
        const explanation = document.createElement("p");
        explanation.textContent = data.explanation;
        const check = document.createElement("p");
        const label = document.createElement("strong");
        label.textContent = t("Try this check");
        check.append(label, " · ", data.check);
        result.append(explanation, check);
      } catch {
        if (!active.signal.aborted && panel.isConnected) status.textContent = fallback();
      } finally {
        if (controller === active) {
          controller = undefined;
          ask.disabled = false;
        }
      }
    };
  });
  return stop;
}
