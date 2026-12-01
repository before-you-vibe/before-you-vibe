import { cleanAnswers, visibleAnswers } from "./planner.js";
import { questions } from "./catalog.js";
const share = new URLSearchParams(location.hash.slice(1)).get("share");
if (share) {
  history.replaceState(null, "", location.pathname);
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
  label.textContent = "Choose the draft to share";
  approve.textContent = "Share these answers with my AI";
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
      source + " · " + (answers.idea || "Untitled draft").slice(0, 70);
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
      (focused ? "Current question: " + focused.title + "\n\n" : "") +
      questions
        .flat()
        .filter((q) => answers[q.key] || answers.notes?.[q.key])
        .map(
          (q) =>
            q.title +
            "\n" +
            [answers[q.key], answers.notes?.[q.key]].filter(Boolean).join("\n"),
        )
        .join("\n\n");
    approve.disabled = false;
    status.textContent = "";
  }
  select.onchange = display;
  board.append(label, select, preview, approve);
  status.textContent =
    "Looking for an open guide or a saved draft in this browser…";
  try {
    const saved = JSON.parse(localStorage.getItem("byv.field-guide.v1"));
    add("Saved draft", saved?.answers, saved?.cursor);
  } catch {}
  const channel =
    typeof BroadcastChannel === "function"
      ? new BroadcastChannel("byv.share.v1")
      : null;
  const nonce = crypto.randomUUID();
  if (channel) {
    channel.onmessage = (e) => {
      if (e.data?.type === "snapshot" && e.data.nonce === nonce)
        add("Open guide", e.data.answers, e.data.cursor);
    };
    channel.postMessage({ type: "request", nonce });
  }
  setTimeout(() => {
    if (!choices.length)
      status.textContent =
        "No answers found. Open your guide in this browser and request a new link from your AI.";
  }, 1200);
  approve.onclick = async () => {
    approve.disabled = true;
    select.disabled = true;
    channel?.close();
    try {
      const r = await fetch("/api/share", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: share, ...choices[Number(select.value)] }),
      });
      if (!r.ok) throw new Error();
      board.hidden = true;
      status.textContent =
        "Shared. Return to the same AI conversation and tell it to continue.";
    } catch {
      status.textContent =
        "Could not share this draft. Request a fresh link from your AI.";
    }
  };
}
