# MiniMax tutor pilot

MiniMax sponsors optional AI help for invited Before You Vibe testers. The same pilot works in Bakery and Shelter in English, Italian, Spanish, Brazilian Portuguese and French. The public planner, recipes and ZIP downloads work independently of the pilot.

## A tester’s first question

1. Use the private link supplied to you. Each link grants access to one seat. Keep it private. The browser removes the invitation from the address bar and keeps it in this tab’s session storage, separate from exportable drafts. Use the original link again after closing the tab.
2. Write a first message. “I don’t know what to make” is enough. If you have already described your idea in the planner, you can start with that draft. Read the sharing notice, check the consent box and select **Start conversation**.
3. Read MiniMax’s question and type in **Your reply to MiniMax**. Check the consent box for this message and select **Send reply**. MiniMax receives the recent exchange so you can build on your answer. Opening **Earlier messages** shows the preceding turns.
4. Open **Kit suggestions** when you want to review a proposal or ask for a summary. A proposal changes the brief when you confirm it. For help with just the current planner question, open **Conversation settings** and turn off **Personalized interview**.

Opening the panel or checking available providers makes no inference request. The hosted server checks the invitation, same origin, provider and scope before spending an attempt. A failed request leaves the draft available. BYV sends the chosen context to the international MiniMax API. The access code and provider key stay out of the model prompt. The tutor does not store visitor messages or model replies in the quota database. MiniMax’s processing is governed by its agreement and privacy policy. [MiniMax API privacy policy](https://platform.minimax.io/protocol/privacy-policy)

## Evaluate the proposed plan

The personalized interview and MCP client share a planning instruction. It asks for the actual action, any exclusions, and what must keep working in an existing project. It adapts the level of explanation to the participant’s preference. A request to delegate reversible decisions does not approve any proposed kit change or external action. A concrete proposal should include a fictional example, the action to try and an observable result, including one important failure or denied action. The checks remain unrun until someone actually performs them.

For the opt-in evaluation, use the [ten-person protocol](PILOT.md) and its [offline sheet](pilot-review.html). Both the public guide and the private interview produce plans for a separate coding agent. Changing the system instruction does not add fields to the submitted context, change the quota or require another inference. The actual quality of provider responses remains a participant observation.

## Operator settings

The production Worker accepts MiniMax only. In Cloudflare, keep the two required values as encrypted Worker secrets. Store the digest list separately from the API credential.

| Setting | Effect |
| --- | --- |
| `MINIMAX_API_KEY` | Server-side key for the sponsored, international API account. Verify that the account covers this hosted multi-user use and its agreed billing conditions. |
| `BYV_PILOT_HASHES` | JSON array of ten unique SHA-256 digests of random invitation tokens. Use null to disable a seat. Production sets `BYV_PRIVATE_LINKS=true` to reject the legacy shared code even when hashes are missing. |
| `BYV_AI_DAILY_LIMIT` | BYV allows 30 submitted upstream attempts per seat per UTC day, up to 300 across ten seats. Zero or an invalid value blocks new attempts. The application cap counts requests. The provider account controls token charges and any monetary ceiling. |
| `BYV_AI_MAX_CONCURRENT` | Two simultaneous upstream requests by default across all ten invitations. Additional sends receive a busy response before consuming quota. |
| `BYV_AI_ENABLED` | Set to `false` to stop new inference requests. The planner continues to work. |
| `BYV_AI_ENDS_AT` | Optional UTC cutoff, in the form `YYYY-MM-DDTHH:mm:ssZ`. With no setting the pilot stays open until the operator disables it. A malformed value or a reached cutoff closes admission. |
| `MINIMAX_MODEL` | Optional override for an account-approved model on the same Messages endpoint. The pilot uses `MiniMax-M3.1-Flash` by default. |

### Manage private links

Run `node scripts/pilot-seats.mjs create` once from this checkout. It writes one private file per seat in a new directory beside the repository. Distribute each original link to one tester over a private channel. Anyone holding a copy shares that seat’s quota. Keep these files out of version control and public folders. Use `node scripts/pilot-seats.mjs revoke 4` or `node scripts/pilot-seats.mjs rotate 4` to disable or replace seat 4 locally. After creation or any change, publish only the hashes with `node scripts/pilot-seats.mjs hashes | wrangler secret put BYV_PILOT_HASHES` from the correct checkout. Always verify the deployment. Rotation preserves the current day’s usage. If publishing fails the previously deployed links still work.

The Worker routes every tutor request to one SQLite-backed Durable Object. It reserves quota with one conditional SQL write before the network call. Restarting the object or deploying the Worker preserves spent attempts. Failed upstream calls count. An available place in the daily quota is spent only by an admitted request. The next UTC day starts a new allowance. The counter is independent of optional guide statistics. [Cloudflare Durable Object storage](https://developers.cloudflare.com/durable-objects/api/sqlite-storage-api/)

The server sends at most one request to `https://api.minimax.io/anthropic/v1/messages` for each admitted submission. BYV uses the documented HTTP Bearer authentication. MiniMax-M3.1-Flash uses low effort for both paths, with a 1,500-token generation ceiling for a question and a 2,300-token ceiling for an interview turn. Thinking counts toward these limits. Deadlines are 30 and 60 seconds respectively. A timeout stops BYV waiting for the response. The spent attempt stays recorded. Only a completed text response with the expected fields goes back to the visitor. [MiniMax Messages API](https://platform.minimax.io/docs/api-reference/text-anthropic-api)

## Check availability and failures

The Worker uses manual HTTP redirects and rejects any 3xx from the provider. It sends the API key to the configured endpoint once. This also works with the compatibility date pinned in this repository. [Cloudflare fetch redirect handling](https://developers.cloudflare.com/workers/runtime-apis/fetch/)

A GET to [the tutor endpoint](https://beforeyouvibe.app/api/tutor) reports `providers: ["minimax"]` and `requiresCode: true` for a configured hosted pilot. It makes no call to the model. An empty provider list means the pilot is closed or lacks credentials. The first consented request with the invitation code tests account entitlement and model availability.

| Observation | Operator interpretation |
| --- | --- |
| HTTP 401 | Check the invitation code. |
| HTTP 403 | The request has the wrong origin or its provider and context scope lack matching consent. Reopen or refresh the guide and review the current preview. |
| HTTP 429 with `busy` | Two requests are in progress at default settings. Retry manually after the indicated delay. |
| HTTP 429 with `limit` | The daily allowance is spent or the configured limit blocks attempts. An exhausted daily allowance includes the delay until UTC midnight. |
| HTTP 503 or 504 | Pilot closed, quota storage unavailable, provider failure, incomplete output or expired request deadline. A provider failure pauses that provider for 30 seconds in the running instance. The visitor can continue the standard guide. |

For an authorized failed POST, inspect the response headers from the existing request. `X-BYV-Tutor-Failure` distinguishes `network`, `deadline`, `provider-error`, `response-format`, `token-limit`, `incomplete`, `empty-text`, `reply-json`, `reply-schema` and `internal`. On a paused request the value is `cooldown`, `X-BYV-Tutor-Cause` identifies the original category, and `Retry-After` gives the remaining seconds. `X-BYV-Upstream-Status` gives the HTTP status when a provider response was available. `X-BYV-Upstream-Code` carries a numeric platform error when supplied. MiniMax documents 1004 for authentication, 1008 for balance and 2013 for invalid parameters. `token-limit` can occur when reasoning consumes the generation allowance. These headers contain categories and numbers. The diagnostic path writes no request bodies, response text, reasoning or credentials to logs. [MiniMax error codes](https://platform.minimax.io/docs/api-reference/errorcode)

Run `node --test tests/tutor.test.js tests/interview.test.js` to check admission, mocked provider contracts, overlapping requests, UTC rollover and restart against a temporary SQLite database. To assess teaching quality, use an authorized live rehearsal with a fictional recipe. Check that the suggestion fits the chosen tools, identifies an open decision and gives a reproducible test. Record actual latency, token usage and result for that rehearsal. Live quality, funded credit and provider retention require separate evidence.

## Local development and other providers

Local clients use the same consent contract as the hosted pilot. For each send, show the context and obtain the visitor’s approval, then include `consent.provider` matching the selected provider and `consent.scope` set to `question` or `interview` for that request. Missing or mismatched consent returns HTTP 403 before BYV reserves quota or calls the provider.

Use Node 22.13 or later and run `npm ci` once. Place a test account’s `MINIMAX_API_KEY`, `ANTHROPIC_API_KEY` or `OPENAI_API_KEY` in the ignored `.dev.vars` file. Restart `npm run pilot` after changing it. Open the [local pilot](http://127.0.0.1:8080/bakery/guide?start=1&pilot=1). The local runner binds to loopback and can offer each provider for which a key is configured. The production sponsor restriction is set in the Worker handler.

For local Anthropic use `ANTHROPIC_MODEL` to override `claude-haiku-4-5-20251001`. For local OpenAI use `OPENAI_MODEL` to override `gpt-4.1-mini`. Each provider has a separate API contract. The local quota counter uses in-memory SQLite by default. Setting `BYV_COUNTERS_DB` to a private file also preserves it across local restarts. [Anthropic Messages](https://platform.claude.com/docs/en/api/messages/create) · [OpenAI Responses](https://developers.openai.com/api/reference/resources/responses/methods/create)

## A personalized interview on the web or through MCP

Open the personal link, or ask a connected assistant to start one. Describe your situation, answer a follow-up in your own words, or select **Ask for my skill pack** for a conclusion. The transcript travels with the draft. Each interview supports up to 32 successful turns. Review the exact proposal before confirming. Confirmed catalog answers update conditional requirements. Project-specific decisions, selected catalog skills, supplementary instructions and checks appear in your own export. The catalog in the repository stays versioned. Baseline checks remain in the kit. Proposed tests start as unrun.

The MCP client supplies its own reasoning. Call `adaptive_interview` with `action=context` and empty answers, optionally with a preset. Use the returned route, teaching material and skill catalog to ask one question. Call `propose` with the owner's actual message and the structured proposal. Return the preview to the owner. After explicit approval call `confirm` with the returned answers. Carry those answers forward on each turn. To finish, use `get_kit_file` or, with permission, `open_plan_review`. Use `request_browser_draft` and the one-use receipt to resume in a client. The browser approval preview includes the transcript. No sponsor key or second inference call is required by MCP.
