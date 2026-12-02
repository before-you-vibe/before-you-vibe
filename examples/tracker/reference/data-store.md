# Choose the data access path

Inspect the existing driver, migrations and deployment first. Follow the section for the selected store. Before an agent uses a CLI or MCP connector, check the target project, environment, database or branch and effective role. Use read-only access for inspection. Rehearse writes with fictional data on the approved development target. Keep migration files in version control.

## One browser or IndexedDB

For a one-off calculation, keep input in memory. For an offline collection, migrate old records in onupgradeneeded, close the old connection on versionchange and show a reload prompt on blocked. Open the earlier version in a second tab, upgrade, then reopen a saved record. A malformed backup must leave existing data intact. [IndexedDB](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API/Using_IndexedDB)

## Neon and trusted server SQL

Use a pooled runtime URL for short requests and a direct connection for the kit’s migration exercise. In transaction pooling, bind the verified user and requested workspace on one checked-out client for the duration of a transaction. Keep the connection pool within the database budget across all replicas. Run two requests on a one-connection pool with different users and the same document ID. Check the returned content after a commit and after a failed transaction. [Neon](https://neon.com/docs/connect/connection-pooling) · [node-postgres](https://node-postgres.com/features/transactions)

## Supabase Data API and Storage

When the browser uses the SDK, use a publishable key and the signed-in user’s token. A secret or service_role key belongs only in a privileged service. The bundled SQL exercise assumes trusted server SQL. For the Data API, use auth.uid() in policies with current workspace membership from the database. Grant only needed operations on exposed objects, enable RLS on every exposed table, and review view and function permissions. Private Storage buckets need policies on storage.objects covering the bucket, workspace and operation. In a preview, use the actual SDK as a signed-out user and as two separate members to read, update and list private files. Expect only authorized rows and files, and no change from a reader. After revocation, the existing session loses access to the private list on its next request. For MCP inspection select the development project with project_ref and read_only=true. [Data API](https://supabase.com/docs/guides/api/securing-your-api) · [RLS](https://supabase.com/docs/guides/database/postgres/row-level-security) · [Storage](https://supabase.com/docs/guides/storage/security/access-control) · [MCP](https://supabase.com/docs/guides/ai-tools/mcp)

## Aiven for PostgreSQL

Read the service’s connection limit and pooling options for its actual plan. Where a managed pool is unavailable, bound each app instance’s local pool and leave capacity for migrations and operations. Verify the host with the project CA and sslmode=verify-full or the driver equivalent. Reconnect with the restricted runtime role and run the first workflow. [Aiven TLS](https://aiven.io/docs/platform/concepts/tls-ssl-certificates) · [PgBouncer](https://aiven.io/docs/products/postgresql/concepts/pg-connection-pooling)

## Evidence from the selected configuration

Record driver and server versions, environment, role, migration revision, expected and observed records, and the command or UI action to repeat. Keep credentials out of the log. For a shared database, inspect EXPLAIN for the busiest tenant-scoped list with representative data, including pagination. Record the target latency and measured time before adding an index. [PostgreSQL EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html)
