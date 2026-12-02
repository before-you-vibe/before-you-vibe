// Each send is explicit. The guide owns the draft and commits only owner-approved proposals.
import { plannerText, plannerAnswer } from "./planner-copy.js";
import { interviewContext, interviewQuestion } from "./interview.js";
import { skillCopy } from "./locales/kit-skills.js";
import { playbooks } from "./playbooks.js";
import { questions } from "./catalog.js";
import { turnLimit } from "./interview-state.js";

const names = { anthropic: "Anthropic", openai: "OpenAI", minimax: "MiniMax" };
let preferred = "";
let accessCode = "";
let adaptive;
let reopen = false;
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
  adaptive ??= deepLink || Boolean(getAnswers().interview?.length);
  const summary = element("summary", t("AI pilot"));
  panel.append(summary);
  parent.append(panel);
  let controller;
  let loaded = false;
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
  const preview = element("details");
  const payload = element("pre");
  preview.append(element("summary", t("Preview shared context")), payload);
  const transcript = element("div");
  const prompt = element("strong");
  const message = element("textarea");
  message.rows = 3;
  message.maxLength = 800;
  message.value = draft.get();
  const ask = action("Ask for guidance", () => request(false));
  const finish = action("Ask for my skill pack", () => request(true));
  const status = element("p");
  status.setAttribute("role", "status");
  const result = element("div");
  result.setAttribute("aria-live", "polite");
  const selection = () => [...parent.querySelectorAll(".answer-group input:checked")].map(el => el.value).filter(Boolean);
  const unavailable = () => t("AI is unavailable. Continue with this question in the standard guide.");
  function refreshPreview() {
    if (preview.open && adaptive) payload.textContent = JSON.stringify({
      ...interviewContext(getAnswers(), question, locale, message.value), selection: selection(),
    }, null, 2);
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
  function refresh() {
    stop();
    result.replaceChildren();
    status.textContent = "";
    preferred = provider.value;
    disclosure.textContent = t(adaptive ? "Each send shares your current selection, active draft answers and notes, recent interview and approved decisions with this provider." :
      "Send this planner question, the recipe name if selected, and your optional message to the provider you choose.");
    preview.hidden = prompt.hidden = finish.hidden = !adaptive;
    ask.textContent = preferred ? t("Ask {provider}").replace("{provider}", names[preferred]) : t("Ask for guidance");
    ask.disabled = !preferred;
    if (adaptive && (getAnswers().interview?.length || 0) >= turnLimit) {
      ask.disabled = true;
      status.textContent = t("Interview limit reached. Review your kit or continue in the guide.");
    }
    finish.disabled = ask.disabled;
    renderConversation();
    refreshPreview();
  }
  async function request(conclude) {
    if (!codeField.hidden && !code.value) { status.textContent = t("Enter the pilot access code."); code.focus(); return; }
    const snapshot = getAnswers();
    const conclusion = t("Summarize my skill pack and the decisions still open.");
    const userText = conclude ? [message.value.slice(0, 795 - conclusion.length), conclusion].filter(Boolean).join("\n") : message.value;
    const focus = interviewQuestion(snapshot, question, locale);
    const active = new AbortController();
    stop(); controller = active;
    ask.disabled = finish.disabled = true;
    result.replaceChildren();
    status.textContent = t("Asking your provider… You can keep using the guide.");
    try {
      const response = await fetch("/api/tutor", { method: "POST",
        signal: AbortSignal.any([active.signal, AbortSignal.timeout(adaptive ? 27000 : 15000)]),
        headers: { "content-type": "application/json", ...(!codeField.hidden && { "x-byv-pilot": code.value }) },
        body: JSON.stringify({ provider: preferred, locale, question, recipe: getRecipe(), message: userText,
          ...(adaptive && { interview: snapshot, selection: selection() }) }),
      });
      if (active.signal.aborted || !panel.isConnected) return;
      if (response.status === 401) { status.textContent = t("Check the pilot access code. The standard guide is ready."); return; }
      if (!response.ok) throw new Error();
      const data = await response.json();
      if (active.signal.aborted || !panel.isConnected) return;
      if (adaptive) {
        onTurn(focus, userText, data);
        message.value = "";
        draft.set("");
        refresh();
      } else {
        if (typeof data.explanation !== "string" || typeof data.check !== "string") throw new Error();
        status.textContent = "";
        result.append(element("p", data.explanation), element("p", t("Try this check") + " · " + data.check));
      }
    } catch {
      if (!active.signal.aborted && panel.isConnected) status.textContent = unavailable();
    } finally {
      if (controller === active) { controller = undefined; ask.disabled = finish.disabled = false; }
    }
  }
  mode.onchange = () => { adaptive = mode.checked; refresh(); };
  provider.onchange = refresh;
  message.oninput = () => { stop(); ask.disabled = !preferred || (adaptive && getAnswers().interview?.length >= turnLimit);
    finish.disabled = ask.disabled; result.replaceChildren(); status.textContent = ""; draft.set(message.value); refreshPreview(); };
  for (const event of ["input", "change"]) parent.addEventListener(event, e => {
    if (!panel.contains(e.target) && panel.open) refresh();
  });
  panel.addEventListener("toggle", async () => {
    if (!panel.open) { stop(); reopen = false; ask.disabled = !preferred; return; }
    if (loaded && provider.options.length > 1) { refresh(); return; }
    if (loaded && !provider.options.length) return;
    provider.replaceChildren();
    loaded = true;
    panel.append(modeLabel, disclosure, preview, transcript, prompt, field("AI provider", provider), codeField,
      field("What would you like help with? (optional)", message), ask, finish, status, result);
    let config;
    try {
      const r = await fetch("/api/tutor", {cache:"no-store", signal:AbortSignal.timeout(4000)});
      if (!r.ok) throw new Error();
      config = await r.json();
    } catch { config = {providers: []}; }
    if (!panel.isConnected) return;
    provider.append(new Option(t("Choose a provider"), ""));
    for (const id of config.providers || []) if (Object.hasOwn(names, id)) provider.append(new Option(names[id], id));
    if (config.providers?.includes(preferred)) provider.value = preferred;
    codeField.hidden = !config.requiresCode;
    refresh();
    if (!config.providers?.length) status.textContent = unavailable();
  });
  if (reopen || deepLink || (isReview && getAnswers().interview?.length)) panel.open = true;
  return stop;
}
