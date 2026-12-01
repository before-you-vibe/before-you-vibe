---
name: recovery
description: "Use for durable app data with a recovery target."
---

# Backups, retries & restore

Use for durable app data with a recovery target.

Linked requirements: REQ-12.

## Prepare

Ask how much time or data the owner can afford to lose. Inventory the database, object storage and auth records. Select a restore window on the actual plan. A development branch derived from current state alone is insufficient as a historical copy.

## Implement

For logical PostgreSQL backups, use pg_dump --format=custom with a dedicated backup identity that can read the intended data. Encrypt and restrict the archive. Restore with pg_restore --exit-on-error into an empty isolated target; restore external file objects separately. Schedule according to the agreed recovery point. Write the largest acceptable data loss (RPO) and downtime (RTO) in plain language. Store backups with independent restricted credentials and a retention schedule. Include roles, object data and configuration needed for a clean restore. Give a named person responsibility for failed-backup alerts.

## Verify

Create a timestamped fictional record and file. Restore the chosen backup, count records, read the file and sign in using a test account. Record elapsed time, newest recovered timestamp and gaps. Verify a retry after interrupted save produces one logical record. Compare the measured restore against both targets. Restore a previously deleted test account from an older backup, then reapply the deletion record before reopening access. Record that the account stays unavailable.

## Official references

- https://www.postgresql.org/docs/current/backup-dump.html
- https://neon.com/docs/introduction/branch-restore
