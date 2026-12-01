# Two independent agent trials

Two fresh Codex agent sessions received separate copies of the same client portal export, catalog 0.1.0, brief revision `0ac9cd08`. Each was asked to implement the first workflow, manager-initiated removal and the access boundary, using local fictional data only. Each worked in a separate empty directory without access to the other's implementation. Both received the same scope instruction. Neither needed a follow-up answer from the owner. Both chose Python 3.9.6, WSGI and SQLite 3.54.0.

The maintainer replayed both verification programs against fresh disposable databases. The programs submit the ordinary sign-in and removal forms and request records and original file bytes through the application handlers. These are in-process application checks.

| Fixed criterion | Implementation A | Implementation B |
| --- | --- | --- |
| V-07a · before removal | Alex opened Acme handover and Birch schedule. Both returned 200. | Alex opened Acme delivery plan and Birch project review. Both returned 200. |
| V-07b · after Acme removal | Owner submitted the form. Alex's next Acme request returned 403 with no Acme title or contents. The file endpoint also returned 403. | Owner submitted the form. Alex's next Acme request and original-file request both returned 403 with no Acme title or file contents. |
| V-07c · unaffected membership | Alex's unchanged session opened the Birch record and its original 43-byte file. | Alex's unchanged session opened the Birch record and downloaded its original bytes. |

Both preserved the change after opening the same database from a fresh application instance. Both interpreted an “authorized manager” as the company owner identified in the role answer. Both used fictional sign-in fixtures. Real email recovery, invitation delivery, backups, retention decisions and a full mobile accessibility rehearsal remain outside these trial results.

## Repeat the trial checks

The public alpha release includes `byv-agent-trials.zip` with the two local prototypes, their instructions and replay logs. After extraction, run `python3 check_workflow.py` in `trial-a` and `python3 verify_access.py` in `trial-b`. The replay programs use temporary databases and the Python standard library. These prototypes serve as evidence for this single brief.

[Download the release assets](https://github.com/before-you-vibe/before-you-vibe/releases/tag/v0.1.0-alpha.1) · [Read the original fixed expectations](https://github.com/before-you-vibe/before-you-vibe/blob/v0.1.0-alpha.1/examples/portal/VERIFICATION.md)

Two runs under the same agent family and runtime provide evidence for these three behaviors. Beginners' ability to complete the interview unaided and the usefulness of the guide on a real project still need observations from people.
