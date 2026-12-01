---
name: recovery
description: Recover a failed operation for a Before You Vibe project.
---

# Recover a failed operation

Catalog 0.1.0 · Brief revision 323ef243

Apply to REQ-12. Read their owner inputs, approved constraints, and the matching checks in VERIFICATION.md. Resolve missing inputs before dependent work.

1. Identify which state must survive a failed save. Choose a safe test environment and an owner-approved recovery point.
2. Retain user input, communicate the failure, and make retries safe. Restore a backup into a fresh isolated target.
3. Compare the restored fixture and timestamp with the approved recovery point. Record the actual loss window.

Reference: https://www.postgresql.org/docs/current/backup.html
Catalog review: 2026-12-01. Confirm upstream guidance for the selected runtime.
