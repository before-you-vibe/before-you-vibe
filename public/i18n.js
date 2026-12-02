export const locales = Object.freeze({
  en: "English",
  it: "Italiano",
  es: "Español",
  "pt-BR": "Português (Brasil)",
  fr: "Français",
});

const byPrefix = Object.fromEntries(
  Object.keys(locales).map((locale) => [locale.toLowerCase(), locale]),
);

export function normalizeLocale(value) {
  const key = typeof value === "string" ? value.toLowerCase() : "";
  return Object.hasOwn(byPrefix, key) ? byPrefix[key] : "en";
}

export function splitLocale(path) {
  const match = /^\/([^/?#]+)(.*)$/.exec(path);
  const locale = match && Object.hasOwn(byPrefix, match[1].toLowerCase())
    ? byPrefix[match[1].toLowerCase()]
    : null;
  const rest = match?.[2];
  return locale ? { locale, path: rest.startsWith("/") ? rest : "/" + rest } : { locale: "en", path };
}

export function localPath(path, locale) {
  locale = normalizeLocale(locale);
  if (
    !path.startsWith("/") ||
    path.startsWith("//") ||
    /^\/(?:assets\/|api\/|mcp(?:[?#]|$)|health(?:[?#]|$))/.test(path) ||
    /\.(?:css|js|png|svg|webp|ico|txt)(?:[?#]|$)/.test(path)
  ) return path;
  const unprefixed = splitLocale(path).path;
  return locale === "en" ? unprefixed : "/" + locale.toLowerCase() + unprefixed;
}

export function documentLocale() {
  return typeof document === "undefined" ? "en" : normalizeLocale(document.documentElement.lang);
}
