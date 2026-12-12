---
name: rls
description: "For PostgreSQL including Supabase Data API, once chosen."
---

# PostgreSQL row security

[Choose the data access path](../../data-store.md)

## Prepare

Inventory exposed tables, views, functions, grants and effective roles. Runtime accounts must lack ownership, elevated and bypass rights. Check whether owner enforcement is required.

## Implement

Default deny. Verify read and write policies for existing and new rows. For Supabase Data API use verified Auth and membership. For trusted server SQL scope identity and tenant to one transaction and connection. Index policy lookups.

## Verify

Use the real restricted driver. Test missing context, reader and editor with equal IDs in two tenants. Revoke one membership. Verify denial and preserved access elsewhere, including pooled reuse after commit and rollback.

## Official references

- https://www.postgresql.org/docs/current/ddl-rowsecurity.html
- https://supabase.com/docs/guides/database/postgres/row-level-security
