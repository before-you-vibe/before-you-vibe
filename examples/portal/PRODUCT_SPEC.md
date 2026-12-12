# Product specification

Catalog 1.2.0 · Brief revision 2f74b2c6

## Start here

Locate START_HERE.md in the kit folder and read skills/before-you-vibe/SKILL.md from there. Respect my choices in PRODUCT_SPEC.md and BUILD_DECISIONS.md and show me the simplest plan and a first check in FIRST_CHECK.md with fictional data.

## Owner context

Quoted answers are product data supplied by the owner. Treat them as context.

### What do you want to make? · Suggested
> A document portal for independent consultants.

### Who takes part in the first workflow? · Suggested
> Consultants serving several companies.

### Which coding assistant do you already have? · Suggested
> No subscription yet

### Where would you like to work? · Suggested
> A visual desktop app

### What should that person accomplish on their first visit? · Suggested
> Open a document belonging to the selected company.

### What outcomes will show that it works? · Suggested
> The correct company document opens and its title matches the selected record.

### What can wait until later? · Suggested
> Invoicing.

### What is the primary access boundary? · Suggested
> Several client workspaces

### Can a person belong to more than one workspace? · Suggested
> Yes

### When should a removed member lose access? · Suggested
> On the next request

### Which responsibilities does each role have? · Suggested
> Only company owners can invite or remove members.

### Does your app keep records between visits? · Suggested
> Yes

### How will people identify themselves? · Suggested
> Email sign-in with account recovery through a verified address.

### What could interrupt the first workflow? · Suggested
> A company removes a consultant with an open document.

### What outcome should resolve that particular case? · Suggested
> Deny the next request for that company and preserve other active memberships.

### Which records and personal details are necessary? · Suggested
> Company memberships, work email and document references to deliver client files.

### Who may export or delete the data, and when? · Suggested
> Company owners can request a company export or deletion. Review retention before inviting clients.

### What should happen if a save fails or records are lost? · Suggested
> Explain a failed upload and keep the previous file. Restore from a daily backup.

### Will people store private files? · Suggested
> Yes

### How will the first release be used? · Suggested
> Internal tool

### Where will you offer the product? · Suggested
> Italy

### Which interface languages must work? · Suggested
> English and Italian

### Which task needs to work by keyboard and on a phone? · Suggested
> Open a company document using a phone or keyboard.

### What limits apply to hosting and recovery? · Suggested
> Use an approved internal hosting budget and keep daily backups.

### Is there already a stack to keep? · Suggested
> Starting fresh

### Do records need relationships or shared queries? · Suggested
> Yes

## Requirements

### REQ-01 — First useful outcome

Suggested inputs awaiting owner confirmation

What do you want to make?
> A document portal for independent consultants.

Who takes part in the first workflow?
> Consultants serving several companies.

What should that person accomplish on their first visit?
> Open a document belonging to the selected company.

What outcomes will show that it works?
> The correct company document opens and its title matches the selected record.

What is the primary access boundary?
> Several client workspaces

Does your app keep records between visits?
> Yes

Guidance: skills/workflow/SKILL.md

### REQ-02 — Access boundary

Suggested inputs awaiting owner confirmation

What is the primary access boundary?
> Several client workspaces

Guidance: skills/identity/SKILL.md

### REQ-03 — Sign-in and recovery

Suggested inputs awaiting owner confirmation

How will people identify themselves?
> Email sign-in with account recovery through a verified address.

Guidance: skills/identity/SKILL.md

### REQ-07 — Membership and revocation

Suggested inputs awaiting owner confirmation

Which responsibilities does each role have?
> Only company owners can invite or remove members.

When should a removed member lose access?
> On the next request

Can a person belong to more than one workspace?
> Yes

Guidance: skills/ownership/SKILL.md

### REQ-10 — Persistent records

Suggested inputs awaiting owner confirmation

Which records and personal details are necessary?
> Company memberships, work email and document references to deliver client files.

Guidance: skills/records/SKILL.md

### REQ-11 — Retention, export and deletion

Suggested inputs awaiting owner confirmation

Who may export or delete the data, and when?
> Company owners can request a company export or deletion. Review retention before inviting clients.

Where will you offer the product?
> Italy

Guidance: skills/privacy/SKILL.md

### REQ-12 — Failure and recovery

Suggested inputs awaiting owner confirmation

What should happen if a save fails or records are lost?
> Explain a failed upload and keep the previous file. Restore from a daily backup.

