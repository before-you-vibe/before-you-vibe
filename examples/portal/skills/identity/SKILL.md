---
name: identity
description: Identify users and recover access for a Before You Vibe project.
---

# Identify users and recover access

Catalog 0.1.0 · Brief revision 0ac9cd08

Apply to REQ-02, REQ-03. Read their owner inputs, approved constraints, and the matching checks in VERIFICATION.md. Resolve missing inputs before dependent work.

1. List the entry points that need an identified user. Document which parts are public and who may start recovery.
2. Use a maintained authentication library supported by the chosen stack. Configure session expiry and recovery using a test identity.
3. Repeat the task signed out, signed in, and after recovery. Confirm account recovery restores access only to the intended identity.

Reference: https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html
Catalog review: 2026-12-01. Confirm upstream guidance for the selected runtime.
