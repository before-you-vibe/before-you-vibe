import { profileText } from "./locales/build-profile.js";
import { normalizeLocale } from "./i18n.js";
import questions from "./locales/planner-questions.js";
import ui from "./locales/planner-ui.js";
import guidance from "./locales/planner-guidance.js";
import presets from "./locales/planner-presets.js";
import worlds from "./locales/planner-worlds.js";
import samples from "./locales/planner-samples.js";
import lessons from "./locales/planner-lessons.js";
import explanations from "./locales/planner-explanations.js";
import reference from "./locales/planner-reference.js";

const column = { it: 1, es: 2, "pt-BR": 3, fr: 4 };
const catalog = new Map(
  [...questions, ...ui, ...guidance, ...presets, ...worlds, ...samples, ...lessons, ...explanations, ...reference]
    .map((row) => [row[0], row]),
);

export function plannerText(locale, english, values) {
  if (!english) return english;
  if (english === "Cursor / Grok Build" || english === "Grok Build (formerly Cursor)") return profileText(locale, "grokBuild");
  const text = catalog.get(english)?.[column[normalizeLocale(locale)]] ?? english;
  return values
    ? text.replace(/\{(\w+)\}/g, (match, key) =>
        Object.hasOwn(values, key) ? values[key] : match,
      )
    : text;
}

export function plannerAnswer(locale, key, value) {
  if (!value) return value;
  const deviceSuffix = " Complete the task by keyboard on a narrow screen.";
  if (key === "device" && value.endsWith(deviceSuffix)) {
    const task = value.slice(0, -deviceSuffix.length);
    const translatedTask = plannerText(locale, task);
    if (translatedTask !== task)
      return plannerText(locale, "{task}" + deviceSuffix, { task: translatedTask });
  }
  const translated = plannerText(locale, value);
  if (translated !== value || !value.includes("\n")) return translated;
  return value.split("\n").map((line) => plannerText(locale, line)).join("\n");
}
