import { normalizeLocale } from "./i18n.js";
import { lessonMarkdown } from "./teaching.js";
import { plannerText } from "./planner-copy.js";
import { kitTranslations } from "./locales/kit.js";
import { builderCopy } from "./locales/builder-handoff.js";

export function kitText(locale, english) {
  return kitTranslations[english]?.[normalizeLocale(locale)] ?? english;
}

export const localHandoff = locale => builderCopy(locale).prompt;
export const handoff = localHandoff("en");

export function kitMessage(locale, english, values) {
  return kitText(locale, english).replace(/\{(\w+)\}/g, (token, key) =>
    Object.hasOwn(values, key) ? values[key] : token,
  );
}

export function localizedLesson(lesson, locale) {
  return lessonMarkdown(
    lesson.map((line) => plannerText(locale, line)),
    (heading) => kitText(locale, heading),
  );
}
