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
const server = createServer(siteHandler({
  lab: siteLab(localClassrooms()),
  connector,
  readAsset: (path) => readFile(resolve(staticRoot, path.slice(1))),
}));
server.listen(Number(process.env.PORT || 8080), "0.0.0.0");
