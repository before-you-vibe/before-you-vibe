import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { DatabaseSync } from "node:sqlite";
import { existsSync } from "node:fs";
import { parseArgs } from "node:util";
import { learningLab } from "./lab.mjs";
const { values } = parseArgs({
  options: { database: { type: "string" }, backup: { type: "string" } },
});
const database = values.database || process.env.BYV_LAB_DB || "practice.sqlite";
if (values.backup) {
  if (!existsSync(database) || existsSync(values.backup))
    throw new Error(
      "Use an existing classroom database and a new backup file name.",
    );
  const source = new DatabaseSync(database, { readOnly: true });
  try {
    source.prepare("VACUUM INTO ?").run(values.backup);
  } finally {
    source.close();
  }
  console.log("Practice database backed up to " + values.backup);
  process.exit(0);
}
const port = Number(process.env.PORT || 8081);
const handle = learningLab({
  database,
  asset: async (route, res) => {
    if (route === "lab.css") {
      res.setHeader("Content-Type", "text/css");
      res.end(await readFile(new URL("./lab.css", import.meta.url)));
      return;
    }
    res
      .writeHead(302, {
        Location:
          "https://before-you-vibe-production.up.railway.app/learning-lab/download",
      })
      .end();
  },
});
const server = createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  if (!/^\/learning-lab(?:\/|$)/.test(url.pathname)) {
    res.writeHead(302, { Location: "/learning-lab" }).end();
    return;
  }
  try {
    await handle(req, res, url);
  } catch {
    res.writeHead(400).end("Unable to process this practice request.");
  }
}).listen(port, "127.0.0.1", () =>
  console.log(
    "Open http://127.0.0.1:" + server.address().port + "/learning-lab",
  ),
);
