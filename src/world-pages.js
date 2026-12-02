import {
  accounts,
  accountIntro,
  checked,
  localTools,
} from "../public/accounts.js";
import { readFile } from "node:fs/promises";
import { appExamples, presets } from "../public/presets.js";
import { codingIntro } from "../public/coding-plans.js";
import { accountArtAlt } from "../public/account-art.js";
import { worlds } from "../public/worlds.js";

import { blogPage, editorialBoard } from "./blog.js";

const templates = {};
for (const name of ["worlds", "portal", "guide", "connect", "accounts", "partners"]) {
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

function exploreNav(world) {
  const links = [
    ["Blog", "/blog"],
    ...(world ? [["App kits", "#presets"], ["Choose a world", "/"]] : []),
    ["Free account guide", world ? "/accounts?world=" + world : "/accounts"],
    ["Connect your AI", world ? "/" + world + "/connect" : "/connect.html"],
    ["Contribute", world ? "/#community" : "#community"],
    ["Partners", "/partners"],
    ...(world ? [["GitHub", "https://github.com/before-you-vibe/before-you-vibe"]] : []),
  ];
  return `<nav class="explore-nav" aria-label="Main">
    <details class="explore-menu">
      <summary><span class="explore-compass" aria-hidden="true"></span>Explore BYV<span class="explore-caret" aria-hidden="true"></span></summary>
      <div class="explore-links">${links.map(([name, href]) => `<a href="${href}">${name}</a>`).join("")}</div>
    </details>
  </nav>`;
}

function appCards(base) {
  return Object.entries(presets)
    .map(
      ([id, kit]) => `<article class="kit-card">
    <div class="app-type-row"><h3>${escape(kit.title)}</h3><app-example data-title="${escape(kit.title)}">${escape(appExamples[id])}</app-example></div><p>${escape(kit.summary)}</p>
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

const chapters = [
  ["source", "Source control", "Keep a copy of your project and its history so you can recover an earlier version."],
  ["hosting", "Web hosting", "Choose where your app runs. A personal demo, an always-on server and a commercial site can need different plans."],
  ["database", "Databases", "Start with Neon for a hobby app that needs shared records. Compare how many projects you can keep, what happens when they sit idle and whether you want built-in sign-in."],
  ["coding", "Coding agents", codingIntro],
  ["payments", "Test payments", "Use a sandbox to practice checkout with fictional orders. Check fees and seller eligibility before taking real money."],
  ["storage", "Private file storage", "Add a bucket when people need to upload or download private files. Check storage, requests and downloads separately."],
];

const legacyAccountIds = ["github", "neon", "railway", "stripe", "s3", "codex", "claude", "cursor"];

function accountCard(p, world) {
  const legacy = legacyAccountIds.indexOf(p.id);
  const links = p.links.map(([label, url]) => `<a href="${escape(url)}">${escape(label)}</a>`).join(" ");
  return `<article id="${escape(p.id)}" class="provider">
    <img class="diagram" loading="lazy" width="560" height="230" src="/assets/account-${world}-${escape(p.id)}.svg" alt="${escape(accountArtAlt[p.id])}">
    <div class="provider-body"><h3${legacy < 0 ? "" : ` id="platform-${legacy + 1}"`}>${escape(p.name)}</h3>
    <p>${escape(p.offer)}</p>
    <dl><div><dt>What works well</dt><dd>${escape(p.pro)}</dd></div>
    <div><dt>What to watch</dt><dd>${escape(p.con)}</dd></div></dl>
    <details><summary>Set up and verify ${escape(p.name.split(" · ")[0])}</summary>
    <ol>${p.steps.map(step => `<li>${escape(step)}</li>`).join("")}</ol><p>${escape(p.limit)}</p></details>
    <div class="source-links">${links}</div></div></article>`;
}

function renderAccounts(world) {
  const fields = {
    world, worldName: escape(worlds[world].name), hero: escape(worlds[world].hero),
    intro: escape(accountIntro), checked: escape(checked), local: escape(localTools),
    editions: Object.keys(worlds).map(id => `<a href="/accounts?world=${id}"${id === world ? ' aria-current="page"' : ""}>${id === "bakery" ? "Bakery" : "Shelter"} edition</a>`).join(" "),
    index: chapters.map(([id,title]) => `<a href="#${id}">${escape(title)}</a>`).join(" "),
    sections: chapters.map(([id,title,intro]) => `<section class="chapter" id="${id}" aria-labelledby="${id}-heading">
      <h2 id="${id}-heading">${escape(title)}</h2><p class="chapter-intro">${escape(intro)}</p>
      <div class="providers">${accounts.filter(p => p.category === id).map(p => accountCard(p,world)).join("")}</div></section>`).join(""),
  };
  return templates.accounts.replace(/{{(\w+)}}/g, (_, key) => fields[key]);
}

export function renderPage(page, id) {
  if (page === "partners") return templates.partners;
  if (page === "accounts") return renderAccounts(id ?? "bakery");
  if (page === "worlds")
    return templates.worlds
      .replace("{{exploreNav}}", exploreNav())
      .replace("{{worldCards}}", worldCards)
      .replace("{{editorialBoard}}", editorialBoard());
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
    ...(page === "portal" ? { exploreNav: exploreNav(id), editorialBoard: editorialBoard(id) } : {}),
    style: world.stylesheet
      ? `<link rel="stylesheet" href="/${escape(world.stylesheet)}" />`
      : "",
  };
  return templates[page].replace(/{{(\w+)}}/g, (_, key) => fields[key]);
}

export function serveWorld(req, res, path, search) {
  const parts = path.replace(/\/$/, "").split("/").slice(1);
  const [id, view = "portal"] = parts;
  const lastWorld = /(?:^|;\s*)byv-world=([a-z0-9-]+)(?:;|$)/.exec(req.headers.cookie || "")?.[1];
  const blog = blogPage(path);
  let page;
  if (path === "/" || path === "/index.html") page = "worlds";
  else if (path === "/partners" || path === "/partners/") page = "partners";
  else if (blog) page = "blog";
  else if (path === "/accounts") page = "accounts";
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
    const world = Object.hasOwn(worlds, lastWorld) ? lastWorld : "shelter";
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
  const edition = new URLSearchParams(search).get("world");
  const accountWorld = Object.hasOwn(worlds, edition) ? edition : Object.hasOwn(worlds, lastWorld) ? lastWorld : "bakery";
  let body = blog ?? renderPage(page, page === "accounts" ? accountWorld : id);
  if (
    page === "portal" &&
    new URLSearchParams(search).get("detail") === "detailed"
  )
    body = body.replaceAll("/guide?", "/guide?detail=detailed&amp;");
  res.end(req.method === "HEAD" ? undefined : body);
  return true;
}
