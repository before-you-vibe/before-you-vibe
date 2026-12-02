---
name: indexeddb
description: "Use for private single-device collections without server-side sharing or account recovery."
---

# IndexedDB for a single-device app

Use for private single-device collections without server-side sharing or account recovery.

[Choose the data access path](../../data-store.md)

## Prepare

Give each record a stable ID. Define a versioned object store and indexes only for actual lookups. Plan a migration before increasing the database version.

## Implement

Group related writes in one readwrite transaction and report success only on completion. Handle quota errors with a visible retry or export action. Use a versioned JSON export, validate types and sizes on import, and upsert by ID. Anyone with access to this browser profile may access its data.

## Verify

Save offline, close and reopen the browser. Import the same fictional backup twice into a clean profile. Verify IDs, counts and values. Clear site data on the disposable profile and rehearse restoration. Measure latency with a realistic collection.

## Official references

- https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API
- https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria
