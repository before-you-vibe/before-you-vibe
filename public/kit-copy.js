import { normalizeLocale } from "./i18n.js";
import { lessonMarkdown } from "./teaching.js";
import { plannerText } from "./planner-copy.js";
import { kitTranslations } from "./locales/kit.js";

export function kitText(locale, english) {
  return kitTranslations[english]?.[normalizeLocale(locale)] ?? english;
}

export const handoff =
  "Read PRODUCT_SPEC.md and BUILD_DECISIONS.md. Inspect the existing project. Identify the first workflow, its access boundary and any decision blocking it. Use the linked skills to build one unblocked path with fictional data. Run FIRST_CHECK.md, record the observed result by ID in VERIFICATION.md and ask me before changing the expected behavior.";
export const localHandoff = (locale) => kitText(locale, handoff);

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
