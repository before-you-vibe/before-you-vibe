# Before You Vibe starter kit

Catalog 1.2.0 · Guided edition

Share only the relevant excerpt. Replace names, email addresses, codes and keys in messages, logs and screenshots with fictional values. Check the copy before sending.

## Open your project

1. Choose the folder that contains your app. For a new app, create an empty folder, for example MyDashboard.
2. Extract the ZIP into a new subfolder of that folder, for example byv-kit. Open the application folder in your coding agent using Open Folder or Open Project. In its file list, check that you can see byv-kit/START_HERE.md.
3. Attach START_HERE.md from that subfolder to the agent chat, or type its path. Send the message below.

> Locate START_HERE.md in the kit folder and read skills/before-you-vibe/SKILL.md from there. Respect my choices in PRODUCT_SPEC.md and BUILD_DECISIONS.md and show me the simplest plan and a first check in FIRST_CHECK.md with fictional data.

[I already have an app. What can I test?](FIRST_CHECK.md)

Start with one free or already-included coding tool. Use FREE_ACCOUNTS.md to compare the available allowance before subscribing. Choose a visual editor where you can open a folder and inspect changed files, such as VS Code with an available coding extension. Open the project folder, read START_HERE.md with the agent and ask it to show the first change before running it.

## Build the first workflow

[Ten decisions for the first release](BUILD_DECISIONS.md)

Use a shared relational store when users need the same records. Confirm the choice, access rules and budget before provisioning.

Read PRODUCT_SPEC.md and its linked skills. Prepare a disposable preview for FIRST_CHECK.md and use fictional data. Record observations in VERIFICATION.md.

[Account setup and allowances](FREE_ACCOUNTS.md)

## To resume in a new chat

> Read byv-kit/START_HERE.md and byv-kit/PROJECT_STATE.md. Check what changed in the files, repeat the last relevant test and continue from the open step.

[Where we left off](PROJECT_STATE.md)

## Technical library

Choose from the index below only what this project needs. Confirm the engine, version and access path. For each store read the common guide, its family and its specific guide. For any gap follow the other systems guide. Verify against current official documentation and record sources and missing tests. Never provision a service from an example.

[reference/data-store.md](reference/data-store.md)

- [Before You Vibe](skills/before-you-vibe/SKILL.md)

### For every change

- [Design the smallest viable change](skills/architecture/SKILL.md) — REQ-50
- [First useful action](skills/workflow/SKILL.md) — REQ-01, REQ-04, REQ-40
- [Save, review and undo a change](skills/version-control/SKILL.md) — REQ-56
- [Security and trust boundaries](skills/security/SKILL.md) — REQ-23
- [Regression tests and evidence](skills/testing/SKILL.md) — REQ-51

### Interface, speed and languages

- [Usability and accessibility](skills/experience/SKILL.md) — REQ-20
- [Performance and resource use](skills/performance/SKILL.md) — REQ-41
- [Internationalization and localization](skills/localization/SKILL.md) — REQ-52

### Accounts, shared access and APIs

- [Sign-in and account recovery](skills/identity/SKILL.md) — REQ-02, REQ-03
- [Multi-tenant membership & revocation](reference/skills/ownership/SKILL.md) — optional reference
- [API contracts and asynchronous work](skills/api/SKILL.md) — REQ-54

### Persistent data and chosen engines only

- [Records and data changes](skills/records/SKILL.md) — REQ-10
- [Safe and efficient data access](skills/data-access/SKILL.md) — REQ-53
- [PostgreSQL row security](reference/skills/rls/SKILL.md) — optional reference
- [Neon connection review](reference/skills/neon/SKILL.md) — optional reference
- [IndexedDB for a single-device app](reference/skills/indexeddb/SKILL.md) — optional reference

### Files, personal data or payments

- [Private files](reference/skills/files/SKILL.md) — optional reference
- [Personal data, export & deletion](skills/privacy/SKILL.md) — REQ-11, REQ-24
- [Hosted checkout](reference/skills/payments/SKILL.md) — optional reference

### Recovery, delivery and operations

- [Restore and retry](skills/recovery/SKILL.md) — REQ-12
- [Deploy on the approved host](skills/hosting/SKILL.md) — REQ-21, REQ-42
- [Delivery and maintenance](skills/operations/SKILL.md) — REQ-55
