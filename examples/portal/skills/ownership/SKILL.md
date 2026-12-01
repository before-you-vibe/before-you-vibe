---
name: ownership
description: "Use when customers or teams share one application with isolated records."
---

# Multi-tenant membership & revocation

Use when customers or teams share one application with isolated records.

Linked requirements: REQ-07.

## Prepare

Model membership as a relation between verified subject and workspace, with a role. Make each private resource belong to exactly one workspace. Derive identity from the server session; treat a workspace URL as a requested scope. Use a unique membership key. Scope invitations, lists, downloads, search and background jobs to that workspace.

## Implement

On every protected operation check the current membership and capability. A verified workspace administrator may revoke one membership through a dedicated management path. Avoid storing an authoritative list of memberships in long-lived sessions. Purge or partition affected caches on removal.

## Verify

Create Alex in Acme and Birch. Open both. Remove Alex from Acme, then open the same Acme URL in Alex’s existing session. Require a denial with no contents; also reopen Birch and require normal access. Record separate observations.

## Official references

- https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html
- https://www.postgresql.org/docs/current/ddl-rowsecurity.html
