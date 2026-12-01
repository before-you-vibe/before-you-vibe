---
name: hosting
description: "Use for a web service that must run publicly on Railway."
---

# Deploy & roll back on Railway

Use for a web service that must run publicly on Railway.

Linked requirements: REQ-21.

## Prepare

Listen on 0.0.0.0 and the PORT environment variable. Add a GET /health endpoint returning 200 only when the process is ready. Supply a reproducible start command or Dockerfile. Copy the health-check settings from reference/railway.toml. Set secrets on the service and choose a region and budget.

## Implement

Link the intended project and environment with railway link. Inspect railway status, deploy with railway up --service <service>, then generate a domain with railway domain --service <service>. Apply schema migrations once in a pre-deploy command with a migration-specific credential available only to that job when possible.

## Verify

Request /health and one real workflow over the generated HTTPS domain. Note deployment ID and commit. Rehearse a previous known-good deployment in staging; rolling back application code leaves database changes in place, so keep adjacent releases schema-compatible.

## Official references

- https://docs.railway.com/deployments/healthchecks
- https://docs.railway.com/guides/public-networking
