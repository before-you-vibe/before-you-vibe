import { presets } from "./presets.js";

export const recipeLessons = {
  dashboard: ["Excel invoice dashboard", "Keep the original workbook as the source while one person explores it.", "Shared corrections need a shared record. Contractor exports also need server-side authorization.", "Filter the sample invoices to March and compare the result with the spreadsheet.", "Start in browser memory for a private session. Add shared storage only when the same edits must reach other devices."],
  portal: [
    "Client portal",
    "Keep a workspace on every private document and validate current membership when serving the bytes.",
    "A document URL is convenient to share. A short-lived signed URL can outlive a revocation, so use a checked download handler when immediate revocation matters.",
    "Alex loses Acme access in the current session and can still download the Birch document.",
    "Shared documents need a trusted server. A device cache can hold a draft, subject to retention rules.",
  ],
  tracker: [
    "Personal reading log",
    "Give each entry a stable ID so tapping Save twice keeps one book entry.",
    "IndexedDB stores keyed objects in the browser and works without an account. Clearing the profile can erase the only copy. Export a versioned backup.",
    "Add one fictional title, reload, export, then import twice in a clean profile. Exactly one entry with its original date should appear.",
    "A single reader on one device can choose IndexedDB. Sync, shared devices and account recovery change the decision.",
  ],
  crm: [
    "Sales CRM",
    "Update the deal stage and amount in one transaction. Restrict lead information to the people handling the account.",
    "A shared pipeline needs consistent totals across staff. A solo, offline lead notebook can use IndexedDB if the owner accepts device-only storage and protects contact information.",
    "Two reps close the same fictional deal. Refresh the report and count its amount exactly once.",
    "Use server-side access rules for team pipelines. A solo notebook is a different scope.",
  ],
  booking: [
    "Booking calendar",
    "Make the database decide who gets the last slot, even when both screens say Available.",
    "A central schedule costs a network round trip. Local calendars are useful for drafting availability, but cannot arbitrate reservations from different customers.",
    "Reserve the final slot from two test accounts. Exactly one confirmation survives reload and the other customer sees new availability.",
    "Keep confirmed shared reservations on a trusted server.",
  ],
  shop: [
    "Online store",
    "Use the verified payment event and internal order to grant a purchase once.",
    "Hosted checkout reduces the payment data your app handles. Delivery can be delayed, repeated or refunded; never grant an order from the return page alone.",
    "Deliver the same sandbox payment twice. Check one fulfillment, one stock change and the agreed refund behavior.",
    "A local shopping basket is practical. Paid orders and stock need a shared system of record.",
  ],
  projects: [
    "Project board",
    "Keep a version on each task. If it changed since a teammate opened it, show the current task before overwriting.",
    "Local edits feel immediate. Sharing adds conflict resolution and server-side access checks.",
    "Two contributors change a fictional task from the same initial state. The second sees the first change and can reconcile it.",
    "A personal board fits IndexedDB. A collaborative board needs shared authoritative state.",
  ],
  courses: [
    "Learning platform",
    "Link each completion to one enrollment and lesson. Read progress using the identity verified on the server.",
    "Local practice is convenient for a self-study journal. Graded progress, instructor access and revocation need a trusted shared record.",
    "Anna completes one lesson twice. Bruno cannot read Anna’s progress. Revoking Anna leaves Bruno enrolled.",
    "Use shared records for the enrolled portal. A public read-only lesson can ship as static content.",
  ],
  community: [
    "Member community",
    "Apply moderation and visibility on every read, including replies and search results.",
    "Caching threads makes browsing faster. It also creates another place where moderation decisions must take effect.",
    "Hide a fictional thread. An ordinary member can no longer read it or its replies. An authorized moderator can inspect the decision.",
    "Use shared storage for membership and moderation. A private draft can stay on the device.",
  ],
  inventory: [
    "Inventory manager",
    "Record each stock movement with a stable reference and change the balance atomically.",
    "A personal collection can stay offline. Stock issued by several people requires a single authority for the last unit.",
    "Two staff members issue the last part. The ledger contains one successful issue and the balance stays at zero.",
    "Choose IndexedDB for a single-device personal collection. Use shared transactions for a stockroom.",
  ],
  helpdesk: [
    "Support desk",
    "Scope each ticket to its requester and explicitly separate public replies from internal notes.",
    "A unified timeline helps staff. The customer view needs its own access checks, including exports and notifications.",
    "Add an internal note and a public reply. Only the reply appears in the requester view; a second requester sees neither.",
    "Use server-side authorization for shared tickets. Local storage can hold an unsent ticket draft.",
  ],
};
export function recipeFor(a) {
  const entry = Object.entries(presets).find(([, p]) =>
    [p.title, p.answers.idea].includes(a.idea),
  );
  return entry && recipeLessons[entry[0]];
}
export const explanations = {
  dashboardMode: "Start with one workbook, share corrections across a team, or protect a separate export for each contractor. Each change brings a new responsibility.",
  editor: "Choose the place where you can see the files, inspect a change and open a preview. A visual app works without learning terminal commands.",
  agentPlan: "Start with access you already have. Open one project, try one task and check your included usage before comparing subscriptions.",
  runtime: "Browser-only processing leaves the original file on the device. A server introduces a data transfer even when the app saves nothing.",
  idea: "Describe the smallest useful product. A preset gives you a worked starting point. A custom idea lets you keep different assumptions. Compare the sample audience with the people you actually expect.",
  audience:
    "Include each participant in the first task. Extra roles bring extra access checks. Write what a learner, instructor or guest is allowed to see before designing a screen.",
  workflow:
    "Choose one action with a visible finish. A small first release is easier to verify. Put useful secondary features in the deferred list so your agent can finish this path first.",
  success:
    "Describe something another person can observe. A success message is cheap to show. Reopening the same record in a fresh session also checks that the data was saved.",
  later:
    "Deferred features reduce the first release’s cost and data footprint. Keep the list so they can be reconsidered without becoming accidental requirements.",
  access:
    "An account identifies a person. Authorization decides which record they may use. A personal device is a different boundary from a company workspace. Test with two unrelated identities when sharing is involved.",
  membership:
    "Membership ties a person to a workspace. Multiple memberships let a consultant serve several clients, but revoking one must leave the others intact.",
  remove:
    "Checking membership on each private request shortens the window after revocation. Long-lived cached permissions cost fewer lookups but can keep access active. Agree a time you can measure.",
  roles:
    "List operations such as read, edit, invite and remove for each role. Extra privileges increase damage from mistakes. Verify each operation at the server boundary with a fictional account.",
  signin:
    "Email links reduce passwords but require dependable delivery and expiry. Passwords need reset and session handling. Test whether a consumed recovery link can be used a second time.",
  exception:
    "Pick the first realistic interruption: a duplicate submission, lost connection or removal. Start with an ordinary user action and compare the committed state before and after.",
  expectedRecovery:
    "Define the user's next safe action. Blind retries can create duplicates. Reusing one operation ID and returning the saved result makes retries predictable.",
  store:
    "A static page can deliver a lesson without storing visits. Keeping progress makes return visits useful, and introduces ownership, deletion and recovery work.",
  data: "Give each field a purpose. Emails make recovery possible but introduce personal data. Use made-up examples and omit a field when the first workflow does not need it.",
  lifecycle:
    "Set who may export, who approves erasure, how long copies remain and what happens after restore. An export is itself a sensitive file.",
  recovery:
    "A backup is useful only if it restores. Define acceptable lost work and downtime, then time a restore into a separate environment. Check whether deleted records reappear.",
  files:
    "A private bucket keeps uploads away from public URLs. Check access before each download. Signed links reduce server work but may still work until expiry after a member is removed.",
  distribution:
    "A local prototype, an internal service and a paid product have different availability and support needs. A public service also needs someone to act on failure alerts.",
  markets:
    "Pick actual launch locations and identify relevant providers. Location affects privacy and consumer decisions. Leave this open until the owner knows the first market.",
  languages:
    "Each supported language needs translated interface text, date formatting and tests. Start with languages you can maintain. Store stable identifiers separately from translated labels.",
  device:
    "A keyboard, a small screen and a screen reader expose different problems. Choose checks a beginner can repeat, such as submitting a form and hearing the confirmation.",
  budget:
    "Write a currency, a ceiling and the owner's response at the limit. A free tier can stop serving requests. Decide how long users can wait and how much data can be lost.",
  stack:
    "Keeping familiar tools reduces migration cost. Starting fresh gives more freedom but adds operational choices. Ask who will update dependencies and restore the app.",
  existing:
    "List the tools and versions you can actually maintain. Confirm compatibility with a small rehearsal before changing a database or identity provider.",
  relational:
    "Related tables and constraints help keep shared orders, memberships and balances consistent. A collection of independent records can instead use a key-value or document store.",
  storage:
    "IndexedDB is a transactional, indexed object store on one browser origin. It avoids network latency and hosting costs, but browser quotas, eviction, device loss and lack of automatic sync matter. A managed database adds network dependency and operating limits in exchange for central coordination. Test export and import before trusting either choice.",
};
export const technologyNotes = [
  [
    "Next.js and TypeScript",
    "Typed server and browser code can share models. TypeScript catches development mistakes; validate real requests at runtime and keep secrets in server-only modules.",
  ],
  [
    "PostgreSQL, Neon and Drizzle",
    "PostgreSQL constraints and transactions protect shared records. Neon hosts it and Drizzle helps version schema changes. Check plan limits, review migrations and rehearse rollback with old data.",
  ],
  [
    "IndexedDB",
    "Browser transactions and indexes are useful offline. Data is tied to the site and browser profile. Handle quota errors, version the schema and verify a backup on another profile.",
  ],
  [
    "SQLite",
    "A local SQL file gives transactions and simple deployment for a single-server demonstration. Durable hosting needs a persistent disk and independent backups. Multiple server replicas require a deliberate storage design.",
  ],
  [
    "Better Auth and email",
    "An identity library handles sessions, but product permissions still belong to your server. Email recovery introduces a delivery dependency. Test expiry and reuse with a test mailbox.",
  ],
  [
    "Railway and GitHub",
    "A hosted deploy and versioned source make rollback easier. Runtime secrets, database migrations, spending limits and recovery remain separate responsibilities.",
  ],
  [
    "Private object storage and Stripe",
    "Private buckets support large files and hosted checkout keeps card entry with the provider. Recheck download authorization and reconcile asynchronous payment events on the server.",
  ],
  [
    "next-intl",
    "Message keys and locale formatting simplify translation. Every supported locale adds content review, layout and keyboard tests.",
  ],
];
export function lessonMarkdown(lesson, heading = (text) => text) {
  return (
    [
      "# " + heading("Learn the recipe"),
      lesson[0],
      "## " + heading("Principle"),
      lesson[1],
      "## " + heading("Trade-off"),
      lesson[2],
      "## " + heading("Try it"),
      lesson[3],
      "## " + heading("Storage choice"),
      lesson[4],
    ].join("\n\n") + "\n"
  );
}

