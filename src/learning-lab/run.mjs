import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { DatabaseSync } from "node:sqlite";
import { existsSync } from "node:fs";
import { parseArgs } from "node:util";
import { learningLab } from "./lab.mjs";
import { localClassrooms } from "./lab-database.mjs";
import { labCopy } from "./lab-copy.mjs";
import locale from "./language.mjs";
const t = (text, fields) => labCopy(locale, text, fields);
const { values } = parseArgs({
  options: { database: { type: "string" }, backup: { type: "string" } },
});
const database = values.database || process.env.BYV_LAB_DB || "practice.sqlite";
if (values.backup) {
  if (!existsSync(database) || existsSync(values.backup))
    throw new Error(
      t("Use an existing classroom database and a new backup file name."),
    );
  const source = new DatabaseSync(database, { readOnly: true });
  try {
    source.prepare("VACUUM INTO ?").run(values.backup);
  } finally {
    source.close();
  }
  console.log(t("Practice database backed up to {path}", { path: values.backup }));
  process.exit(0);
}
const port = Number(process.env.PORT || 8081);
const handle = learningLab({
  rooms: localClassrooms(database),
  asset: async (route, res) => {
    if (route === "lab.css") {
      res.setHeader("Content-Type", "text/css");
      res.end(await readFile(new URL("./lab.css", import.meta.url)));
      return;
    }
    res
      .writeHead(302, {
        Location:
          "https://beforeyouvibe.app" +
          (locale === "en" ? "" : "/" + locale.toLowerCase()) +
          "/learning-lab/download",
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
    await handle(req, res, url, { locale });
  } catch {
    res.writeHead(400).end(t("Unable to process this practice request."));
  }
}).listen(port, "127.0.0.1", () =>
  console.log(
    t("Open {url}", { url: "http://127.0.0.1:" + server.address().port + "/learning-lab" }),
  ),
);
