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
import { localPath, splitLocale } from "../public/i18n.js";
import { localizedPage, localizedSitemap, siteOrigin } from "./localized-page.js";
import { blogPaths } from "./blog.js";
import { labReadme } from "./learning-lab/lab-copy.mjs";
import { localizedAccountDiagram } from "./locales/account-diagrams.js";

const downloads = new Map();
function downloadBytes(id, locale) {
  const key = locale + ":" + id;
  if (!downloads.has(key)) {
    const files = id === "starter" ? fullStarter(locale) : buildKit(presets[id].answers, locale).files;
    const archive = kitArchive(files, locale).arrayBuffer()
      .then((bytes) => Buffer.from(bytes))
      .catch((error) => {
        downloads.delete(key);
        throw error;
      });
    downloads.set(key, archive);
  }
  return downloads.get(key);
}

const lab = learningLab({
  asset: async (route, res, locale, method) => {
    const source = (name) =>
      readFile(new URL("./learning-lab/" + name, import.meta.url), "utf8");
    if (route === "lab.css") {
      res.setHeader("Content-Type", "text/css");
      res.end(method === "HEAD" ? undefined : await source("lab.css"));
      return;
    }
    const files = { LICENSE: license, "language.mjs": "export default " + JSON.stringify(locale) + ";\n" };
    for (const name of ["README.md", "lab.mjs", "lab.css", "run.mjs", "lab-copy.mjs"])
      files[name] = await source(name);
    files["README.md"] = labReadme(locale, files["README.md"]);
    res.writeHead(200, {
      "Content-Type": "application/zip",
      "Content-Disposition": 'attachment; filename="byv-learning-lab' + (locale === "en" ? "" : "-" + locale.toLowerCase()) + '.zip"',
    });
    res.end(method === "HEAD" ? undefined : Buffer.from(await zip(files).arrayBuffer()));
  },
});

const root = fileURLToPath(new URL("../public/", import.meta.url));
const sitemapPaths = ["/", "/bakery", "/shelter", "/accounts", "/partners", "/learning-lab",
  "/bakery/guide", "/shelter/guide", "/bakery/connect", "/shelter/connect",
  ...blogPaths,
];
const notFound = {
  en: "Page not found",
  it: "Pagina non trovata",
  es: "Página no encontrada",
  "pt-BR": "Página não encontrada",
  fr: "Page introuvable",
};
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
  let locale = "en";
  try {
    const url = new URL(req.url, "http://localhost");
    const localized = splitLocale(decodeURIComponent(url.pathname));
    const path = localized.path;
    locale = localized.locale;
    const finalize = (body, options) => localizedPage(body, { path, locale, search: url.search, ...options });
    if (/^\/learning-lab(?:\/|$)/.test(path)) {
      url.pathname = path;
      if (!path.endsWith(".css")) res.setHeader("Content-Language", locale);
      await lab(req, res, url, {
        locale,
        root: localPath("/learning-lab", locale),
        finalize: (body) => finalize(body, { lab: true, indexable: /^\/learning-lab\/?$/.test(path) && req.method === "GET" }),
      });
      return;
    }
    if (["/mcp", "/api/share", "/api/review"].includes(url.pathname)) {
      await connector(req, res, url.pathname);
      return;
    }
    if (!["GET", "HEAD"].includes(req.method)) {
      res.writeHead(405, { Allow: "GET, HEAD" }).end();
      return;
    }
    if (url.pathname === "/sitemap.xml") {
      res.writeHead(200, { "Content-Type": "application/xml; charset=utf-8" })
        .end(req.method === "HEAD" ? undefined : localizedSitemap(sitemapPaths));
      return;
    }
    if (url.pathname === "/robots.txt") {
      res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" })
        .end(req.method === "HEAD" ? undefined : "User-agent: *\nSitemap: " + siteOrigin + "/sitemap.xml\n");
      return;
    }
    if (serveWorld(req, res, path, url.search, locale, finalize)) return;
    const archive = /^\/downloads\/([a-z]+)\.zip$/.exec(path);
    if (
      archive &&
      (archive[1] === "starter" || Object.hasOwn(presets, archive[1]))
    ) {
      const bytes = await downloadBytes(archive[1], locale);
      const suffix = locale === "en" ? "" : "-" + locale.toLowerCase();
      res.writeHead(200, {
        "Content-Type": "application/zip",
        "Content-Length": bytes.length,
        "Content-Disposition":
          'attachment; filename="byv-' + archive[1] + suffix + '.zip"',
        "Content-Language": locale,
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
      res.writeHead(404, { "Content-Language": locale, "Content-Type": "text/plain; charset=utf-8" })
        .end(req.method === "HEAD" ? undefined : notFound[locale]);
      return;
    }
    const diagram = locale !== "en" && /^\/assets\/account-(?:bakery|shelter)-([a-z0-9]+)\.svg$/.exec(path);
    const body = diagram
      ? localizedAccountDiagram(await readFile(file, "utf8"), diagram[1], locale)
      : await readFile(file);
    res.writeHead(200, {
      "Content-Type": types[extname(file)],
      "Cache-Control": "no-cache",
      ...(diagram && { "Content-Language": locale }),
    });
    res.end(req.method === "HEAD" ? undefined : body);
  } catch {
    if (!res.headersSent)
      res.writeHead(404, { "Content-Language": locale, "Content-Type": "text/plain; charset=utf-8" });
    res.end(req.method === "HEAD" ? undefined : notFound[locale]);
  }
});
server.listen(Number(process.env.PORT || 8080), "0.0.0.0");
