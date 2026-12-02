---
name: rls
description: "Use to enforce tenant boundaries on PostgreSQL tables. Requires a trusted server session and a separate runtime database role."
---

# PostgreSQL row-level security

Use to enforce tenant boundaries on PostgreSQL tables. Requires a trusted server session and a separate runtime database role.

Linked requirements: REQ-32.

[Choose the data access path](../../reference/data-store.md)

## Prepare

Read reference/schema.sql. It defines memberships and documents, turns on ENABLE and FORCE ROW LEVEL SECURITY, grants only the necessary operations, and separates SELECT, INSERT, UPDATE and DELETE policies. USING governs visible existing rows; WITH CHECK governs new row values. The migration owner has an explicit provisioning policy. Keep that role and superuser/BYPASSRLS privileges away from the normal service login.

## Implement

For trusted server SQL, use reference/read-document.mjs with node-postgres. Bind the verified session subject and requested workspace with transaction-local set_config on one checked-out connection. The policy checks current membership in that workspace. For browser access through Supabase Data API, use the verified auth.uid() identity and the Data API procedure in reference/data-store.md. Inventory every tenant-owned table, view, function and background service. Check effective role membership and table ownership, review any security-definer functions separately, and restrict privileges such as TRUNCATE which row policies do not cover.

## Verify

In an empty disposable Postgres database run psql -X -v ON_ERROR_STOP=1 "$DIRECT_DATABASE_URL" -f reference/schema.sql and then repeat with reference/verify-isolation.sql. The second file checks missing identity or workspace, a member of two workspaces with identical document IDs, reader and editor operations, an unrelated member and revocation. It rolls back fixtures and checks that the connection has cleared both settings. Also rehearse the same boundaries through the real application login. On the real connection pool, run normal requests for two unrelated fictional identities in succession. Each must see only their records. Confirm an unbound request sees none and the runtime login lacks DDL and TRUNCATE grants.

## Official references

- https://www.postgresql.org/docs/current/ddl-rowsecurity.html
- https://node-postgres.com/features/transactions
