import { exploreNav } from "./explore-nav.js";
import { editorial } from "./locales/editorial.js";
import { locales, localPath } from "../public/i18n.js";

export const siteOrigin = new URL(
  process.env.BYV_PUBLIC_ORIGIN || "https://beforeyouvibe.app",
).origin;
const language = {
  en: "Language",
  it: "Lingua",
  es: "Idioma",
  "pt-BR": "Idioma",
  fr: "Langue",
};
const escape = (value) =>
  value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const entries = Object.entries(locales);
const canonicalPath = (path) => {
  const clean = path.replace(/\/$/, "") || "/";
  return clean === "/index.html" ? "/" : clean.replace(/^(\/(?:bakery|shelter))\/portal$/, "$1");
};

function alternateLinks(path, tag) {
  return [...entries.map(([locale]) => [locale, localPath(path, locale)]), ["x-default", path]]
    .map(([locale, href]) => tag(locale, escape(siteOrigin + href)))
    .join("\n");
}

export function localizedPage(body, { locale, path, search, indexable = true, lab = false }) {
  const links = entries.map(([code, name]) => {
    const href = localPath(path + search, code);
    const current = code === locale ? ' aria-current="page"' : "";
    return `<li><a data-locale-switch hreflang="${code}" lang="${code}" href="${escape(href)}"${current}>${name}</a></li>`;
  }).join("");
  const label = `${language[locale]} · ${locales[locale]}`;
  const menu = `<nav class="language-menu${lab ? " language-menu-lab" : ""}" aria-label="${language[locale]}"><details>
    <summary aria-label="${label}">
      <span class="language-globe" aria-hidden="true"></span>
      <span class="language-name" aria-hidden="true">${locales[locale]}</span>
      <span class="language-code" aria-hidden="true">${locale.toUpperCase()}</span>
    </summary>
    <ul>${links}</ul>
  </details></nav>`;
  const canonical = canonicalPath(path);
  const metadata = indexable
    ? `<link rel="canonical" href="${escape(siteOrigin + localPath(canonical, locale))}">\n` +
      alternateLinks(canonical, (code, href) => `<link rel="alternate" hreflang="${code}" href="${href}">`)
    : '<meta name="robots" content="noindex">';
  const trust = `<a class="trust-link" href="/trust">${editorial(locale, "How BYV works")}</a>`;
  if (body.includes("</footer>")) body = body.replace("</footer>", " " + trust + "</footer>");
  else body = body.replace("</body>", `<footer>${trust}</footer></body>`);
  if (lab) body = body.replace("</header>", exploreNav(undefined, locale) + "</header>")
    .replace("</head>", '<link rel="stylesheet" href="/editorial.css"><script type="module" src="/explore.js"></script></head>');
  return body
    .replace(/\b(href|action)=(["'])(\/[^"'\s]*)\2/g, (_, attribute, quote, href) =>
      `${attribute}=${quote}${localPath(href, locale)}${quote}`)
    .replace(/(<html\b[^>]*?\blang=["'])[^"']+/, (_, start) => start + locale)
    .replace("</head>", `<link rel="stylesheet" href="/language-menu.css">${lab ? "" : '<script type="module" src="/locale-switch.js"></script>'}\n${metadata}\n</head>`)
    .replace(/<header\b([^>]*)>([\s\S]*?)<\/header>/, (_, attributes, contents) =>
      `<header${attributes} data-language-header>${contents}${menu}</header>`);
}

export function localizedSitemap(paths) {
  const urls = paths.flatMap((path) => entries.map(([locale]) =>
    `<url><loc>${escape(siteOrigin + localPath(path, locale))}</loc>\n` +
    alternateLinks(path, (code, href) => `<xhtml:link rel="alternate" hreflang="${code}" href="${href}"/>`) +
    "\n</url>"));
  return '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
    urls.join("\n") + "\n</urlset>";
}
