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
updateLinks();
window.addEventListener("hashchange", updateLinks);

picker.onchange = updateLinks;
