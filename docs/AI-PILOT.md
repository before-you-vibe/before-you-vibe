# A sponsored tutor for Before You Vibe

Proposed pilot, 1 December 2026. The existing MCP connector works with the maker's own AI. This pilot would put an optional tutor inside the interview for visitors who arrive without an AI account. No provider has committed capacity.

## Integration milestone · 2 December 2026

The first provider trials will use Anthropic, OpenAI and MiniMax, one configured provider and model per trial. The public guide continues to work without credentials. This milestone describes the upcoming integration and how to decide whether to enable it.

1. Add a provider-neutral tutor endpoint to the Cloudflare Worker. Keep the enabled flag, selected provider, model, timeout and usage cap in deployment configuration. Store each API key as a Worker secret. Start in a private test environment with fictional briefs.
2. Load each question, choices, explanations and navigation from the local catalog immediately. If tutoring is enabled and healthy, identify the provider and offer AI-assisted guidance in the visitor’s language. Once the visitor opts in, send only the current question and the context they elect to share. A provider change needs a fresh opt-in.
3. Have the tutor return a short explanation, a suggested choice or follow-up, and a check tied to the catalog. Validate the response against the current question and choices. Only the user can confirm a decision. The regular planner remains the owner of answers, draft recovery and exports.
4. If disabled, unconfigured, over budget or temporarily unavailable, serve the standard guide. On a timeout, throttling, provider error or invalid response, immediately show the local explanation and keep the current question, language, answers and cursor. Bound the request timeout, avoid automatic billable retries, and use a short cooldown following repeated failures. Switching back to standard mode must always be available.
5. Before enabling public traffic, run identical fictional cases with each provider across all five languages. Test recovery when a provider is disabled mid-session, loss of access to the inference API, timeout, quota exhaustion, malformed output and a late answer after navigation. Check that a delayed suggestion never changes a confirmed answer. Compare usability, latency and cost per completed interview.

## Ask for a service level

Request 90 days of hosted inference for a public, multi-user educational application. Start with 100 guided sessions a day, eight AI exchanges per session, an estimated 1,200 input and 300 output tokens per exchange. This is 960,000 input and 240,000 output tokens per day, or 36 million combined per 30 days. Request 45 million per month to reserve 25% for context growth, retries and evaluation. Ask for 20 simultaneous streams, 60 requests/minute and 90,000 tokens/minute for short bursts. These are proposed targets. Measure actual prompt, output and reasoning tokens before promising visitor capacity.

Require public end-user permission, a fixed sponsor-funded allocation, no overages or automatic reload, and written expiry and renewal terms. Confirm serving region, retention, training use, subprocessors and eligibility for the intended audience. Keep API keys server-side. Send only the current question, the relevant guide excerpt and the context the maker elects to share. At quota exhaustion, return the regular interactive guide immediately. Use only approved zero-cost endpoints. Show the provider before sending anything to it.

## Who to approach

| Provider | Practical route | What to verify |
| --- | --- | --- |
| Z.ai | Test the exact GLM-4.7-Flash endpoint, listed with free input and output. Request higher concurrency for public tutoring. [Pricing](https://docs.z.ai/guides/overview/pricing) | The [API terms](https://chat.z.ai/legal-agreement/terms-of-service) cover apps serving end users. Verify account concurrency, peak availability, applicable terms for the audience, and a zero-bill configuration. Other Flash models have prices. |
| Moonshot AI / Kimi | The [Ambassador Program](https://www.kimi.ai/lp/kimi-ambassador) offers API credits and welcomes tutorials, case studies and community projects. Pitch the tutor with its ten reproducible exercises. | Ask whether credits cover live visitor traffic, their monthly value, renewal and attribution. For a project agreement use the [partnership channel](https://www.kimi.ai/help/kimi-api/api-business-cooperation). |
| MiniMax | Approach the model collaborations team with a live BYV walkthrough and the production allocation above. [Collaboration contact](https://www.minimax.io/news/minimax-01-series-2) · [Token Plan scope](https://platform.minimax.io/subscribe/token-plan) | Written sponsorship of the multi-user Open Platform API. Individual developer subscriptions have different use conditions. |
| Groq | Evaluate a text model on the free API, then request educational capacity. [Rate limits](https://console.groq.com/docs/rate-limits) | The published gpt-oss-120b free limit of 200,000 tokens/day would support about 16 full sessions/day under the assumptions above, before throttling or retries. Ask for a larger sustained allocation. |
| Alibaba Cloud / Qwen | Use the region-specific introductory allocation for evaluation and ask for a recurring allocation for public inference. [Free-quota rules](https://www.alibabacloud.com/help/en/model-studio/new-free-quota) | Eligibility, region, 90-day expiry and enforceable free-quota-only cutoff. |
| Meituan LongCat | Ask the platform team for a capped public-pilot grant, quota schedule and international availability. [API FAQ and contact](https://longcat.com/platform/docs/faq) | Get the current grant in writing. Historical launch quotas differ from current billing. |
| Cloudflare | Try Workers AI from Railway via REST. A small free allocation is available on eligible models. [Pricing](https://developers.cloudflare.com/workers-ai/platform/pricing/) | Convert model-specific neuron consumption into completed interviews and measure peaks. |
| Nebius and Featherless | Use the builder credits for evaluation or propose a reproducible educational benchmark on an open model. [Nebius](https://dev.nebius.com/builders) · [Featherless](https://featherless.ai/sponsorship) | Ongoing credits, permission to serve visitors and suitability for a project using existing models. |
| OpenAI and Anthropic | Seek support for maintainers. OpenAI lists API-credit support for core OSS workflows. Anthropic's OSS offer lists a maintainer subscription. [OpenAI](https://developers.openai.com/community/codex-for-oss) · [Anthropic](https://claude.com/contact-sales/claude-for-oss) | Public tutor traffic needs its own explicit agreement. |

## Evaluate teaching quality

Replay the same ten fictional recipes. Include conflicting answers, an unknown launch market, single-device storage, revoked access and a failed restore. A reviewer should be able to trace each suggestion to the guide, identify uncertainty, and reproduce the proposed check. Reject automatic confirmation, invented platform quotas or assurances of legal compliance. For the load trial record first-token latency, completed streams, throttling and metered tokens per finished interview. Share aggregate results and the synthetic evaluation cases.

## Partnership request

> Before You Vibe is a free, MIT-licensed guide that teaches first-time builders to verify the software they create with AI. We are seeking a 90-day inference partner for a public tutor across ten app recipes. Could you sponsor 45 million tokens per month, with a hard zero-overage limit and support for 20 simultaneous streams? We can publish the integration, a ten-recipe evaluation with fictional data, and aggregate quality and latency results. Can you confirm permitted public use, data handling, and what happens at the quota boundary?
