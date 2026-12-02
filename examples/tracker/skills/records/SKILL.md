---
name: records
description: "Use for durable records and relationships in PostgreSQL."
---

# Relational schema & migrations

Use for durable records and relationships in PostgreSQL.

Linked requirements: REQ-10.

[Choose the data access path](../../reference/data-store.md)

[International dates, amounts and text](../../reference/international-values.md)

## Prepare

Specify each record’s owner, keys and uniqueness rule. For an exclusive booking on a fixed grid, constrain the start to the grid and make (resource_id, starts_at) unique. For exclusive variable-length bookings prevent overlaps per resource. Use date for a civil date and timestamptz for an instant. For recurring local appointments also retain the local schedule and IANA zone. Store exact money with its currency and agreed precision.

## Implement

On the reference TypeScript stack generate a Drizzle migration with npx drizzle-kit generate. Review the SQL and locks, then apply it with npx drizzle-kit migrate using the direct migration URL on a disposable database. Enforce the uniqueness rule of the real workflow and commit related changes atomically. For example, in a course app a second completion of the same enrollment and lesson leaves progress unchanged. For tenant-owned relationships include the tenant key on both sides of each composite foreign key.

## Verify

Migrate existing fictional rows and run the old and new app versions before retiring columns. Repeat a real operation concurrently and compare its outcome with the agreed rule. When introducing tenant isolation to legacy data, first add a nullable tenant key and stamp new writes. Backfill from a verified owner-to-workspace mapping. Keep ambiguous or unmapped rows inaccessible for review. Reconcile counts, parent-child links and concurrent writes per tenant before enforcing NOT NULL, tenant-scoped foreign keys and uniqueness. Test with the restricted runtime role before admitting customers.

## Official references

- https://orm.drizzle.team/docs/migrations
- https://www.postgresql.org/docs/current/ddl-constraints.html
