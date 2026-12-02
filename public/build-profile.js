import { isDevicePlan } from "./decisions.js";

export const agentChoices = [
  "No subscription yet",
  "Claude",
  "ChatGPT",
  "Cursor / Grok Build",
  "Google",
  "Another tool I already use",
];
export const editorChoices = [
  "A visual desktop app",
  "Inside my existing editor",
  "My existing terminal workflow",
];
export function editorAdvice(a) {
  const apps = {
    Claude: "Claude Code in the Claude desktop app",
    ChatGPT: "Codex in the desktop app",
    "Cursor / Grok Build":
      "the agent window in your Cursor / Grok Build editor",
    Google: "your Google coding workspace",
  };
  const account = apps[a.agentPlan];
  const reuse = account
    ? "Start with your existing " +
      a.agentPlan +
      " account. Check its included coding access before paying for anything else."
    : a.agentPlan === "Another tool I already use"
      ? "Open the coding tool you already have and check its included usage."
      : "Start with one free or already-included coding tool. Use FREE_ACCOUNTS.md to compare the available allowance before subscribing.";
  const desktop = account
    ? "Open " + account + "."
    : "Choose a visual editor where you can open a folder and inspect changed files, such as VS Code with an available coding extension.";
  const surface =
    a.editor === editorChoices[1]
      ? "Open your usual editor and enable a supported integration for that account. If there is no integration, open the same folder in the provider’s desktop app."
      : a.editor === editorChoices[2]
        ? "Keep your existing terminal agent and review its file changes in your editor."
        : desktop;
  return (
    reuse +
    " " +
    surface +
    " Open the project folder, read START_HERE.md with the agent and ask it to show the first change before running it."
  );
}
export const browserOnly = (a) =>
  a.store === "No" &&
  a.access === "Just the owner" &&
  a.runtime === "In this browser only";
export function stackAdvice(a) {
  const existing = a.stack === "Keep an existing stack";
  const keep = existing
    ? "Keep the existing project: " +
      (a.existing || "ask the owner which tools and versions must stay") +
      ". Inspect its manifests, conventions and services before editing. Get approval before introducing a dependency or service. "
    : "";
  if (browserOnly(a))
    return (
      keep +
      "Read the file in browser memory. Skip sign-in, persistent storage and database accounts. Close the tab to discard imported records. Revisit storage when people need shared corrections."
    );
  if (isDevicePlan(a))
    return (
      keep +
      "Keep data in IndexedDB on this device. Rehearse export and restore before depending on it. Revisit hosting and identity if sharing becomes necessary."
    );
  if (existing)
    return (
      keep +
      "Use its existing authentication, data access, migration, locale and deployment mechanisms where required."
    );
  if (a.stack !== "Starting fresh")
    return "Ask which tools and services must stay before choosing libraries or provisioning services.";
  if (a.store === "No")
    return "Skip a product database. Confirm where processing runs and whether any private operation needs identity before adding services.";
  if (a.store === "Yes" && a.relational === "Yes")
    return "Use a shared relational store when users need the same records. For a fresh hobby prototype consider Neon Postgres. Confirm the choice, access rules and budget before provisioning.";
  return "Confirm the smallest storage and access boundary for the first task before choosing or provisioning services.";
}

