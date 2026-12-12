import { editorial } from "./locales/editorial.js";
const escape = value => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");

export function exploreNav(world, locale, guide = false) {
  const links = [
    ["Blog", "/blog"],
    ["App kits", "/" + (world || "bakery") + "#presets"],
    ["Choose a world", "/explore#world-heading"],
    ["Free developer tools", world ? "/accounts?world=" + world : "/accounts"],
    ["Connect your AI", world ? "/" + world + "/connect" : "/connect.html"],
    ["Contribute", "/explore#community"],
    ["Partners", "/partners"],
    ["How BYV works", "/trust"],
    ...(world ? [["GitHub", "https://github.com/before-you-vibe/before-you-vibe"]] : []),
  ];
  return `<nav class="explore-nav" aria-label="${escape(editorial(locale, "Main"))}">
    <details class="explore-menu">
      <summary><span class="explore-compass" aria-hidden="true"></span>${escape(editorial(locale, "Explore BYV"))}<span class="explore-caret" aria-hidden="true"></span></summary>
      <div class="explore-links">${links.map(([name, href]) => `<a href="${href}">${escape(editorial(locale, name))}</a>`).join("")}
      ${guide ? `<a data-world-switch href="/${world === "bakery" ? "shelter" : "bakery"}/guide">${escape(editorial(locale, world === "bakery" ? "Switch to Shelter" : "Switch to Bakery"))}</a>` : ""}</div>
    </details>
  </nav>`;
}

