# Before You Vibe starter kit

Catalog 1.0.1 · Guided edition

## Open your project

1. Choose the folder that contains your app. For a new app, create an empty folder, for example MyDashboard.
2. Extract the ZIP into a new subfolder of that folder, for example byv-kit. Open the application folder in your coding agent using Open Folder or Open Project. In its file list, check that you can see byv-kit/START_HERE.md.
3. Attach START_HERE.md from that subfolder to the agent chat, or type its path. Send the message below.

> Work in the open application folder. Read PRODUCT_SPEC.md and BUILD_DECISIONS.md beside this START_HERE.md. Keep the app’s README, license, stack and database. Use the linked skills and respect who may see and change the data. Build one agreed task with fictional data. Ask me about any decision blocking it. Open a test preview or run the app’s usual command and show me how to repeat FIRST_CHECK.md myself. Keep the expected result and record observations separately in VERIFICATION.md.

[I already have an app. What can I test?](FIRST_CHECK.md)

Start with one free or already-included coding tool. Use FREE_ACCOUNTS.md to compare the available allowance before subscribing. Choose a visual editor where you can open a folder and inspect changed files, such as VS Code with an available coding extension. Open the project folder, read START_HERE.md with the agent and ask it to show the first change before running it.

## Build the first workflow

[Ten decisions for the first release](BUILD_DECISIONS.md)

Use a shared relational store when users need the same records. For a fresh hobby prototype consider Neon Postgres. Confirm the choice, access rules and budget before provisioning.

Read PRODUCT_SPEC.md and its linked skills. Prepare a disposable preview for FIRST_CHECK.md and use fictional data. Record observations in VERIFICATION.md.

[Account setup and allowances](FREE_ACCOUNTS.md)

## Technical library

- [IndexedDB for a single-device app](reference/skills/indexeddb/SKILL.md) — optional reference
- [First workflow & scope](skills/workflow/SKILL.md) — REQ-01, REQ-04, REQ-40
- [Neon Postgres & connection setup](reference/skills/neon/SKILL.md) — optional reference
- [Relational schema & migrations](skills/records/SKILL.md) — REQ-10
- [Authentication & account recovery](skills/identity/SKILL.md) — REQ-02, REQ-03
- [Web application security](skills/security/SKILL.md) — REQ-23
- [Multi-tenant membership & revocation](skills/ownership/SKILL.md) — REQ-07
- [PostgreSQL row-level security](skills/rls/SKILL.md) — REQ-32
- [Deploy & roll back on Railway](skills/hosting/SKILL.md) — REQ-21, REQ-42
- [Internationalization & accessibility](skills/experience/SKILL.md) — REQ-20, REQ-41
- [Private file storage & delivery](skills/files/SKILL.md) — REQ-13
- [Backups, retries & restore](skills/recovery/SKILL.md) — REQ-12
- [Personal data, export & deletion](skills/privacy/SKILL.md) — REQ-11, REQ-24
- [Hosted checkout & order reconciliation](reference/skills/payments/SKILL.md) — optional reference

## Optional PostgreSQL exercise

Use only an approved disposable PostgreSQL database. Apply reference/schema.sql and then reference/verify-isolation.sql. Record the result.

## After your first verified build

Built something with BYV? The upcoming Hall of Fame will let you share your app and one check another maker can repeat. [See the roadmap](https://github.com/before-you-vibe/before-you-vibe/blob/main/docs/ROADMAP.md). The included MIT license covers BYV materials. Check the licenses of the dependencies and content you add.
