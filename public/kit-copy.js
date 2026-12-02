import { normalizeLocale } from "./i18n.js";
import { lessonMarkdown } from "./teaching.js";
import { plannerText } from "./planner-copy.js";
import { kitTranslations } from "./locales/kit.js";

export function kitText(locale, english) {
  return kitTranslations[english]?.[normalizeLocale(locale)] ?? english;
}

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