// Stack-specific procedures are replaced in the active kit. The full starter keeps the reference stack.
const portable = {
  rls: [
    "PostgreSQL row policies in the existing application",
    "Verify the actual database version, runtime role and account boundary in a disposable copy.",
    "Use the project's own migration tools to enable and test policies for each private table. Derive identity from the trusted server session and bind it only for the current transaction. Keep administrative roles outside the runtime connection.",
    "Check access with the runtime login for two fictional users. Revoke one membership and repeat in the same session. Review grants, views and connection pooling before launch.",
  ],
  records: [
    "Records and data changes",
    "Identify the project's data store, constraints and migration history.",
    "Use its native migrations and data access layer. Enforce ownership, stable identifiers, uniqueness and atomic changes. Rehearse the migration with existing fictional rows and the previous app version.",
    "Retry the same write twice and verify the intended count. Roll back the application in staging and read an older record.",
  ],
  identity: [
    "Sign-in and account recovery",
    "Identify the existing sign-in library, session lifetime, recovery method and privileged roles.",
    "Use verified server sessions for each private action. Use the framework's expiring single-use recovery flow and protect privileged roles with MFA. Keep credentials out of logs.",
    "Sign out and reopen a private record. Reuse a consumed recovery link in a test mailbox. Confirm denial in both cases.",
  ],
  hosting: [
    "Deploy on the approved host",
    "Find the existing deployment and rollback procedure, environment, budget and owner.",
    "Keep the approved host, health checks, scoped secrets and deployment workflow. Rehearse a rollback in staging.",
    "Open the preview, complete the first task, restore the previous revision and repeat.",
  ],
  experience: [
    "Languages and accessibility",
    "Inspect the existing translation catalogs, locale selection and supported devices.",
    "Use the existing framework's localization mechanism. Set page language, label controls, format currency and dates by locale, and keep focus visible.",
    "Complete the first task by keyboard at phone width and 200% zoom. Check the same amount and date in each supported locale.",
  ],
  recovery: [
    "Restore and retry",
    "Choose the approved storage system's backup method and agree on acceptable downtime and data loss.",
    "Protect independent backups. Restore a disposable copy with the native tools. Reapply deletion decisions before reopening it.",
    "Compare fictional records before and after restore, retry a save and record the actual recovery time.",
  ],
  files: [
    "Private files",
    "Identify the existing private file store and its size and retention limits.",
    "Validate content and size, quarantine uploads, authorize each download and preview, and enforce revocation with the approved provider.",
    "Open a fictional file as its owner and as an unrelated test user. Repeat after removing the owner's access.",
  ],
  payments: [
    "Hosted checkout",
    "Use the project's approved payment provider and sandbox with separate credentials.",
    "Verify provider notifications, reconcile amount and currency, and fulfill once per order. Handle refunds and delayed payments.",
    "Repeat a sandbox notification and check one fulfillment. Review a refund and the corresponding order state.",
  ],
};
const device = {
  workflow: [
    "First browser workflow",
    "Agree a fictional input and a visible outcome.",
    "Build the smallest browser interaction. Keep parsing local and render imported text safely. Add storage only if the owner selected it.",
    "Compare the visible result with the source and repeat with empty input.",
  ],
  security: [
    "Protect browser data",
    "Map file input, display, exports and any network calls.",
    "Validate file type and size, treat cell values as data and render them as text. Keep workbook contents out of logs, telemetry and network requests.",
    "Use a fictional file and review the browser network trace during import. Verify no worksheet contents are sent.",
  ],
  privacy: [
    "Review local data handling",
    "List each field, its purpose and where it lives. Include hosting logs if deployed.",
    "Keep local processing and any export under the user's control. Document retention and how to clear browser data. Review the privacy worksheet before using real data.",
    "Close the tab or clear the test profile according to the selected retention model. Verify the expected result; inspect a fictional export if offered.",
  ],
  hosting: [
    "Preview and optional static hosting",
    "Open a local preview for the first check.",
    "If publication is needed, use the approved static host and review traffic logs and usage limits. Keep private records on the device.",
    "Open the preview in a second browser profile. It should start with no private records.",
  ],
};
export function scopedSkill(key, original, a) {
  const local = browserOnly(a) || isDevicePlan(a);
  let replacement = local && device[key];
  if (local && key === "recovery")
    replacement = [
      "Device backup",
      "Agree a backup file format and a restore point.",
      "Export versioned records and validate a restore into a fresh browser profile. Preserve the original file.",
      "Import twice and compare the counts and IDs with the original.",
    ];
  if (
    !replacement &&
    (a.stack !== "Starting fresh" ||
      local ||
      (a.relational === "No" && key === "records"))
  )
    replacement = portable[key];
  if (!replacement) return original;
  const [title, prepare, implement, verify] = replacement;
  const links =
    key === "experience"
      ? ["https://www.w3.org/WAI/test-evaluate/easy-checks/"]
      : key === "privacy"
        ? original.slice(5)
        : local
          ? ["https://developer.mozilla.org/en-US/docs/Web/API/File_API"]
          : ["https://asvs.owasp.org/"];
  return [
    title,
    "Apply within the owner's selected tools and data boundary.",
    prepare,
    implement,
    verify,
    ...links,
  ];
}
