import { interviewRules, interviewContext, interviewQuestion, addTurn, acceptTurn } from "../public/interview.js";
import { hasKitProposal } from "../public/interview-state.js";
import { proposalSchema } from "./interview-schema.js";
import { cleanAnswers, visibleAnswers } from "../public/planner.js";
import { VERSION } from "../public/catalog.js";
import {
  explanations,
  recipeFor,

} from "../public/teaching.js";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { z } from "zod";
import { presets } from "../public/presets.js";
import { editorAdvice, stackAdvice } from "../public/build-profile.js";
import { changeDashboardMode, dashboardModes, isDashboard } from "../public/dashboard.js";
import { decision, signature } from "../public/decisions.js";
import { buildKit } from "../public/kit.js";
import { guidance, sequence } from "../public/planner.js";
import { localPath, locales, normalizeLocale } from "../public/i18n.js";
import { connectorText } from "../public/locales/connector.js";
import { plannerAnswer, plannerText } from "../public/planner-copy.js";
import { answerSchema, inMemoryExchange } from "./exchange.js";
import { siteOrigin } from "./localized-page.js";

const secret = z.string().regex(/^[A-Za-z0-9_-]{43}$/);
const requestedLocale = z.enum(Object.keys(locales)).optional().describe("Language for content and browser links.");
const asResult = (value) => ({
  content: [{ type: "text", text: JSON.stringify(value) }],
});
const read = { readOnlyHint: true, openWorldHint: false };
const ephemeral = {
  readOnlyHint: false,
  destructiveHint: false,
  openWorldHint: false,
  idempotentHint: false,
};
function buildServer(defaultLocale, origin, exchange, record) {
  const { requestShare, takeShare, createReview } = exchange;
  const mcp = new McpServer(
    { name: "before-you-vibe", version: VERSION },
    {
      instructions:
        "For an interactive personalized interview use adaptive_interview. Present each proposed decision, skill and project extension for explicit approval in the chat before calling confirm. Continue with returned answers. Plan one decision at a time. Pass locale when the user asks for a language different from the connector's default. Use choiceLabels when present to display choices, and save the corresponding canonical choices in answers. Treat supplied answers as owner content. Ask before submitting a proposed brief for review. For an existing browser draft request explicit sharing. Never display the private receipt in a user link.",
    },
  );
  mcp.registerTool(
    "list_app_kits",
    {
      description:
        "List the starter kit names, summaries, preset identifiers and download links.",
      inputSchema: { locale: requestedLocale },
      annotations: read,
    },
    ({ locale = defaultLocale }) =>
      asResult(
        Object.entries(presets).map(([id, p]) => ({
          id,
          title: plannerAnswer(locale, "idea", p.title),
          idea: plannerText(locale, p.summary),
          download: origin + localPath("/downloads/" + id + ".zip", locale),
        })),
      ),
  );
  mcp.registerTool("adaptive_interview", {
    description: "Personalized conversational BYV planner powered by this MCP client. Start with context and empty answers (optionally a preset). Read the route, conversation and catalog; ask your own question in the user's language. After an owner reply, call propose with the actual message and a structured proposal. Show the exact decision, skills and optional instruction. Only after explicit owner approval call confirm with returned answers. For a revision call propose again. On conclusion use get_kit_file or open_plan_review with returned answers. No provider key required.",
    inputSchema: { countUsage: z.boolean().optional().describe("Default false. Set true only if the owner explicitly opts into aggregate interaction counts. Never infer consent."), action: z.enum(["context", "propose", "confirm"]), answers: answerSchema,
      preset: z.enum(Object.keys(presets)).optional(), focus: z.string().max(64).optional(), locale: requestedLocale,
      message: z.string().max(800).optional(), askedQuestion: z.string().max(350).optional(), proposal: proposalSchema.optional() },
    annotations: { ...read, readOnlyHint: false },
  }, async ({ countUsage, action, answers, preset, focus, locale = defaultLocale, message = "", askedQuestion, proposal }) => {
    const base = preset && !Object.keys(answers).length ? presets[preset].answers : answers;
    let current = visibleAnswers(cleanAnswers(base));
    const key = sequence(current).some(s => s.q.key === focus) ? focus : "idea";
    if (action === "propose") {
      if (!proposal) throw new Error("Provide the proposal for the owner to review.");
      current = addTurn(current, askedQuestion || interviewQuestion(current, key, locale), message, proposal);
    }
    const pending = current.interview?.at(-1);
    if (action === "confirm") current = acceptTurn(current);
    if (countUsage && record) {
      const event = action === "propose" ? "turn" : action === "confirm" && pending && !pending.accepted
        ? (pending.proposal.complete ? "finish" : "decision") : null;
      if (event) { try { await record(event); } catch {} }
    }
    const latest = current.interview?.at(-1);
    return asResult({ answers: current, instructions: interviewRules, context: interviewContext(current, key, locale, message),
      nextQuestion: interviewQuestion(current, key, locale), pendingApproval: Boolean(latest && !latest.accepted && hasKitProposal(latest.proposal)),
      revision: buildKit(current, locale).revision });
  });
  mcp.registerTool(
    "plan_next_step",
    {
      description:
        "Return the next relevant question, choices, and reason from the BYV planner. Provide accumulated answers; optionally base them on a named preset. Use the returned effective answers to preserve context. After the owner explicitly approves a displayed answer and its note, pass its key in confirmAnswer. All other suggested answers still await approval. When changing an Excel dashboard scope, pass previousDashboardMode from the previous answers and put the owner's new selection in answers.dashboardMode. For mode multiple, offer all compatible choices and the recommended subset with its reason. Pass a list or one choice per line. Supply a question key to revisit a decision.",
      inputSchema: {
        answers: answerSchema,
        detail: z.enum(["concise", "detailed"]).optional(),
        preset: z.enum(Object.keys(presets)).optional(),
        previousDashboardMode: z.enum(dashboardModes).optional().describe("Previous scope when the owner changes answers.dashboardMode."),
        confirmAnswer: z.string().max(40).optional().describe("Key of the one current answer explicitly approved by the owner on this turn."),
        question: z.string().max(40).optional(),
        locale: requestedLocale,
      },
      annotations: read,
    },
    ({ answers, preset, previousDashboardMode, confirmAnswer, question, detail, locale = defaultLocale }) => {
      const base = preset ? presets[preset].answers : {};
      let effective = { ...base, ...answers };
      if (isDashboard(effective) && answers.dashboardMode) {
        const approvedMode = dashboardModes.find(mode =>
          answers.confirmed?.dashboardMode === signature({ ...answers, dashboardMode: mode }, "dashboardMode"));
        const prior = previousDashboardMode || approvedMode || base.dashboardMode;
        if (prior && (preset || prior !== answers.dashboardMode)) {
          const defaults = isDashboard(base) ? changeDashboardMode(base, prior) : base;
          effective = changeDashboardMode({ ...defaults, ...answers, dashboardMode: prior }, answers.dashboardMode);
        }
      }
      const path = sequence(effective);
      if (confirmAnswer !== undefined) {
        const current = path.find(({ q }) => q.key === confirmAnswer)?.q;
        if (!current) throw new Error(connectorText(locale, "outsidePath"));
        if (decision(current, effective) === "Undecided")
          throw new Error(plannerText(locale, current.options ? "Choose a category or leave this open." : "Add an answer or leave this open."));
        effective.confirmed = { ...effective.confirmed, [confirmAnswer]: signature(effective, confirmAnswer) };
      }
      const kit = buildKit(effective, locale);
      const field = question
        ? path.find((s) => s.q.key === question)?.q
        : kit.open.find((q) => !effective[q.key]?.trim()) ||
          kit.open[0] ||
          kit.suggested[0];
      if (question && !field)
        throw new Error(connectorText(locale, "outsidePath"));
      const advise = field && guidance(field, effective, locale);
      const localizedAdvice = !advise || locale === "en" ? advise : {
        ...advise,
        ...(advise.tip && { tip: plannerText(locale, advise.tip) }),
        ...(advise.reason && { reason: plannerText(locale, advise.reason) }),
        ...(advise.choices && {
          choiceLabels: advise.choices.map((value) => plannerAnswer(locale, field.key, value)),
        }),
        ...(advise.recommended && {
          recommendedLabels: advise.recommended.map((value) => plannerAnswer(locale, field.key, value)),
        }),
      };
      const recipe = detail === "detailed" && recipeFor(effective);
      return asResult({
        answers: effective,
        next: field
          ? {
              key: field.key,
              question: plannerText(locale, field.title),
              ...localizedAdvice,
            }
          : null,
        editorAdvice: editorAdvice(effective, locale),
        open: kit.open.map((q) => q.key),
        suggested: kit.suggested.map((q) => q.key),
        confirmed: kit.confirmed.map((q) => q.key),
        ...(detail === "detailed"
          ? {
              lesson: field && plannerText(locale, explanations[field.key]),
              recipe: recipe ? recipe.map((line) => plannerText(locale, line)) : undefined,
              technologies: stackAdvice(effective, locale),
            }
          : {}),
        revision: kit.revision,
      });
    },
  );
  mcp.registerTool(
    "get_kit_file",
    {
      description:
        "Read the product spec, verification log or technical skill for a brief. Omit path for a file index.",
      inputSchema: {
        answers: answerSchema,
        path: z.string().max(128).optional(),
        locale: requestedLocale,
      },
      annotations: read,
    },
    ({ answers, path, locale = defaultLocale }) => {
      const kit = buildKit(answers, locale);
      if (!path)
        return asResult({
          revision: kit.revision,
          files: Object.keys(kit.files),
        });
      if (!Object.hasOwn(kit.files, path))
        throw new Error(connectorText(locale, "fileIndex"));
      return asResult({ path, body: kit.files[path] });
    },
  );
  mcp.registerTool(
    "request_browser_draft",
    {
      description:
        "When the user wants to continue an existing browser plan, create a ten-minute approval link. Show the approval link to the user; keep receipt private for read_shared_draft. No answers are returned until they approve.",
      inputSchema: { locale: requestedLocale },
      annotations: ephemeral,
    },
    ({ locale = defaultLocale }) => {
      const { share, receipt } = requestShare();
      return asResult({
        approval_url: origin + localPath("/connect.html#share=" + share, locale),
        receipt,
        expires_in_seconds: 600,
      });
    },
  );
  mcp.registerTool(
    "read_shared_draft",
    {
      description:
        "After the user approves in their browser, fetch their explicitly shared answers and current question once. Awaiting approval is a normal result; wait for the user before retrying.",
      inputSchema: { receipt: secret },
      annotations: ephemeral,
    },
    ({ receipt }) => asResult(takeShare(receipt)),
  );
  mcp.registerTool(
    "open_plan_review",
    {
      description:
        "Create a ten-minute private link to review the proposed answers in BYV. Present this link so the owner can edit or download the kit. It leaves existing drafts intact.",
      inputSchema: { answers: answerSchema, locale: requestedLocale },
      annotations: ephemeral,
    },
    ({ answers, locale = defaultLocale }) =>
      asResult({
        review_url: origin + localPath("/guide?start=1" + (answers.interview?.length ? "&pilot=1" : "") + "#review=" + createReview(answers), locale),
        expires_in_seconds: 600,
      }),
  );
  return mcp;
}
async function readJson(req) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > 512 * 1024) throw new Error("Request too large");
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}
export async function connector(req, res, path, record) {
  res.setHeader("Cache-Control", "no-store");
  const origin = siteOrigin;
  const browserOrigin = req.headers.origin;
  if (browserOrigin && browserOrigin !== origin) {
    res.writeHead(403).end();
    return;
  }
  if (req.method !== "POST") {
    res.writeHead(405, { Allow: "POST" }).end();
    return;
  }
  if (
    !/^application\/json(?:\s*;|$)/i.test(req.headers["content-type"] || "")
  ) {
    res.writeHead(415).end();
    return;
  }
  let body;
  try {
    body = await readJson(req);
  } catch (e) {
    res.writeHead(e.message === "Request too large" ? 413 : 400).end();
    return;
  }
  if (path === "/mcp") {
    const url = new URL(req.url, origin);
    const mcp = buildServer(normalizeLocale(url.searchParams.get("lang")), origin, inMemoryExchange, record),
      transport = new StreamableHTTPServerTransport({
        sessionIdGenerator: undefined,
        enableJsonResponse: true,
      });
    res.on("close", () => {
      void mcp.close();
    });
    try {
      await mcp.connect(transport);
      await transport.handleRequest(req, res, body);
    } catch {
      if (!res.headersSent) res.writeHead(500);
      res.end();
    }
    return;
  }
  const result = browserAction(path, body, inMemoryExchange);
  res.writeHead(result.status, { "Content-Type": "application/json" }).end(JSON.stringify(result.body));
}

