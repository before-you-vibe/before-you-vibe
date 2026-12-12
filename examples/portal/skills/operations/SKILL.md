---
name: operations
description: "Before shipping or changing a running service."
---

# Delivery and maintenance

Linked requirements: REQ-55.

## Prepare

Record revision, reproducible build, dependency locks, test gates, configuration and responsible person. Agree on a failure signal and rollback condition.

## Implement

Separate test and production credentials. Deploy the tested artifact with minimal permissions. Track errors, latency, traffic, saturation and cost by service without sensitive logs. Check migration compatibility. Define update cadence and a short incident procedure. For local tools document installation, update and rollback instead. Before sharing record the audience, open risks, last verified revision and who maintains it.

## Verify

For a service, simulate a harmless failure in staging. Verify alert delivery and diagnosis, roll back and time recovery. For a local tool test a clean install and recovery of previous data. A second person should be able to repeat the critical task from the handoff.

## Official references

- https://sre.google/sre-book/monitoring-distributed-systems/
