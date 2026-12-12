# Historical technical skill review

See [version 1.2](RELEASE-1.2.md) for the current catalog. Compare the [1.1 changes](RELEASE-1.1.md) and [1.0.4 review](REVISIONE-SKILL-1.0.md).

## Catalog 1.0.0 · 2 December 2026

Each of the eleven recipes now has a standalone, editable check sheet. It contains the same fictional starting point, action and expected result as the ZIP. A blank sheet covers custom apps. The person running the check records their environment, what they saw and whether they got stuck. The home page links directly to these sheets and the starter links existing app owners to their first check.

The accessibility skill now rehearses three failures found on the BYV website. Open the mobile menu and activate both ends, tap the download and check which file arrives, and inspect the accessible name of the logo when the visible label disappears. On the revised Italian home page at 390 CSS pixels, the menu began 27 pixels inside the viewport. All five tested widths allowed the laboratory download and the keyboard dismissal. Physical-device assistive technology remains part of the [participant pilot](PILOT.md).

## Catalog 0.8.0 · 2 December 2026

The complete download now takes the adopting project's database, authentication, deployment and payment choices as its starting point. Each full edition contains 14 skills, eight linked provider examples, five browser-specific alternatives and 11 worked lessons. The entry instructions keep the kit in a separate directory so an existing project's README and license survive adoption. [Agent implementation trial](AGENT-TRIALS.md)

| Risk found on rereading the distributed files | Change and observable check |
| --- | --- |
| An old interview answer could direct an agent to provision Neon after the owner chose browser memory or an existing SQLite database. | Preserve the old note as a reference. Tests also cover the case where the owner keeps Neon and the procedure should remain active. |
| An unanswered access or storage decision could still produce a real hosting or identity task. | Generate a fictional rehearsal and mark the dependent implementation checks as blocked. An open market decision can coexist with unrelated local development. |
| Formatting a date or price could change its business meaning. | The five editions include worked expectations for date-only invoices, missing and repeated local times, currencies with different scales, mixed totals, plural rules and fallback. [Worked cases](../examples/portal/reference/international-values.md) |
| A language choice could be mistaken for a legal jurisdiction. | Work through a Québec business sending personal information to a supplier outside the province. The worksheet records who handles which data, what review is required and which decisions remain open before release. [Legal worksheet and official sources](../examples/portal/reference/privacy-review.md) |
| Service instructions could become obsolete or promise eligibility in a particular country. | Refresh provider notes and link to current terms for the actual account and region. Railway's worked example identifies when an existing file remains usable and how to verify the applied settings for a new service. [Railway configuration](https://docs.railway.com/config-as-code) · [AWS Free Tier](https://aws.amazon.com/free/free-tier-faqs/) · [Supabase project pausing](https://supabase.com/docs/guides/platform/free-project-pausing) |

The local site served all 60 ZIPs (the starter and 11 recipes in each of five languages). Every GET response matched the generated archive byte for byte, and HEAD reported its length. A separate ZIP reader checked the archives and their ten embedded workbooks. All 2,810 relative Markdown link occurrences resolved to a packaged file. The Codex skill validator accepted the 14 exported SKILL.md files in each archive. The full project suite passed 57 tests with zero skips.

The French trial exercises two offices sharing the same invoice number, two output languages, two time zones and loss of one membership in an existing application. The Italian offline CSV and restricted PostgreSQL checks are documented under the earlier release. Compliance and accessibility of a deployed product require evidence from that product and its markets.

## Catalog 0.7.0 · 2 December 2026

The complete download includes 14 skills, 11 worked lessons and a ten-decision worksheet. Start with the user's first task. Choose the tools, legal review and tests that apply to that task. The guided edition links the worksheet to its active skills. The full edition uses the same worksheet and lets the owner mark a feature outside scope and record when to revisit it. [Worked portal worksheet](../examples/portal/BUILD_DECISIONS.md)

| Decision | Evidence the adopting project can collect |
| --- | --- |
| 1. Tools and database | Trace where the input goes and what survives restart. Record the selected data path, actual runtime role, driver version, limits and a repeatable read/write check. For a browser-only calculation inspect network and storage during import. |
| 2. Applicable law | For each market and feature record the facts, official source, applicable duty, reviewer and evidence. The worksheet includes conditional checks for privacy, tracking, consumer sales, accessibility, third-party licenses and AI features. |
| 3. Ownership and tenants | Test personal, group or workspace access according to the brief. For legacy records, verify the owner mapping before enforcing tenant keys. With two memberships, revoking one must preserve the other. |
| 4. Languages and accessibility | Exercise the requested languages, fallback, errors, long text, keyboard and assistive technology. Keep the currency and time zone of the underlying event when changing presentation. |
| 5. First outcome and scope | Write down the starting fixture and expected result before implementation. Another person should be able to reproduce the task from the ordinary entry point. |
| 6. Identity and application security | Compare allowed and denied operations for actual roles. Inspect the recovery flow, secret handling, dependency ownership and logs appropriate to the deployment. |
| 7. Integrity and integrations | Repeat a write after losing its response. Race two relevant changes or replay a provider notification and count the durable business effects. |
| 8. Migration and recovery | Migrate representative old records. Restore data and files into an isolated target, reconcile deletions and measure recovery time and data loss. |
| 9. Performance and cost | Time the first task with typical and maximum supported input. Estimate metered usage at a busy month's volume and record what happens at the spending ceiling. |
| 10. Release and operations | Reopen the distributed local build or rehearse an interrupted task, alert and rollback on the selected hosting stack. Record the release revision and user-visible result. |

