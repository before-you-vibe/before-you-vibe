---
name: performance
description: "For slow tasks or before distributing a first version."
---

# Performance and resource use

Linked requirements: REQ-41.

## Prepare

Choose a user action, realistic device, typical and largest expected data volume. Set a time and resource target with a reason. Establish a repeatable baseline.

## Implement

Measure cold and warm runs. Separate rendering, CPU, memory, network bytes, storage calls and external waits. On the web inspect LCP, INP and CLS where measurable. Distinguish field from lab data. Optimize the largest measured delay first. Bound caches and clear private entries on access changes. For metered services compare normal and peak monthly usage. Include recurring fees, storage, requests, transfers and retries. Cite pricing date and assumptions. Agree on a cap and fallback.

## Verify

Repeat with the same inputs. Report sample size, median, tail latency if supported, memory and cost before and after. Compare outputs and permissions. Flag missed targets. Use only authorized test environments for load.

## Official references

- https://web.dev/articles/vitals
- https://sre.google/sre-book/monitoring-distributed-systems/