export const boundaries = {
  "Excel invoice dashboard": ["contractor", "billing workspace", "invoice", "March totals EUR 200 for the original workbook."],
  "Client portal": [
    "consultant",
    "client workspace",
    "private document",
    "Only current members can read the document bytes.",
  ],
  "Personal reading log": [
    "reader",
    "personal collection",
    "reading entry",
    "Stable IDs preserve one entry per book after reimport.",
  ],
  "Sales CRM": [
    "sales representative",
    "sales team",
    "deal",
    "The closed deal contributes its value to the team total once.",
  ],
  "Booking calendar": [
    "customer",
    "booking account",
    "reservation",
    "One customer receives the final slot. The second sees remaining availability.",
  ],
  "Online store": [
    "customer",
    "customer account",
    "paid order",
    "Payment repetition leaves one fulfillment and one stock movement.",
  ],
  "Project board": [
    "contributor",
    "project",
    "task",
    "The second editor can inspect the latest version before overwriting it.",
  ],
  "Learning platform": [
    "learner",
    "course",
    "lesson progress",
    "Completion is counted once. Bruno cannot read Anna’s progress and retains his own enrollment.",
  ],
  "Member community": [
    "member",
    "community",
    "thread",
    "Ordinary members cannot reopen the hidden thread or its replies.",
  ],
  "Inventory manager": [
    "staff member",
    "stockroom",
    "stock movement",
    "One issue succeeds and the remaining balance is zero.",
  ],
  "Support desk": [
    "support agent",
    "support team",
    "ticket",
    "The requester sees only the public reply. Another requester sees neither reply.",
  ],
};
