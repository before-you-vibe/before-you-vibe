---
name: api
description: "For remote operations, events or queues."
---

# API contracts and asynchronous work

Linked requirements: REQ-54.

## Prepare

List caller, resource, tenant, allowed fields, version and failure contract. Preserve compatibility for deployed clients.

## Implement

Validate requests and responses. Authorize each object and action, including at job execution and delivery. Bound payload, rate, deadline and queue per tenant. Deduplicate writes by tenant and operation. Retry transient errors only with safe replay, backoff and a limit. Keep secrets out of errors.

## Verify

Try a duplicate, a late result and a revoked membership with queued work. Expect one authorized effect, no stale overwrite or private delivery, and a traceable error.

## Official references

- https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html
- https://cheatsheetseries.owasp.org/cheatsheets/Multi_Tenant_Security_Cheat_Sheet.html
