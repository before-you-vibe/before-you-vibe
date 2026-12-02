# Before You Vibe roadmap

**Make vibe coding a craft people can trust.** A first-time builder should be able to explain who can read a record, show what happens when a request is repeated, and recover someone's work after a mistake. We make those habits teachable, free to practise and easy to share.

## Available in the alpha

Browse the [live recipe catalog](https://beforeyouvibe.app/bakery#presets) in either illustrated world. The [verification page](https://beforeyouvibe.app/trust#checks) counts the current recipes and records the scope of each trial. The alpha also includes the developer tools guide, an MCP handoff and downloadable skills and checks. Try the [Learning Portal lab](https://beforeyouvibe.app/learning-lab). The five exercises use fictional people and display the result of each action.

## Community roadmap review

Editorial assessment, 1 December 2026. These are hypotheses to test with volunteers. Priority reflects learning value, reasons to return and the time a maintainer would need to review submissions.

| Priority | Experience | Why someone would use it | First evaluation |
| --- | --- | --- | --- |
| Next | Verification quests | After finishing a recipe, try one failure case and learn how to check the result in your own app. | Ask five beginners to repeat a check unaided a day later. Record where they need help. |
| Next | **Hall of Fame** | Return after shipping. Share one public app, its recipe and a check another builder can reproduce. Browse other makers' solutions by recipe. | Manually review the first five voluntary entries. Ask another builder to repeat one check. Record review time and broken links. |
| Pilot | Adaptive AI interview with Anthropic, OpenAI or MiniMax | Private pilot available in both worlds. Testers choose a configured provider on each question. The local interview continues through API outages. | Use fictional briefs from the current catalog to evaluate grounded advice, uncertainty, response time, peak load and cost. See [pilot setup and capacity proposal](AI-PILOT.md). |
| Then | Recipe remixes | Fork a recipe for a narrower audience. Credit the original and show which decisions changed. | Accept a remix when a second person can reproduce its new verification step. |
| Then | Community playtests | Makers swap fictional scenarios and report one confusing question or missing check. | Trial one moderated GitHub discussion. Track changes made from the feedback. |
| Later | Community-made worlds | Artists can bring another audience to the same guide and share authorship. | Require accessibility, navigation parity and asset provenance before publishing a world. |
| Defer | Points and streaks | A return visit alone tells us little about what someone learned. Rankings add moderation work. | Revisit if participants can name a learning problem this solves. |

## Where the Hall of Fame belongs

Place a quiet invitation on the last page of the downloaded kit, after the first verified build. A future submission would ask for an app name, a public link, the recipe and one reproducible check using fictional data. Credit is optional. Show the proposed entry before publishing, review submissions, and offer correction and removal. The invitation should take one line. Submissions will open when someone is available to moderate them.

## Queued after the adaptive interview · completed journeys and private recovery

**Planned.** Give makers an optional history they can reopen and maintainers a count of how the guide is used. The first release should define completion as an explicit finish or successful kit generation. Track exports separately from completions. Count a confirmed completion once per saved journey and document how repeated attempts, devices without storage and opt-outs affect the totals.

- **Usage statistics.** Decide which questions the data will answer before enabling collection. Start with aggregate totals per UTC day for guided starts, finishes, exports and adaptive turns by channel. Keep only coarse catalog categories with enough observations to publish. Exclude free text, conversations, emails, recovery codes, IP addresses and browser fingerprints from the analytics dataset. Use atomic increments in the existing SQLite-backed Worker infrastructure. Review hosting logs separately. No email address alone is insufficient to guarantee anonymity.
- **My journeys.** First offer a device-local list with explicit save, reopen and delete, plus export/import of a portable draft. Distinguish this from the agent kit ZIP. Explain what survives clearing browser storage.
- **Optional cross-device recovery.** Offer an explicit “Save a private copy” action. Encrypt the snapshot in the browser with a fresh random key and store ciphertext under an independent, unguessable locator. A key-value store is sufficient for this payload. An opaque recovery link can carry the decryption key in its URL fragment. Also offer a recovery code the maker can store in a password manager. Use a separate management credential for update and deletion. Keep tokens out of logs and analytics. Disclose the retention period, expiry and the consequence of losing the recovery code. Avoid linking a private backup to analytics events.
- **Acceptance.** Reopen a fictional finished interview on a second device and reproduce the same revision, approvals and project skills. Exercise deletion, expiry, lost or incorrect codes, concurrent saves and duplicate finish events. Confirm that aggregates cannot be queried for a person's answers or history before publishing the feature.
