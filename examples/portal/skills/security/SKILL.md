---
name: security
description: "Use before exposing a web app or collecting private data."
---

# Web application security

Use before exposing a web app or collecting private data.

Linked requirements: REQ-23.

## Prepare

Map public routes, authenticated reads, mutations and administrative actions. Enforce authorization in server handlers before reading or mutating a record. Validate expected fields at the boundary, parameterize SQL and keep secrets in server-side deployment variables. Keep private responses out of shared caches.

## Implement

Use Secure, HttpOnly session cookies over HTTPS. Choose SameSite to fit the login flow. For browser cookie mutations use framework CSRF protection or a session-bound token and verify the origin. Use POST for changes. Rate-limit authentication and recovery by appropriate keys, and redact credentials, tokens and document contents from logs. Pin the runtime and lock dependencies, review security updates and patch ownership. Restrict service credentials per environment, rotate exposed credentials and restrict log access. Set a content security policy appropriate to the app, validate redirects and encode untrusted text at output. Map the release to the relevant OWASP ASVS controls.

## Verify

Through normal product flows check signed-out, ordinary member and administrator outcomes for one private action each. Review Set-Cookie, private response caching and a sample error log. Record the role and visible result, without secrets. Record a dependency review, a secret-rotation rehearsal and a role-by-operation matrix. Verify the normal interface renders user text as text and a private response is never cached for another user.

## Official references

- https://asvs.owasp.org/
- https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html
- https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html
