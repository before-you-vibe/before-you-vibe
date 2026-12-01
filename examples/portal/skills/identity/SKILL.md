---
name: identity
description: "Use for private pages, sign-in, session checks and password recovery."
---

# Authentication & account recovery

Use for private pages, sign-in, session checks and password recovery.

Linked requirements: REQ-02, REQ-03.

## Prepare

On a new Next.js project, choose Better Auth with a server-side database adapter. Configure the canonical base URL, high-entropy server secret, trusted origins and the chosen sign-in provider. Create auth tables using the adapter’s current migration instructions, then review them with the rest of the schema.

## Implement

In a protected route call auth.api.getSession({ headers: request.headers }) and use session.user.id as the subject. Return a signed-out response if absent. Keep the auth adapter’s narrow write permissions on its own tables separate from access to product tables. Use the library’s verification and one-time recovery flow with a test mailbox; keep codes out of logs. Use generic recovery responses, short-lived single-use links and a canonical redirect destination. Require MFA for privileged operational accounts. Recheck identity for changing a recovery address. Document which active sessions are revoked on reset and how quickly.

## Verify

Sign in, reload a private page, sign out and revisit it. Request recovery, set a new password, then submit the consumed recovery link again. Only the first reset should succeed. Verify the session invalidation behavior the owner chose. In a test mailbox exercise expiry, reuse, session revocation and a changed email. Compare the public recovery response for a fictional registered and unregistered address. Record only the expected message and timestamps.

## Official references

- https://www.better-auth.com/docs/basic-usage
- https://www.better-auth.com/docs/authentication/email-password
