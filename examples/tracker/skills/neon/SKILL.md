---
name: neon
description: "Use for a fresh hobby app with relational data. Keep an existing database when the owner has chosen one."
---

# Neon Postgres & connection setup

Use for a fresh hobby app with relational data. Keep an existing database when the owner has chosen one.

Linked requirements: REQ-31.

[Choose the data access path](../../reference/data-store.md)

## Prepare

Create an isolated Neon development project or branch in the chosen region. From Connect, select database, runtime role and pooled connection. Store that URL as server-only DATABASE_URL. Keep a direct migration connection under DIRECT_DATABASE_URL in the migration environment. Use the Neon-provided TLS settings.

## Implement

Use a migration owner for DDL. Create the application login with SQL and least privileges, granting it only the runtime group from reference/schema.sql; confirm its effective rights before serving traffic. A role created in a provider console can inherit elevated privileges. In SQL inspect current_user, rolsuper, rolbypassrls and role memberships. Never publish a connection string in browser code. Separate development and production projects or branches. A branch may contain its parent's real records. Seed a clean development database with made-up learners. Review database and compute location, credential rotation and plan limits with the owner.

## Verify

Apply one migration to the dev branch, insert and reload a fictional record through the app. Inspect the runtime query with SELECT current_user. Check region, storage, compute, backup window and cost limits on the current plan before promotion. Rotate a disposable runtime credential. Confirm the app reconnects with the new secret, the old credential cannot open a fresh connection and the runtime login cannot change the schema.

## Official references

- https://neon.com/docs/connect/connection-pooling
- https://neon.com/pricing
- https://neon.com/docs/manage/roles
