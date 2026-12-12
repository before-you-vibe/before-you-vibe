import { practiceCopy } from "./locales/first-check.js";
import { builderCopy } from "./locales/builder-handoff.js";
import { localPath, normalizeLocale } from "./i18n.js";
import { kitText } from "./kit-copy.js";
import { plannerAnswer, plannerText } from "./planner-copy.js";
import { presets } from "./presets.js";
import { recipeLessons } from "./teaching.js";
import { isDashboard, changeDashboardMode } from "./dashboard.js";

// Each exercise describes the fixture the agent prepares and the outcome an owner can inspect.
const practice = {
  "Client portal": [
    "Let Alex access an Acme file and a Birch file. Provide a separate manager session.",
    "Download both files as Alex. In the manager window remove Alex from Acme. Reopen both file links in Alex’s window.",
    "Acme denies the download after the agreed revocation time. The Birch file still opens.",
  ],
  "Personal reading log": [
    "Start with an empty reading log and the fictional title North Pier.",
    "Add North Pier, reopen the log, export a backup and import it twice into a fresh browser profile.",
    "The restored list has one North Pier with the original date.",
  ],
  "Sales CRM": [
    "Create one open deal called North Pier worth EUR 80 in an otherwise empty pipeline.",
    "Open the deal in two sales windows. Mark it won in both. Reload the won report.",
    "The report lists North Pier once and shows EUR 80.",
  ],
  "Booking calendar": [
    "Give two test customers the same available 09:00 slot on the same date.",
    "Open the slot in both windows before booking. Confirm it in the first, then try in the second. Refresh the calendar.",
    "One booking reference exists. The other customer sees the slot is taken.",
  ],
  "Online store": [
    "Prepare one sandbox product with stock 2, a test checkout and a safe way to replay its test payment notification.",
    "Buy one item in test mode. Ask the agent to replay that same notification. Refresh the orders and stock screens.",
    "One paid order appears and one item remains. No real card is needed.",
  ],
  "Project board": [
    "Give two test contributors a task called Pack parcel in To do.",
    "Open the task in both windows. Move it to Done in the first. Change the old copy in the second.",
    "The second contributor sees the newer task before choosing whether to replace the change.",
  ],
  "Learning platform": [
    "Enroll Anna and Bruno in a test course with two lessons. Give each a separate browser session.",
    "Complete the first lesson twice as Anna. Refresh both learners’ progress screens.",
    "Anna has one of two lessons complete. Bruno has zero. You can also practice at https://beforeyouvibe.app/learning-lab.",
  ],
  "Member community": [
    "Prepare a moderator and a member with a thread called Picnic and one reply.",
    "Open Picnic as the member. Hide it as the moderator. Refresh the thread and search for Picnic as the member.",
    "The member sees neither the hidden post nor its reply. The moderator can review the decision.",
  ],
  "Inventory manager": [
    "Give two staff accounts one remaining Blue Bolt in a test stockroom.",
    "Open the item in both windows and try to issue the last unit from each. Refresh the stock ledger.",
    "One issue appears. The remaining quantity is zero.",
  ],
  "Support desk": [
    "Create a fictional requester ticket Lamp, a staff session and an unrelated requester.",
    "As staff, add internal note Cost 12 and public reply On its way. Open the ticket as each requester.",
    "The owner sees On its way only. The other requester cannot open Lamp.",
  ],
};
export function customRehearsal(lesson, a) {
  const preset = Object.values(presets).find(
    (entry) => entry.title === lesson?.[0],
  );
  const starting =
    isDashboard(a) && preset
      ? changeDashboardMode(preset.answers, a.dashboardMode)
      : preset?.answers;
  const changed = (key) => (a[key] || "") !== (starting?.[key] || "");
  return Boolean(starting && (["workflow", "success", "access", "store", "runtime", "storage", "distribution"].some(changed) ||
    (lesson[0] === "Client portal" && (changed("membership") || changed("files") || changed("remove")))));
}
function rehearsalSteps(lesson, a, locale) {
  const t = (english) => kitText(locale, english);
  const answer = (key) => plannerAnswer(locale, key, a[key]);
  const column = ["it", "es", "pt-BR", "fr"].indexOf(normalizeLocale(locale));
  const localPractice = practiceCopy[lesson?.[0]];
  const lab = "https://beforeyouvibe.app" + localPath("/learning-lab", locale);
  if (customRehearsal(lesson, a)) {
    return [
      t("Ask your agent for a preview, the fictional input for your customized workflow and a clean starting screen."),
      (a.workflow && answer("workflow")) ||
        t("Agree one action with your agent and write it here before building."),
      (a.success && answer("success")) ||
        t("Agree on the exact number, text or visible outcome before you begin."),
    ];
  }
  if (lesson?.[0] === "Excel invoice dashboard") {
    const sample =
      t("Use fixtures/invoices.csv or fixtures/invoices.xlsx from the ZIP, according to the import format in the brief. Both contain the same three fictional invoices. Start each run with the original rows.");
    if (a.store === "Yes" && a.access === "Several client workspaces")
      return [
        sample +
          t(" Ask for separate Ada and Ben test sessions with invoices assigned by contractor."),
        t("Sign in as Ada and export all dates. Repeat as Ben. Open both exports in your spreadsheet app."),
        t("Ada has INV-101 and INV-103 (EUR 170). Ben has INV-102 (EUR 80). Each file contains only its contractor’s rows."),
      ];
    if (a.store === "Yes" && a.access === "One shared group")
      return [
        sample +
          t(" Ask for two fictional team sessions sharing the same invoices."),
        t("Change INV-102 from 80 to 90 in the first session. Refresh the second session and select March 2026."),
        t("Both sessions show two March invoices totaling EUR 210. The April invoice is unchanged."),
      ];
    return [
      sample,
      t("Import the file. Select March 2026, then April. Select February, which has no invoices."),
      t("March shows 2 invoices and EUR 200. April shows 1 and EUR 50. February shows 0 and EUR 0."),
    ];
  }
  return (
    (column >= 0 && localPractice
      ? localPractice.map((line) => line[column].replace("{lab}", () => lab))
      : practice[lesson?.[0]]) || [
      t("Ask your agent to open a disposable preview with made-up data for the first user."),
      (a.workflow && answer("workflow")) ||
        t("Agree one action with your agent and write it here before building."),
      (a.success && answer("success")) ||
        t("Write the exact words, count or amount you expect before running this check."),
    ]
  );
}
export function firstCheck(lesson, answers, locale = "en") {
  const [setup, action, expected] = rehearsalSteps(lesson, answers, locale);
  const withDetail = (step, key) => {
    const note = answers.notes?.[key]?.trim();
    return note ? step + "\n" + kitText(locale, "Owner detail") + ": " + note : step;
  };
  return [setup, withDetail(action, "workflow"), withDetail(expected, "success")];
}
function observationFields(locale) {
  const t = (english) => kitText(locale, english);
  return [
    t("Implementation revision / environment"),
    t("What I saw or where I got stuck"),
    t("Outcome (not run / passed / failed / I got stuck)"),
  ].map(label => "- " + label + ":").join("\n") + "\n";
}

