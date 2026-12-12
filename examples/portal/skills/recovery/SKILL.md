---
name: recovery
description: "Use when planning recovery targets or rehearsing restoration of the existing data store."
---

# Restore and retry

Linked requirements: REQ-12.

[Choose the data access path](../../reference/data-store.md)

## Prepare

Choose the approved storage system's backup method and agree on acceptable downtime and data loss.

## Implement

Protect independent backups. Before restoring a disposable copy with native tools, isolate it from live services. Pause any queues and simulate email, webhooks and payments. Reapply deletion decisions before reopening.

## Verify

Compare fictional records before and after restore, retry a save and record the actual recovery time. For queued work, reconcile one completed and one pending job with the simulated provider. Resume in isolation. Only the pending job runs once, with no live effects.

## Official references

- https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final
