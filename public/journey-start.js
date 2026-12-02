const kit = document.querySelector("[data-start-choice=kit]");
kit?.addEventListener("click", () => {
  const next = document.querySelector("#download-next-step");
  next.textContent = next.dataset.hint;
  next.scrollIntoView({ block: "nearest" });
});
