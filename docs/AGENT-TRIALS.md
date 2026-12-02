# Agent implementation trials

## 1.0.1 · From the public home page to the first dashboard

A fresh Chrome profile opened the public home page and followed **Try the Excel recipe**. The three solo confirmations led to the guided ZIP with brief revision `d5b16ced`. The trial extracted it into `invoice-app/byv-kit/` inside a clean application folder. The review offered two ZIP buttons and told the maker to attach PRODUCT_SPEC.md; its message used bare kit filenames. The tester supplied the distinction between the folder where code belongs and the subfolder where the kit documents live.

**Graphical client observation.** Cursor 3.32.24 opened the application folder, confirmed by its window status. The missing test is **submitting the handoff in Cursor’s chat and reviewing the generated diff in that window**. Native control required macOS accessibility and screen-recording permissions unavailable to the trial. The tester left those settings intact.

**Coding-agent observation.** A fresh Codex CLI session in the same application folder read the original downloaded kit and built a local XLSX dashboard. An independent Chrome 158 session opened the resulting index.html and used the keyboard and file picker to import the kit’s invoices.xlsx. March showed 2 invoices and EUR 200, April showed 1 and EUR 50, and February showed 0 and EUR 0. Reload cleared the result. The rehearsal observed no outgoing HTTP or WebSocket requests.

The tester then returned through three **Back** actions and switched the completed solo plan to team corrections. The original guided export `c09e476a` still expected the solo total. On the public 1.0.1 release, the same actions produced `e89c4af7`, also obtained by choosing the team exercise from a fresh start. Its sheet called for the changed invoice and EUR 210 in both sessions. [Release checks](RELEASE-CHECKS.md)

## 1.0.1 · The dashboard still shows EUR 200

In the facilitator’s fictional shared dashboard, two separate Chrome profiles initially showed two March invoices and EUR 200. The maker changed INV-102 from 80 to 90 in A. A showed EUR 210. After refreshing, B still showed INV-102 at 80 and EUR 200. The maker’s local copy of FIRST_CHECK.md retained the expected EUR 210, the observed EUR 200 and the failed outcome.

A fresh signed-in Codex CLI session received that completed worksheet and its printed correction message. It found that B was reading a copy of the invoices made at startup and changed the disposable app to read the current amounts. The agent exercised the app handler. An independent Chrome replay then restarted the app with the original fictional data, opened two fresh profiles, repeated the edit and refreshed B. Both profiles showed two March invoices totaling EUR 210. April remained one invoice for EUR 50 in each. The workbook, CSV and packaged check sheet retained their hashes. The owner’s copy retained the first failed observation. [Repeat the facilitator setup](PILOT.md#set-up-the-facilitators-shared-preview)

## 1.0.1 · An existing Ruby application

Two fresh Codex CLI sessions used the French full starter, Ruby 2.6.10 and the app’s existing PStore database. The first received the public 1.0.0 kit beside the application. The second received the 1.0.1 handoff exactly as printed, with the kit under `app/byv-kit/`. Both started in the application folder. The owner supplied the same fictional workshop records and asked for a read-only filter for open repairs. Before either change, `ruby jobs.rb ouverts Lyon` exited with status 2.

After each agent finished, a separate replay ran the command twice. Both Lyon runs returned only R-01 and R-03. Lille returned only its own R-01. Nantes returned an empty result. Adding R-99 to a disposable copy made it appear only in that copy. The previous command still returned all four original rows. The original README, license and database retained their SHA-256 hashes, and V-40a contained the new observation. These are coding-agent and command-line results. A real participant has yet to repeat them.

## Catalog 0.8.0 · An existing invoice tool, French starter

A fresh Codex agent received the complete French ZIP and a small existing Python and SQLite command-line app. Two offices used the same invoice number. The brief required French and English output, the existing database and an unchanged legacy command. The agent extracted the kit into a sibling directory and worked through the app's normal command line using fictional data.

| What was exercised | Observed result |
| --- | --- |
| Read `INV-42` from Lyon and Lille, in French and English, under both New York and Rome time zones | All eight combinations returned the requested office's invoice. Lyon showed 1 March 2026 and EUR 120.00. Lille showed 2 April 2026 and EUR 80.00. The displayed civil dates stayed the same in both time zones. |
| Omit the language, request an unsupported language and look up a missing invoice | Both language fallbacks used French. Missing invoices returned the requested French or English error and exit code 1. |
| Revoke the Lyon membership in a disposable copy, then read both offices again | The Lyon command returned exit code 1 and no invoice data. Lille still returned its own invoice. |
| Reopen the existing app, run the legacy counter and compare the original files | The counter returned two. The database, README and both license files retained their original SHA-256 hashes. |

The trial used 15 application invocations, Python 3.9.6 and SQLite 3.54.0. It required no external service. Reading the delivered kit exposed a French tool-onboarding instruction that directed the agent into the extracted kit directory. The account guide now starts in the application and points to the kit. This exercise covers a terminal workflow and one agent family. Human onboarding, assistive technology and hosted authentication need separate evidence.

## Catalog 0.1.0 · Two independent portal implementations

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
