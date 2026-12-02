// The native disclosure remains usable when scripting is unavailable.
const menu = document.querySelector(".explore-menu");
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.open) {
    menu.open = false;
    menu.querySelector("summary").focus();
  }
});
document.addEventListener("click", event => {
  if (!menu.contains(event.target) || event.target.closest("a")) menu.open = false;
});
menu.addEventListener("focusout", event => {
  if (event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open = false;
});
window.addEventListener("pageshow", () => { menu.open = false; });
