// Each send is explicit. The guide owns the draft and commits only owner-approved proposals.
import { plannerText, plannerAnswer } from "./planner-copy.js";
import { interviewQuestion } from "./interview.js";
import { skillCopy } from "./locales/kit-skills.js";
import { playbooks } from "./playbooks.js";
import { questions } from "./catalog.js";
import { hasKitProposal, turnLimit } from "./interview-state.js";

const names = { anthropic: "Anthropic", openai: "OpenAI", minimax: "MiniMax" };
let preferred = "";
// The invitation fragment never reaches the HTTP server. Keep it out of saved drafts.
let accessCode = "";
if (typeof location !== "undefined" && new URLSearchParams(location.search).get("pilot") === "1") {
  const invite = new URLSearchParams(location.hash.slice(1)).get("invite");
  if (invite !== null) {
    history.replaceState(null, "", location.pathname + location.search);
    if (/^[A-Za-z0-9_-]{43}$/.test(invite)) accessCode = invite;
    try {
      if (accessCode) sessionStorage.setItem("byv.private-invite", accessCode);
      else sessionStorage.removeItem("byv.private-invite");
    } catch {}
  } else {
    try { accessCode = sessionStorage.getItem("byv.private-invite") || ""; } catch {}
  }
}
export const invited = Boolean(accessCode);
let adaptive = true;
let reopen = false;
let firstVisit = true;
function element(tag, text) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  return node;
}
export function showTutor(parent, { locale, question, getRecipe, getAnswers, onTurn, onApprove, onReview, draft, isReview }) {
  const t = (text, values) => plannerText(locale, text, values);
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
  const providerField = field("AI provider", provider);
  const code = element("input");
  code.type = "password";
  code.autocomplete = "off";
  code.value = invited ? "" : accessCode;
  code.oninput = () => { accessCode = code.value; consent.checked = false; updateActions(); };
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
  const contextInfo = element("p", t("BYV receives the active draft to prepare the provider’s context, including your answers, notes, recent interview and approved decisions. Use fictional examples."));
  const payload = element("pre");
  preview.append(element("summary", t("Preview the data this request will send to BYV")), contextInfo, payload);
  const transcript = element("div");
  transcript.className = "tutor-conversation";
  const prompt = element("h3");
  prompt.id = "tutor-question";
  prompt.tabIndex = -1;
  const message = element("textarea");
  message.id = "tutor-message";
  message.rows = 3;
  message.maxLength = 800;
  message.value = draft.get();
  const messageLabel = element("label");
  messageLabel.htmlFor = message.id;
  const ask = action("Start conversation", request);
  ask.className = "primary";
  const status = element("p");
  status.setAttribute("role", "status");
  const result = element("div");
  result.setAttribute("aria-live", "polite");
  const form = element("div");
  form.hidden = true;
  const chatTitle = element("h2");
  const invite = element("div");
  const settings = element("details");
  settings.append(element("summary", t("Conversation settings")), providerField, modeLabel);
  const kit = element("details");
  kit.className = "tutor-kit";
  const proposal = element("div");
  const packRequest = action("Ask for my skill pack", () => {
    const conclusion = t("Summarize my skill pack and the decisions still open.");
    const note = message.value.trimEnd();
    const combined = note.endsWith(conclusion) ? note : [note, conclusion].filter(Boolean).join("\n");
    if (combined.length > message.maxLength) {
      status.textContent = t("Shorten your note so the summary request fits the 800-character limit.");
    } else {
      message.value = combined;
      message.dispatchEvent(new Event("input"));
      kit.open = false;
    }
    message.focus();
  });
  kit.append(element("summary", t("Kit suggestions")), proposal, packRequest);
  if (!isReview) kit.append(action("Review my kit", () => { reopen = false; onReview(); }));
  const standard = action("Continue in the standard guide", () => {
    panel.open = false;
    stop();
    parent.querySelector("#stage-title")?.focus();
  });
  form.append(chatTitle, invite, transcript, messageLabel, message, disclosure, preview,
    consentLabel, ask, status, result, kit, settings);
  panel.append(form, standard);
  // Availability errors must also be readable before the composer is shown.
  const availability = element("p");
  availability.setAttribute("role", "status");
  panel.append(availability);
  const selection = () => [...parent.querySelectorAll(".answer-group input:checked")].map(el => el.value).filter(Boolean);
  const unavailable = () => t("AI is unavailable. Continue with this question in the standard guide.");
  function requestData() {
    const data = { provider: provider.value, locale, question, recipe: getRecipe(), message: message.value.trim() };
    if (!adaptive) return data;
    data.interview = getAnswers();
    data.selection = selection();
    if (!data.message && !data.interview.interview?.length && question === "idea" && data.interview.idea) {
      const idea = plannerAnswer(locale, "idea", data.interview.idea).trim();
      if (idea.length <= message.maxLength) data.message = idea;
    }
    return data;
  }
  function refreshPreview() {
    if (!preview.open) return;
    payload.textContent = JSON.stringify(requestData(), null, 2);
  }
  preview.ontoggle = refreshPreview;
  function bubble(name, kind, body) {
    const entry = element("div");
    entry.className = "tutor-bubble tutor-" + kind;
    entry.append(element("strong", name), element("p", body));
    return entry;
  }
  function showExchange(parent, turn, current = false) {
    if (turn.message) parent.append(bubble(t("You"), "owner", turn.message));
    const reply = bubble(names[turn.provider] || t("Assistant"), "assistant", turn.proposal.explanation);
    const next = turn.proposal.nextQuestion;
    if (current) {
      prompt.textContent = next || t("You can ask another question or review your kit.");
      reply.append(prompt);
    } else if (next) reply.append(element("p", next));
    parent.append(reply);
  }
  function renderConversation() {
    transcript.replaceChildren();
    proposal.replaceChildren();
    const turns = getAnswers().interview || [];
    panel.toggleAttribute("data-chat-step", adaptive && turns.length > 0 && !isReview);
    if (!adaptive || !turns.length) {
      message.removeAttribute("aria-describedby");
      return;
    }
    if (turns.length > 1) {
      const history = element("details");
      history.append(element("summary", t("Earlier messages") + " (" + (turns.length - 1) + ")"));
      for (const turn of turns.slice(0, -1)) showExchange(history, turn);
      transcript.append(history);
    }
    const last = turns.at(-1);
    const p = last.proposal;
    showExchange(transcript, last, true);
    message.setAttribute("aria-describedby", prompt.id);
    if (p.check) proposal.append(element("p", t("Try this check") + " · " + p.check));
    if (p.decision) {
      const q = questions.flat().find(q => q.key === p.decision.key);
      proposal.append(element("p", (q ? t(q.title) : t("Project decision")) + " · " + plannerAnswer(locale, p.decision.key, p.decision.value)));
    }
    if (p.skills.length) proposal.append(element("p", t("Recommended skills") + " · " + p.skills.map(skillTitle).join(", ")));
    if (p.replaces) proposal.append(element("p", t("Replaces decision") + " #" + p.replaces));
    if (p.extension?.targetSkill) proposal.append(element("p", t("Project-only skill") + " → " + skillTitle(p.extension.targetSkill)));
    if (p.extension) proposal.append(element("strong", t("Project-only skill") + " · " + p.extension.title), element("p", p.extension.instruction));
    if (!last.accepted && hasKitProposal(p)) proposal.append(action("Confirm proposal in my kit", () => {
      try { reopen = true; onApprove(); } catch { status.textContent = t("Your choices changed. Ask for an updated proposal."); }
    }));
    else if (last.accepted) proposal.append(element("p", t("Confirmed interview decisions")));
  }
  function updateActions() {
    const turnCount = adaptive ? getAnswers().interview?.length || 0 : 0;
    const busy = Boolean(controller);
    message.readOnly = busy || turnCount >= turnLimit;
    code.readOnly = busy;
    packRequest.disabled = message.readOnly;
    consent.disabled = !provider.value || message.readOnly;
    ask.disabled = consent.disabled || !consent.checked || (turnCount > 0 && !message.value.trim());
  }
  function refresh() {
    stop();
    consent.checked = false;
    result.replaceChildren();
    status.textContent = "";
    preferred = provider.value;
    const recipient = {provider: names[preferred]};
    const continuing = Boolean(adaptive && getAnswers().interview?.length);
    chatTitle.textContent = t(adaptive ? "Conversation with {provider}" : "Ask {provider}", recipient);
    messageLabel.textContent = adaptive ? t(continuing ? "Your reply to {provider}" : "Your first message", recipient) : t("What would you like help with? (optional)");
    message.placeholder = adaptive ? t(continuing ? "Write your reply here…" : "Tell me what you’d like help with, even if you’re unsure.") : "";
    disclosure.textContent = t(adaptive ? "BYV sends your message, recent exchanges and a summary of your draft to {provider}. Use fictional examples." :
      "Send this planner question, the recipe name if selected, and your optional message to the provider you choose.", recipient);
    contextInfo.hidden = !adaptive;
    kit.hidden = !adaptive;
    const codeLocation = continuing && code.value ? settings : invite;
    if (codeField.parentNode !== codeLocation) codeLocation.append(codeField);
    consentText.textContent = t("I agree to share this context with {provider} for this request.", recipient);
    ask.textContent = adaptive ? t(continuing ? "Send reply" : "Start conversation") : t("Ask {provider}", recipient);
    updateActions();
    if (adaptive && (getAnswers().interview?.length || 0) >= turnLimit) {
      status.textContent = t("Interview limit reached. Review your kit or continue in the guide.");
    }
    renderConversation();
    refreshPreview();
  }
  async function request() {
    if (ask.disabled || controller || !provider.value || !consent.checked) return;
    if (!codeField.hidden && !code.value) { status.textContent = t("Enter the pilot access code."); code.focus(); return; }
    const data = requestData();
    const focus = interviewQuestion(data.interview || getAnswers(), question, locale);
    const active = new AbortController();
    stop(); controller = active;
    consent.checked = false;
    updateActions();
    result.replaceChildren();
    status.textContent = t("{provider} is replying…", {provider: names[data.provider]});
    try {
      const response = await fetch("/api/tutor", { method: "POST",
        signal: AbortSignal.any([active.signal, AbortSignal.timeout(adaptive ? 65000 : 35000)]),
        headers: { "content-type": "application/json", ...((invited || !codeField.hidden) && { "x-byv-pilot": invited ? accessCode : code.value }) },
        body: JSON.stringify({ ...data, consent: {provider: data.provider, scope: adaptive ? "interview" : "question"} }),
      });
      if (active.signal.aborted || !panel.isConnected) return;
      if (response.status === 401) {
        status.textContent = t("Check the invitation code to continue.");
        if (invited) return;
        invite.append(codeField);
        code.focus();
        code.select();
        return;
      }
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
        const focusReply = panel.contains(document.activeElement) || document.activeElement === document.body;
        onTurn(focus, data.message, reply, data.provider);
        message.value = "";
        draft.set("");
        kit.open = Boolean(reply.complete || getAnswers().interview?.length >= turnLimit);
        settings.open = preview.open = false;
        refresh();
        if (focusReply) prompt.focus();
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
    if (!enabled.length) { availability.textContent = unavailable(); return; }
    for (const id of enabled) provider.append(new Option(names[id], id));
    provider.value = enabled.includes(preferred) ? preferred : enabled.includes("minimax") ? "minimax" : enabled[0];
    providerField.hidden = enabled.length === 1;
    codeField.hidden = invited || !config.requiresCode;
    loaded = true;
    availability.textContent = "";
    form.hidden = false;
    refresh();
  });
  if (firstVisit || reopen || (!isReview && deepLink && adaptive && getAnswers().interview?.length)) panel.open = true;
  firstVisit = false;
  return stop;
}
