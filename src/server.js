import { learningLab } from "./learning-lab/lab.mjs";
import { license } from "../public/license.js";
import { serveWorld } from "./world-pages.js";
import { connector } from "./connector.js";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { extname, resolve, sep } from "node:path";

import { fullStarter } from "../public/starter.js";
import { presets } from "../public/presets.js";
import { buildKit } from "../public/kit.js";
import { kitArchive } from "../public/kit-archive.js";
import { zip } from "../public/zip.js";

const downloads = new Map();
async function downloadBytes(id) {
  if (!downloads.has(id)) {
    const files =
      id === "starter" ? fullStarter() : buildKit(presets[id].answers).files;
    downloads.set(id, Buffer.from(await kitArchive(files).arrayBuffer()));
  }
  return downloads.get(id);
}

const lab = learningLab({
  asset: async (route, res) => {
    const source = (name) =>
      readFile(new URL("./learning-lab/" + name, import.meta.url), "utf8");
    if (route === "lab.css") {
      res.setHeader("Content-Type", "text/css");
      res.end(await source("lab.css"));
      return;
    }
    const files = { LICENSE: license };
    for (const name of ["README.md", "lab.mjs", "lab.css", "run.mjs"])
      files[name] = await source(name);
    res.writeHead(200, {
      "Content-Type": "application/zip",
      "Content-Disposition": 'attachment; filename="byv-learning-lab.zip"',
    });
    res.end(Buffer.from(await zip(files).arrayBuffer()));
  },
});

const root = fileURLToPath(new URL("../public/", import.meta.url));
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".png": "image/png",
  ".md": "text/plain; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
};
const server = createServer(async (req, res) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "no-referrer");
  res.setHeader(
    "Content-Security-Policy",
    "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'",
  );
  try {
    const url = new URL(req.url, "http://localhost");
    const path = decodeURIComponent(url.pathname);
    if (/^\/learning-lab(?:\/|$)/.test(path)) {
      await lab(req, res, url);
      return;
    }
    if (["/mcp", "/api/share", "/api/review"].includes(path)) {
      await connector(req, res, path);
      return;
    }
    if (!["GET", "HEAD"].includes(req.method)) {
      res.writeHead(405, { Allow: "GET, HEAD" }).end();
      return;
    }
    if (serveWorld(req, res, path, url.search)) return;
    const archive = /^\/downloads\/([a-z]+)\.zip$/.exec(path);
    if (
      archive &&
      (archive[1] === "starter" || Object.hasOwn(presets, archive[1]))
    ) {
      const bytes = await downloadBytes(archive[1]);
      res.writeHead(200, {
        "Content-Type": "application/zip",
        "Content-Length": bytes.length,
        "Content-Disposition":
          'attachment; filename="byv-' + archive[1] + '.zip"',
        "Cache-Control": "no-cache",
      });
      res.end(req.method === "HEAD" ? undefined : bytes);
      return;
    }
    if (path === "/health") {
      res.writeHead(200, { "Content-Type": "text/plain" }).end("ok");
      return;
    }
    const file = resolve(root, path.slice(1));
    if (
      !file.startsWith(resolve(root) + sep) ||
      !Object.hasOwn(types, extname(file))
    ) {
      res.writeHead(404).end();
      return;
    }
    const body = await readFile(file);
    res.writeHead(200, {
      "Content-Type": types[extname(file)],
      "Cache-Control": "no-cache",
    });
    res.end(req.method === "HEAD" ? undefined : body);
  } catch {
    res.writeHead(404).end("Page not found");
  }
});
server.listen(Number(process.env.PORT || 8080), "0.0.0.0");
