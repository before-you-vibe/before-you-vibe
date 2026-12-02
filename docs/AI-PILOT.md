# Try the BYV interview tutor

The private pilot adds an optional **AI pilot** panel to each planner question in Bakery and Shelter, in all five languages. Select a configured provider, optionally ask a question, then press **Ask**. The reply explains the decision and gives you a check to try. You can edit your answer or move on while waiting. A timeout, disabled API, exhausted quota or invalid reply leaves your question and draft in place. Returning to the regular guide requires no restart.

## On your Mac with one API key

1. From the repository root, run `npm ci` with Node 22.13 or later.
2. Create `.dev.vars` beside `package.json`. Add one line for each API account you want to try. Replace the example value with your key. Choose any of `ANTHROPIC_API_KEY`, `OPENAI_API_KEY` or `MINIMAX_API_KEY`.

   ```dotenv
   OPENAI_API_KEY=your-own-api-key
   ```

3. Run `npm run pilot` and open the [local Bakery pilot](http://127.0.0.1:8080/bakery/guide?start=1&pilot=1). Open **AI pilot**, choose the provider and ask for help. Only providers with a configured key appear. The local runner listens on loopback. Restart it after changing secrets.
4. To rehearse an outage, save an answer, add `BYV_AI_ENABLED=false` to the file, restart the runner and reload the same tab. Your question and answer should still be there and the standard guide should let you continue.

## On the hosted pilot

In the BYV Worker’s **Settings → Variables and Secrets**, set a secret named `BYV_PILOT_CODE` to a random string of at least 16 characters. Add one or more provider keys as secrets under the same names as above. Alternatively, run `wrangler secret put BYV_PILOT_CODE` and, for example, `wrangler secret put OPENAI_API_KEY` from the repository. Enter values at the prompts. Share the pilot code privately with testers. The provider keys stay on the server.

Open the [Bakery pilot](https://beforeyouvibe.app/bakery/guide?start=1&pilot=1) or [Shelter pilot](https://beforeyouvibe.app/shelter/guide?start=1&pilot=1). The tester chooses a provider and enters the pilot code in the panel. Neither browsing the guide nor listing providers invokes inference. A configured key becomes testable on the first explicit request. To stop all inference, set `BYV_AI_ENABLED=false`. To resume, set it to `true`. The standard planner works in both cases.

| Provider | Default model | Optional model override | API contract |
| --- | --- | --- | --- |
| Anthropic | `claude-haiku-4-5-20251001` | `ANTHROPIC_MODEL` | [Messages](https://platform.claude.com/docs/en/api/messages/create) |
| OpenAI | `gpt-4.1-mini` | `OPENAI_MODEL` | [Responses](https://developers.openai.com/api/reference/resources/responses/methods/create) |
| MiniMax | `MiniMax-M3.1-Flash` | `MINIMAX_MODEL` | [International Messages endpoint](https://platform.minimax.io/docs/api-reference/text-anthropic-api) |

The daily cap defaults to 30 upstream attempts across all testers and providers. Set `BYV_AI_DAILY_LIMIT` to a whole number, or 0 to block all attempts. Failed attempts count. The hosted counter persists across restarts and resets on the next UTC day. The local counter resets on restart. Costs depend on the API account and model. Each request has a 12-second upstream timeout. A failure pauses that provider for 30 seconds in the running server instance. There are no automatic billable retries or switches to another provider.

Single-question help sends the public question, recipe, language and optional message. In **Personalized interview**, the server receives the visible draft and its transcript. The provider receives the active route with up to 800 characters per answer and note, the current selection, the last eight exchanges, applicable approved decisions, the recipe lesson and the skill catalog. Preview this context before sending. The access code stays in page memory. A failed request leaves the current question and unsent message available. Adaptive requests allow 24 seconds upstream.

### A personalized interview on the web or through MCP

Open the [personalized interview](https://beforeyouvibe.app/bakery/guide?pilot=1&interview=1&start=1), or ask a connected assistant to start one. Describe your situation, answer a follow-up in your own words, or select **Ask for my skill pack** for a conclusion. The transcript travels with the draft. Each interview supports up to 32 successful turns. Review the exact proposal before confirming. Confirmed catalog answers update conditional requirements. Project-specific decisions, selected catalog skills, supplementary instructions and checks appear in your own export. The catalog in the repository stays versioned. Baseline checks remain in the kit. Proposed tests start as unrun.

The MCP client supplies its own reasoning. Call `adaptive_interview` with `action=context` and empty answers, optionally with a preset. Use the returned route, teaching material and skill catalog to ask one question. Call `propose` with the owner's actual message and the structured proposal. Return the preview to the owner. After explicit approval call `confirm` with the returned answers. Carry those answers forward on each turn. To finish, use `get_kit_file` or, with permission, `open_plan_review`. Use `request_browser_draft` and the one-use receipt to resume in a client. The browser approval preview includes the transcript. No sponsor key or second inference call is required by MCP.


## Before opening public access

Run the same fictional briefs with each real provider in all five languages. Review teaching quality, invented advice, latency, usage and cost per useful answer. The automated provider fixtures check integration and failure handling. Live quality and account entitlements require real API keys. The following capacity proposal is for future sponsorship.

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
