---
name: hosting
description: "Use when publishing a site or service on the chosen host or rehearsing rollback."
---

# Deploy on the approved host

Linked requirements: REQ-21, REQ-42.

## Prepare

Find the existing deployment and rollback procedure, environment, budget and owner.

## Implement

Read the host’s preview and production settings for the chosen project and region. Isolate credentials and configure readiness and ongoing error alerts. When data changes, apply the reviewed migration once and keep the previous app version compatible with the expanded schema. Record the usage limit and alert recipient.

## Verify

Open the preview over HTTPS and complete the first task. Restore the previous application revision in staging and read the existing test record if the app stores data. Confirm the revision and the recipient of a test alert. After authorized release, check the live URL and revision in a fresh session. Repeat a read-only step without real data. On failure follow the agreed rollback criteria and recheck.

## Official references

- https://vercel.com/docs/deployments/rollback-production-deployment
- https://render.com/docs/deploys
- https://docs.railway.com/deployments/healthchecks
