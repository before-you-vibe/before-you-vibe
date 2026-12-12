import { documentLocale, localPath } from "./i18n.js";
import { mountHomeExample } from "./home-examples.js";

// Older shared catalog links point to /#presets. Carry that destination through the world choice.
const picker = document.querySelector(".detail-picker");
try {
  picker.querySelector(
    '[value="' +
      (sessionStorage.getItem("byv.detail") === "detailed"
        ? "detailed"
        : "concise") +
      '"]',
  ).checked = true;
} catch {}
function updateLinks() {
  const mode = picker.querySelector(":checked").value;
  try {
    sessionStorage.setItem("byv.detail", mode);
  } catch {}
  for (const link of document.querySelectorAll(".world-card"))
    link.setAttribute(
      "href",
      link.pathname +
        (mode === "detailed" ? "?detail=detailed" : "") +
        (location.hash === "#presets" ? "#presets" : ""),
    );
}
function updateDestination() {
  if (location.hash === "#invoice-heading") {
    location.replace(localPath("/blog/excel-dashboard-from-pc-to-team#invoice-heading", documentLocale()));
    return;
  }
  updateLinks();
}

updateDestination();
window.addEventListener("hashchange", updateDestination);

picker.onchange = updateLinks;

if (location.hash !== "#invoice-heading") mountHomeExample();
