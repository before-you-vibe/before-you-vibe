---
name: records
description: "Use for durable records and relationships in PostgreSQL."
---

# Relational schema & migrations

Use for durable records and relationships in PostgreSQL.

Linked requirements: REQ-10.

## Prepare

Write down the owner, primary key, foreign keys and uniqueness rule for each record. For bookings, enforce uniqueness of (resource_id, starts_at) if every slot has fixed duration. For arbitrary durations design a non-overlap constraint. Store instants in timestamptz and money in integer minor units plus ISO currency.

## Implement

On the reference TypeScript stack define the schema in Drizzle ORM. Generate a reviewed migration with npx drizzle-kit generate and apply it to a disposable database with npx drizzle-kit migrate. Use the direct migration URL server-side. For multi-tenant references include the tenant key on both sides of a composite foreign key. Add an index for actual tenant-scoped list queries. For course completion, enforce a unique enrollment-and-lesson pair in the database. Commit progress and any associated event atomically. Check migration locking and compatibility with the previous release before rollout.

## Verify

Create two companies with the same document slug. Both should succeed; a duplicate inside one company should fail. Run the migration against existing fictional rows. For a new required column, add it as nullable, backfill, verify, then tighten the constraint. Run the same completion concurrently in staging. Expect one persisted completion and one progress increment. Rehearse the old application version against the expanded schema before removing any column.

## Official references

- https://orm.drizzle.team/docs/migrations
- https://www.postgresql.org/docs/current/ddl-constraints.html
