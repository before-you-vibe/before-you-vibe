import { cleanAnswers, visibleAnswers } from "./planner.js";
import { questions } from "./catalog.js";
import { connectorText } from "./locales/connector.js";
import { documentLocale } from "./i18n.js";
import { plannerText, plannerAnswer } from "./planner-copy.js";

const locale = documentLocale();
const t = (key) => connectorText(locale, key);
const share = new URLSearchParams(location.hash.slice(1)).get("share");
if (!share) {
  const prompt = document.querySelector("#assistant-prompt");
  const copy = document.querySelector("#copy-assistant-prompt");
  const status = document.querySelector("#prompt-status");
  copy.hidden = false;
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(prompt.value);
      status.textContent = copy.dataset.copied;
    } catch {
      prompt.focus();
      prompt.select();
      status.textContent = copy.dataset.select;
    }
  });
}
if (share) {
  for (const link of document.querySelectorAll("[data-locale-switch]")) {
    const target = new URL(link.href);
    target.hash = location.hash;
    link.href = target.href;
  }
  history.replaceState(null, "", location.pathname + location.search);
  document.querySelector("#setup").hidden = true;
  document.querySelector("#share-panel").hidden = false;
  const board = document.querySelector("#preview-draft"),
    status = document.querySelector("#share-status");
  const select = document.createElement("select"),
    label = document.createElement("label"),
    preview = document.createElement("pre"),
    approve = document.createElement("button");
  select.id = "draft-choice";
  label.htmlFor = select.id;
  label.textContent = t("chooseDraft");
  approve.textContent = t("approve");
  approve.className = "primary";
  approve.disabled = true;
  const choices = [],
    seen = new Set();
  function add(source, value, cursor) {
    const answers = visibleAnswers(cleanAnswers(value));
    if (!Object.keys(answers).length) return;
    const fingerprint = JSON.stringify([answers, cursor]);
    if (seen.has(fingerprint)) return;
    seen.add(fingerprint);
    const option = document.createElement("option");
    option.value = String(choices.length);
    option.textContent =
      source + " · " + (plannerAnswer(locale, "idea", answers.idea) || t("untitled")).slice(0, 70);
    choices.push({ answers, cursor });
    select.append(option);
    display();
  }
  function display() {
    const snapshot = choices[Number(select.value)];
    if (!snapshot) return;
    const { answers, cursor } = snapshot;
    const focused = questions.flat().find((q) => q.key === cursor);
    preview.textContent =
      (focused ? t("currentQuestion") + ": " + plannerText(locale, focused.title) + "\n\n" : "") +
      questions
        .flat()
        .filter((q) => answers[q.key] || answers.notes?.[q.key])
        .map(
          (q) =>
            plannerText(locale, q.title) +
            "\n" +
            [plannerAnswer(locale, q.key, answers[q.key]), answers.notes?.[q.key]].filter(Boolean).join("\n"),
        )
        .join("\n\n");
    if (answers.interview?.length) preview.textContent += "\n\n" + plannerText(locale, "Interview history") + "\n" +
      JSON.stringify(answers.interview, null, 2);
    approve.disabled = false;
    status.textContent = "";
  }
  select.onchange = display;
  board.append(label, select, preview, approve);
  status.textContent =
    t("checking");
  try {
    const saved = JSON.parse(localStorage.getItem("byv.field-guide.v1"));
    add(t("savedDraft"), saved?.answers, saved?.cursor);
  } catch {}
  const channel =
    typeof BroadcastChannel === "function"
      ? new BroadcastChannel("byv.share.v1")
      : null;
  const nonce = crypto.randomUUID();
  if (channel) {
    channel.onmessage = (e) => {
      if (e.data?.type === "snapshot" && e.data.nonce === nonce)
        add(t("openGuide"), e.data.answers, e.data.cursor);
    };
    channel.postMessage({ type: "request", nonce });
  }
  setTimeout(() => {
    if (!choices.length)
      status.textContent =
        t("noAnswers");
  }, 1200);
  approve.onclick = async () => {
    approve.disabled = true;
    select.disabled = true;
    channel?.close();
    try {
      const r = await fetch("/api/share", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: share, locale, ...choices[Number(select.value)] }),
      });
      if (!r.ok) throw new Error();
      board.hidden = true;
      status.textContent =
        t("shared");
    } catch {
      status.textContent =
        t("shareError");
    }
  };
}
