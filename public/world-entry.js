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

const month = document.querySelector("#demo-month");
const sheet = document.querySelector(".demo-sheet");
const rows = [...sheet.querySelectorAll("tbody tr")];
const currency = new Intl.NumberFormat(document.documentElement.lang, {
  style: "currency", currency: "EUR", maximumFractionDigits: 0,
});
function updateInvoiceDemo() {
  let count = 0;
  let total = 0;
  for (const row of rows) {
    row.hidden = row.dataset.month !== month.value;
    if (!row.hidden) {
      count++;
      total += Number(row.dataset.amount);
    }
  }
  sheet.querySelector("#demo-count").textContent = String(count);
  sheet.querySelector("#demo-total").textContent = currency.format(total);
  sheet.querySelector("#demo-empty").hidden = count > 0;
}
month.addEventListener("change", updateInvoiceDemo);
month.disabled = false;
updateInvoiceDemo();
