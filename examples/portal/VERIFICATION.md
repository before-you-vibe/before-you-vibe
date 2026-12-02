# Verification log

Catalog 1.0.0 · Brief revision eed08110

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

### V-32a · REQ-32

Setup
> Two fictional workspaces and a restricted runtime identity on the chosen PostgreSQL access path.

Action
> Read and edit through the actual driver or Data API with the agreed roles. Revoke one membership and repeat at the agreed time in the same session.

Expected
> Only authorized records are visible. A reader cannot change them. Revocation removes only the specified access.

Method: Manual rehearsal or equivalent automated scenario
Eligibility: Awaiting owner approval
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
