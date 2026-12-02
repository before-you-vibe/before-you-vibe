# Before You Vibe 1.0

[Full starter ZIP](https://beforeyouvibe.app/downloads/starter.zip) · [Choose your world](https://beforeyouvibe.app/) · [Eleven app kits](https://beforeyouvibe.app/bakery#presets) · [Step-by-step planner](https://beforeyouvibe.app/guide?start=1) · [Connect your AI](https://beforeyouvibe.app/connect.html) · [Explore a client portal](https://beforeyouvibe.app/guide?sample=portal) · [Try a personal reading log](https://beforeyouvibe.app/guide?sample=tracker)

MiniMax is the first sponsor of Before You Vibe and powers the optional, invite-only [interview pilot](https://beforeyouvibe.app/bakery/guide?start=1&pilot=1). BYV retains editorial control of the guide. Participants preview the context before sending a question.

Before You Vibe is a free, open-source field guide for people defining a small web app with a coding agent. Describe a real task, decide who can do what, and leave with a kit you can edit in any text editor.

Choose The Morning Bakery or Signal Shelter for the same interview, technical library and AI connection. Every world offers eleven app kits. Start with the [Excel invoice dashboard](https://beforeyouvibe.app/bakery/guide?sample=dashboard&start=1). Its ZIP includes a fictional workbook. Each guided kit includes a first check for the owner to run in a preview. [Contribute a world, an example or a skill improvement](CONTRIBUTING.md).

**Make vibe coding a craft people can trust.** [Practice five checks in the Learning Portal](https://beforeyouvibe.app/learning-lab) or explore the [community roadmap and upcoming Hall of Fame](docs/ROADMAP.md).

## First-time setup

Read the [free developer tools guide](https://beforeyouvibe.app/accounts) on the web or open `FREE_ACCOUNTS.md` in any kit. Open `BUILD_DECISIONS.md` to settle the decisions that affect the first release. The data-store guide is in `reference/data-store.md` and the legal worksheet is in `reference/privacy-review.md`. The [14-skill review](docs/SKILL-REVIEW.md) records the download checks, PostgreSQL rehearsal, Italian offline trial and French trial on an existing SQLite app. The [international test cases](examples/portal/reference/international-values.md) give expected results for dates, money and language fallback. Guided interviews offer editable recommendations on multiple-choice steps.

## Try the handoff

1. Start with an idea or a fictional example. Work through purpose, people, data, distribution, and technical fit. Leave uncertain answers open.
2. Review the decision log and preview every file. Download the ZIP, including a draft at any point.
3. Extract the ZIP into a new folder inside the application workspace. Open the application project in your coding agent and point it to the extracted `START_HERE.md`. Follow the starting instruction in the kit’s `PRODUCT_SPEC.md`. Your selected procedures live in `skills/<name>/SKILL.md`; record repeatable results in `VERIFICATION.md`.
4. Change an access decision, generate a fresh kit, and compare requirement IDs. Every new verification log starts at **Not run**.

The web interview runs in the browser and shows one question at a time. Answers stay in the browser during the standard interview. In the optional adaptive interview, each explicit send shares the previewed planning context with the selected provider. Working drafts recover after a refresh in the same tab. Keeping a draft on the device across sessions is optional. AI review links remain isolated. An explicitly approved MCP handoff shares the selected snapshot with the connected client. The standard planner works with usage counts switched off. In **My journeys**, save or delete individual copies on your device, or export a private recovery code to reopen the same question on another device. An encrypted file with a separate key is available for longer interviews. BYV has no server-side recovery vault. [Guide statistics and privacy](https://beforeyouvibe.app/trust#usage) explains the opt-in counters. The [hosted MiniMax pilot](docs/AI-PILOT.md) provides optional help with the current question. The standard interview also works during provider or quota outages. The separate Learning Portal lab stores temporary fictional classrooms in SQLite. Exported briefs may contain what you typed; review them before sharing. A fresh hobby project with relational data receives a proposed Neon option. A single-device tracker can use IndexedDB. The guide explains export, eviction and the limits of using one browser profile. Existing stacks stay in the brief.

## Run locally

Use Node.js 22.13 or later. Run `npm ci`, then `npm start` and open http://localhost:8080. The planner and MCP connector run without model credentials. Set `PORT` to choose a different port. Run `npm test` for the release checks.

For a local Workers runtime, run `wrangler dev --infer-origin-from-routes=false --var BYV_PUBLIC_ORIGIN:http://127.0.0.1:8787`. Run `node scripts/verify-worker.mjs` against it to exercise localized pages, downloads, MCP and a fictional classroom. Production uses Cloudflare Workers. Deploy with `wrangler deploy` and run the same verification with `https://beforeyouvibe.app` as its argument.

## Explore and contribute

Read the [worked examples](examples), [brand guide](docs/BRAND.md), [agent implementation trials](docs/AGENT-TRIALS.md), [release checks](docs/RELEASE-CHECKS.md), [pilot protocol](docs/PILOT.md) and [contribution guide](CONTRIBUTING.md). The English catalog lives in `public/catalog.js`, `public/playbooks.js` and `public/kit.js`. The library covers Neon, PostgreSQL policies, Railway, Better Auth, next-intl, Stripe test checkout, recovery and privacy. All ZIPs include the offline library. In guided kits, selected skills are in `skills/` and the remaining procedures are in `reference/skills/`. Read `START_HERE.md` first.

Built by Roberto Buonanno. [Speaking, consulting and software development at Kiarity](https://www.kiarity.com). Released under the [MIT License](LICENSE).


## Native MCP connector

For the fixed questionnaire, call `plan_next_step` with the returned answers. When the owner approves the displayed value and note, pass that question’s key in `confirmAnswer` on the next call. The returned decisions distinguish approved answers from suggestions and open questions.

The remote Streamable HTTP endpoint is `/mcp`. Clients can list kits, plan the next question, read kit files, request a browser draft with explicit owner approval, and generate a browser review link. All planning uses the same catalog as the website. A user's AI provides the conversational reasoning in its own client. The adaptive_interview tool supports free-form follow-ups, explicit approvals and a project-specific skill pack shared with the [web interview](https://beforeyouvibe.app/bakery/guide?start=1&pilot=1&interview=1).

Draft transfers are optional, limited to visible answers and available for up to ten minutes. A browser approval link and the private retrieval receipt are separate random capabilities. Reading a shared draft consumes its receipt. A review link opens an isolated proposal. Opting in to device storage can replace a prior saved draft after confirmation. Production stores handoffs and practice classrooms in SQLite-backed Durable Objects. The local Node server uses in-memory handoffs. Set `BYV_PUBLIC_ORIGIN` to the exact origin of a separate deployment or local test server. Setup and account requirements are described on the connection page.

## Localizing content

English keeps its existing URLs. Italian, international Spanish, Brazilian Portuguese and French use `/it/`, `/es/`, `/pt-br/` and `/fr/`. The language menu keeps the current page and planner answers. Localized connection pages provide an MCP endpoint with `?lang=it`, `?lang=es`, `?lang=pt-BR` or `?lang=fr`. Tool calls can pass a different `locale` explicitly.

When changing visitor-facing copy, update the translations with the English source. Page and article translations are in `src/locales/`, planner and kit translations are in `public/locales/`, and Learning Lab translations are in `src/learning-lab/lab-copy.mjs`. Preserve answer values, question keys, file names and verification IDs because saved plans, the offline kits and MCP use them as identifiers. Review the edited path in every language, including relevant ZIP files, then run the release checks.
