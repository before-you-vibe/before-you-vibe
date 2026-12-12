---
name: ownership
description: "Use when customers or teams share one application with isolated records."
---

# Multi-tenant membership & revocation

Linked requirements: REQ-07.

[Choose the data access path](../../reference/data-store.md)

## Prepare

Confirm whether the product has one shared group, several isolated workspaces with one active membership per user, or users in multiple workspaces. For one group, apply its actual roles and record ownership. For isolated workspaces, give each private resource a workspace and model membership between verified user, workspace and role. Enforce a unique membership pair and, when required, a single active workspace per user.

## Implement

Derive identity from the verified session and check current membership and capability on every protected operation. The URL selects a requested workspace. Apply the same scope to lists, search, invitations, files, cache keys and jobs that exist in the product. Check queued exports when they run and when they are downloaded. Let only the designated role revoke membership and invalidate affected caches.

## Verify

Choose the test matching the agreed model. In one group, revoke a member and confirm an unrelated member retains access. For a single active membership, try to add a second and verify that the first remains valid and the second workspace stays private. For multiple memberships, let Alex open Acme and Birch, revoke Acme and revisit both in the same session. Acme denies content and Birch still opens. Record each actual result.

## Official references

- https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html
- https://www.postgresql.org/docs/current/ddl-rowsecurity.html
- https://cheatsheetseries.owasp.org/cheatsheets/Multi_Tenant_Security_Cheat_Sheet.html
