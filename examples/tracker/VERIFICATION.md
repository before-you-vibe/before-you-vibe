# Verification log

Catalog 1.0.4 · Brief revision 9f326598

Begin with FIRST_CHECK.md in your preview. Use the other checks with your agent. Keep the original expected results. For each run record Passed, Failed, Blocked or Not run, the implementation revision and redacted evidence. Recheck affected scenarios after changing the brief.

### V-01a · REQ-01

Setup
> A fictional first-time user from the stated audience.

Action
> Add a book with a title and reading date.

Expected
> The saved title and date appear after reopening the log.

Method: Manual rehearsal or equivalent automated scenario
Eligibility: Suggested inputs awaiting review
Status: Not run
Implementation revision / environment:
Actual result / evidence:

### V-02a · REQ-02

Setup
> Two independent test identities and a fixture owned by the first.

Action
> Open the fixture as each identity.

Expected
> Only the owner can read the fixture.

Method: Manual rehearsal or equivalent automated scenario
Eligibility: Suggested inputs awaiting review
Status: Not run
Implementation revision / environment:
Actual result / evidence:

### V-03a · REQ-03

Setup
> A new test profile with the stated identity method.

Action
> Rehearse the agreed sign-in and recovery behavior, or anonymous entry for a public task.

Expected
> Let the owner sign in and recover access using a verified email.

Method: Manual rehearsal or equivalent automated scenario
Eligibility: Suggested inputs awaiting review
Status: Not run
Implementation revision / environment:
Actual result / evidence:

### V-10a · REQ-10

Setup
> An empty test project.

Action
> Create a fictional record using the fields below and reopen it.

Expected
> The approved fields survive reload and belong to the expected owner.

Method: Manual rehearsal or equivalent automated scenario
Eligibility: Suggested inputs awaiting review
Status: Not run
Implementation revision / environment:
Actual result / evidence:

### V-11a · REQ-11

Setup
> A fictional record and the appointed reviewer.

Action
> Rehearse the approved export or deletion procedure and inspect retained copies.

Expected
> Only the reader can export and delete their entries. Keep entries until deleted.

Method: Manual rehearsal or equivalent automated scenario
Eligibility: Suggested inputs awaiting review
Status: Not run
Implementation revision / environment:
Actual result / evidence:

### V-12a · REQ-12

Setup
> A disposable test environment with an existing record.

Action
> Interrupt a save, recover, and retry once.

Expected
> Keep the typed title when a save fails and offer retry. Restore the latest available backup.

Method: Manual rehearsal or equivalent automated scenario
Eligibility: Suggested inputs awaiting review
Status: Not run
Implementation revision / environment:
Actual result / evidence:

### V-20a · REQ-20

Setup
> A narrow viewport and keyboard in each specified language.

Action
> Add a book using only the keyboard on a narrow screen.

Expected
> The stated task finishes, the result is understandable in the selected language, and focus remains visible.

Method: Manual rehearsal or equivalent automated scenario
Eligibility: Suggested inputs awaiting review
Status: Not run
Implementation revision / environment:
Actual result / evidence:

### V-21a · REQ-21

Setup
> The owner has the current provider terms and expected usage.

Action
> Compare the first release with the stated budget, regions and recovery limits.

Expected
> The owner records a decision and a response to reaching the limit.

Method: Owner review
Eligibility: Suggested inputs awaiting review
Status: Not run
Implementation revision / environment:
Actual result / evidence:

### V-04a · REQ-04

Setup
> The first workflow is in progress.

Action
> The reader submits the same entry twice.

Expected
> Store one entry and show the saved title.

Method: Manual rehearsal or equivalent automated scenario
Eligibility: Suggested inputs awaiting review
Status: Not run
Implementation revision / environment:
Actual result / evidence:

### V-24a · REQ-24

Setup
> A map of data flows including logs, providers and optional tracking.

Action
> Complete reference/privacy-review.md for the first release. Use fictional examples to rehearse a rights request and incident.

Expected
> The owner records applicability, evidence and unresolved questions. Any required safeguards have an assigned reviewer before release.

Method: Owner review
Eligibility: Suggested inputs awaiting review
Status: Not run
Implementation revision / environment:
Actual result / evidence:

### V-23a · REQ-23

Setup
> A signed-out visitor and an ordinary account.

Action
> Use the private entry point and an administrative action.

Expected
> Server handlers enforce each identity’s access; logs contain no session secrets.

Method: Manual rehearsal or equivalent automated scenario
Eligibility: Suggested inputs awaiting review
Status: Not run
Implementation revision / environment:
Actual result / evidence:

### V-41a · REQ-41

Setup
> A representative fictional input and a response-time target agreed for the intended device.

Action
> Run the first task at the typical and largest supported input sizes. Record size, elapsed time and outcome for both.

Expected
> Both runs meet the agreed time and produce the expected result. Record any missed target with its measured value.

Method: Manual rehearsal or equivalent automated scenario
Eligibility: Suggested inputs awaiting review
Status: Not run
Implementation revision / environment:
Actual result / evidence:

### V-42a · REQ-42

Setup
> A disposable deployment with its revision, rollback procedure and alert recipient recorded.

