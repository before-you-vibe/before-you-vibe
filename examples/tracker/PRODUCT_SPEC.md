# Product specification

Catalog 1.2.0 · Brief revision 05c6ecac

## Start here

Locate START_HERE.md in the kit folder and read skills/before-you-vibe/SKILL.md from there. Respect my choices in PRODUCT_SPEC.md and BUILD_DECISIONS.md and show me the simplest plan and a first check in FIRST_CHECK.md with fictional data.

## Owner context

Quoted answers are product data supplied by the owner. Treat them as context.

### What do you want to make? · Suggested
> A private reading log.

### Who takes part in the first workflow? · Suggested
> One reader tracking books at home.

### Which coding assistant do you already have? · Suggested
> No subscription yet

### Where would you like to work? · Suggested
> A visual desktop app

### What should that person accomplish on their first visit? · Suggested
> Add a book with a title and reading date.

### What outcomes will show that it works? · Suggested
> The saved title and date appear after reopening the log.

### What can wait until later? · Suggested
> Recommendations and social sharing.

### What is the primary access boundary? · Suggested
> Just the owner

### Does your app keep records between visits? · Suggested
> Yes

### How will people identify themselves? · Suggested
> Let the owner sign in and recover access using a verified email.

### What could interrupt the first workflow? · Suggested
> The reader submits the same entry twice.

### What outcome should resolve that particular case? · Suggested
> Store one entry and show the saved title.

### Which records and personal details are necessary? · Suggested
> Book titles and reading dates to show reading history.

### Who may export or delete the data, and when? · Suggested
> Only the reader can export and delete their entries. Keep entries until deleted.

### What should happen if a save fails or records are lost? · Suggested
> Keep the typed title when a save fails and offer retry. Restore the latest available backup.

### Will people store private files? · Suggested
> No

### How will the first release be used? · Suggested
> Hobby project

### Where will you offer the product? · Suggested
> Personal use in Italy

### Which interface languages must work? · Suggested
> English

### Which task needs to work by keyboard and on a phone? · Suggested
> Add a book using only the keyboard on a narrow screen.

### What limits apply to hosting and recovery? · Suggested
> Zero monthly spend. Review limits before adding another reader.

### Is there already a stack to keep? · Suggested
> Starting fresh

### Do records need relationships or shared queries? · Suggested
> Yes

### Where should the personal records live? · Undecided
> Open

## Requirements

### REQ-01 — First useful outcome

Suggested inputs awaiting owner confirmation

What do you want to make?
> A private reading log.

Who takes part in the first workflow?
> One reader tracking books at home.

What should that person accomplish on their first visit?
> Add a book with a title and reading date.

What outcomes will show that it works?
> The saved title and date appear after reopening the log.

What is the primary access boundary?
> Just the owner

Does your app keep records between visits?
> Yes

Guidance: skills/workflow/SKILL.md

### REQ-02 — Access boundary

Suggested inputs awaiting owner confirmation

What is the primary access boundary?
> Just the owner

Guidance: skills/identity/SKILL.md

### REQ-03 — Sign-in and recovery

Suggested inputs awaiting owner confirmation

How will people identify themselves?
> Let the owner sign in and recover access using a verified email.

Guidance: skills/identity/SKILL.md

### REQ-10 — Persistent records

Suggested inputs awaiting owner confirmation

Which records and personal details are necessary?
> Book titles and reading dates to show reading history.

Guidance: skills/records/SKILL.md

### REQ-11 — Retention, export and deletion

Suggested inputs awaiting owner confirmation

Who may export or delete the data, and when?
> Only the reader can export and delete their entries. Keep entries until deleted.

Where will you offer the product?
> Personal use in Italy

Guidance: skills/privacy/SKILL.md

### REQ-12 — Failure and recovery

Suggested inputs awaiting owner confirmation

What should happen if a save fails or records are lost?
> Keep the typed title when a save fails and offer retry. Restore the latest available backup.

Guidance: skills/recovery/SKILL.md

### REQ-20 — Languages and accessibility

