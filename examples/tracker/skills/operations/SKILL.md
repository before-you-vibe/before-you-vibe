---
name: operations
description: "Before shipping or changing a running service."
---

# Delivery and maintenance

Linked requirements: REQ-55.

## Prepare

Record revision, reproducible build, dependency locks, test gates, configuration and responsible person. Agree on a failure signal and rollback condition.

## Implement

Separate test and production credentials. Deploy the tested artifact with minimal permissions. Track errors, latency, traffic, saturation and cost by service without sensitive logs. Check migration compatibility. Define update cadence and a short incident procedure.

## Verify

In staging, trigger a harmless failure. Verify alert delivery and diagnosis, roll back, repeat the critical task and document recovery time. For local releases test a clean install and recovery of previous data.

## Official references

- https://sre.google/sre-book/monitoring-distributed-systems/
