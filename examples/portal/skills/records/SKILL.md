---
name: records
description: "Use when changing persistent records, relationships or constraints in an existing store."
---

# Records and data changes

Linked requirements: REQ-10.

[Choose the data access path](../../reference/data-store.md)

[International dates, amounts and text](../../reference/international-values.md)

## Prepare

Identify the existing store, constraints and migration history. For dates, amounts or bookings, document the stored type, precision and zone semantics before changing the schema.

## Implement

Use its native migrations and data access layer. Enforce ownership, stable identifiers, uniqueness and atomic changes. Rehearse the migration with existing fictional rows and the previous app version.

## Verify

Retry the same write twice and verify the intended count. Roll back the application in staging and read an older record.

## Official references

- https://martinfowler.com/bliki/ParallelChange.html