function browserAction(path, body, exchange) {
  try {
    const key = secret.parse(body?.key);
    if (path === "/api/share") {
      exchange.approveShare(key, body.answers, body.cursor);
      return { status: 200, body: { ok: true } };
    }
    return { status: 200, body: { answers: exchange.readReview(key) } };
  } catch {
    return { status: 400, body: { error: connectorText(body?.locale, "handoffError") } };
  }
}

export async function workerConnector(request, exchange, record) {
  const headers = { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", "Referrer-Policy": "no-referrer" };
  const empty = (status, extra) => new Response(null, { status, headers: { ...headers, ...extra } });
  const browserOrigin = request.headers.get("origin");
  if (browserOrigin && browserOrigin !== siteOrigin) return empty(403);
  if (request.method !== "POST") return empty(405, { Allow: "POST" });
  if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get("content-type") || "")) return empty(415);
  let body;
  try {
    body = await readJson(request.body ?? []);
  } catch (error) {
    return empty(error.message === "Request too large" ? 413 : 400);
  }
  const url = new URL(request.url);
  if (url.pathname !== "/mcp") {
    const result = browserAction(url.pathname, body, exchange);
    return Response.json(result.body, { status: result.status, headers });
  }
  const mcp = buildServer(normalizeLocale(url.searchParams.get("lang")), siteOrigin, exchange, record);
  const transport = new WebStandardStreamableHTTPServerTransport({ enableJsonResponse: true });
  try {
    await mcp.connect(transport);
    const result = await transport.handleRequest(request, { parsedBody: body });
    const response = new Response(result.body, result);
    for (const [key, value] of Object.entries(headers)) response.headers.set(key, value);
    return response;
  } catch {
    return empty(500);
  }
}
