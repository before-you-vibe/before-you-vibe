# Before You Vibe starter kit

Catalog 0.5.0 · Guided edition

## First time setting up accounts?

Read [Free account setup](FREE_ACCOUNTS.md) for account creation, included usage and billing boundaries.

## Give this to your agent

Open the extracted folder in your coding agent. Ask the agent to follow this instruction:

> Read START_HERE.md, PRODUCT_SPEC.md and VERIFICATION.md. Identify the first user action and the affected tables. Use the relevant skills for that action. Summarize the stack and unresolved choices before implementation. Build one slice and record the observed results.

## Reference stack

For a fresh small web app, consider Next.js with TypeScript, Neon Postgres, Drizzle migrations, Better Auth, next-intl and Railway. Keep an existing stack when specified. A personal app can skip workspace management. Use Stripe Checkout only when taking payments.

## Technical library

- [IndexedDB for a single-device app](reference/skills/indexeddb/SKILL.md) — optional reference
- [First workflow & scope](skills/workflow/SKILL.md) — REQ-01, REQ-04, REQ-40
- [Neon Postgres & connection setup](skills/neon/SKILL.md) — REQ-31
- [Relational schema & migrations](skills/records/SKILL.md) — REQ-10
- [Authentication & account recovery](skills/identity/SKILL.md) — REQ-02, REQ-03
- [Web application security](skills/security/SKILL.md) — REQ-23
- [Multi-tenant membership & revocation](reference/skills/ownership/SKILL.md) — optional reference
- [PostgreSQL row-level security](reference/skills/rls/SKILL.md) — optional reference
- [Deploy & roll back on Railway](skills/hosting/SKILL.md) — REQ-21
- [Internationalization & accessibility](skills/experience/SKILL.md) — REQ-20
- [Private file storage & delivery](reference/skills/files/SKILL.md) — optional reference
- [Backups, retries & restore](skills/recovery/SKILL.md) — REQ-12
- [Personal data, export & deletion](skills/privacy/SKILL.md) — REQ-11, REQ-24
- [Hosted checkout & order reconciliation](reference/skills/payments/SKILL.md) — optional reference

## Optional shared PostgreSQL exercise

Use a fresh disposable PostgreSQL database. Read the rls skill, run reference/schema.sql and then reference/verify-isolation.sql with psql and ON_ERROR_STOP. Adapt reference/read-document.mjs at the trusted server boundary. Check the deployed readiness path in Railway settings. reference/railway.toml documents the legacy mapping. Resolve all paths from the extracted kit root.

## After your first verified build

Built something with BYV? The upcoming Hall of Fame will let you share your app and one check another maker can repeat. [See the roadmap](https://github.com/before-you-vibe/before-you-vibe/blob/main/docs/ROADMAP.md). The included MIT license covers BYV materials. Check the licenses of the dependencies and content you add.
