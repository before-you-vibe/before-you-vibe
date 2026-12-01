// Older shared catalog links point to /#presets. Carry that destination through the world choice.
function updateLinks() {
  for (const link of document.querySelectorAll(".world-card"))
    link.setAttribute(
      "href",
      link.pathname + (location.hash === "#presets" ? "#presets" : ""),
    );
}
updateLinks();
window.addEventListener("hashchange", updateLinks);
