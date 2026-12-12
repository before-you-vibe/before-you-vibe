---
name: architecture
description: "Use before choosing tools or changing a project's structure."
---

# Design the smallest viable change

Linked requirements: REQ-50.

[Choose the data access path](../../reference/data-store.md)

Before installing or updating dependencies, read [Check project dependencies](../../reference/dependencies.md).

## Prepare

Read project instructions, manifests, tests and pending changes. Map the first user action from input to output and identify who owns each piece of state. On an existing project, run the current workflow first. Identify its callers and saved formats. Keep a reproducible baseline and a list of behaviors to preserve.

## Implement

Reuse conventions. Separate product rules from UI and external services. Prefer a static page, local program or single service until a constraint justifies more. Record one trade-off, cost, failure mode and reversal. Keep changes small, versioned and reviewable. Preserve other work. Decide execution environment, persistence, network and sharing independently. Map each service to its actual role. Local storage alone needs no API.

## Verify

Trace the action again. A new collaborator can start from a clean copy, run one documented command or equivalent step and undo the change without losing existing work.

## Official references

- https://www.w3.org/TR/ethical-web-principles/
