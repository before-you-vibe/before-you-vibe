---
name: ownership
description: Keep workspace access separate for a Before You Vibe project.
---

# Keep workspace access separate

Catalog 0.1.0 · Brief revision 0ac9cd08

Apply to REQ-07. Read their owner inputs, approved constraints, and the matching checks in VERIFICATION.md. Resolve missing inputs before dependent work.

1. Map each record to its owner and each actor to a current membership. Distinguish the active workspace from the signed-in account.
2. Apply the owner-approved access rule in the trusted data layer on reads, writes, downloads and cached responses. Use ordinary product actions to remove a test member.
3. Repeat the linked scenarios in the same session. Record what happened to each workspace separately.

Reference: https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html
Catalog review: 2026-12-01. Confirm upstream guidance for the selected runtime.