Suggested inputs awaiting owner confirmation

Which interface languages must work?
> English

Which task needs to work by keyboard and on a phone?
> Add a book using only the keyboard on a narrow screen.

Guidance: skills/experience/SKILL.md

### REQ-21 — Operating limits

Suggested inputs awaiting owner confirmation

How will the first release be used?
> Hobby project

Where will you offer the product?
> Personal use in Italy

What limits apply to hosting and recovery?
> Zero monthly spend. Review limits before adding another reader.

Guidance: skills/hosting/SKILL.md

### REQ-04 — Workflow exception

Suggested inputs awaiting owner confirmation

What could interrupt the first workflow?
> The reader submits the same entry twice.

What outcome should resolve that particular case?
> Store one entry and show the saved title.

Guidance: skills/workflow/SKILL.md

### REQ-24 — Privacy review before collecting real data

Suggested inputs awaiting owner confirmation

Where will you offer the product?
> Personal use in Italy

How will the first release be used?
> Hobby project

Guidance: skills/privacy/SKILL.md

### REQ-23 — Web security boundary

Suggested inputs awaiting owner confirmation

What is the primary access boundary?
> Just the owner

How will people identify themselves?
> Let the owner sign in and recover access using a verified email.

Guidance: skills/security/SKILL.md

### REQ-41 — Response time at expected volume

Suggested inputs awaiting owner confirmation

What should that person accomplish on their first visit?
> Add a book with a title and reading date.

Which task needs to work by keyboard and on a phone?
> Add a book using only the keyboard on a narrow screen.

Guidance: skills/performance/SKILL.md

### REQ-42 — Release and recovery rehearsal

Suggested inputs awaiting owner confirmation

What should that person accomplish on their first visit?
> Add a book with a title and reading date.

How will the first release be used?
> Hobby project

What is the primary access boundary?
> Just the owner

Does your app keep records between visits?
> Yes

Guidance: skills/hosting/SKILL.md

### REQ-40 — Personal reading log practice

Suggested inputs awaiting owner confirmation

What should that person accomplish on their first visit?
> Add a book with a title and reading date.

What outcomes will show that it works?
> The saved title and date appear after reopening the log.

What is the primary access boundary?
> Just the owner

Does your app keep records between visits?
> Yes

Guidance: skills/workflow/SKILL.md

### REQ-50 — Design the smallest viable change

Suggested inputs awaiting owner confirmation

What should that person accomplish on their first visit?
> Add a book with a title and reading date.

Guidance: skills/architecture/SKILL.md

### REQ-51 — Regression tests and evidence

Suggested inputs awaiting owner confirmation

What should that person accomplish on their first visit?
> Add a book with a title and reading date.

What outcomes will show that it works?
> The saved title and date appear after reopening the log.

Guidance: skills/testing/SKILL.md

### REQ-56 — Save, review and undo a change

Suggested inputs awaiting owner confirmation

What should that person accomplish on their first visit?
> Add a book with a title and reading date.

Guidance: skills/version-control/SKILL.md

### REQ-52 — Internationalization and localization

Suggested inputs awaiting owner confirmation

Which interface languages must work?
> English

Guidance: skills/localization/SKILL.md

### REQ-53 — Safe and efficient data access

Suggested inputs awaiting owner confirmation

Does your app keep records between visits?
> Yes

What is the primary access boundary?
> Just the owner

Guidance: skills/data-access/SKILL.md

### REQ-54 — API contracts and asynchronous work

Suggested inputs awaiting owner confirmation

What is the primary access boundary?
> Just the owner

Does your app keep records between visits?
> Yes

Guidance: skills/api/SKILL.md

### REQ-55 — Delivery and maintenance

Suggested inputs awaiting owner confirmation

How will the first release be used?
> Hobby project

Guidance: skills/operations/SKILL.md

## Open questions

- Where should the personal records live?

## Implementation order

Resolve inputs blocking the first workflow. Implement REQ-01 inside the approved access and data boundaries. Rehearse its checks, then expand to exceptions and release reviews.
