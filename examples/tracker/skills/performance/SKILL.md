---
name: performance
description: "For slow tasks, metered services or before a first release."
---

# Performance and resource use

Linked requirements: REQ-41.

## Prepare

Choose a user action, realistic device, typical and largest expected data volume. Set a time and resource target with a reason. Establish a repeatable baseline.

## Implement

Measure cold and warm runs. Separate rendering, CPU, memory, network bytes, storage calls and external waits. On the web inspect LCP, INP and CLS where measurable. Distinguish field from lab data. Optimize the largest measured delay first. Bound caches and clear private entries on access changes. For metered services compare normal and peak monthly usage. Include recurring fees, storage, requests, transfers and retries. Cite pricing date and assumptions. Agree on a cap and fallback. Distinguish alerts from enforced limits. For a strict quota reserve units atomically before each billable attempt.

## Verify

Repeat with the same inputs. Report sample size, median, tail latency if supported, memory and cost before and after. Compare outputs and permissions. Flag missed targets. Use only authorized test environments for load. For strict quotas, simulate two simultaneous requests for the last unit. Only one reaches the mock provider. Retries stay blocked until renewal. Check that service resumes.

## Official references

- https://web.dev/articles/vitals
- https://docs.cloud.google.com/billing/docs/how-to/budgets
- https://sre.google/sre-book/monitoring-distributed-systems/
