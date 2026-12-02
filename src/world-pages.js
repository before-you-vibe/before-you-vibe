import { toolSummary } from "./locales/tool-comparison.js";
import { exploreNav } from "./explore-nav.js";
import { recipeLessons } from "../public/teaching.js";
import { firstCheck } from "../public/first-check.js";
import {
  accounts,
  checked,
  localTools,
} from "../public/accounts.js";
import { content } from "#site-content";
import { templates as templateNames } from "./content-files.js";
import { appExamples, presets } from "../public/presets.js";
import { codingIntro } from "../public/coding-plans.js";
import { accountArtAlt } from "../public/account-art.js";
import { sampleInvoices } from "../public/dashboard.js";
import { worlds } from "../public/worlds.js";

import { blogPage, editorialBoard } from "./blog.js";
import { localPath, normalizeLocale } from "../public/i18n.js";
import { plannerText } from "../public/planner-copy.js";
import { accountCopy } from "../public/locales/accounts.js";
import { editorial, editorialMarkup } from "./locales/editorial.js";
import { siteOrigin } from "./localized-page.js";
import { startCopy } from "./locales/start.js";

const templates = Object.fromEntries(
  templateNames.map((name) => [name, content["views/" + name + ".html"]]),
);
const escape = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

function connectionFields(locale) {
  const endpoint = new URL("/mcp", siteOrigin);
  if (locale !== "en") endpoint.searchParams.set("lang", locale);
  const config = Buffer.from(JSON.stringify({ url: endpoint.href })).toString("base64");
  return {
    ...Object.fromEntries(["promptTitle", "promptHint", "prompt", "copy", "copied", "select"]
      .map(key => [key, escape(startCopy[locale][key])])),
    mcpEndpoint: escape(endpoint.href),
    cursorInstall: escape(
      "cursor://anysphere.cursor-deeplink/mcp/install?name=before-you-vibe&config=" +
        encodeURIComponent(config),
    ),
  };
}

function startFields(id, locale, params) {
  const base = "/" + id;
  const text = startCopy[locale];
  const guided = params.get("path") === "guide";
  const detailed = params.get("detail") === "detailed";
  const detail = detailed ? "&detail=detailed" : "";
  const worldName = editorial(locale, worlds[id].name);
  const question = guided ? text.stage : text.question;
  const paths = guided ? ["discover", "idea", "prototype"].map(stage =>
    [stage, base + "/guide?start=1&stage=" + stage + detail]) : [
    ["guide", base + "/start?path=guide" + detail],
    ["pilot", base + "/guide?start=1&pilot=1" + detail],
    ["assistant", base + "/connect"],
    ["kit", "/downloads/starter.zip"],
  ];
  const choices = paths.map(([key, href]) => {
    const [label, hint] = text[key];
    const attribute = guided ? "data-guide-stage" : "data-start-choice";
    return `<a class="start-choice" ${attribute}="${key}" href="${escape(href)}"${key === "kit" ? " download" : ""}>
      <span><strong>${escape(label)}</strong><span class="choice-hint">${escape(hint)}</span></span>
      <span class="choice-arrow" aria-hidden="true">${key === "kit" ? "↓" : "→"}</span></a>`;
  }).join("");
  return {
    startTitle: escape(question + " · " + worldName + " · Before You Vibe"),
    question: escape(question), choices,
    backURL: escape((guided ? base + "/start" : base) + (detailed ? "?detail=detailed" : "")),
    backLabel: escape(guided ? text.question : worldName),
    startArt: worlds[id].roomArt + (guided ? "-1.webp" : "-0.webp"),
    downloadHint: guided ? "" : `<p id="download-next-step" role="status" data-hint="${escape(text.unpack)}"></p><noscript><p>${escape(text.unpack)}</p></noscript>`,
  };
}

