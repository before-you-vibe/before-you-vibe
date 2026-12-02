import { signature } from "./decisions.js";

// Preset suggestions stay editable when a reader changes the scope.
export const dashboardTitle = "Excel invoice dashboard";
export const dashboardIdea =
  "Turn a fictional invoice workbook into an interactive dashboard.";
export const isDashboard = (a) =>
  [dashboardTitle, dashboardIdea].includes(a.idea);
export const dashboardModes = [
  "Just me and a workbook",
  "My team shares corrections",
  "Contractors export their own invoices",
];
export const invoiceCSV =
  "invoice,contractor,date,amount_eur\nINV-101,Ada,2026-03-03,120\nINV-102,Ben,2026-03-14,80\nINV-103,Ada,2026-04-02,50\n";
// These are the same fictional rows supplied in the CSV and Excel downloads.
export const sampleInvoices = invoiceCSV.trimEnd().split("\n").slice(1).map((line) => {
  const [id, contractor, date, amount] = line.split(",");
  return { id, contractor, date, amount: Number(amount) };
});
export const dashboardBase = {
  idea: dashboardIdea,
  dashboardMode: dashboardModes[0],
  audience: "One person exploring a workbook.",
  workflow: "Open the sample invoices and select March 2026.",
  success: "Two March invoices total EUR 200.",
  later: "Charts for additional years.",
  access: "Just the owner",
  store: "No",
  runtime: "In this browser only",
  exception: "A workbook has no rows for the selected month.",
  expectedRecovery: "Show zero invoices and a zero total.",
  distribution: "Hobby project",
  markets: "Personal use in Italy",
  languages: "English",
  device: "Select March using the keyboard and read the total.",
  budget: "Zero monthly spend for the prototype.",
  stack: "Starting fresh",
};
function dashboardDefaults(mode) {
  if (mode === dashboardModes[0]) return dashboardBase;
  const contractors = mode === dashboardModes[2];
  return {
    ...dashboardBase,
    dashboardMode: mode,
    runtime: undefined,
    store: "Yes",
    relational: "Yes",
    files: "No",
    distribution: "Internal tool",
    access: contractors ? "Several client workspaces" : "One shared group",
    audience: contractors
      ? "Two independent contractors and a billing manager."
      : "Two colleagues correcting invoice amounts.",
    workflow: contractors
      ? "Export the signed-in contractor’s invoices."
      : "Correct INV-102 to EUR 90 and reopen March on a second device.",
    success: contractors
      ? "Ada receives only INV-101 and INV-103. Ben receives only INV-102."
      : "Both colleagues see the same March total of EUR 210.",
    roles: contractors
      ? "The billing manager assigns invoices. Each contractor sees only their own invoices and exports."
      : "Invited staff can correct invoices.",
    signin: "Use the team's approved sign-in method.",
    remove: "On the next request",
    membership: contractors ? "No" : undefined,
    data: "Invoice ID, contractor, date and amount in EUR.",
    lifecycle:
      "Restrict exports to authorized records and agree retention before using real invoices.",
    recovery:
      "Keep the last committed invoice and restore a fictional invoice in a disposable copy.",
  };
}
export function changeDashboardMode(answers, mode) {
  if (!dashboardModes.includes(mode))
    return { ...answers, dashboardMode: mode };
  const previous = dashboardDefaults(
    answers.dashboardMode || dashboardModes[0],
  );
  const next = dashboardDefaults(mode);
  const result = { ...answers, dashboardMode: mode };
  if (answers.confirmed) {
    result.confirmed = { ...answers.confirmed };
    if (result.confirmed.dashboardMode !== signature(result, "dashboardMode"))
      delete result.confirmed.dashboardMode;
  }
  for (const key of new Set([...Object.keys(previous), ...Object.keys(next)])) {
    if (["idea", "dashboardMode"].includes(key) || answers.notes?.[key]) continue;
    if (answers[key] !== undefined && answers[key] !== previous[key]) continue;
    if (answers[key] === next[key]) continue;
    // Confirming the old example does not approve a different scope's example.
    if (result.confirmed) delete result.confirmed[key];
    if (next[key] === undefined) delete result[key];
    else result[key] = next[key];
  }
  return result;
}
