import { journeyText, hasJourneyText } from "../../public/locales/journeys.js";
import it from "./editorial.it.json" with { type: "json" };
import es from "./editorial.es.json" with { type: "json" };
import ptBR from "./editorial.pt-BR.json" with { type: "json" };
import fr from "./editorial.fr.json" with { type: "json" };

const tables = new Map([["it", it], ["es", es], ["pt-BR", ptBR], ["fr", fr]]);

export function hasEditorialTranslation(locale, message) {
  const table = tables.get(locale);
  return Boolean(table && (Object.hasOwn(table, message) || hasJourneyText(message)));
}

export function editorial(locale, message) {
  return tables.get(locale)?.[message] ?? journeyText(locale, message);
}

const tokens = /<!--[\s\S]*?-->|<(?:[^>"']|"[^"]*"|'[^']*')*>|[^<]+/g;
const visibleAttribute = /(^|\s)(alt|aria-label|title|placeholder|content)=(["'])(.*?)\3/gs;
const textKey = (value) => value.trim().replace(/\s+/g, " ");

function replaceText(value, translate) {
  const key = textKey(value);
  if (!key) return value;
  const translation = translate(key);
  if (translation === key) return value;
  return value.replace(value.trim(), () => translation);
}

function translateMarkup(markup, translate) {
  return markup.replace(tokens, (token) => {
    if (token.startsWith("<!--")) return token;
    if (!token.startsWith("<")) {
      return replaceText(token, translate);
    }
    return token.replace(visibleAttribute, (original, prefix, name, quote, value) => {
      if (name === "content" && !/\b(?:name|property)=(["'])(?:description|og:title|og:description)\1/.test(token)) {
        return original;
      }
      const translated = replaceText(value, translate);
      return translated === value ? original : `${prefix}${name}=${quote}${translated.replaceAll(quote, quote === '"' ? "&quot;" : "&#39;")}${quote}`;
    });
  });
}

export function editorialMarkup(locale, markup) {
  if (!tables.has(locale)) return markup;
  return translateMarkup(markup, (key) => editorial(locale, key));
}

export function editorialMessages(markup) {
  const messages = new Set();
  translateMarkup(markup, (key) => {
    messages.add(key);
    return key;
  });
  return messages;
}
