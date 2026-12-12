---
name: testing
description: "For a new behavior, defect or refactor."
---

# Regression tests and evidence

Linked requirements: REQ-51.

## Prepare

Identify the existing test command and baseline. Specify input, expected result and one exception before changing code. For a bug first reproduce it on a disposable copy. Preserve the first failure. Minimize the example and trace the first divergence from the last working revision. If reproduction fails, state what evidence is missing.

## Implement

Test rules in isolation, storage and permissions at their real boundary, then one complete user journey. Automate recurrent failures. Isolate time, data and external side effects. Run affected tests, static checks and the project's release gate as appropriate. Fix the cause with a reversible change. Recheck adjacent behavior. Label simulations explicitly. A preview cannot establish persistence, concurrency or real access enforcement.

## Verify

Record revision, environment, commands, observed outcome and untested cases in VERIFICATION.md. A regression test must detect the original failure and pass after the fix. Never change expectations merely to pass.

## Official references

- https://www.w3.org/WAI/test-evaluate/involving-users/
