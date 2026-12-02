document.addEventListener("click", (event) => {
  const link = event.target.closest("[data-locale-switch]");
  if (!link) return;
  const url = new URL(link.href);
  url.search = location.search;
  if (!url.hash) url.hash = location.hash;
  link.href = url.href;
}, true);
