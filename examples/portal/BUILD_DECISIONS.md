# Ten decisions for the first release

Read the repository instructions, manifests, migrations and product brief first. For each decision, write one line with the choice, reason and evidence or check ID. If it is outside this release, name what would make you revisit it. For an unknown, name who can decide and which work depends on it. Continue independent work with fictional data. For changes, mark affected tests to repeat in PROJECT_STATE.md. Keep the prior observations.

Example for a personal invoice viewer — Process in browser memory. Closing the tab clears the rows. Revisit storage when a second person needs to edit the same invoices.

## 1. Tools and data store

Where does the first task run, what must survive a restart, and who shares it? Reuse the maintained stack. Choose memory, device storage or a shared service from those answers. Check the installed version, permissions and current provider limits before adding a service.

[architecture](skills/architecture/SKILL.md) · [records](skills/records/SKILL.md) · [data-access](skills/data-access/SKILL.md) · [reference/data-store.md](reference/data-store.md) · [FREE_ACCOUNTS.md](FREE_ACCOUNTS.md)

> …

## 2. Legal obligations

Identify the launch markets, people, data flows and paid or regulated features. Complete the linked worksheet for each applicable obligation. Record the source, accountable reviewer and release condition before activating the affected feature.

[privacy](skills/privacy/SKILL.md) · [reference/privacy-review.md](reference/privacy-review.md)

> …

## 3. Ownership and tenants

Decide whether records belong to a person, a shared group, a customer workspace or the public before defining keys. For shared records, name who may invite or revoke. If multiple memberships are allowed, remove one and verify the other still works. For exclusive membership, try a second assignment and confirm the original is preserved. Include exports and pending jobs when present. Confirm when revocation takes effect in PRODUCT_SPEC.md. Apply the same timing to each test.

[ownership](skills/ownership/SKILL.md) · [files](skills/files/SKILL.md)

> …

## 4. Languages and accessibility

Choose launch languages, fallback, currency and time zone before storing labels or dates. Check a real task in every supported language, including errors, keyboard focus and long text at phone width. For a single language, record it and the trigger for adding another.

[experience](skills/experience/SKILL.md) · [localization](skills/localization/SKILL.md) · [reference/international-values.md](reference/international-values.md)

> …

## 5. First outcome and scope

Write the actor, fictional input, visible result and one failure case. Put postponed features in the brief. Build one path from the normal entry point and have another person repeat it from the same starting state.

[workflow](skills/workflow/SKILL.md) · [FIRST_CHECK.md](FIRST_CHECK.md)

> …

## 6. Identity, secrets and dependencies

Map each private operation to an allowed role. Use environment-scoped credentials, record who owns updates and keep private data out of logs. For a browser-only tool, inspect network traffic during the first task. For a service, compare signed-out, ordinary and privileged sessions.

[security](skills/security/SKILL.md) · [identity](skills/identity/SKILL.md) · [api](skills/api/SKILL.md) · Before installing or updating dependencies, read [Check project dependencies](reference/dependencies.md).

> …

## 7. Integrity and external events

Name the rule that must survive a retry or overlapping writes. For bookings it could be one owner per slot. Enforce it where writes commit. Replay a lost response, concurrent edit or duplicate provider event as applicable, and count the durable effects.

[records](skills/records/SKILL.md) · [workflow](skills/workflow/SKILL.md)

> …

## 8. Migrations and recovery

Before changing persistent data, run the migration on fictional records from the previous version. Restore an independent copy and compare IDs, totals and deletions. Measure time and data loss against the agreed limits. For ephemeral input, check that closing the session discards it.

[recovery](skills/recovery/SKILL.md)

> …

## 9. Performance and cost

Agree a representative input size and acceptable wait for the slowest important task. Measure it on the intended device. For metered services, estimate a busy month from requests, storage and transfer. Record the ceiling and what the app does when it is reached.

[hosting](skills/hosting/SKILL.md) · [performance](skills/performance/SKILL.md)

> …

## 10. Release and operation

Record the revision, reproducible run command and expected outcome. For a hosted service, name who responds to failures, what signal they see and when to roll back. Rehearse a failed task and recovery in staging. For a local tool, reopen the distributed build in a fresh profile and repeat the first check.

[version-control](skills/version-control/SKILL.md) · [testing](skills/testing/SKILL.md) · [operations](skills/operations/SKILL.md) · [hosting](skills/hosting/SKILL.md) · [VERIFICATION.md](VERIFICATION.md) · [PROJECT_STATE.md](PROJECT_STATE.md)

> …