The data-store guide distinguishes PostgreSQL accessed by a trusted server from Supabase's browser-facing Data API. Aiven's Free PostgreSQL service limit is per organization. The legal worksheet asks the operator to document the territorial scope of each duty. WCAG testing and a jurisdiction's legal accessibility obligations each need their own evidence. [Data-store guide](../examples/portal/reference/data-store.md) · [Aiven Free limits](https://aiven.io/docs/products/postgresql/concepts/pg-free-tier) · [Legal worksheet](../examples/portal/reference/privacy-review.md) · [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

### Checks performed

- The local site served the full archive and each of the eleven recipes in English, Italian, Spanish, Brazilian Portuguese and French. All 60 HTTP downloads matched the generated ZIP bytes. Standard ZIP readers verified the checksums. The skill validator accepted all 840 exported skill files. The project release suite passed 52 tests.
- PostgreSQL 17.11 ran the schema and isolation exercise in a disposable cluster. A Node client used a restricted runtime login and a pool of one connection. Switching users and workspaces returned the expected document even when IDs matched, and transaction context cleared after commit and rollback.
- An independent agent received an Italian full starter during the review and built a single-user offline CSV invoice viewer. Chrome imported the supplied fixture through the file picker. Keyboard selections gave March 2 / EUR 200, April 1 / EUR 50 and February 0 / EUR 0. A malformed header produced an Italian error. Reimport recovered and reload cleared the input. No HTTP, HTTPS or WebSocket request appeared during the task. The trial prompted a clearer choice between the CSV and XLSX fixtures and an explicit verification entry for the chosen exercise.

These checks covered generated instructions, one local prototype and the reference PostgreSQL implementation. Hosted account settings, actual buyer or learner journeys, screen-reader testing of the resulting app and market-specific legal decisions require work on the adopting product.

## Earlier review · catalog 0.5.0

Reviewed 1 December 2026. The existing kit provided transaction-scoped PostgreSQL identities, role checks, payment reconciliation and a restore exercise. The remaining gaps concerned service configuration, operational evidence and decisions that belong to the product owner. Each row below identifies a change and what an implementation team still needs to prove.

| Skill | Change in the kit | Evidence to collect for your implementation |
| --- | --- | --- |
| Workflow | Separate learners, instructors and enrollment from the first completion task. | Retry after a lost confirmation and record the observed result. |
| Neon | Use fictional development data, separate project roles and rehearse credential rotation. | Restricted login can reconnect after rotation and cannot change the schema. |
| Records | Make a lesson completion unique within an enrollment and transactionally update progress. | Concurrent completion gives one result. A staged schema change works with the previous release. |
| Identity | Cover privileged MFA, recovery link expiry and session invalidation. | Exercise registration, recovery, account changes and sign-out in a test mailbox. |
| Web security | Add dependency ownership, secret rotation and a role-by-operation review aligned with OWASP ASVS. | Examine private caching, output encoding, access checks and redacted logs. |
| Workspace ownership | Recheck authorization for queued jobs and downloads. | Revocation stops a queued export from being delivered and preserves other memberships. |
| Row-level security | Review effective grants, views, functions and operations beyond row policies. | Test the actual runtime login and sequential identities on its connection pool. |
| Hosting | Verify applied health checks, alert routing, environment secrets and compatibility on rollback. | Record a staging restart, a monitored user task and the deployed revision. |
| Languages and accessibility | Include field groups, focus, zoom, labels, long translations and manual testing. | Record keyboard and screen-reader results for a real task in each supported language. |
| Files | Quarantine uploads and cover previews, object versions and caches. | Check access before and after revocation using harmless fixtures. |
| Recovery | Set downtime and data-loss targets, isolate backup permissions and reapply deletions. | Measure an isolated restore and show previously deleted records stay inaccessible. |
| Privacy | Add an applicability assessment and worksheet covering legal basis, vendors, transfers, rights, children, DPIA screening and incidents. | Assign a reviewer and document decisions for the actual markets, people and providers. |
| IndexedDB | Use a browser object store for an eligible single-device project. Teach transaction completion, quota failures, export and schema-versioned import. | Restore two fictional records to a fresh profile, retry the import, and check the count and values. |
| Payments | Separate live and test credentials, rehearse delayed payments and refunds. | Reconcile sandbox orders and show the agreed course entitlement after each transition. |

The BYV test suite exercises planning, branching, MCP and the generated artifacts. Provider-side controls, legal decisions, incident response, screen-reader usability in the resulting app and real recovery times require evidence from that app. Every generated verification log starts at **Not run**.

[OWASP ASVS](https://asvs.owasp.org/) · [PostgreSQL row security](https://www.postgresql.org/docs/current/ddl-rowsecurity.html) · [WCAG quick reference](https://www.w3.org/WAI/WCAG22/quickref/) · [EDPB guide](https://www.edpb.europa.eu/sme/learn-the-basics/data-protection-basics_en)
