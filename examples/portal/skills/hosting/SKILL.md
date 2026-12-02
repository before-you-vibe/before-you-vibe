---
name: hosting
description: "Use the Railway procedure when Railway is the selected host. On another host use its preview, readiness and rollback mechanisms to run the same release checks."
---

# Deploy & roll back on Railway

Use the Railway procedure when Railway is the selected host. On another host use its preview, readiness and rollback mechanisms to run the same release checks.

Linked requirements: REQ-21, REQ-42.

## Prepare

Listen on 0.0.0.0 and the PORT environment variable. Add a GET /health endpoint returning 200 only when the process is ready. Supply a reproducible start command or Dockerfile. Configure the readiness path and timeout in the service dashboard or supported infrastructure as code. For a new service use the dashboard or Railway Infrastructure as Code. The included TOML is for existing legacy deployments. Set service secrets and confirm that the plan supports the required region and spending limit.

## Implement

Link the intended project and environment with railway link. Inspect railway status, deploy with railway up --service <service>, then generate a domain with railway domain --service <service>. Apply schema migrations once in a pre-deploy command with a migration-specific credential available only to that job when possible. Keep preview and production secrets separate and scope GitHub access to the intended repository. Confirm health-check settings in the active deployment, especially when moving from legacy config to Railway infrastructure as code. A deploy-time readiness check needs a separate uptime or error alert for ongoing monitoring.

## Verify

Request /health and one real workflow over the generated HTTPS domain. Note deployment ID and commit. Rehearse a previous known-good deployment in staging; rolling back application code leaves database changes in place, so keep adjacent releases schema-compatible. Restart the service in staging while completing one test task, check that secrets stay out of logs, and record who receives a failure alert. Confirm the free plan's sleep and credit limits fit any scheduled work.

## Official references

- https://docs.railway.com/infrastructure-as-code
- https://docs.railway.com/deployments/healthchecks
- https://docs.railway.com/guides/public-networking
- https://vercel.com/docs/deployments/rollback-production-deployment
- https://render.com/docs/deploys
