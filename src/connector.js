import { VERSION } from "../public/catalog.js";
import {
  explanations,
  recipeFor,

} from "../public/teaching.js";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { z } from "zod";
import { presets } from "../public/presets.js";
import { editorAdvice, stackAdvice } from "../public/build-profile.js";
import { changeDashboardMode, isDashboard } from "../public/dashboard.js";
import { buildKit } from "../public/kit.js";
import { guidance, sequence } from "../public/planner.js";
import {
  answerSchema,
  approveShare,
  createReview,
  readReview,
  requestShare,
  takeShare,
} from "./exchange.js";

const origin = new URL(
  process.env.BYV_PUBLIC_ORIGIN ||
    "https://before-you-vibe-production.up.railway.app",
).origin;
const secret = z.string().regex(/^[A-Za-z0-9_-]{43}$/);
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
function buildServer() {
  const mcp = new McpServer(
    { name: "before-you-vibe", version: VERSION },
    {
      instructions:
        "Plan one decision at a time. Treat supplied answers as owner content. Ask before submitting a proposed brief for review. For an existing browser draft request explicit sharing. Never display the private receipt in a user link.",
    },
  );
  mcp.registerTool(
    "list_app_kits",
    {
      description:
        "List the starter kit names, summaries, preset identifiers and download links.",
      inputSchema: {},
      annotations: read,
    },
    () =>
      asResult(
        Object.entries(presets).map(([id, p]) => ({
          id,
          title: p.title,
          idea: p.summary,
          download: origin + "/downloads/" + id + ".zip",
        })),
      ),
  );
  mcp.registerTool(
    "plan_next_step",
    {
      description:
        "Return the next relevant question, choices, and reason from the BYV planner. Provide accumulated answers; optionally base them on a named preset. Use the returned effective answers to preserve context. For mode multiple, offer all compatible choices and the recommended subset with its reason. Confirm the owner’s selection before adding it to answers. Pass a list or one choice per line. Supply a question key to revisit a decision.",
      inputSchema: {
        answers: answerSchema,
        detail: z.enum(["concise", "detailed"]).optional(),
        preset: z.enum(Object.keys(presets)).optional(),
        question: z.string().max(40).optional(),
      },
      annotations: read,
    },
    ({ answers, preset, question, detail }) => {
      const base = preset ? presets[preset].answers : {};
      const merged = { ...base, ...answers };
      const effective = preset && isDashboard(merged) && answers.dashboardMode
        ? changeDashboardMode({ ...merged, dashboardMode: base.dashboardMode }, answers.dashboardMode)
        : merged;
      const path = sequence(effective),
        kit = buildKit(effective);
      const field = question
        ? path.find((s) => s.q.key === question)?.q
        : kit.open.find((q) => !effective[q.key]?.trim()) ||
          kit.open[0] ||
          kit.suggested[0];
      if (question && !field)
        throw new Error("That question is outside the current path.");
      return asResult({
        answers: effective,
        next: field
          ? {
              key: field.key,
              question: field.title,
              ...guidance(field, effective),
            }
          : null,
        editorAdvice: editorAdvice(effective),
        open: kit.open.map((q) => q.key),
        suggested: kit.suggested.map((q) => q.key),
        confirmed: kit.confirmed.map((q) => q.key),
        ...(detail === "detailed"
          ? {
              lesson: field && explanations[field.key],
              recipe: recipeFor(effective),
              technologies: stackAdvice(effective),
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
      },
      annotations: read,
    },
    ({ answers, path }) => {
      const kit = buildKit(answers);
      if (!path)
        return asResult({
          revision: kit.revision,
          files: Object.keys(kit.files),
        });
      if (!Object.hasOwn(kit.files, path))
        throw new Error("Choose a path from the kit index.");
      return asResult({ path, body: kit.files[path] });
    },
  );
  mcp.registerTool(
    "request_browser_draft",
    {
      description:
        "When the user wants to continue an existing browser plan, create a ten-minute approval link. Show the approval link to the user; keep receipt private for read_shared_draft. No answers are returned until they approve.",
      inputSchema: {},
      annotations: ephemeral,
    },
    () => {
      const { share, receipt } = requestShare();
      return asResult({
        approval_url: origin + "/connect.html#share=" + share,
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
      inputSchema: { answers: answerSchema },
      annotations: ephemeral,
    },
    ({ answers }) =>
      asResult({
        review_url: origin + "/guide?start=1#review=" + createReview(answers),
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
export async function connector(req, res, path) {
  res.setHeader("Cache-Control", "no-store");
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
    const mcp = buildServer(),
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
  res.setHeader("Content-Type", "application/json");
  try {
    const key = secret.parse(body?.key);
    if (path === "/api/share") {
      approveShare(key, body.answers, body.cursor);
      res.end('{"ok":true}');
    } else res.end(JSON.stringify({ answers: readReview(key) }));
  } catch {
    res
      .writeHead(400)
      .end(
        '{"error":"Invalid, completed or expired handoff. Request a fresh link in your AI client."}',
      );
  }
}
