import { DatabaseSync } from "node:sqlite";
import { usageStore, usageHandler } from "./usage.js";
import { createTutor } from "./tutor.js";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { connector } from "./connector.js";
import { sweepMemoryExchange } from "./exchange.js";
import { localClassrooms } from "./learning-lab/lab-database.mjs";
import { siteHandler, siteLab } from "./site-handler.js";

const staticRoot = fileURLToPath(new URL("../public/", import.meta.url));
const sweep = setInterval(sweepMemoryExchange, 30_000);
sweep.unref();
const loopbackPilot = process.argv.includes("--local-pilot");
let usage = { day: "", attempts: 0 };
const tutor = createTutor(process.env, { local: loopbackPilot, reserve(day, cap) {
  if (usage.day !== day) usage = { day, attempts: 0 };
  if (usage.attempts >= cap) return false;
  usage.attempts++;
  return true;
} });
const statsDb = new DatabaseSync(process.env.BYV_COUNTERS_DB || ":memory:");
const counts = usageStore((sql, ...params) => statsDb.prepare(sql).all(...params));
const stats = usageHandler(counts);
const handler = siteHandler({
  lab: siteLab(localClassrooms()),
  connector: (req, res, path) => connector(req, res, path, event => counts.record("mcp", event)),
  readAsset: (path) => readFile(resolve(staticRoot, path.slice(1))),
});
const server = createServer((req, res) =>
  req.url.split("?")[0] === "/api/usage" ? stats(req, res) :
  req.url.split("?")[0] === "/api/tutor" ? tutor(req, res) : handler(req, res));
server.listen(Number(process.env.PORT || 8080), loopbackPilot ? "127.0.0.1" : "0.0.0.0");
