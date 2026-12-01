---
name: neon
description: Connect a hobby project to Neon for a Before You Vibe project.
---

# Connect a hobby project to Neon

Catalog 0.1.0 · Brief revision 323ef243

Apply to REQ-31. Read their owner inputs, approved constraints, and the matching checks in VERIFICATION.md. Resolve missing inputs before dependent work.

1. Confirm the owner accepts the Neon recommendation. Review region, current free allowances, data sensitivity and budget before creating resources.
2. Use the official connection instructions for the runtime. Keep credentials in the server environment, require a protected connection, and select a pooled connection for high concurrency when appropriate.
3. Apply a migration to a disposable development database. Create and reload a fixture through the app. Check the client bundle and logs for accidental credential disclosure.

Reference: https://neon.com/docs/connect/connect-from-any-app
Catalog review: 2026-12-01. Confirm upstream guidance for the selected runtime.
