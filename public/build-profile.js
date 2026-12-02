import { profileText } from "./locales/build-profile.js";
import { isDevicePlan } from "./decisions.js";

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
  if (browserOnly(a)) return keep + t("browser");
  if (isDevicePlan(a)) return keep + t("device");
  if (existing) return keep + t("project");
  if (a.stack !== "Starting fresh") return t("before");
  if (a.store === "No") return t("noStore");
  if (a.store === "Yes" && a.relational === "Yes") return t("relational");
  return t("smallest");
}

// Guided kits select one procedure. The full library also distributes the matching alternatives.
export const portable = {
  rls: [
    "PostgreSQL row policies in the existing application",
    "Use when enforcing or changing tenant isolation on the project’s existing PostgreSQL data path.",
    "Verify the actual database version, runtime role and account boundary in a disposable copy.",
    "Identify the runtime role and how the application reaches PostgreSQL. For a Supabase Data API use its verified Auth subject in policies. For trusted server SQL bind the verified subject to the current transaction on one connection. Use the project’s own migrations. Keep DDL and bypass roles outside normal requests.",
    "Check access with the runtime login for two fictional users. Revoke one membership and repeat in the same session. Review grants, views and connection pooling before launch.",
    "https://www.postgresql.org/docs/current/ddl-rowsecurity.html",
    "https://supabase.com/docs/guides/database/postgres/row-level-security",
  ],
  records: [
    "Records and data changes",
    "Use when changing persistent records, relationships or constraints in an existing store.",
    "Identify the existing store, constraints and migration history. For dates, amounts or bookings, document the stored type, precision and zone semantics before changing the schema.",
    "Use its native migrations and data access layer. Enforce ownership, stable identifiers, uniqueness and atomic changes. Rehearse the migration with existing fictional rows and the previous app version.",
    "Retry the same write twice and verify the intended count. Roll back the application in staging and read an older record.",
    "https://martinfowler.com/bliki/ParallelChange.html",
  ],
  identity: [
    "Sign-in and account recovery",
    "Use when implementing sign-in, session checks or recovery in the project’s identity system.",
    "Identify the existing sign-in library, session lifetime, recovery method and privileged roles.",
    "Use verified server sessions for each private action. Use the framework's expiring single-use recovery flow and protect privileged roles with MFA. Keep credentials out of logs.",
    "Sign out and reopen a private record. Reuse a consumed recovery link in a test mailbox. Confirm denial in both cases.",
    "https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html",
    "https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html",
  ],
  hosting: [
    "Deploy on the approved host",
    "Use when releasing a server application or rehearsing rollback on the selected host.",
    "Find the existing deployment and rollback procedure, environment, budget and owner.",
    "Read the host’s preview and production settings for the chosen project and region. Isolate credentials and configure readiness and ongoing error alerts. When data changes, apply the reviewed migration once and keep the previous app version compatible with the expanded schema. Record the usage limit and alert recipient.",
    "Open the preview over HTTPS and complete the first task. Restore the previous application revision in staging and read the existing test record if the app stores data. Confirm the revision and the recipient of a test alert.",
    "https://vercel.com/docs/deployments/rollback-production-deployment",
    "https://render.com/docs/deploys",
    "https://docs.railway.com/deployments/healthchecks",
  ],
  experience: [
    "Languages and accessibility",
    "Use when adding a locale, formatting user-visible values or making a task accessible in the existing interface.",
    "Inspect the existing translation catalogs, locale selection and supported devices.",
    "Use the existing message catalog for whole sentences, plurals, errors, accessible names and outgoing emails. Define the default and fallback. Preserve the chosen language, record ID, original user text and market across navigation. Set lang and dir for the script. Format each date and amount using the field’s calendar, zone and currency as applicable.",
    "In each requested locale complete the task and recover from an error with keyboard and screen reader. Check focus, long text, missing keys, 200% text and reflow at 320 CSS pixels. Try a calendar date and a timed event near midnight where applicable.",
    "https://www.w3.org/International/questions/qa-html-dir",
    "https://www.w3.org/WAI/WCAG22/quickref/",
    "https://www.w3.org/WAI/WCAG22/Understanding/reflow.html",
  ],
  recovery: [
    "Restore and retry",
    "Use when planning recovery targets or rehearsing restoration of the existing data store.",
    "Choose the approved storage system's backup method and agree on acceptable downtime and data loss.",
    "Protect independent backups. Restore a disposable copy with the native tools. Reapply deletion decisions before reopening it.",
    "Compare fictional records before and after restore, retry a save and record the actual recovery time.",
    "https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final",
  ],
  files: [
    "Private files",
    "Use when the product accepts private uploads or serves files, previews or signed links.",
    "Identify the existing private file store and its size and retention limits.",
    "Authorize each upload, download and preview against the current owner or workspace. For direct uploads, scan a sealed copy or pinned version and serve those exact bytes. A signed URL may be reusable until expiry. For next-request revocation, use an authenticated download handler and control caching.",
    "Retrieve a harmless file as its owner, then revoke access and try the same preview and link. Check the agreed expiry or denial. Use the normal upload flow for two harmless revisions. Check that the downloaded bytes match the approved revision.",
    "https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html",
    "https://developers.cloudflare.com/r2/api/s3/presigned-urls/",
    "https://www.backblaze.com/docs/cloud-storage-s3-compatible-api",
    "https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html",
  ],
  payments: [
    "Hosted checkout",
    "Use when connecting an order or entitlement to a payment with the approved checkout provider.",
    "Use the project's approved payment provider and sandbox with separate credentials.",
    "Use the chosen provider’s signature verification with its required inputs. PayPal uses the registered webhook ID and transmission headers. Square uses the configured notification URL and raw body. Stripe uses the endpoint secret and raw body. Match the provider’s current payment, merchant, amount and currency to the stored order. Record the transition and a uniquely keyed delivery task atomically before acknowledging. Fulfill from that task, reusing its key on retry.",
    "Deliver a duplicate and an older notification in the sandbox. Interrupt and resume delivery. Verify a single fulfillment against the seller’s order, pending payments grant no paid access, and a refund applies the agreed entitlement rule.",
    "https://developer.paypal.com/api/rest/webhooks/rest/",
    "https://developer.squareup.com/docs/webhooks/step3validate",
    "https://docs.stripe.com/webhooks",
  ],
};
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
    "Use for the first user task that runs entirely on the device.",
    "Agree a fictional input and a visible outcome.",
    "Build the smallest browser interaction. Keep parsing local and render imported text safely. Add storage only if the owner selected it.",
    "Compare the visible result with the source and repeat with empty input.",
    "https://developer.mozilla.org/en-US/docs/Web/API/File_API",
  ],
  security: [
    "Protect browser data",
    "Use when the browser handles private input, file imports or local exports.",
    "Map file input, display, exports and any network calls.",
    "Validate file type and size, treat cell values as data and render them as text. Keep workbook contents out of logs, telemetry and network requests.",
    "Use a fictional file and review the browser network trace during import. Verify no worksheet contents are sent.",
    "https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html",
  ],
  privacy: [
    "Review local data handling",
    "Use when documenting collection, retention or deletion of personal data on a device.",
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
    "Open the preview in a second browser profile. It should start with no private records.",
    "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website/Publishing_your_website",
  ],
};
const boundaryReview = [
  "Decide who can access the first workflow",
  "Use while the owner is deciding who can see the data or where the first workflow processes or stores it.",
  "Take one fictional input and trace it from entry through the visible result. List who needs it at each step and what should remain after closing the app.",
  "Sketch the flow with fictional data. Record the boundaries the owner confirms before selecting an identity service, database or deployment.",
  "Ask the owner who may read the example, what a second person should see and whether the example should survive reopening. Record open decisions in the brief.",
  "https://www.w3.org/TR/privacy-principles/",
];
export function scopedSkill(key, original, a, reviewingBoundary = false) {
  if (reviewingBoundary && key === "security") return boundaryReview;
  const local = browserOnly(a) || isDevicePlan(a);
  const usePortable = local || a.stack !== "Starting fresh" ||
    (a.relational === "No" && key === "records");
  return (local && device[key]) || (usePortable && portable[key]) || original;
}
