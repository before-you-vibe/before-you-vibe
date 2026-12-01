---
name: privacy
description: "Use when personal data is collected, shared, retained or deleted."
---

# Personal data, export & deletion

Use when personal data is collected, shared, retained or deleted.

Linked requirements: REQ-11.

## Prepare

Create a field inventory with purpose, owner, retention, processors, region and who responds to requests. Collect only fields necessary for the first workflow. Agree with the owner on applicable markets, terms, legal review and a contact channel.

## Implement

Implement account export through an authenticated server endpoint scoped to the requester. Process deletion as a tracked job covering database records, uploaded files, logs and processor requests as applicable. Record treatment of backups and any required retention exceptions with the owner.

## Verify

With two fictional accounts, export one and inspect the archive for unrelated data. Request deletion, retry the job, then sign in or query through the normal app path. Record removed items, exceptions and outstanding copies for owner review.

## Official references

- https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng
