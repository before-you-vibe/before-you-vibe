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
