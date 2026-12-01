---
name: rls
description: "Use to enforce tenant boundaries on PostgreSQL tables. Requires a trusted server session and a separate runtime database role."
---

# PostgreSQL row-level security

Use to enforce tenant boundaries on PostgreSQL tables. Requires a trusted server session and a separate runtime database role.

Linked requirements: REQ-32.

## Prepare

Read reference/schema.sql. It defines memberships and documents, turns on ENABLE and FORCE ROW LEVEL SECURITY, grants only the necessary operations, and separates SELECT, INSERT, UPDATE and DELETE policies. USING governs visible existing rows; WITH CHECK governs new row values. The migration owner has an explicit provisioning policy. Keep that role and superuser/BYPASSRLS privileges away from the normal service login.

## Implement

Use reference/read-document.mjs with node-postgres. Bind identity with transaction-local set_config on the same checked-out connection as the query. Derive the subject from the verified server session. This pattern assumes trusted server-issued SQL; clients with direct SQL access could set a custom session variable themselves. Give those clients a different identity mechanism. Inventory every tenant-owned table, view, function and background service. Check effective role membership and table ownership, review any security-definer functions separately, and restrict privileges such as TRUNCATE which row policies do not cover.

## Verify

In an empty disposable Postgres database run psql -X -v ON_ERROR_STOP=1 "$DIRECT_DATABASE_URL" -f reference/schema.sql and then repeat with reference/verify-isolation.sql. The second file exercises missing identity, read-only vs editor writes, revocation and unaffected access, then rolls back fixtures. Also rehearse the same boundaries through the real application login. On the real connection pool, run normal requests for two unrelated fictional identities in succession. Each must see only their records. Confirm an unbound request sees none and the runtime login lacks DDL and TRUNCATE grants.

## Official references

- https://www.postgresql.org/docs/current/ddl-rowsecurity.html
- https://node-postgres.com/features/transactions
