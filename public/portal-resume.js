const link = document.querySelector("[data-resume-journey]");
const base = link.pathname;
function hasStoredJourney() {
  try {
    if (Object.keys(sessionStorage).some(key => key.startsWith("byv.tab-plan.v1:"))) return true;
  } catch {}
  try {
    return Object.keys(localStorage).some(key => key === "byv.field-guide.v1" || key.startsWith("byv.journey.v1:"));
  } catch { return false; }
}
async function updateResumeLink() {
  if (!hasStoredJourney()) { link.hidden = true; return; }
  // A first-time visit does not need the earlier planner's recipe catalog.
  const { resumeJourneySearch } = await import("./journey-resume.js");
  const search = resumeJourneySearch();
  link.hidden = !search;
  if (search) link.href = base + search;
}
updateResumeLink();
window.addEventListener("pageshow", updateResumeLink);
window.addEventListener("storage", updateResumeLink);
