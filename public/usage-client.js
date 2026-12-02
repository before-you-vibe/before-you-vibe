import { documentLocale } from "./i18n.js";
import { journeyText } from "./locales/journeys.js";
export function guideCounter() {
  const box = document.querySelector("#count-usage");
  const settings = "byv.count-usage.v1";
  box.disabled = navigator.globalPrivacyControl === true || navigator.doNotTrack === "1";
  try { box.checked = !box.disabled && sessionStorage.getItem(settings) === "yes"; } catch {}
  box.onchange = () => {
    try {
      if (box.checked) sessionStorage.setItem(settings,"yes");
      else sessionStorage.removeItem(settings);
    } catch {}
  };
  return event => {
    if (!box.checked || box.disabled) return false;
    void fetch("/api/usage", {method:"POST", credentials:"omit", cache:"no-store", referrerPolicy:"no-referrer",
      headers:{"Content-Type":"application/json"}, body:JSON.stringify({event}), keepalive:true}).catch(() => {});
    return true;
  };
}
const report = document.getElementById("usage-report");
if (report) {
  const t = key => journeyText(documentLocale(),key);
  fetch("/api/usage", {credentials:"omit", referrerPolicy:"no-referrer", cache:"no-store"}).then(async response => {
    if (!response.ok) throw new Error();
    const data = await response.json();
    const date = day => new Intl.DateTimeFormat(documentLocale(),{dateStyle:"medium",timeZone:"UTC"}).format(new Date(day+"T00:00:00Z"));
    const picker = document.querySelector("#usage-week");
    for (const week of data.weeks) picker.add(new Option(date(week.from)+" – "+date(week.through)));
    const show = () => {
      document.querySelector("#usage-period").textContent = picker.value+" (UTC)";
      const week = data.weeks[picker.selectedIndex];
      for (const cell of report.querySelectorAll("[data-count]"))
        cell.textContent = week.totals[cell.dataset.count] ?? t("Below 5");
    };
    picker.disabled = false;
    picker.onchange = show;
    show();
  }).catch(() => { document.querySelector("#usage-period").textContent = t("Statistics are temporarily unavailable."); });
}
