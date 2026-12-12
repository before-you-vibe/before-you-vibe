---
name: data-access
description: "When persistent data is read, written or queried."
---

# Safe and efficient data access

Linked requirements: REQ-53.

[Choose the data access path](../../reference/data-store.md)

## Prepare

Confirm the actual engine, version, client and consistency guarantees. Use its section in data-store.md. Trace the most frequent query and largest tenant with representative synthetic data.

## Implement

Authorize at the trusted boundary. Restrict credentials and fields. Bind values, allowlist operators and sort keys, isolate tenants. Bound page size, use stable ordering and a cursor when appropriate. Batch N+1 reads. Keep transactions short, constrain retries and connection budgets across replicas.

## Verify

Inspect native plan or read metrics before and after each index. Compare rows or bytes read, p95 with enough samples, write cost and storage. Check pagination ties, concurrent writes, revoked access and rollback.

## Official references

- https://cheatsheetseries.owasp.org/cheatsheets/Database_Security_Cheat_Sheet.html
- https://cheatsheetseries.owasp.org/cheatsheets/Query_Parameterization_Cheat_Sheet.html