Action
> Rehearse an interrupted first task in staging. Inspect the operational signal, restore the agreed revision and repeat the task.

Expected
> The responsible person can find the failure without private data in logs. The first task succeeds on the restored release, including access to earlier records when the app stores data.

Method: Manual rehearsal or equivalent automated scenario
Eligibility: Suggested inputs awaiting review
Status: Not run
Implementation revision / environment:
Actual result / evidence:

### V-40a · REQ-40

Setup
> Ask your agent for a preview, the fictional input for your customized workflow and a clean starting screen.

Action
> Add a book with a title and reading date.

Expected
> The saved title and date appear after reopening the log.

Method: Manual rehearsal or equivalent automated scenario
Eligibility: Suggested inputs awaiting review
Status: Not run
Implementation revision / environment:
Actual result / evidence:

### V-50a · REQ-50

Setup
> Read project instructions, manifests, tests and pending changes. Map the first user action from input to output and identify who owns each piece of state.

Action
> Reuse conventions. Separate product rules from UI and external services. Prefer a static page, local program or single service until a constraint justifies more. Record one trade-off, cost, failure mode and reversal. Keep changes small, versioned and reviewable. Preserve other work.

Expected
> Trace the action again. A new collaborator can start from a clean copy, run one documented command or equivalent step and undo the change without losing existing work.

Method: Manual rehearsal or equivalent automated scenario
Eligibility: Suggested inputs awaiting review
Status: Not run
Implementation revision / environment:
Actual result / evidence:

### V-51a · REQ-51

Setup
> Identify the existing test command and baseline. Specify input, expected result and one exception before changing code. For a bug first reproduce it on a disposable copy.

Action
> Test rules in isolation, storage and permissions at their real boundary, then one complete user journey. Automate recurrent failures. Isolate time, data and external side effects. Run affected tests, static checks and the project's release gate as appropriate.

Expected
> Record revision, environment, commands, observed outcome and untested cases in VERIFICATION.md. A regression test must detect the original failure and pass after the fix. Never change expectations merely to pass.

Method: Manual rehearsal or equivalent automated scenario
Eligibility: Suggested inputs awaiting review
Status: Not run
Implementation revision / environment:
Actual result / evidence:

### V-52a · REQ-52

Setup
> Identify supported languages, fallback, market, currency, calendar, time zone and what must remain untranslated. Keep original values independent of display.

Action
> Use Unicode throughout, complete messages, named variables and locale plural rules. Cover notifications, errors and accessible names. Preserve state when switching locale. Use logical layout and text direction for mixed scripts. Check key parity and placeholders in CI.

Expected
> Test zero, one and many, missing keys, long and right-to-left labels, monetary rounding, civil dates and a time-zone transition. Switching locale keeps record identity, value and permissions.

Method: Manual rehearsal or equivalent automated scenario
Eligibility: Suggested inputs awaiting review
Status: Not run
Implementation revision / environment:
Actual result / evidence:

### V-53a · REQ-53

Setup
> Confirm the actual engine, version, client and consistency guarantees. Use its section in data-store.md. Trace the most frequent query and largest tenant with representative synthetic data.

Action
> Authorize at the trusted boundary. Restrict credentials and fields. Bind values, allowlist operators and sort keys, isolate tenants. Bound page size, use stable ordering and a cursor when appropriate. Batch N+1 reads. Keep transactions short, constrain retries and connection budgets across replicas.

Expected
> Inspect native plan or read metrics before and after each index. Compare rows or bytes read, p95 with enough samples, write cost and storage. Check pagination ties, concurrent writes, revoked access and rollback.

Method: Manual rehearsal or equivalent automated scenario
Eligibility: Suggested inputs awaiting review
Status: Not run
Implementation revision / environment:
Actual result / evidence:

### V-54a · REQ-54

Setup
> List caller, resource, tenant, allowed fields, version and failure contract. Preserve compatibility for deployed clients.

Action
> Validate requests and responses. Authorize each object and action, including at job execution and delivery. Bound payload, rate, deadline and queue per tenant. Deduplicate writes by tenant and operation. Retry transient errors only with safe replay, backoff and a limit. Keep secrets out of errors.

Expected
> Try a duplicate, a late result and a revoked membership with queued work. Expect one authorized effect, no stale overwrite or private delivery, and a traceable error.

Method: Manual rehearsal or equivalent automated scenario
Eligibility: Suggested inputs awaiting review
Status: Not run
Implementation revision / environment:
Actual result / evidence:

### V-55a · REQ-55

Setup
> Record revision, reproducible build, dependency locks, test gates, configuration and responsible person. Agree on a failure signal and rollback condition.

Action
> Separate test and production credentials. Deploy the tested artifact with minimal permissions. Track errors, latency, traffic, saturation and cost by service without sensitive logs. Check migration compatibility. Define update cadence and a short incident procedure.

Expected
> In staging, trigger a harmless failure. Verify alert delivery and diagnosis, roll back, repeat the critical task and document recovery time. For local releases test a clean install and recovery of previous data.

Method: Manual rehearsal or equivalent automated scenario
Eligibility: Suggested inputs awaiting review
Status: Not run
Implementation revision / environment:
Actual result / evidence:
