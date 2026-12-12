# Verification log

Catalog 1.2.0 · Brief revision 2f74b2c6

Begin with FIRST_CHECK.md in your preview. Use the other checks with your agent. Keep the original expected results. For each run record Passed, Failed, Blocked or Not run, the implementation revision and redacted evidence. Recheck affected scenarios after changing the brief.

### V-01a · REQ-01

Setup
> A fictional first-time user from the stated audience.

Action
> Open a document belonging to the selected company.

Expected
> The correct company document opens and its title matches the selected record.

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
> Only members of the owning client workspace can read its records.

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
> Email sign-in with account recovery through a verified address.

Method: Manual rehearsal or equivalent automated scenario
Eligibility: Suggested inputs awaiting review
Status: Not run
Implementation revision / environment:
Actual result / evidence:

### V-07a · REQ-07

Setup
> Alex belongs to both Acme and Birch.

Action
> Open one record from each company before removal.

Expected
> Both records are available.

Method: Manual rehearsal or equivalent automated scenario
Eligibility: Suggested inputs awaiting review
Status: Not run
Implementation revision / environment:
Actual result / evidence:

### V-07b · REQ-07

Setup
> Alex can open a record in Acme.

Action
> An authorized manager removes Alex from Acme. Make a new request in the already-open session.

Expected
> Acme denies access and returns no record contents.

Method: Manual rehearsal or equivalent automated scenario
Eligibility: Suggested inputs awaiting review
Status: Not run
Implementation revision / environment:
Actual result / evidence:

### V-07c · REQ-07

Setup
> Alex was removed only from Acme and is still a member of Birch.

Action
> Open a Birch record in the applicable session.

Expected
> Birch continues to return its record.

Method: Manual rehearsal or equivalent automated scenario
Eligibility: Suggested inputs awaiting review
Status: Not run
Implementation revision / environment:
Actual result / evidence:

### V-07e · REQ-07

Setup
> Two test users with different management rights.

Action
> Attempt to invite and remove a fictional member as each user.

Expected
> Only company owners can invite or remove members.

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
> Company owners can request a company export or deletion. Review retention before inviting clients.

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
> Explain a failed upload and keep the previous file. Restore from a daily backup.

Method: Manual rehearsal or equivalent automated scenario
Eligibility: Suggested inputs awaiting review
Status: Not run
Implementation revision / environment:
Actual result / evidence:

### V-13a · REQ-13

Setup
> A private file owned by a test user or workspace.

Action
> Request the file as an authorized user, then as an unrelated user.

Expected
> Only the authorized user receives the original file bytes.

Method: Manual rehearsal or equivalent automated scenario
Eligibility: Suggested inputs awaiting review
Status: Not run
Implementation revision / environment:
Actual result / evidence:

### V-20a · REQ-20

Setup
> A narrow viewport and keyboard in each specified language.

Action
> Open a company document using a phone or keyboard.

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
> A company removes a consultant with an open document.

Expected
> Deny the next request for that company and preserve other active memberships.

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
> Let Alex access an Acme file and a Birch file. Provide a separate manager session.

Action
> Download both files as Alex. In the manager window remove Alex from Acme. Reopen both file links in Alex’s window.

Expected
> Acme denies the download after the agreed revocation time. The Birch file still opens.

Method: Manual rehearsal or equivalent automated scenario
Eligibility: Suggested inputs awaiting review
Status: Not run
Implementation revision / environment:
Actual result / evidence:

### V-50a · REQ-50

Setup
> Read project instructions, manifests, tests and pending changes. Map the first user action from input to output and identify who owns each piece of state. On an existing project, run the current workflow first. Identify its callers and saved formats. Keep a reproducible baseline and a list of behaviors to preserve.

Action
> Trace the action again. A new collaborator can start from a clean copy, run one documented command or equivalent step and undo the change without losing existing work.

Expected
> A clean copy starts with the documented steps. Undoing this change preserves earlier work.

Method: Manual rehearsal or equivalent automated scenario
Eligibility: Suggested inputs awaiting review
Status: Not run
Implementation revision / environment:
Actual result / evidence:

### V-51a · REQ-51

Setup
> Identify the existing test command and baseline. Specify input, expected result and one exception before changing code. For a bug first reproduce it on a disposable copy. Preserve the first failure. Minimize the example and trace the first divergence from the last working revision. If reproduction fails, state what evidence is missing.

Action
> Record revision, environment, commands, observed outcome and untested cases in VERIFICATION.md. A regression test must detect the original failure and pass after the fix. Never change expectations merely to pass.

Expected
> The expected result stays unchanged. The test catches the original defect or a deliberately wrong example and passes with the correct behavior.

Method: Manual rehearsal or equivalent automated scenario
Eligibility: Suggested inputs awaiting review
Status: Not run
Implementation revision / environment:
Actual result / evidence:

### V-56a · REQ-56

Setup
> Identify a working version and one unrelated file to preserve.

Action
> On a separate copy undo only the last task. Repeat the earlier check and compare the unrelated file with the original.

Expected
> Only the intended change is included. The previous behavior can be restored on a copy, with unrelated work and private files untouched.

Method: Manual rehearsal or equivalent automated scenario
Eligibility: Suggested inputs awaiting review
Status: Not run
Implementation revision / environment:
Actual result / evidence:

### V-52a · REQ-52

Setup
> Identify supported languages, fallback, market, currency, calendar, time zone and what must remain untranslated. Keep original values independent of display.

Action
> Test zero, one and many, missing keys, long and right-to-left labels, monetary rounding, civil dates and a time-zone transition. Switching locale keeps record identity, value and permissions.

Expected
> Each supported language conveys the same outcome, including errors. Record IDs, dates, amounts and access rights remain unchanged.

Method: Manual rehearsal or equivalent automated scenario
Eligibility: Suggested inputs awaiting review
Status: Not run
Implementation revision / environment:
Actual result / evidence:

### V-53a · REQ-53

Setup
> Confirm the actual engine, version, client and consistency guarantees. Use its section in data-store.md. Trace the most frequent query and largest tenant with representative synthetic data.

Action
> Inspect native plan or read metrics before and after each index. Compare rows or bytes read, p95 with enough samples, write cost and storage. Check pagination ties, concurrent writes, revoked access and rollback.

Expected
> Reopening returns the saved values exactly once. Reads stay within agreed time and volume limits. Missing measurements stay unverified.

Method: Manual rehearsal or equivalent automated scenario
Eligibility: Suggested inputs awaiting review
Status: Not run
Implementation revision / environment:
Actual result / evidence:

### V-54a · REQ-54

Setup
> List caller, resource, tenant, allowed fields, version and failure contract. Preserve compatibility for deployed clients.

Action
> Test duplicate and late responses where possible. If jobs exist, change permission while one is queued. Expect one authorized effect, no stale overwrite or private delivery after revocation takes effect per PRODUCT_SPEC.md, and a traceable error.

Expected
> An invalid request has no effect. A valid retry produces the agreed result once. Only authorized fields are returned.

Method: Manual rehearsal or equivalent automated scenario
Eligibility: Suggested inputs awaiting review
Status: Not run
Implementation revision / environment:
Actual result / evidence:

### V-55a · REQ-55

Setup
> Record revision, reproducible build, dependency locks, test gates, configuration and responsible person. Agree on a failure signal and rollback condition.

Action
> For a service, simulate a harmless failure in staging. Verify alert delivery and diagnosis, roll back and time recovery. For a local tool test a clean install and recovery of previous data. A second person should be able to repeat the critical task from the handoff.

Expected
> The designated person notices the test failure, restores the agreed version and repeats the first task within the agreed recovery time.

Method: Manual rehearsal or equivalent automated scenario
Eligibility: Suggested inputs awaiting review
Status: Not run
Implementation revision / environment:
Actual result / evidence:
