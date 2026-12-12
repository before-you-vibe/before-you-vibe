---
name: security
description: "Before handling input, credentials or private actions on any platform."
---

# Security and trust boundaries

Linked requirements: REQ-23.

Before installing or updating dependencies, read [Check project dependencies](../../reference/dependencies.md).

## Prepare

Map protected data, actors, external input, privileged actions and trust boundaries. Treat imported files, model output and external text as untrusted data.

## Implement

Deny by default at the trusted layer. Validate type, size and allowed fields. Encode for the destination. Use platform secret storage, encrypted transport, least privilege and separate environments. Restrict retries, dependencies and logs. For cookie-based web writes check origin and CSRF protection. Use secure session cookies, CSP and private caching.

## Verify

Verify permitted and denied cases per action, including another owner. Inspect error logs and build outputs for secrets. Review dependency updates, rotation, logout and cached data. Record residual risks before release.

## Official references

- https://asvs.owasp.org/
- https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html
- https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html
