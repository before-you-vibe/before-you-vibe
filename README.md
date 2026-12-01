# Before You Vibe

[Full starter ZIP](https://before-you-vibe-production.up.railway.app/downloads/starter.zip) · [Seven app kits](https://before-you-vibe-production.up.railway.app/#presets) · [Enter Signal Shelter](https://before-you-vibe-production.up.railway.app/guide) · [Explore a client portal](https://before-you-vibe-production.up.railway.app/guide?sample=portal) · [Try a personal reading log](https://before-you-vibe-production.up.railway.app/guide?sample=tracker)

Before You Vibe is a free, open-source field guide for people defining a small web app with a coding agent. Describe a real task, decide who can do what, and leave with a kit you can edit in any text editor.

## Try the handoff

1. Start with an idea or a fictional example. Work through purpose, people, data, distribution, and technical fit. Leave uncertain answers open.
2. Review the decision log and preview every file. Download the ZIP, including a draft at any point.
3. Unzip it in the workspace used by your coding agent. Follow the starting instruction in `PRODUCT_SPEC.md`. Your selected procedures live in `skills/<name>/SKILL.md`; record repeatable results in `VERIFICATION.md`.
4. Change an access decision, generate a fresh kit, and compare requirement IDs. Every new verification log starts at **Not run**.

The public alpha runs in the browser. Answers are stored on this device only if you choose local saving. The web host receives normal page requests. The app has no analytics, account system, AI service or application database. Exported briefs may contain what you typed; review them before sharing. A fresh hobby project with relational data receives a proposed Neon option. Existing stacks stay in the brief.

## Run locally

Use Node.js 22 or later. Run `npm start` and open http://localhost:8080. No dependency installation or credentials are needed. Set `PORT` to choose a different port. Run `npm test` for the release checks. The Railway service builds the supplied Dockerfile and checks `/health`.

## Explore and contribute

Read the [worked examples](examples), [brand guide](docs/BRAND.md), [two independent agent trials](docs/AGENT-TRIALS.md), [release checks](docs/RELEASE-CHECKS.md), [pilot protocol](docs/PILOT.md) and [contribution guide](CONTRIBUTING.md). The English catalog lives in `public/catalog.js`, `public/playbooks.js` and `public/kit.js`. The library covers Neon, PostgreSQL policies, Railway, Better Auth, next-intl, Stripe test checkout, recovery and privacy. All ZIPs include the offline library. In guided kits, selected skills are in `skills/` and the remaining procedures are in `reference/skills/`. Read `START_HERE.md` first.

Built by Roberto Buonanno. [Speaking, consulting and software development at Kiarity](https://www.kiarity.com). Released under the [MIT License](LICENSE).
