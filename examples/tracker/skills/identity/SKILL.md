---
name: identity
description: "Use when implementing sign-in, session checks or recovery in the project’s identity system."
---

# Sign-in and account recovery

Linked requirements: REQ-02, REQ-03.

## Prepare

Identify the existing sign-in library, session lifetime, recovery method and privileged roles.

## Implement

Use verified server sessions for each private action. Use the framework's expiring single-use recovery flow and protect privileged roles with MFA. Keep credentials out of logs.

## Verify

Sign out and reopen a private record. Reuse a consumed recovery link in a test mailbox. Confirm denial in both cases.

## Official references

- https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html
- https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html
