import { profileText } from "./locales/build-profile.js";
import { isDevicePlan, nativePlan } from "./decisions.js";

export const agentChoices = [
  "No subscription yet",
  "Claude",
  "ChatGPT",
  "Grok Build (formerly Cursor)",
  "Google",
  "Another tool I already use",
];
export const editorChoices = [
  "A visual desktop app",
  "Inside my existing editor",
  "My existing terminal workflow",
];
export function editorAdvice(a, locale = "en") {
  const t = (key, fields) => profileText(locale, key, fields);
  const apps = {
    Claude: "claude",
    ChatGPT: "chatgpt",
    "Grok Build (formerly Cursor)": "cursor",
    "Cursor / Grok Build": "cursor",
    Google: "google",
  };
  const account = Object.hasOwn(apps, a.agentPlan) && t(apps[a.agentPlan]);
  const reuse = account
    ? t("existingAccount", { plan: apps[a.agentPlan] === "cursor" ? t("grokBuild") : a.agentPlan })
    : t(a.agentPlan === "Another tool I already use" ? "existingTool" : "freeTool");
  const surface =
    a.editor === editorChoices[1] ? t("editor")
    : a.editor === editorChoices[2] ? t("terminal")
    : account ? t("open", { account }) : t("visual");
  return [reuse, surface, t("first")].join(" ");
}
export const browserOnly = (a) =>
  a.store === "No" &&
  a.access === "Just the owner" &&
  a.runtime === "In this browser only";
export function stackAdvice(a, locale = "en") {
  const t = (key, fields) => profileText(locale, key, fields);
  const existing = a.stack === "Keep an existing stack";
  const keep = existing ? t("keep", { stack: a.existing || t("ask") }) + " " : "";
  if (nativePlan(a)) return keep + t("native");
  if (browserOnly(a)) return keep + t("browser");
  if (isDevicePlan(a)) return keep + t("device");
  if (existing) return keep + t("project");
  if (a.stack !== "Starting fresh") return t("before");
  if (a.store === "No") return t("noStore");
  if (a.store === "Yes" && a.relational === "Yes") return t("relational");
  return t("smallest");
}

// Guided kits select one procedure. The full library also distributes the matching alternatives.
export const device = {
  recovery: [
    "Device backup",
    "Use when records persist in a browser and the owner needs to export and restore them.",
    "Agree a backup file format and a restore point.",
    "Export versioned records and validate a restore into a fresh browser profile. Preserve the original file.",
    "Import twice and compare the counts and IDs with the original.",
    "https://www.w3.org/TR/IndexedDB/",
    "https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria",
  ],
  workflow: [
    "First browser workflow",
    "Use when the first task runs entirely in a browser.",
    "Identify the intended action and exclusions. Agree a fictional input and visible outcome.",
    "Build the smallest browser interaction. If importing, process data locally and render imported text safely. Add storage only if the owner selected it.",
    "Compare the visible result with the source and repeat with empty input.",
    "https://developer.mozilla.org/en-US/docs/Web/API/File_API",
  ],
  security: [
    "Protect browser data",
    "Use when the browser handles private input, file imports or local exports.",
    "Trace input, rendering, local storage, exports and network calls. Anyone with profile access may read local data.",
    "Validate input type and size. Render untrusted values as text. Never embed privileged secrets. Keep private content out of logs, telemetry and requests. Restrict third-party scripts.",
    "Use fictional input. Inspect network activity, then reopen in the same and a second profile. Verify the agreed retention, isolation and deletion. Check exported files if supported.",
    "https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html",
    "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html",
  ],
  privacy: [
    "Review local data handling",
    "Use when documenting collection, retention or deletion of personal data in a browser.",
    "List each field, its purpose and where it lives. Include hosting logs if deployed.",
    "Keep local processing and any export under the user's control. Document retention and how to clear browser data. Review the privacy worksheet before using real data.",
    "Close the tab or clear the test profile according to the selected retention model. Verify the expected result; inspect a fictional export if offered.",
    "https://www.edpb.europa.eu/sme/learn-the-basics/data-protection-basics_en",
  ],
  hosting: [
    "Preview and optional static hosting",
    "Use for a local preview or an approved static deployment of the browser app.",
    "Open a local preview for the first check.",
    "If publication is needed, use the approved static host and review traffic logs and usage limits. Keep private records on the device.",
    "Open the preview in a second browser profile. It should start with no private records. After authorized publication check the live URL and revision there. Repeat a local task with fictional data. If it fails, follow the agreed rollback criteria and recheck.",
    "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website/Publishing_your_website",
  ],
};
const nativeBackup = [
  "Restore local files or an embedded database",
  "When a local app persists records on one device.",
  "Identify the data path and consistent backup method. Agree on tolerable data loss and downtime.",
  "Use fictional records and a separate protected backup. Restore into an empty folder using the store’s own tools. Point a test copy of the app to it. Reapply deletions before use.",
  "Reopen offline. Compare IDs, values and counts, save a new entry and time recovery. Verify that the original files remain unchanged.",
  "https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final",
];
export function scopedSkill(key, original, a) {
  if (key === "recovery" && a.store === "Yes" && nativePlan(a)) return nativeBackup;
  const local = browserOnly(a) || isDevicePlan(a);
  return (local && device[key]) || original;
}
