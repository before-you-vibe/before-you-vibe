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

Protect independent backups. Restore a disposable copy with the native tools. Reapply deletion decisions before reopening it.

## Verify

Compare fictional records before and after restore, retry a save and record the actual recovery time.

## Official references

- https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final
