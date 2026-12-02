import { connectorText } from "./locales/connector.js";
import { documentLocale } from "./i18n.js";
import { copyMessage } from "./copy-message.js";

const locale = documentLocale();
const t = (key) => connectorText(locale, key);
const share = new URLSearchParams(location.hash.slice(1)).get("share");
if (!share) {
  const prompt = document.querySelector("#assistant-prompt");
  const copy = document.querySelector("#copy-assistant-prompt");
  const status = document.querySelector("#prompt-status");
  copy.hidden = false;
  copy.addEventListener("click", () => copyMessage(prompt, status, copy.dataset.copied, copy.dataset.select));
} else {
  for (const link of document.querySelectorAll("[data-locale-switch]")) {
    const target = new URL(link.href);
    target.hash = location.hash;
    link.href = target.href;
  }
  history.replaceState(null, "", location.pathname + location.search);
  document.querySelector("#setup").hidden = true;
  document.querySelector("#share-panel").hidden = false;
  const status = document.querySelector("#share-status");
  status.textContent = t("checking");
  try {
    const { showDrafts } = await import("./share-draft.js");
    showDrafts(share, locale, t);
  } catch {
    status.textContent = t("previewUnavailable");
  }
}
