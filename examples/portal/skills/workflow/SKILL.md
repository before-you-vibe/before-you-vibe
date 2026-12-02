---
name: workflow
description: "Use when turning an owner’s idea into the first vertical slice."
---

# First workflow & scope

Use when turning an owner’s idea into the first vertical slice.

Linked requirements: REQ-01, REQ-04, REQ-40.

## Prepare

Write one example with a named actor, input, visible outcome and one exception. For a booking, the observable outcome is a confirmed slot with a reference the visitor can reopen. Agree which actions wait until the second release.

## Implement

Map the example to one page. Add a server operation or durable record only when the agreed workflow requires it. Keep the acceptance criterion beside the work item. On retry, reuse an operation key where repeating the action would create a second record. For a learning portal, ask a learner to finish a fictional lesson and reopen it. Give enrollment and course editing their own actors. Keep unresolved owner choices in the brief.

## Verify

Run the complete task from the public entry point with a fictional user. Refresh or start a second session and compare the visible result with the agreed outcome. Repeat the task after a lost confirmation. In the decision log record the input, expected result, actual result, revision and who reviewed it.

## Official references

- https://www.w3.org/WAI/test-evaluate/involving-users/
