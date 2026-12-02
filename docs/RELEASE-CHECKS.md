# Release evidence

## Version 1.0.0 · 2 December 2026

The release gate passed all 67 project tests with zero skips and Wrangler built the production bundle. On the Italian home page the menu opened 27 pixels inside the left edge at 390 CSS pixels. Chrome activated the first and last menu links across nine surfaces and five widths. Five laboratory downloads returned ZIPs. The code field for private recovery received focus at 116 pixels from the top on a 320 × 568 viewport. The Italian idea field appeared at 345 pixels.

Chrome opened the sponsored interview from five entrances in five languages at both 320 and 390 pixels. The frontend tests exercised per-send consent, review of the actual payload, a quota response and a return to the regular planner with simulated provider replies. The English, Italian, Spanish, French and Brazilian Portuguese check sheets use the same expected results as their corresponding kits. See the [participant protocol](PILOT.md) for the human tests and the [pilot runbook](AI-PILOT.md) for operating limits.

On the production domain, all 60 ZIP downloads and 60 standalone check sheets matched their locally generated SHA-256 hashes. A second reader verified the public ZIPs, ten embedded spreadsheets, 2,870 internal Markdown links and all 840 exported skill files (14 per ZIP). The production smoke test exercised 55 localized pages, the five laboratory exercises, the MCP handoff and one-use receipt.

## Early public alpha · 1 December 2026

Checks performed using the public Railway website and fictional briefs.

| Check | Observation |
| --- | --- |
| Public HTTPS and health route | Railway reported a successful healthy deployment. The landing and the portal example returned HTTP 200. |
| Anonymous workflow | Chrome opened a fresh guide, accepted an idea, navigated by keyboard, changed a sharing answer and exported a draft. |
| Branch changes | Choosing a single owner removed the multiple-workspace question. The portal and tracker examples selected different skills. |
| Preview and ZIP | A standard ZIP reader extracted every file. File contents matched the Markdown preview, including multiline Unicode input. |
| Storage | Answers survived a reload only in the opt-in test. Erasing the draft cleared browser storage and the visible answers. A separate regression rehearsal covered a browser denying access to storage. |
| Network | During the normal anonymous guide and export flow, the test browser observed only same-origin GET requests. Its unique answer appeared in the local ZIP and in none of the request URLs or bodies. |
| Small screen | The landing and review fit a 390 CSS-pixel viewport without horizontal overflow. |
| Accessibility sample | axe-core reported zero WCAG 2 / 2.1 A and AA rule violations on the landing, fresh guide, and portal review. Automated results cover only the rules and states tested. |
| CI | The public repository runs the deterministic catalog and ZIP tests on Ubuntu with Node 24. |

[Desktop view](media/landing-desktop.png) · [Mobile view](media/landing-mobile.png) · [CI runs](https://github.com/before-you-vibe/before-you-vibe/actions)

The checks above exercise the guide and its outputs. Implementation-trial and participant observations are recorded separately. The public release is an alpha.

## Signal Shelter · catalog 0.2.0

Chrome downloaded eight archives from the landing, one complete library and seven filled-in briefs. Each archive contained 13 skills and four technical reference files. The full library download also worked with JavaScript disabled. Browser checks covered room navigation, crew examples, suggested and custom responses, draft restoration, previews and a 375 CSS-pixel viewport. The local automated accessibility check found no WCAG 2 A/AA or 2.1 AA rule violations in the three tested screens.

The PostgreSQL rehearsal ran on PostgreSQL 17.11 in a private temporary cluster. A non-superuser migration owner applied the published schema, then switched to the runtime role for the fictional read/write checks. Reader updates and deletes affected zero rows, reader insertion was denied, editor writes succeeded, and Acme revocation preserved Birch access. The script rolled back its fixtures. Hosted auth, payment, backup and billing behavior must be verified in each adopting application.

[Illustrated room map](media/signal-shelter.png)

## Sequential planner and remote MCP · application 0.3.0

The automated suite passed nine tests, including discovery and tool calls with the official MCP SDK client. A separate Chrome rehearsal started a booking brief, shared the current question and visible answers from an open tab after approval, opened an agent proposal in a separate review, and downloaded the kit. The same rehearsal completed a preset interview and checked the landing and interview at 375 CSS pixels. Account-specific setup in ChatGPT, Claude and Grok Build (formerly Cursor) requires separate client verification.

[Guided question on desktop](media/guided-planner.png)

## Two worlds and ten app kits

Chrome exercised both world entrances, their shared catalog, the support desk interview, backward navigation, AI setup and review links. Both portals served byte-identical support desk ZIPs. At 1440 and 375 CSS pixels, the sampled screens loaded their artwork and fit without horizontal overflow. The automated WCAG 2/2.1 A and AA scanner reported no violations on the 14 sampled desktop and mobile views. The suite also checked that every preset produced a completed brief and preserved its expected recovery in the verification log.

[World selection](media/world-selection.webp) · [Bakery planner](media/bakery-guide.webp)

## Multi-select interview and beginner guides · catalog 0.4.0

The ten automated tests passed, including a real SDK exchange carrying an array of choices, preserved legacy text and an explicitly cleared selection. Chrome exercised the learning preset in both worlds at desktop and mobile widths. The check selected all participants, cleared them, returned to the question, restored recommendations, added custom text, reloaded a saved draft and extracted the final ZIP. Each download contained the chosen audiences, the custom note, 13 skills, the free-account guide and the privacy worksheet. These checks used fictional data. Account creation, billing, and operating a learner-facing deployment were outside the rehearsal.

## Excel invoice dashboard and eleven beginner rehearsals · catalog 0.6.0

The dashboard includes a three-row Excel workbook and a CSV of the same invoices. The browser-only plan keeps sign-in and database procedures in the reference library. The shared-team rehearsal changes one invoice and checks the updated total in a second session. The contractor rehearsal opens two separate exports and checks their invoice IDs. Each of the eleven recipe kits includes an owner-facing FIRST_CHECK.md linked to its verification log.

In Chrome, both worlds completed the interview and downloaded the revised ZIP with an existing ChatGPT account and a Laravel/PHP/MySQL stack. The bakery was checked at 390 pixels with the team scope, the shelter at 1280 pixels with contractor exports. The automated checks cover the active skills and first rehearsal for every preset. These observations validate the planner and its handoff. The adopting project still has to build the feature and record its own results.