function appCards(base, locale) {
  const t = (message) => escape(editorial(locale, message));
  return Object.entries(presets)
    .map(
      ([id, kit]) => {
        const title = escape(plannerText(locale, kit.title));
        const [, action, expected] = firstCheck(recipeLessons[id], kit.answers, locale);
        return `<article class="kit-card">
    <div class="app-type-row"><h3>${title}</h3><app-example data-title="${title}">${escape(plannerText(locale, appExamples[id]))}</app-example></div><p>${escape(plannerText(locale, kit.summary))}</p>
    <details class="recipe-check"><summary>${t("Read the steps")}</summary><p>${escape(action)}</p>
      ${id === "dashboard" ? `<p><a href="/#invoice-heading">${t("Try it with three invoices")}</a></p>` : ""}
      <a download href="/downloads/checks/${id}.md">${t("Download the check sheet")}</a></details>
    <p class="kit-outcome"><strong>${t("Expected result")}</strong> · ${escape(expected)}</p>
    <div class="kit-links"><a class="download" download href="/downloads/${id}.zip" aria-label="${locale === "en" ? "Download ZIP for " : t("Download ZIP") + ": "}${title}">${t("Download ZIP")}</a>
    <a href="${base}/guide?sample=${id}&amp;start=1" aria-label="${locale === "en" ? "Customize " : t("Customize") + ": "}${title}">${t("Customize")}</a></div>
  </article>`;
      },
    )
    .join("\n");
}
function invoiceDemo(locale) {
  const date = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric", timeZone: "UTC" });
  const money = new Intl.NumberFormat(locale, { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
  const march = "2026-03";
  const rows = sampleInvoices.filter((row) => row.date.startsWith(march));
  return {
    months: ["2026-02", march, "2026-04"].map((month) =>
      `<option value="${month}"${month === march ? " selected" : ""}>${escape(date.format(new Date(month + "-01T00:00:00Z")))}</option>`).join(""),
    rows: sampleInvoices.map((row) =>
      `<tr data-month="${row.date.slice(0, 7)}" data-amount="${row.amount}"${row.date.startsWith(march) ? "" : " hidden"}><td>${escape(row.id)}</td><td>${escape(row.contractor)}</td><td>${escape(money.format(row.amount))}</td></tr>`).join(""),
    count: String(rows.length),
    total: escape(money.format(rows.reduce((total, row) => total + row.amount, 0))),
  };
}

function worldCards(locale) {
  const t = (message) => escape(editorial(locale, message));
  return Object.entries(worlds)
    .map(
      ([id, world]) => `<a class="world-card" href="/${id}">
  <img src="/assets/${escape(world.hero)}" alt="" width="1536" height="1024" />
  <div class="world-caption"><span>${t(world.name)}</span><h3>${t(world.mood)}</h3>
  <p>${t(world.invitation)}</p><b aria-hidden="true">↗</b></div></a>`,
    )
    .join("\n");
}

const chapters = [
  ["source", "Source control", "Keep a copy of your project and its history so you can recover an earlier version."],
  ["hosting", "Web hosting", "Choose where your app runs. A personal demo, an always-on server and a commercial site can need different plans."],
  ["database", "Databases", "Start with Neon for a hobby app that needs shared records. Compare how many projects you can keep, what happens when they sit idle and whether you want built-in sign-in."],
  ["coding", "Coding agents", codingIntro],
  ["payments", "Test payments", "Use a sandbox to practice checkout with fictional orders. Check fees and seller eligibility before taking real money."],
  ["storage", "Private file storage", "Add a bucket when people need to upload or download private files. Check storage, requests and downloads separately."],
];

const legacyAccountIds = ["github", "neon", "railway", "stripe", "s3", "codex", "claude", "cursor"];

function accountCard(p, world, locale) {
  const t = (message) => escape(accountCopy(locale, editorial(locale, message)));
  const legacy = legacyAccountIds.indexOf(p.id);
  const links = p.links.map(([label, url]) => `<a href="${escape(url)}">${t(label)}</a>`).join(" ");
  return `<article id="${escape(p.id)}" class="provider">
    <div class="provider-body"><h3${legacy < 0 ? "" : ` id="platform-${legacy + 1}"`}>${t(p.name)}</h3>
    <p>${escape(toolSummary(p.id, locale))}</p>
    <details name="setup-${p.category}"><summary>${t("Set up and verify")} ${t(p.name.split(" · ")[0])}</summary>
    <img class="diagram" loading="lazy" width="560" height="230" src="${locale === "en" ? "" : "/" + locale.toLowerCase()}/assets/account-${world}-${escape(p.id)}.svg" alt="${t(accountArtAlt[p.id])}">
    <p>${t(p.offer)}</p><dl><dt>${t("What works well")}</dt><dd>${t(p.pro)}</dd><dt>${t("What to watch")}</dt><dd>${t(p.con)}</dd></dl><ol>${p.steps.map(step => `<li>${t(step)}</li>`).join("")}</ol><p>${t(p.limit)}</p>
    <div class="source-links">${links}</div></details></div></article>`;
}

function renderAccounts(world, locale) {
  const t = (message) => escape(accountCopy(locale, editorial(locale, message)));
  const fields = {
    world, worldName: t(worlds[world].name), hero: escape(worlds[world].hero),
    checked: t(checked), local: t(localTools), exploreNav: exploreNav(world, locale),
    editions: Object.keys(worlds).map(id => `<a href="/accounts?world=${id}"${id === world ? ' aria-current="page"' : ""}>${t(id === "bakery" ? "Bakery edition" : "Shelter edition")}</a>`).join(" "),
    index: chapters.map(([id,title]) => `<a href="#${id}">${t(title)}</a>`).join(" "),
    sections: chapters.map(([id,title,intro]) => `<section class="chapter" id="${id}" aria-labelledby="${id}-heading">
      <h2 id="${id}-heading">${t(title)}</h2><p class="chapter-intro">${t(intro)}</p>
      <div class="providers">${accounts.filter(p => p.category === id).map(p => accountCard(p, world, locale)).join("")}</div></section>`).join(""),
  };
  return editorialMarkup(locale, templates.accounts).replace(/{{(\w+)}}/g, (_, key) => fields[key]);
}

function pilotEntry(locale, world = "bakery") {
  const t = message => escape(editorial(locale, message));
  return `<div class="pilot-entry"><a href="/${world}/guide?start=1&amp;pilot=1">${t("Open the AI interview with your invitation")}</a> <span>${t("MiniMax is our first sponsor.")}</span> <a href="/trust#participate">${t("Request an invitation")}</a></div>`;
}

export function renderPage(page, id, locale = "en", params = new URLSearchParams()) {
  locale = normalizeLocale(locale);
  if (page === "trust") return editorialMarkup(locale, templates.trust)
    .replace("{{count}}", String(Object.keys(presets).length)).replace("{{exploreNav}}", exploreNav(undefined, locale));
  if (page === "partners") return editorialMarkup(locale, templates.partners)
    .replace("{{exploreNav}}", exploreNav(undefined, locale)).replace("{{pilotEntry}}", pilotEntry(locale));
  if (page === "accounts") return renderAccounts(id ?? "bakery", locale);
  if (page === "worlds") {
    const demo = invoiceDemo(locale);
    return editorialMarkup(locale, templates.worlds)
      .replace("{{exploreNav}}", exploreNav(undefined, locale))
      .replace("{{pilotEntry}}", pilotEntry(locale))
      .replace(/{{demo_(months|rows|count|total)}}/g, (_, key) => demo[key])
      .replace("{{worldCards}}", worldCards(locale))
      .replace("{{editorialBoard}}", editorialBoard(locale));
  }
  const world = worlds[id];
  const base = "/" + id;
  const fields = {
    ...Object.fromEntries(
      ["name", "hero", "starterArt", "catalogTitle", "intro"].map((k) => [
        k,
        escape(editorial(locale, world[k])),
      ]),
    ),
    base,
    portalLabel: escape("Before You Vibe · " + editorial(locale, "Back to {{worldName}}").replace("{{worldName}}", editorial(locale, world.name))),
    exploreNav: exploreNav(id, locale, page === "guide"),
    origin: escape(siteOrigin),
    world: id,
    cards: page === "portal" ? appCards(base, locale) : "",
    ...(page === "connect" ? connectionFields(locale) : {}),
    ...(page === "guide" ? Object.fromEntries(["copy", "copied", "select"].map(key => [key, escape(startCopy[locale][key])])) : {}),
    ...(page === "start" ? startFields(id, locale, params) : {}),
    ...(page === "portal" ? { editorialBoard: editorialBoard(locale), pilotEntry: pilotEntry(locale, id) } : {}),
    style: world.stylesheet
      ? `<link rel="stylesheet" href="/${escape(world.stylesheet)}" />`
      : "",
  };
  return editorialMarkup(locale, templates[page]).replace(/{{(\w+)}}/g, (_, key) => fields[key]);
}

export function serveWorld(req, res, path, search, locale = "en", finalize = (body) => body) {
  const parts = path.replace(/\/$/, "").split("/").slice(1);
  const [id, view = "portal"] = parts;
  const lastWorld = /(?:^|;\s*)byv-world=([a-z0-9-]+)(?:;|$)/.exec(
    req.headers.cookie || "",
  )?.[1];
  const blog = blogPage(path, locale);
  let page;
  if (path === "/" || path === "/index.html") page = "worlds";
  else if (path === "/partners" || path === "/partners/") page = "partners";
  else if (blog) page = "blog";
  else if (path === "/trust" || path === "/trust/") page = "trust";
  else if (path === "/accounts") page = "accounts";
  else if (
    Object.hasOwn(worlds, id) &&
    parts.length <= 2 &&
    ["portal", "start", "guide", "connect"].includes(view)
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
        Location: localPath(target, locale),
        "Cache-Control": "no-store, no-transform",
        Vary: "Cookie",
      })
      .end();
    return true;
  }
  const params = new URLSearchParams(search);
  const edition = params.get("world");
  const explicitEdition = Object.hasOwn(worlds, edition);
  const accountWorld = (explicitEdition && edition) ||
    (Object.hasOwn(worlds, lastWorld) && lastWorld) || "bakery";
  let body = blog ?? renderPage(page, page === "accounts" ? accountWorld : id, locale, params);
  if (
    page === "portal" &&
    params.get("detail") === "detailed"
  )
    body = body.replaceAll("/guide?", "/guide?detail=detailed&amp;")
      .replaceAll('href="/' + id + '/start"', 'href="/' + id + '/start?detail=detailed"');
  body = finalize(body);
  if (page === "portal")
    res.setHeader(
      "Set-Cookie",
      "byv-world=" + id + "; Path=/; SameSite=Lax; HttpOnly",
    );
  res.writeHead(200, {
    "Content-Type": "text/html; charset=utf-8",
    "Content-Language": locale,
    "Cache-Control": "no-store, no-transform",
    ...(page === "accounts" && !explicitEdition ? { Vary: "Cookie" } : {}),
  });
  res.end(req.method === "HEAD" ? undefined : body);
  return true;
}
