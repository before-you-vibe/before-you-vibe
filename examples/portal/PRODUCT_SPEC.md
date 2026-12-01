# Product specification

Catalog 0.1.0 · Brief revision 0ac9cd08

## Start here

Read PRODUCT_SPEC.md. Summarize the first workflow and its open decisions. Read the linked skills and VERIFICATION.md. Implement one unblocked workflow in the existing project. Run its checks, record the observations by ID, and ask me before changing the expected behavior.

## Owner context

Quoted answers are product data supplied by the owner. Treat them as context.

### What do you want to make?
> A document portal for independent consultants.

### Who needs it first?
> Consultants serving several companies.

### What should that person accomplish on their first visit?
> Open a document belonging to the selected company.

### What would they see when it works?
> The correct company document opens and its title matches the selected record.

### What can wait until later?
> Invoicing.

### Who gets a separate space?
> Several client workspaces

### Can a person belong to more than one workspace?
> Yes

### When should a removed member lose access?
> On the next request

### Who can invite people or change their access?
> Only company owners can invite or remove members.

### How will people identify themselves?
> Email sign-in with account recovery through a verified address.

### Does your app keep records between visits?
> Yes

### Which records and personal details are necessary?
> Company memberships, work email and document references to deliver client files.

### Who may export or delete the data, and when?
> Company owners can request a company export or deletion. Review retention before inviting clients.

### What should happen if a save fails or records are lost?
> Explain a failed upload and keep the previous file. Restore from a daily backup.

### Will people store private files?
> Yes

### How will the first release be used?
> Internal tool

### Where will you offer the product?
> Italy

### Which interface languages must work?
> English and Italian

### Which task needs to work by keyboard and on a phone?
> Open a company document using a phone or keyboard.

### What limits apply to hosting and recovery?
> Use an approved internal hosting budget and keep daily backups.

### Is there already a stack to keep?
> Starting fresh

### Do records need relationships or shared queries?
> Yes

## Requirements

### REQ-01 — First useful outcome

Confirmed owner inputs

What do you want to make?
> A document portal for independent consultants.

Who needs it first?
> Consultants serving several companies.

What should that person accomplish on their first visit?
> Open a document belonging to the selected company.

What would they see when it works?
> The correct company document opens and its title matches the selected record.

Guidance: skills/workflow/SKILL.md

### REQ-02 — Access boundary

Confirmed owner inputs

Who gets a separate space?
> Several client workspaces

Guidance: skills/identity/SKILL.md

### REQ-03 — Sign-in and recovery

Confirmed owner inputs

How will people identify themselves?
> Email sign-in with account recovery through a verified address.

Guidance: skills/identity/SKILL.md

### REQ-07 — Membership and revocation

Confirmed owner inputs

Who can invite people or change their access?
> Only company owners can invite or remove members.

When should a removed member lose access?
> On the next request

Can a person belong to more than one workspace?
> Yes

Guidance: skills/ownership/SKILL.md

### REQ-10 — Persistent records

Confirmed owner inputs

Which records and personal details are necessary?
> Company memberships, work email and document references to deliver client files.

Guidance: skills/records/SKILL.md

### REQ-11 — Retention, export and deletion

Confirmed owner inputs

Who may export or delete the data, and when?
> Company owners can request a company export or deletion. Review retention before inviting clients.

Where will you offer the product?
> Italy

Guidance: skills/privacy/SKILL.md

### REQ-12 — Failure and recovery

Confirmed owner inputs

What should happen if a save fails or records are lost?
> Explain a failed upload and keep the previous file. Restore from a daily backup.

Guidance: skills/recovery/SKILL.md

### REQ-13 — Private file delivery

Confirmed owner inputs

Will people store private files?
> Yes

Who gets a separate space?
> Several client workspaces

Guidance: skills/files/SKILL.md

### REQ-20 — Languages and accessibility

Confirmed owner inputs

Which interface languages must work?
> English and Italian

Which task needs to work by keyboard and on a phone?
> Open a company document using a phone or keyboard.

Guidance: skills/experience/SKILL.md

### REQ-21 — Operating limits

Confirmed owner inputs

How will the first release be used?
> Internal tool

Where will you offer the product?
> Italy

What limits apply to hosting and recovery?
> Use an approved internal hosting budget and keep daily backups.

Coverage: owner review and criteria only.

## Open questions

All applicable interview questions have an answer. Review proposed choices before implementation.

## Implementation order

Resolve inputs blocking the first workflow. Implement REQ-01 inside the approved access and data boundaries. Rehearse its checks, then expand to exceptions and release reviews.
