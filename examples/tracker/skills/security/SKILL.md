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

Use Secure, HttpOnly session cookies over HTTPS. Choose SameSite to fit the login flow. For browser cookie mutations use framework CSRF protection or a session-bound token and verify the origin. Use POST for changes. Rate-limit authentication and recovery by appropriate keys, and redact credentials, tokens and document contents from logs.

## Verify

Through normal product flows check signed-out, ordinary member and administrator outcomes for one private action each. Review Set-Cookie, private response caching and a sample error log. Record the role and visible result, without secrets.

## Official references

- https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html
- https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html
