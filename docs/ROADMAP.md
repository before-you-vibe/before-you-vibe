# Before You Vibe roadmap

**Make vibe coding a craft people can trust.** A first-time builder should be able to explain who can read a record, show what happens when a request is repeated, and recover someone's work after a mistake. We make those habits teachable, free to practise and easy to share.

## New in version 1.2

An agent can rehearse undoing a change while preserving work in progress. Version control guidance includes an offline path and optional Git hosting. Guided kits use the agreed action and expected result alongside the original idea. See [the review and the two recovery trials](RELEASE-1.2.md).

## Available since version 1.1

The [guided start](https://beforeyouvibe.app/) now creates a first test from the person's task, including changes to existing projects. The kit records how to repeat the test and what still needs checking before launch. See [the release notes](RELEASE-1.1.md) and [ten-person pilot plan](PILOT.md).

## Available since version 1.0

Start with [your idea or an interest](https://beforeyouvibe.app/). The before-you-vibe skill guides planning and verification. Browse the [live recipe catalog](https://beforeyouvibe.app/bakery#presets) in either illustrated world. The [verification page](https://beforeyouvibe.app/trust#checks) counts the current recipes and records the scope of each trial. Version 1.0 also includes the developer tools guide, an MCP handoff and downloadable skills and checks. Try the [Learning Portal lab](https://beforeyouvibe.app/learning-lab). The five exercises use fictional people and display the result of each action.

## Community roadmap review

Editorial assessment, 1 December 2026. These are hypotheses to test with volunteers. Priority reflects learning value, reasons to return and the time a maintainer would need to review submissions.

| Priority | Experience | Why someone would use it | First evaluation |
| --- | --- | --- | --- |
| Next | Verification quests | After finishing a recipe, try one failure case and learn how to check the result in your own app. | Ask five beginners to repeat a check unaided a day later. Record where they need help. |
| Next | **Hall of Fame** | Return after shipping. Share an internal or public app, its fictional scenario and a check another builder can reproduce. Browse other makers' solutions by recipe. | Manually review the first five voluntary entries. Ask another builder to repeat one check. Record review time and broken links. |
| Pilot | Invite-only interview powered by MiniMax | MiniMax is the first sponsor. Participants in both worlds preview each question or interview context and choose whether to send it. The local interview continues through API outages. | Use fictional briefs from the current catalog to evaluate grounded advice, uncertainty, response time, peak load and cost. See [pilot setup and capacity proposal](AI-PILOT.md). |
| Then | Recipe remixes | Fork a recipe for a narrower audience. Credit the original and show which decisions changed. | Accept a remix when a second person can reproduce its new verification step. |
| Then | Community playtests | Makers swap fictional scenarios and report one confusing question or missing check. | Trial one moderated GitHub discussion. Track changes made from the feedback. |
| Later | Community-made worlds | Artists can bring another audience to the same guide and share authorship. | Require accessibility, navigation parity and asset provenance before publishing a world. |
| Defer | Points and streaks | A return visit alone tells us little about what someone learned. Rankings add moderation work. | Revisit if participants can name a learning problem this solves. |

## Where the Hall of Fame belongs

Place a quiet invitation on the last page of the downloaded kit, after the first verified build. A proposed entry asks for a recipe, a fictional scenario and one repeatable check. Internal apps are eligible and the public link is optional. Ask the author and the person who repeated the check separately how they wish to be credited. A private submission requires no publication permission until the contributors approve the actual entry. Show the proposed entry before publishing, review submissions, and offer correction and removal. The invitation should take one line. Submissions will open when someone is available to moderate them.

## Completed journeys and private recovery

**Implemented in 0.10.0.** My journeys in both guides saves independent snapshots in device storage. Recovery remains available from Explore. A copy captures the question, recipe, baseline, confirmations, interview proposals, unsent message and explanation mode. Deleting a local entry or clearing browser data removes that copy. The agent kit ZIP is a separate deliverable.

For cross-device recovery the maker carries the encrypted data. A full code contains the key and the ciphertext. For a longer interview, download a .byv file and store its key separately. AES-256-GCM uses a fresh key and nonce for each export. These portable copies do not expire. BYV cannot revoke copies or replace a lost key. Recovery does not make a network request with the code, file or answers. The maker controls where they transfer and store them.

The aggregate dataset contains one UTC day, a fixed channel, a fixed event and a count per row. Production uses atomic increments in the existing SQLite-backed Durable Object. Local Node uses memory by default or a SQLite file at BYV_COUNTERS_DB. Participation is off by default. A browser opt-in lasts for the tab and respects DNT and GPC. The adaptive MCP tool requires explicit opt-in for each counted call. Web starts are counted at the first participating decision or adaptive turn. Web finishes require a reviewed ZIP export after advancing or using the tutor. Draft exports count only as exports. A new accepted final adaptive MCP proposal counts as a finish. The public report combines channels, shows eight consecutive seven-day periods, excludes today and withholds totals under five. Independent copies, replays, opt-outs and network failures make these indicative activity counts, unsuitable for unique-user or billing metrics.

Existing optional features have different data flows. An approved MCP handoff or review stores a temporary snapshot for up to ten minutes. The practice lab uses temporary classrooms for 24 hours. The optional hosted AI receives the selected context. Hosting infrastructure processes connection metadata. Worker invocation observability is disabled in deployment configuration. Review infrastructure and provider terms, transfers, retention and the applicable privacy notice when changing providers or enabling logging.
