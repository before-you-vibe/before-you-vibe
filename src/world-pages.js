import { readFile } from "node:fs/promises";
import { presets } from "../public/presets.js";
import { worlds } from "../public/worlds.js";

const templates = {};
for (const name of ["worlds", "portal", "guide", "connect"]) {
  templates[name] = await readFile(
    new URL("./views/" + name + ".html", import.meta.url),
    "utf8",
  );
}
const escape = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

function appCards(base) {
  return Object.entries(presets)
    .map(
      ([id, kit]) => `<article class="kit-card">
    <h3>${escape(kit.title)}</h3><p>${escape(kit.summary)}</p>
    <div class="kit-links"><a class="download" download href="/downloads/${id}.zip" aria-label="Download ZIP for ${escape(kit.title)}">Download ZIP</a>
    <a href="${base}/guide?sample=${id}&amp;start=1" aria-label="Customize ${escape(kit.title)}">Customize</a></div>
  </article>`,
    )
    .join("\n");
}
const worldCards = Object.entries(worlds)
  .map(
    ([id, world]) => `<a class="world-card" href="/${id}">
  <img src="/assets/${escape(world.hero)}" alt="" width="1536" height="1024" />
  <div class="world-caption"><span>${escape(world.name)}</span><h3>${escape(world.mood)}</h3>
  <p>${escape(world.invitation)}</p><b aria-hidden="true">↗</b></div></a>`,
  )
  .join("\n");

export function renderPage(page, id) {
  if (page === "worlds")
    return templates.worlds.replace("{{worldCards}}", worldCards);
  const world = worlds[id];
  const base = "/" + id;
  const fields = {
    ...Object.fromEntries(
      ["name", "hero", "starterArt", "catalogTitle", "intro"].map((k) => [
        k,
        escape(world[k]),
      ]),
    ),
    base,
    world: id,
    cards: appCards(base),
    style: world.stylesheet
      ? `<link rel="stylesheet" href="/${escape(world.stylesheet)}" />`
      : "",
  };
  return templates[page].replace(/{{(\w+)}}/g, (_, key) => fields[key]);
}

export function serveWorld(req, res, path, search) {
  const parts = path.replace(/\/$/, "").split("/").slice(1);
  const [id, view = "portal"] = parts;
  let page;
  if (path === "/" || path === "/index.html") page = "worlds";
  else if (
    Object.hasOwn(worlds, id) &&
    parts.length <= 2 &&
    ["portal", "guide", "connect"].includes(view)
  )
    page = view;
  else {
    const legacy = {
      "/connect.html": "connect",
      "/guide.html": "guide",
      "/guide": "guide",
      "/guide/": "guide",
    };
    if (!Object.hasOwn(legacy, path)) return false;
    const last = /(?:^|;\s*)byv-world=([a-z0-9-]+)(?:;|$)/.exec(
      req.headers.cookie || "",
    )?.[1];
    const world = Object.hasOwn(worlds, last) ? last : "shelter";
    const target =
      legacy[path] === "guide" && !search
        ? "/"
        : "/" + world + "/" + legacy[path] + search;
    res
      .writeHead(302, {
        Location: target,
        "Cache-Control": "no-store",
        Vary: "Cookie",
      })
      .end();
    return true;
  }
  if (page === "portal")
    res.setHeader(
      "Set-Cookie",
      "byv-world=" + id + "; Path=/; SameSite=Lax; HttpOnly",
    );
  res.writeHead(200, {
    "Content-Type": "text/html; charset=utf-8",
    "Cache-Control": "no-store",
  });
  res.end(req.method === "HEAD" ? undefined : renderPage(page, id));
  return true;
}
