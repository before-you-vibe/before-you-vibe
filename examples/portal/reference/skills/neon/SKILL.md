---
name: neon
description: "Only for an explicitly selected Neon database."
---

# Neon connection review

[Choose the data access path](../../data-store.md)

## Prepare

Verify project, region, compute limits and branch contents. Use isolated synthetic data.

## Implement

Separate pooled application access from migration privileges. Require verified TLS, bounded connections across replicas and a rotation procedure. Review branch inheritance and restore window.

## Verify

Check the actual runtime role cannot alter schema. Alternate two users on one pooled connection and confirm no state survives requests. Rehearse reconnecting and restoring.

## Official references

- https://neon.com/docs/connect/connection-pooling
