# Supabase Data API and Storage

When the browser uses the SDK, use a publishable key and the signed-in user’s token. A secret or service_role key belongs only in a privileged service. For the Data API, use auth.uid() in policies with current workspace membership from the database. Grant only needed operations on exposed objects, enable RLS on every exposed table, and review view and function permissions. Private Storage buckets need policies on storage.objects covering the bucket, workspace and operation. In a preview, use the actual SDK as a signed-out user and as two separate members to read, update and list private files. Expect only authorized rows and files, and no change from a reader. Test revocation at the exact time agreed in PRODUCT_SPEC.md. Report any mismatch before release. For MCP inspection select the development project with project_ref and read_only=true.

For server SQL confirm the pool and mode. With the shared pooler in transaction mode avoid session state and named prepared statements. Keep binding values. Index policy filters and measure with real roles. Back up Storage objects separately from database metadata. Restore and reconcile both.

[Data API](https://supabase.com/docs/guides/api/securing-your-api)

[RLS](https://supabase.com/docs/guides/database/postgres/row-level-security)

[Storage](https://supabase.com/docs/guides/storage/security/access-control)

[MCP](https://supabase.com/docs/guides/ai-tools/mcp)

https://supabase.com/docs/guides/database/connecting-to-postgres

https://supabase.com/docs/guides/platform/backups