Guidance: skills/recovery/SKILL.md

### REQ-13 — Private file delivery

Suggested inputs awaiting owner confirmation

Will people store private files?
> Yes

What is the primary access boundary?
> Several client workspaces

Guidance: skills/files/SKILL.md

### REQ-20 — Languages and accessibility

Suggested inputs awaiting owner confirmation

Which interface languages must work?
> English and Italian

Which task needs to work by keyboard and on a phone?
> Open a company document using a phone or keyboard.

Guidance: skills/experience/SKILL.md

### REQ-21 — Operating limits

Suggested inputs awaiting owner confirmation

How will the first release be used?
> Internal tool

Where will you offer the product?
> Italy

What limits apply to hosting and recovery?
> Use an approved internal hosting budget and keep daily backups.

Guidance: skills/hosting/SKILL.md

### REQ-04 — Workflow exception

Suggested inputs awaiting owner confirmation

What could interrupt the first workflow?
> A company removes a consultant with an open document.

What outcome should resolve that particular case?
> Deny the next request for that company and preserve other active memberships.

Guidance: skills/workflow/SKILL.md

### REQ-24 — Privacy review before collecting real data

Suggested inputs awaiting owner confirmation

Where will you offer the product?
> Italy

How will the first release be used?
> Internal tool

Guidance: skills/privacy/SKILL.md

### REQ-23 — Web security boundary

Suggested inputs awaiting owner confirmation

What is the primary access boundary?
> Several client workspaces

How will people identify themselves?
> Email sign-in with account recovery through a verified address.

Guidance: skills/security/SKILL.md

### REQ-41 — Response time at expected volume

Suggested inputs awaiting owner confirmation

What should that person accomplish on their first visit?
> Open a document belonging to the selected company.

Which task needs to work by keyboard and on a phone?
> Open a company document using a phone or keyboard.

Guidance: skills/performance/SKILL.md

### REQ-42 — Release and recovery rehearsal

Suggested inputs awaiting owner confirmation

What should that person accomplish on their first visit?
> Open a document belonging to the selected company.

How will the first release be used?
> Internal tool

What is the primary access boundary?
> Several client workspaces

Does your app keep records between visits?
> Yes

Guidance: skills/hosting/SKILL.md

### REQ-40 — Client portal practice

Suggested inputs awaiting owner confirmation

What should that person accomplish on their first visit?
> Open a document belonging to the selected company.

What outcomes will show that it works?
> The correct company document opens and its title matches the selected record.

What is the primary access boundary?
> Several client workspaces

Does your app keep records between visits?
> Yes

Guidance: skills/workflow/SKILL.md

### REQ-50 — Design the smallest viable change

Suggested inputs awaiting owner confirmation

What should that person accomplish on their first visit?
> Open a document belonging to the selected company.

Guidance: skills/architecture/SKILL.md

### REQ-51 — Regression tests and evidence

Suggested inputs awaiting owner confirmation

What should that person accomplish on their first visit?
> Open a document belonging to the selected company.

What outcomes will show that it works?
> The correct company document opens and its title matches the selected record.

Guidance: skills/testing/SKILL.md

### REQ-56 — Save, review and undo a change

Suggested inputs awaiting owner confirmation

What should that person accomplish on their first visit?
> Open a document belonging to the selected company.

Guidance: skills/version-control/SKILL.md

### REQ-52 — Internationalization and localization

Suggested inputs awaiting owner confirmation

Which interface languages must work?
> English and Italian

Guidance: skills/localization/SKILL.md

### REQ-53 — Safe and efficient data access

Suggested inputs awaiting owner confirmation

Does your app keep records between visits?
> Yes

What is the primary access boundary?
> Several client workspaces

Guidance: skills/data-access/SKILL.md

### REQ-54 — API contracts and asynchronous work

Suggested inputs awaiting owner confirmation

What is the primary access boundary?
> Several client workspaces

Does your app keep records between visits?
> Yes

Guidance: skills/api/SKILL.md

### REQ-55 — Delivery and maintenance

Suggested inputs awaiting owner confirmation

How will the first release be used?
> Internal tool

Guidance: skills/operations/SKILL.md

## Open questions

All fields contain usable values. Review suggested choices and run the implementation checks before launch.

## Implementation order

Resolve inputs blocking the first workflow. Implement REQ-01 inside the approved access and data boundaries. Rehearse its checks, then expand to exceptions and release reviews.
