# Product specification

Catalog 0.4.0 · Brief revision 4bd06725

## Start here

Read PRODUCT_SPEC.md. Summarize the first workflow and its open decisions. Read the linked skills and VERIFICATION.md. Implement one unblocked workflow in the existing project. Run its checks, record the observations by ID, and ask me before changing the expected behavior.

## Owner context

Quoted answers are product data supplied by the owner. Treat them as context.

### What do you want to make?
> A private reading log.

### Who takes part in the first workflow?
> One reader tracking books at home.

### What should that person accomplish on their first visit?
> Add a book with a title and reading date.

### What outcomes will show that it works?
> The saved title and date appear after reopening the log.

### What can wait until later?
> Recommendations and social sharing.

### What is the primary access boundary?
> Just the owner

### How will people identify themselves?
> Let the owner sign in and recover access using a verified email.

### What could interrupt the first workflow?
> The reader submits the same entry twice.

### What outcome should resolve that particular case?
> Store one entry and show the saved title.

### Does your app keep records between visits?
> Yes

### Which records and personal details are necessary?
> Book titles and reading dates to show reading history.

### Who may export or delete the data, and when?
> Only the reader can export and delete their entries. Keep entries until deleted.

### What should happen if a save fails or records are lost?
> Keep the typed title when a save fails and offer retry. Restore the latest available backup.

### Will people store private files?
> No

### How will the first release be used?
> Hobby project

### Where will you offer the product?
> Personal use in Italy

### Which interface languages must work?
> English

### Which task needs to work by keyboard and on a phone?
> Add a book using only the keyboard on a narrow screen.

### What limits apply to hosting and recovery?
> Zero monthly spend. Review limits before adding another reader.

### Is there already a stack to keep?
> Starting fresh

### Do records need relationships or shared queries?
> Yes

## Requirements

### REQ-01 — First useful outcome

Confirmed owner inputs

What do you want to make?
> A private reading log.

Who takes part in the first workflow?
> One reader tracking books at home.

What should that person accomplish on their first visit?
> Add a book with a title and reading date.

What outcomes will show that it works?
> The saved title and date appear after reopening the log.

Guidance: skills/workflow/SKILL.md

### REQ-02 — Access boundary

Confirmed owner inputs

What is the primary access boundary?
> Just the owner

Guidance: skills/identity/SKILL.md

### REQ-03 — Sign-in and recovery

Confirmed owner inputs

How will people identify themselves?
> Let the owner sign in and recover access using a verified email.

Guidance: skills/identity/SKILL.md

### REQ-10 — Persistent records

Confirmed owner inputs

Which records and personal details are necessary?
> Book titles and reading dates to show reading history.

Guidance: skills/records/SKILL.md

### REQ-11 — Retention, export and deletion

Confirmed owner inputs

Who may export or delete the data, and when?
> Only the reader can export and delete their entries. Keep entries until deleted.

Where will you offer the product?
> Personal use in Italy

Guidance: skills/privacy/SKILL.md

### REQ-12 — Failure and recovery

Confirmed owner inputs

What should happen if a save fails or records are lost?
> Keep the typed title when a save fails and offer retry. Restore the latest available backup.

Guidance: skills/recovery/SKILL.md

### REQ-20 — Languages and accessibility

Confirmed owner inputs

Which interface languages must work?
> English

Which task needs to work by keyboard and on a phone?
> Add a book using only the keyboard on a narrow screen.

Guidance: skills/experience/SKILL.md

### REQ-21 — Operating limits

Confirmed owner inputs

How will the first release be used?
> Hobby project

Where will you offer the product?
> Personal use in Italy

What limits apply to hosting and recovery?
> Zero monthly spend. Review limits before adding another reader.

Guidance: skills/hosting/SKILL.md

### REQ-31 — Proposed database: Neon Postgres

Proposed • owner approval required before provisioning.

Do records need relationships or shared queries?
> Yes

How will the first release be used?
> Hobby project

Is there already a stack to keep?
> Starting fresh

Guidance: skills/neon/SKILL.md Neon offers separate free projects for low-usage experiments. Check current region, pricing and limits with the owner. https://neon.com/pricing

### REQ-04 — Workflow exception

Confirmed owner inputs

What could interrupt the first workflow?
> The reader submits the same entry twice.

What outcome should resolve that particular case?
> Store one entry and show the saved title.

Guidance: skills/workflow/SKILL.md

### REQ-24 — Privacy review before collecting real data

Confirmed owner inputs

Where will you offer the product?
> Personal use in Italy

How will the first release be used?
> Hobby project

Guidance: skills/privacy/SKILL.md

### REQ-23 — Web security boundary

Confirmed owner inputs

What is the primary access boundary?
> Just the owner

How will people identify themselves?
> Let the owner sign in and recover access using a verified email.

Guidance: skills/security/SKILL.md

## Open questions

All applicable interview questions have an answer. Review proposed choices before implementation.

## Implementation order

Resolve inputs blocking the first workflow. Implement REQ-01 inside the approved access and data boundaries. Rehearse its checks, then expand to exceptions and release reviews.
