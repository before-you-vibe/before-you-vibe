import { content } from "#site-content";
import { editorial, editorialMarkup } from "./locales/editorial.js";
import { exploreNav } from "./explore-nav.js";
import { normalizeLocale } from "../public/i18n.js";
import { sampleInvoices } from "../public/dashboard.js";
import { plannerText } from "../public/planner-copy.js";

const plannerLabels = ["Just me and a workbook", "My team shares corrections", "Keep an existing stack"];

// Put the newest entry first when two articles share a publication date.
const posts = [
  {
    slug: "excel-dashboard-from-pc-to-team",
    title: "Turn an Excel file on your PC into a dashboard your team can share",
    description: "Build a dashboard with three sample invoices. Then change one amount and check that a colleague sees the same total on a second laptop.",
    date: "2026-12-02",
    author: "Roberto Buonanno",
    image: "/assets/blog-excel-dashboard.webp",
    imageAlt: "Two colleagues comparing an invoice dashboard on their laptops beside an open ledger.",
    recipe: { href: "/bakery/guide?sample=dashboard&amp;start=1", label: "Open the Excel recipe" },
  },
  {
    slug: "free-coding-stack-december-2026",
    title: "What can you build on a free coding stack?",
    description: "A beginner’s guide to free coding assistants, databases and hosting, with the limits that matter when a personal project becomes a shared app.",
    date: "2026-12-02",
    author: "Roberto Buonanno",
    image: "/assets/blog-free-coding-stack.webp",
    imageAlt: "An illustrated coding toolkit with a laptop, a database and a server.",
  },
].sort((a, b) => b.date.localeCompare(a.date));

const pages = new Map();
export const blogPaths = ["/blog", ...posts.map((post) => "/blog/" + post.slug)];

function localPost(post, locale) {
  const translate = (message) => editorial(locale, message);
  return {
    ...post,
    title: translate(post.title),
    description: translate(post.description),
    imageAlt: translate(post.imageAlt),
  };
}

function byline(post, locale) {
  const dateFormat = new Intl.DateTimeFormat(locale === "en" ? "en-US" : locale, { dateStyle: "long", timeZone: "UTC" });
  return `<p class="byline"><time datetime="${post.date}">${dateFormat.format(new Date(post.date))}</time> · ${post.author}</p>`;
}

function layout(title, description, body, locale) {
  return editorialMarkup(locale, `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${title} · Before You Vibe</title>
  <meta name="description" content="${description}">
  <link rel="icon" href="/assets/byv.svg"><link rel="stylesheet" href="/worlds.css"><link rel="stylesheet" href="/blog.css">
  <link rel="stylesheet" href="/editorial.css"><script type="module" src="/explore.js"></script>
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <header class="mast"><a class="wordmark" href="/"><img src="/assets/byv-badge.webp" width="78" height="36" alt="">Before You Vibe</a>
    ${exploreNav(undefined, locale)}</header>
  <main id="main">${body}</main>
  <footer><a href="/#world-heading">Choose your world</a> · <a href="/blog">BYV Blog</a> · <a href="https://github.com/before-you-vibe/before-you-vibe">Source on GitHub</a></footer>
</body></html>`);
}

function invoiceDemo(locale) {
  const date = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric", timeZone: "UTC" });
  const money = new Intl.NumberFormat(locale, { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
  const march = "2026-03";
  const rows = sampleInvoices.filter((row) => row.date.startsWith(march));
  return {
    months: ["2026-02", march, "2026-04"].map((month) =>
      `<option value="${month}"${month === march ? " selected" : ""}>${date.format(new Date(month + "-01T00:00:00Z"))}</option>`).join(""),
    rows: sampleInvoices.map((row) =>
      `<tr data-month="${row.date.slice(0, 7)}" data-amount="${row.amount}"${row.date.startsWith(march) ? "" : " hidden"}><td>${row.id}</td><td>${row.contractor}</td><td>${money.format(row.amount)}</td></tr>`).join(""),
    count: String(rows.length),
    total: money.format(rows.reduce((total, row) => total + row.amount, 0)),
  };
}

function makePages(locale) {
  const cards = [];
  const result = new Map();
  for (const original of posts) {
    const post = localPost(original, locale);
    const url = "/blog/" + post.slug;
    let story = content["blog/" + post.slug + ".html"];
    if (post.slug === "excel-dashboard-from-pc-to-team") {
      const demo = invoiceDemo(locale);
      story = story.replace(/{{demo_(months|rows|count|total)}}/g, (_, key) => demo[key]);
    }
    for (const label of plannerLabels) {
      story = story.replace(`<strong>${label}</strong>`, `<strong>${plannerText(locale, label)}</strong>`);
    }
    cards.push(`<article class="story-card"><img src="${post.image}" alt="" width="1200" height="800">
      <div>${byline(post, locale)}<h2><a href="${url}">${post.title}</a></h2><p>${post.description}</p></div></article>`);
    const page = layout(post.title, post.description, `<article class="story">
      <header class="story-head"><a class="section-link" href="/blog">BYV Blog</a>
      <h1>${post.title}</h1>
      ${post.recipe ? `<a class="story-recipe" href="${post.recipe.href}">${post.recipe.label}</a>` : ""}
      <p class="deck">${post.description}</p>${byline(post, locale)}</header>
      <img class="story-cover" src="${post.image}" alt="${post.imageAlt}" width="1440" height="810">
      ${story}</article>`, locale);
    result.set(url, page);
  }
  const description = editorial(locale, "Practical field notes on choosing tools, building a first app and checking what your coding agent delivers.");
  result.set("/blog", layout(editorial(locale, "BYV Blog"), description, `<header class="index-head"><h1>BYV Blog</h1>
    <p class="deck">${description}</p></header>${cards.join("\n")}`, locale));
  return result;
}

export function blogPage(path, locale = "en") {
  const route = path.replace(/\/$/, "");
  if (!blogPaths.includes(route)) return undefined;
  locale = normalizeLocale(locale);
  if (!pages.has(locale)) pages.set(locale, makePages(locale));
  return pages.get(locale).get(route);
}

export function editorialBoard(locale = "en") {
  if (!posts[0]) return "";
  const post = localPost(posts[0], locale);
  return editorialMarkup(locale, `<section class="editorial-board" aria-labelledby="editorial-heading">
    <div class="board-heading"><h2 id="editorial-heading">From the BYV blog</h2><a href="/blog">View all articles <span aria-hidden="true">↗</span></a></div>
    <article><a class="board-story" href="/blog/${post.slug}" aria-labelledby="board-title">
      <div class="board-cover"><img src="${post.image}" alt="" loading="lazy" width="512" height="420"></div>
      <div class="board-copy">${byline(post, locale)}<h3 id="board-title">${post.title}</h3><p class="board-deck">${post.description}</p>
        <span class="board-read">Read article <span aria-hidden="true">→</span></span>
      </div>
    </a></article>
  </section>`);
}
