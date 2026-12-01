---
name: privacy
description: "Use when personal data is collected, shared, retained or deleted."
---

# Personal data, export & deletion

Use when personal data is collected, shared, retained or deleted.

Linked requirements: REQ-11, REQ-24.

## Prepare

Create a field inventory with purpose, owner, retention, processors, region and who responds to requests. Collect only fields necessary for the first workflow. Agree with the owner on applicable markets, terms, legal review and a contact channel.

## Implement

Implement account export through an authenticated server endpoint scoped to the requester. Process deletion as a tracked job covering database records, uploaded files, logs and processor requests as applicable. Record treatment of backups and any required retention exceptions with the owner. Record the controller, processors, purposes, lawful basis per purpose, recipients, retention, access roles and any international transfers. Assess whether GDPR applies and document jurisdiction-specific duties. Use reference/privacy-review.md before inviting real learners.

## Verify

With two fictional accounts, export one and inspect the archive for unrelated data. Request deletion, retry the job, then sign in or query through the normal app path. Record removed items, exceptions and outstanding copies for owner review. Time a fictional rights request and a breach tabletop. Record who assessed the risk, applicable notification decisions, elapsed time and supporting evidence. Confirm optional tracking choices can be withdrawn where consent is required.

## Official references

- https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng
