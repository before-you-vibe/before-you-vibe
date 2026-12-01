# Technical skill review · catalog 0.5.0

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
