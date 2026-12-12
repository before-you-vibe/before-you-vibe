import { versionControl } from "./locales/version-control.js";

// Title, trigger, preparation, implementation, verification, then source links. IDs are stable for saved interviews.
export const playbooks = {
  "version-control": [
    ...versionControl.en,
    "https://git-scm.com/docs/gitignore",
    "https://git-scm.com/docs/git-revert",
  ],
  "architecture": [
    "Design the smallest viable change",
    "Use before choosing tools or changing a project's structure.",
    "Read project instructions, manifests, tests and pending changes. Map the first user action from input to output and identify who owns each piece of state. On an existing project, run the current workflow first. Identify its callers and saved formats. Keep a reproducible baseline and a list of behaviors to preserve.",
    "Reuse conventions. Separate product rules from UI and external services. Prefer a static page, local program or single service until a constraint justifies more. Record one trade-off, cost, failure mode and reversal. Keep changes small, versioned and reviewable. Preserve other work. Decide execution environment, persistence, network and sharing independently. Map each service to its actual role. Local storage alone needs no API.",
    "Trace the action again. A new collaborator can start from a clean copy, run one documented command or equivalent step and undo the change without losing existing work.",
    "https://www.w3.org/TR/ethical-web-principles/"
  ],
  "workflow": [
    "First useful action",
    "When turning a vague idea into one observable result.",
    "Describe one actor, a fictional input, an action and the result in that person's words. Identify an error and one feature to defer. Check verbs and exclusions before reusing a template. A shop may need a gallery and a contact link only. Clarify who performs the action and what must never happen.",
    "Use the natural entry point of the chosen platform. Show a meaningful outcome with minimum infrastructure. For changes, define what should survive restart and what a second attempt should do.",
    "Try from a clean start, including the exception. For writes simulate lost confirmation on a test copy. Compare state after repeating the action with the agreed result. Record the steps for the beginner.",
    "https://www.w3.org/WAI/test-evaluate/involving-users/"
  ],
  "security": [
    "Security and trust boundaries",
    "Before handling input, credentials or private actions on any platform.",
    "Map protected data, actors, external input, privileged actions and trust boundaries. Treat imported files, model output and external text as untrusted data.",
    "Deny by default at the trusted layer. Validate type, size and allowed fields. Encode for the destination. Use platform secret storage, encrypted transport, least privilege and separate environments. Restrict retries, dependencies and logs. For cookie-based web writes check origin and CSRF protection. Use secure session cookies, CSP and private caching.",
    "Verify permitted and denied cases per action, including another owner. Inspect error logs and build outputs for secrets. Review dependency updates, rotation, logout and cached data. Record residual risks before release.",
    "https://asvs.owasp.org/",
    "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html",
    "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
  ],
  "experience": [
    "Usability and accessibility",
    "For a user-facing task on any platform.",
    "Identify the primary action, input methods, assistive technology and supported screen sizes.",
    "Use native semantics, meaningful labels, predictable focus, readable contrast and a recovery path. Cover loading, empty, error, success and offline states where relevant. Avoid color-only feedback. Keep the primary action obvious. For public pages verify page title, search visibility as intended, share preview, accurate hours and how the owner updates content.",
    "Complete and correct the task with keyboard and screen reader where supported. On the web check 200% zoom and 320 CSS pixels. Test focus return for existing menus and dialogs. Record untested devices. For a contact link, open a second item on a phone. Without sending or calling, verify destination and selected item in the draft when applicable.",
    "https://www.w3.org/WAI/WCAG22/quickref/"
  ],
  "testing": [
    "Regression tests and evidence",
    "For a new behavior, defect or refactor.",
    "Identify the existing test command and baseline. Specify input, expected result and one exception before changing code. For a bug first reproduce it on a disposable copy. Preserve the first failure. Minimize the example and trace the first divergence from the last working revision. If reproduction fails, state what evidence is missing.",
    "Test rules in isolation, storage and permissions at their real boundary, then one complete user journey. Automate recurrent failures. Isolate time, data and external side effects. Run affected tests, static checks and the project's release gate as appropriate. Fix the cause with a reversible change. Recheck adjacent behavior. Label simulations explicitly. A preview cannot establish persistence, concurrency or real access enforcement.",
    "Record revision, environment, commands, observed outcome and untested cases in VERIFICATION.md. A regression test must detect the original failure and pass after the fix. Never change expectations merely to pass.",
    "https://www.w3.org/WAI/test-evaluate/involving-users/"
  ],
  "performance": [
    "Performance and resource use",
    "For slow tasks, metered services or before a first release.",
    "Choose a user action, realistic device, typical and largest expected data volume. Set a time and resource target with a reason. Establish a repeatable baseline.",
    "Measure cold and warm runs. Separate rendering, CPU, memory, network bytes, storage calls and external waits. On the web inspect LCP, INP and CLS where measurable. Distinguish field from lab data. Optimize the largest measured delay first. Bound caches and clear private entries on access changes. For metered services compare normal and peak monthly usage. Include recurring fees, storage, requests, transfers and retries. Cite pricing date and assumptions. Agree on a cap and fallback. Distinguish alerts from enforced limits. For a strict quota reserve units atomically before each billable attempt.",
    "Repeat with the same inputs. Report sample size, median, tail latency if supported, memory and cost before and after. Compare outputs and permissions. Flag missed targets. Use only authorized test environments for load. For strict quotas, simulate two simultaneous requests for the last unit. Only one reaches the mock provider. Retries stay blocked until renewal. Check that service resumes.",
    "https://web.dev/articles/vitals",
    "https://docs.cloud.google.com/billing/docs/how-to/budgets",
    "https://sre.google/sre-book/monitoring-distributed-systems/"
  ],
  "localization": [
    "Internationalization and localization",
    "For multilingual content, regional formats or time zones.",
    "Identify supported languages, fallback, market, currency, calendar, time zone and what must remain untranslated. Keep original values independent of display.",
    "Use Unicode throughout, complete messages, named variables and locale plural rules. Cover notifications, errors and accessible names. Preserve state when switching locale. Use logical layout and text direction for mixed scripts. Check key parity and placeholders in CI.",
    "Test zero, one and many, missing keys, long and right-to-left labels, monetary rounding, civil dates and a time-zone transition. Switching locale keeps record identity, value and permissions.",
    "https://www.w3.org/International/quicktips/",
    "https://www.w3.org/International/questions/qa-html-dir"
  ],
  "identity": [
    "Sign-in and account recovery",
    "Use when implementing sign-in, session checks or recovery in the project’s identity system.",
    "Identify the existing sign-in library, session lifetime, recovery method and privileged roles.",
    "Use verified server sessions for each private action. Use the framework's expiring single-use recovery flow and protect privileged roles with MFA. Keep credentials out of logs.",
    "Sign out and reopen a private record. Reuse a consumed recovery link in a test mailbox. Confirm denial in both cases.",
    "https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html",
    "https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html"
  ],
  "ownership": [
    "Multi-tenant membership & revocation",
    "Use when customers or teams share one application with isolated records.",
    "Confirm whether the product has one shared group, several isolated workspaces with one active membership per user, or users in multiple workspaces. For one group, apply its actual roles and record ownership. For isolated workspaces, give each private resource a workspace and model membership between verified user, workspace and role. Enforce a unique membership pair and, when required, a single active workspace per user.",
    "Derive identity from the verified session and check current membership and capability on every protected operation. The URL selects a requested workspace. Apply the same scope to lists, search, invitations, files, cache keys and jobs that exist in the product. Check queued exports when they run and when they are downloaded. Let only the designated role revoke membership and invalidate affected caches.",
    "Use the revocation timing in PRODUCT_SPEC.md. In a single group, revoke one member and verify another retains access. For exclusive membership a second assignment fails without disturbing the first. For multiple memberships let Alex open Acme and Birch, then revoke only Acme. At the agreed time Acme denies access while Birch still opens. Test each real path separately.",
    "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html",
    "https://www.postgresql.org/docs/current/ddl-rowsecurity.html",
    "https://cheatsheetseries.owasp.org/cheatsheets/Multi_Tenant_Security_Cheat_Sheet.html"
  ],
  "api": [
    "API contracts and asynchronous work",
    "For remote operations, events or queues.",
    "List caller, resource, tenant, allowed fields, version and failure contract. Preserve compatibility for deployed clients.",
    "Validate requests and responses. Authorize each object and action, including at job execution and delivery. Bound payload, rate, deadline and queue per tenant. Deduplicate writes by tenant and operation. Retry transient errors only with safe replay, backoff and a limit. Keep secrets out of errors.",
    "Test duplicate and late responses where possible. If jobs exist, change permission while one is queued. Expect one authorized effect, no stale overwrite or private delivery after revocation takes effect per PRODUCT_SPEC.md, and a traceable error.",
    "https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html",
    "https://cheatsheetseries.owasp.org/cheatsheets/Multi_Tenant_Security_Cheat_Sheet.html"
  ],
  "records": [
    "Records and data changes",
    "Use when changing persistent records, relationships or constraints in an existing store.",
    "Identify the existing store, constraints and migration history. For dates, amounts or bookings, document the stored type, precision and zone semantics before changing the schema.",
    "Use its native migrations and data access layer. Enforce ownership, stable identifiers, uniqueness and atomic changes. Rehearse the migration with existing fictional rows and the previous app version.",
    "Retry the same write twice and verify the intended count. Roll back the application in staging and read an older record.",
    "https://martinfowler.com/bliki/ParallelChange.html"
  ],
  "data-access": [
    "Safe and efficient data access",
    "When persistent data is read, written or queried.",
    "Confirm the actual engine, version, client and consistency guarantees. Use its section in data-store.md. Trace the most frequent query and largest tenant with representative synthetic data.",
    "Authorize at the trusted boundary. Restrict credentials and fields. Bind values, allowlist operators and sort keys, isolate tenants. Bound page size, use stable ordering and a cursor when appropriate. Batch N+1 reads. Keep transactions short, constrain retries and connection budgets across replicas.",
    "Inspect native plan or read metrics before and after each index. Compare rows or bytes read, p95 with enough samples, write cost and storage. Check pagination ties, concurrent writes, revoked access and rollback.",
    "https://cheatsheetseries.owasp.org/cheatsheets/Database_Security_Cheat_Sheet.html",
    "https://cheatsheetseries.owasp.org/cheatsheets/Query_Parameterization_Cheat_Sheet.html"
  ],
  "rls": [
    "PostgreSQL row security",
    "For PostgreSQL including Supabase Data API, once chosen.",
    "Inventory exposed tables, views, functions, grants and effective roles. Runtime accounts must lack ownership, elevated and bypass rights. Check whether owner enforcement is required.",
    "Default deny. Verify read and write policies for existing and new rows. For Supabase Data API use verified Auth and membership. For trusted server SQL scope identity and tenant to one transaction and connection. Index policy lookups.",
    "Use the restricted driver. Test missing context, reader and editor. Where applicable try equal local IDs across tenants. At the revocation time in PRODUCT_SPEC.md verify denial and continued access to unaffected data. Repeat with pooled reuse after commit and rollback when supported.",
    "https://www.postgresql.org/docs/current/ddl-rowsecurity.html",
    "https://supabase.com/docs/guides/database/postgres/row-level-security"
  ],
  "neon": [
    "Neon connection review",
    "Only for an explicitly selected Neon database.",
    "Verify project, region, compute limits and branch contents. Use isolated synthetic data.",
    "Separate pooled application access from migration privileges. Require verified TLS, bounded connections across replicas and a rotation procedure. Review branch inheritance and restore window.",
    "Check the actual runtime role cannot alter schema. Alternate two users on one pooled connection and confirm no state survives requests. Rehearse reconnecting and restoring.",
    "https://neon.com/docs/connect/connection-pooling"
  ],
  "indexeddb": [
    "IndexedDB for a single-device app",
    "Use for private single-device collections without server-side sharing or account recovery.",
    "Give each record a stable ID. Define a versioned object store and indexes only for actual lookups. Plan a migration before increasing the database version.",
    "Group related writes in one readwrite transaction and report success only on completion. Handle quota errors with a visible retry or export action. Use a versioned JSON export, validate types and sizes on import, and upsert by ID. Anyone with access to this browser profile may access its data.",
    "Save offline, close and reopen the browser. Import the same fictional backup twice into a clean profile. Verify IDs, counts and values. Clear site data on the disposable profile and rehearse restoration. Measure latency with a realistic collection.",
    "https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API",
    "https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria"
  ],
  "files": [
    "Private files",
    "Use when the product accepts private uploads or serves files, previews or signed links.",
    "Identify the existing private file store and its size and retention limits.",
    "Authorize each upload, download and preview against the current owner or workspace. For direct uploads, scan a sealed copy or pinned version and serve those exact bytes. A signed URL may be reusable until expiry. For next-request revocation, use an authenticated download handler and control caching.",
    "Retrieve a harmless file as its owner, then revoke access and try the same preview and link. Check the agreed expiry or denial. Use the normal upload flow for two harmless revisions. Check that the downloaded bytes match the approved revision.",
    "https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html",
    "https://developers.cloudflare.com/r2/api/s3/presigned-urls/",
    "https://www.backblaze.com/docs/cloud-storage-s3-compatible-api",
    "https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html"
  ],
  "privacy": [
    "Personal data, export & deletion",
    "Use to assess personal data, tracking, retention and applicable rights before a feature reaches real people.",
    "Trace the first workflow through the browser, host, logs and providers. Record what each party receives, why, for how long and in which markets. Open the worksheet for the applicable obligations and unresolved decisions.",
    "Choose a rights-request channel proportionate to the data and verify the requester. Where records are held, scope exports to that person or workspace, document retention exceptions, and track deletion across stores, processors and backups. For an ephemeral tool, inspect the actual network and storage before describing what stays on-device.",
    "Use a fictional request to verify the chosen procedure. Inspect any export for another person’s data, repeat a deletion if supported, and record what remains and why. Rehearse the applicable incident and tracking decisions with the reviewer.",
    "https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng"
  ],
  "payments": [
    "Hosted checkout",
    "Use when connecting an order or entitlement to a payment with the approved checkout provider.",
    "Use the project's approved payment provider and sandbox with separate credentials.",
    "Use the chosen provider’s signature verification with its required inputs. PayPal uses the registered webhook ID and transmission headers. Square uses the configured notification URL and raw body. Stripe uses the endpoint secret and raw body. Match the provider’s current payment, merchant, amount and currency to the stored order. Record the transition and a uniquely keyed delivery task atomically before acknowledging. Fulfill from that task, reusing its key on retry.",
    "Deliver a duplicate and an older notification in the sandbox. Interrupt and resume delivery. Verify a single fulfillment against the seller’s order, pending payments grant no paid access, and a refund applies the agreed entitlement rule.",
    "https://developer.paypal.com/api/rest/webhooks/rest/",
    "https://developer.squareup.com/docs/webhooks/step3validate",
    "https://docs.stripe.com/webhooks"
  ],
  "recovery": [
    "Restore and retry",
    "Use when planning recovery targets or rehearsing restoration of the existing data store.",
    "Choose the approved storage system's backup method and agree on acceptable downtime and data loss.",
    "Protect independent backups. Before restoring a disposable copy with native tools, isolate it from live services. Pause any queues and simulate email, webhooks and payments. Reapply deletion decisions before reopening.",
    "Compare fictional records before and after restore, retry a save and record the actual recovery time. For queued work, reconcile one completed and one pending job with the simulated provider. Resume in isolation. Only the pending job runs once, with no live effects.",
    "https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final"
  ],
  "hosting": [
    "Deploy on the approved host",
    "Use when publishing a site or service on the chosen host or rehearsing rollback.",
    "Find the existing deployment and rollback procedure, environment, budget and owner.",
    "Read the host’s preview and production settings for the chosen project and region. Isolate credentials and configure readiness and ongoing error alerts. When data changes, apply the reviewed migration once and keep the previous app version compatible with the expanded schema. Record the usage limit and alert recipient.",
    "Open the preview over HTTPS and complete the first task. Restore the previous application revision in staging and read the existing test record if the app stores data. Confirm the revision and the recipient of a test alert. After authorized release, check the live URL and revision in a fresh session. Repeat a read-only step without real data. On failure follow the agreed rollback criteria and recheck.",
    "https://vercel.com/docs/deployments/rollback-production-deployment",
    "https://render.com/docs/deploys",
    "https://docs.railway.com/deployments/healthchecks"
  ],
  "operations": [
    "Delivery and maintenance",
    "Before shipping or changing a running service.",
    "Record revision, reproducible build, dependency locks, test gates, configuration and responsible person. Agree on a failure signal and rollback condition.",
    "Separate test and production credentials. Deploy the tested artifact with minimal permissions. Track errors, latency, traffic, saturation and cost by service without sensitive logs. Check migration compatibility. Define update cadence and a short incident procedure. For local tools document installation, update and rollback instead. Before sharing record the audience, open risks, last verified revision and who maintains it.",
    "For a service, simulate a harmless failure in staging. Verify alert delivery and diagnosis, roll back and time recovery. For a local tool test a clean install and recovery of previous data. A second person should be able to repeat the critical task from the handoff.",
    "https://sre.google/sre-book/monitoring-distributed-systems/"
  ]
};
