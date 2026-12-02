// Each send is explicit. The guide owns the draft and commits only owner-approved proposals.
import { plannerText, plannerAnswer } from "./planner-copy.js";
import { interviewQuestion } from "./interview.js";
import { skillCopy } from "./locales/kit-skills.js";
import { playbooks } from "./playbooks.js";
import { questions } from "./catalog.js";
import { turnLimit } from "./interview-state.js";

const names = { anthropic: "Anthropic", openai: "OpenAI", minimax: "MiniMax" };
let preferred = "";
let accessCode = "";
let adaptive = true;
let reopen = false;
let firstVisit = true;
function element(tag, text) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  return node;
}
export function showTutor(parent, { locale, question, getRecipe, getAnswers, onTurn, onApprove, onReview, draft, isReview }) {
  const t = text => plannerText(locale, text);
  const skillTitle = id => skillCopy[id]?.[locale]?.[0] || playbooks[id][0];
  const panel = element("details");
  panel.className = "tutor-panel";
  const deepLink = new URLSearchParams(location.search).get("interview") === "1";
  const summary = element("summary", t("AI interview sponsored by MiniMax"));
  panel.append(summary);
  parent.querySelector("#stage-title").after(panel);
  let controller;
  let loaded = false;
  let loading = false;
  const stop = () => { controller?.abort(); controller = undefined; };
  function field(title, input) {
    const label = element("label", t(title));
    label.append(input);
    return label;
  }
  function action(text, click) {
    const b = element("button", t(text));
    b.type = "button";
    b.className = "secondary";
    b.onclick = click;
    return b;
  }
  const provider = element("select");
  const code = element("input");
  code.type = "password";
  code.autocomplete = "off";
  code.value = accessCode;
  code.oninput = () => { accessCode = code.value; };
  const codeField = field("Pilot access code", code);
  const mode = element("input");
  mode.type = "checkbox";
  mode.checked = adaptive;
  const modeLabel = element("label");
  modeLabel.className = "interview-mode";
  modeLabel.append(mode, t("Personalized interview"));
  const disclosure = element("p");
  const consent = element("input");
  consent.type = "checkbox";
  const consentText = element("span");
  const consentLabel = element("label");
  consentLabel.className = "interview-mode";
  consentLabel.append(consent, consentText);
  const preview = element("details");
  const payload = element("pre");
  preview.append(element("summary", t("Preview the data this request will send to BYV")), payload);
  const transcript = element("div");
  const prompt = element("strong");
  const message = element("textarea");
  message.rows = 3;
  message.maxLength = 800;
  message.value = draft.get();
  const goal = element("select");
  goal.append(new Option(t("Ask for guidance"), "guidance"), new Option(t("Ask for my skill pack"), "summary"));
  const goalField = field("What do you need from this request?", goal);
  const ask = action("Ask for guidance", request);
  const status = element("p");
  status.setAttribute("role", "status");
  const result = element("div");
  result.setAttribute("aria-live", "polite");
  const form = element("div");
  form.hidden = true;
  const standard = action("Continue in the standard guide", () => {
    panel.open = false;
    stop();
    parent.querySelector("#stage-title")?.focus();
  });
  form.append(field("AI provider", provider), codeField, modeLabel, transcript, prompt,
    goalField, field("What would you like help with? (optional)", message), disclosure, preview,
    consentLabel, ask);
  panel.append(element("p", t("The public pilot is by invitation. The standard planner and skill kits are free.")), standard, form, status, result);
  const selection = () => [...parent.querySelectorAll(".answer-group input:checked")].map(el => el.value).filter(Boolean);
  const unavailable = () => t("AI is unavailable. Continue with this question in the standard guide.");
  function requestData() {
    const conclusion = t("Summarize my skill pack and the decisions still open.");
    const userText = adaptive && goal.value === "summary"
      ? [message.value, conclusion].filter(Boolean).join("\n")
      : message.value;
    return { provider: provider.value, locale, question, recipe: getRecipe(), message: userText,
      ...(adaptive && { interview: getAnswers(), selection: selection() }) };
  }
  function refreshPreview() {
    if (!preview.open) return;
    payload.textContent = JSON.stringify(requestData(), null, 2);
  }
  preview.ontoggle = refreshPreview;
  function renderConversation() {
    transcript.replaceChildren();
    if (!adaptive) return;
    const turns = getAnswers().interview || [];
    prompt.textContent = interviewQuestion(getAnswers(), question, locale);
    if (!turns.length) return;
    const history = element("details");
    history.append(element("summary", t("Interview history") + " (" + turns.length + ")"));
    for (const turn of turns) {
      history.append(element("strong", turn.question), element("p", turn.message), element("p", turn.proposal.explanation),
        element("small", t(turn.accepted ? "Confirmed" : "Suggested")));
    }
    transcript.append(history);
    const last = turns.at(-1);
    const p = last.proposal;
    transcript.append(element("p", p.explanation), element("p", t("Try this check") + " · " + p.check));
    if (p.decision) {
      const q = questions.flat().find(q => q.key === p.decision.key);
      transcript.append(element("p", (q ? t(q.title) : t("Project decision")) + " · " + plannerAnswer(locale, p.decision.key, p.decision.value)));
    }
    if (p.skills.length) transcript.append(element("p", t("Recommended skills") + " · " + p.skills.map(skillTitle).join(", ")));
    if (p.replaces) transcript.append(element("p", t("Replaces decision") + " #" + p.replaces));
    if (p.extension?.targetSkill) transcript.append(element("p", t("Project-only skill") + " → " + skillTitle(p.extension.targetSkill)));
    if (p.extension) transcript.append(element("strong", t("Project-only skill") + " · " + p.extension.title), element("p", p.extension.instruction));
    if (!last.accepted && (p.decision || p.skills.length || p.extension || p.complete)) transcript.append(action("Confirm proposal in my kit", () => {
      try { reopen = true; onApprove(); } catch { status.textContent = t("Your choices changed. Ask for an updated proposal."); }
    }));
    else if (last.accepted) transcript.append(element("p", t("Confirmed interview decisions")));
    if (!isReview) transcript.append(action("Review my kit", onReview));
  }
  function updateActions() {
    consent.disabled = !provider.value || Boolean(controller);
    ask.disabled = consent.disabled || !consent.checked || Boolean(adaptive && getAnswers().interview?.length >= turnLimit);
  }
  function refresh() {
    stop();
    consent.checked = false;
    result.replaceChildren();
    status.textContent = "";
    preferred = provider.value;
    disclosure.textContent = t(adaptive ? "BYV receives the active draft to prepare the provider’s context, including your answers, notes, recent interview and approved decisions. Use fictional examples." :
      "Send this planner question, the recipe name if selected, and your optional message to the provider you choose.");
    prompt.hidden = goalField.hidden = !adaptive;
    consentText.textContent = preferred ? t("I agree to share this context with {provider} for this request.").replace("{provider}", names[preferred]) : t("Choose a provider");
    ask.textContent = preferred ? t("Ask {provider}").replace("{provider}", names[preferred]) : t("Ask for guidance");
    updateActions();
    if (adaptive && (getAnswers().interview?.length || 0) >= turnLimit) {
      status.textContent = t("Interview limit reached. Review your kit or continue in the guide.");
    }
    renderConversation();
    refreshPreview();
  }
  async function request() {
    if (controller || !provider.value || !consent.checked || (adaptive && getAnswers().interview?.length >= turnLimit)) return;
    if (!codeField.hidden && !code.value) { status.textContent = t("Enter the pilot access code."); code.focus(); return; }
    const data = requestData();
    if (data.message.length > message.maxLength) {
      status.textContent = t("Shorten your note so the summary request fits the 800-character limit.");
      message.focus();
      return;
    }
    const focus = interviewQuestion(data.interview || getAnswers(), question, locale);
    const active = new AbortController();
    stop(); controller = active;
    consent.checked = false;
    updateActions();
    result.replaceChildren();
    status.textContent = t("Asking your provider… You can keep using the guide.");
    try {
      const response = await fetch("/api/tutor", { method: "POST",
        signal: AbortSignal.any([active.signal, AbortSignal.timeout(adaptive ? 65000 : 35000)]),
        headers: { "content-type": "application/json", ...(!codeField.hidden && { "x-byv-pilot": code.value }) },
        body: JSON.stringify({ ...data, consent: {provider: data.provider, scope: adaptive ? "interview" : "question"} }),
      });
      if (active.signal.aborted || !panel.isConnected) return;
      if (response.status === 401) { status.textContent = t("Check the pilot access code. The standard guide is ready."); return; }
      if (response.status === 429) {
        const {error} = await response.json();
        if (!active.signal.aborted && panel.isConnected) status.textContent = t(error === "limit" ?
          "The pilot has reached its daily limit. You can continue in the standard guide." :
          "The pilot is busy. Try again later or continue in the standard guide.");
        return;
      }
      if (!response.ok) throw new Error();
      const reply = await response.json();
      if (active.signal.aborted || !panel.isConnected) return;
      if (adaptive) {
        onTurn(focus, data.message, reply);
        message.value = "";
        draft.set("");
        refresh();
      } else {
        if (typeof reply.explanation !== "string" || typeof reply.check !== "string") throw new Error();
        status.textContent = "";
        result.append(element("p", reply.explanation), element("p", t("Try this check") + " · " + reply.check));
      }
    } catch {
      if (!active.signal.aborted && panel.isConnected) status.textContent = unavailable();
    } finally {
      if (controller === active) { controller = undefined; updateActions(); }
    }
  }
  mode.onchange = () => { adaptive = mode.checked; refresh(); };
  provider.onchange = refresh;
  goal.onchange = refresh;
  consent.onchange = updateActions;
  message.oninput = () => { stop(); consent.checked = false; updateActions();
    result.replaceChildren(); status.textContent = ""; draft.set(message.value); refreshPreview(); };
  for (const event of ["input", "change"]) parent.addEventListener(event, e => {
    if (!panel.contains(e.target) && panel.open) refresh();
  });
  panel.addEventListener("toggle", async () => {
    if (!panel.open) { stop(); reopen = false; consent.checked = false; updateActions(); return; }
    if (loaded) { refresh(); return; }
    if (loading) return;
    loading = true;
    provider.replaceChildren();
    let config;
    try {
      const r = await fetch("/api/tutor", {cache:"no-store", signal:AbortSignal.timeout(4000)});
      if (!r.ok) throw new Error();
      config = await r.json();
    } catch { config = {providers: []}; }
    loading = false;
    if (!panel.isConnected) return;
    const enabled = Array.isArray(config?.providers) ? config.providers.filter(id => Object.hasOwn(names, id)) : [];
    if (!enabled.length) { status.textContent = unavailable(); return; }
    for (const id of enabled) provider.append(new Option(names[id], id));
    provider.value = enabled.includes(preferred) ? preferred : enabled.includes("minimax") ? "minimax" : enabled[0];
    codeField.hidden = !config.requiresCode;
    loaded = true;
    form.hidden = false;
    refresh();
  });
  if (firstVisit || reopen || (deepLink && adaptive && getAnswers().interview?.length) || (isReview && getAnswers().interview?.length)) panel.open = true;
  firstVisit = false;
  return stop;
}