export function correctionMarkdown(locale, rerun = "") {
  const copy = builderCopy(locale);
  return "## " + copy.repairTitle + "\n\n" + copy.share + "\n\n> " + copy.repair +
    "\n\n## " + copy.rerun + "\n\n" + rerun + "\n";
}

export function downloadableCheck(id, locale, origin) {
  const t = (english) => kitText(locale, english);
  const recipe = Object.hasOwn(presets, id) ? presets[id] : null;
  if (!recipe && id !== "custom") return null;
  const title = recipe ? plannerText(locale, recipe.title) : t("Your first check");
  const values = recipe ? firstCheck(recipeLessons[id], recipe.answers, locale) : ["", "", ""];
  const steps = [t("Set up"), t("Action"), t("Expected")].map((label, i) =>
    "## " + label + "\n\n" + (values[i] || "…"));
  const fixture = id === "dashboard" ? "\n\n[" + t("Download the fictional invoices (ZIP)") + "](" + origin + localPath("/downloads/dashboard.zip", locale) + ")" : "";
  return "# " + title + " · V-40a\n\n" + t("Use a test copy with fictional data. Write down the expected result before you start. Record what actually happened. Save the completed sheet on your device or give a copy to someone repeating the check.") +
    "\n\n" + steps.join("\n\n") + fixture + "\n\n" + observationFields(locale) + "\n" + correctionMarkdown(locale);
}

export function checkMarkdown([setup, action, expected], id, locale = "en", notice = "") {
  const t = (english) => kitText(locale, english);
  return (
    "# " + t("Your first check") + "\n\n" +
    (notice ? notice + "\n\n" : "") +
    t("After the first working build, ask your agent to open a disposable preview, prepare the following fictional data and label each test window with its user. Keep your real records out of the rehearsal.") +
    "\n\n1. " + t("Set up") + ": " + setup +
    "\n2. " + t("In the preview") + ": " + action +
    "\n3. " + t("Compare what you see") + ": " + expected +
    "\n4. " + builderCopy(locale).record.replace("{id}", id) +
    "\n\n" + observationFields(locale) + "\n" + correctionMarkdown(locale) + "\n" +
    t("This checks one workflow. Review the remaining implementation and release checks with your agent.") + "\n"
  );
}
