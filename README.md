# Before You Vibe 1.2

[Start a project](https://beforeyouvibe.app/) · [Italiano](https://beforeyouvibe.app/it/) · [Full skill pack](https://beforeyouvibe.app/downloads/starter.zip) · [Explore more guides](https://beforeyouvibe.app/explore#world-heading)

Before You Vibe helps a first-time builder plan a website or small app with a coding agent. You can describe your own idea or pick an interest and compare two concrete examples. The free home page uses local rules and examples, with no model call or account. Answers stay in the tab until you download or share them.

In [version 1.2](docs/RELEASE-1.2.md), the agent checks how to preserve your work and rehearse recovery, even without Git. The kit includes guidance on GitHub, GitLab, Bitbucket and dependency updates.

You can start fresh or change something you already use. Choose how much you want the agent to explain or decide. Review the first result and what can wait. If a check fails, describe the result you actually saw. The agent can use PROJECT_STATE.md to resume in a fresh conversation.

## Try it

1. Try “A site with my band’s next concerts.” Check the suggested first action and test. Change any wording before choosing **Use this plan**.
2. Download the ZIP. Create an application folder and extract the contents into its **byv-kit** subfolder. Open the application folder in your coding agent and paste the message shown on screen.
3. The **before-you-vibe** skill guides the agent through the decisions that matter, supported by 22 technical skills. The agent plans the smallest useful change, preserves existing tools and demonstrates a repeatable check. The kit is a plan and instructions. Your agent runs separately and may have its own costs.
4. For this example, add three fictional dates. Yesterday should be hidden and tomorrow should precede next week. Keep the expected result separate from the observed outcome in VERIFICATION.md.

The full starter works without the website. Start with START_HERE.md and tell the agent your idea. The extended planner, sample apps, articles and MCP connector remain available from Explore. MiniMax sponsors an independent [private pilot](docs/AI-PILOT.md). It requires a personal invitation and consent for each submission. BYV retains editorial control.

## Run locally

Use Node.js 22.13 or later. Run `npm ci`, then `npm start` and open http://localhost:8080. The planner and MCP connector run without model credentials. Set `PORT` to choose a different port. Run `npm test` for the release checks.

For a local Workers runtime, run `wrangler dev --infer-origin-from-routes=false --var BYV_PUBLIC_ORIGIN:http://127.0.0.1:8787`. Run `node scripts/verify-worker.mjs` against it to exercise localized pages, downloads, MCP and a fictional classroom. Production uses Cloudflare Workers. Deploy with `wrangler deploy` and run the same verification with `https://beforeyouvibe.app` as its argument.

## Explore and contribute

Read the [worked examples](examples), [brand guide](docs/BRAND.md), [agent implementation trials](docs/AGENT-TRIALS.md), [release checks](docs/RELEASE-CHECKS.md), [pilot protocol](docs/PILOT.md) and [contribution guide](CONTRIBUTING.md). The English catalog lives in `public/catalog.js`, `public/playbooks.js`, `public/kit.js` and `public/quick-kit.js`. The [skill review](docs/RELEASE-1.2.md) covers selection, collaboration and recovery. Use the existing language, platform and store. Verify version-specific decisions against official documentation. All ZIPs include the offline library. In guided kits, selected skills are in `skills/` and the remaining procedures are in `reference/skills/`. Read `START_HERE.md` first.

Built by Roberto Buonanno. [Speaking, consulting and software development at Kiarity](https://www.kiarity.com). Released under the [MIT License](LICENSE).


## Native MCP connector

For the fixed questionnaire, call `plan_next_step` with the returned answers. When the owner approves the displayed value and note, pass that question’s key in `confirmAnswer` on the next call. The returned decisions distinguish approved answers from suggestions and open questions.

The remote Streamable HTTP endpoint is `/mcp`. Clients can list kits, plan the next question, read kit files, request a browser draft with explicit owner approval, and generate a browser review link. All planning uses the same catalog as the website. A user's AI provides the conversational reasoning in its own client. The adaptive_interview tool supports free-form follow-ups, explicit approvals and a project-specific skill pack shared with the [web interview](https://beforeyouvibe.app/bakery/guide?start=1&pilot=1&interview=1).

Draft transfers are optional, limited to visible answers and available for up to ten minutes. A browser approval link and the private retrieval receipt are separate random capabilities. Reading a shared draft consumes its receipt. A review link opens an isolated proposal. Opting in to device storage can replace a prior saved draft after confirmation. Production stores handoffs and practice classrooms in SQLite-backed Durable Objects. The local Node server uses in-memory handoffs. Set `BYV_PUBLIC_ORIGIN` to the exact origin of a separate deployment or local test server. Setup and account requirements are described on the connection page.

## Localizing content

English keeps its existing URLs. Italian, international Spanish, Brazilian Portuguese and French use `/it/`, `/es/`, `/pt-br/` and `/fr/`. The language menu keeps the current page and planner answers. Localized connection pages provide an MCP endpoint with `?lang=it`, `?lang=es`, `?lang=pt-BR` or `?lang=fr`. Tool calls can pass a different `locale` explicitly.

When changing visitor-facing copy, update the translations with the English source. Page and article translations are in `src/locales/`, planner and kit translations are in `public/locales/`, and Learning Lab translations are in `src/learning-lab/lab-copy.mjs`. Preserve answer values, question keys, file names and verification IDs because saved plans, the offline kits and MCP use them as identifiers. Review the edited path in every language, including relevant ZIP files, then run the release checks.
