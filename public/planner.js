import { copyInterview } from "./interview-state.js";
import { changeDashboardMode, isDashboard } from "./dashboard.js";
import { decision, signature } from "./decisions.js";
import { multiple, multiGuidance } from "./multiple.js";
import { active, stages, questions } from "./catalog.js";
import { presets } from "./presets.js";
import { suggestions } from "./shelter.js";
import { plannerText } from "./planner-copy.js";

export function sequence(answers) {
  return stages.flatMap((_, room) =>
    active(answers, room).map((q) => ({ q, room })),
  );
}
const recipeKeys = {
  dashboard: ["dashboardMode", "workflow", "success"],
  portal: ["access", "remove", "files"], tracker: ["workflow", "storage", "recovery"],
  crm: ["workflow", "roles", "success"], booking: ["workflow", "exception", "expectedRecovery"],
  shop: ["workflow", "exception", "recovery"], projects: ["workflow", "roles", "exception"],
  courses: ["workflow", "access", "success"], community: ["access", "roles", "remove"],
  inventory: ["workflow", "exception", "expectedRecovery"], helpdesk: ["access", "roles", "workflow"],
};
export function recipeReviewSteps(recipe, answers) {
  const steps = sequence(answers);
  return recipeKeys[recipe].flatMap(key => steps.filter(step => step.q.key === key));
}

export const reviewKey = "review";
export function restoreCursor(saved, answers) {
  const steps = sequence(answers);
  if (
    saved?.cursor === reviewKey ||
    steps.some(({ q }) => q.key === saved?.cursor)
  )
    return saved.cursor;
  if (saved?.step === stages.length) return reviewKey;
  return steps.find((s) => s.room === saved?.step)?.q.key || steps[0].q.key;
}
function restoreConfirmations(result, source) {
  for (const q of questions.flat()) {
    if (source?.confirmed?.[q.key] === signature(result, q.key) && decision(q, result) === "Suggested") {
      (result.confirmed ??= {})[q.key] = source.confirmed[q.key];
    }
  }
  return result;
}
export function cleanAnswers(source = {}) {
  const result = {};
  for (const q of questions.flat()) {
    if (typeof source?.[q.key] === "string")
      result[q.key] = source[q.key].slice(0, 8000);
    if (
      typeof source?.notes?.[q.key] === "string" &&
      source.notes[q.key].trim()
    ) {
      (result.notes ??= {})[q.key] = source.notes[q.key].slice(0, 8000);
    }
  }
  return copyInterview(source, restoreConfirmations(result, source));
}
export function visibleAnswers(source) {
  const result = {};
  for (const { q } of sequence(source)) {
    if (
      source[q.key]?.trim() ||
      (Object.hasOwn(multiple, q.key) && source[q.key] === "")
    )
      result[q.key] = source[q.key];
    if (source.notes?.[q.key]?.trim())
      (result.notes ??= {})[q.key] = source.notes[q.key];
  }
  return copyInterview(source, restoreConfirmations(result, source));
}
export function guidance(q, answers, locale = "en") {
  if (q.key === "idea")
    return {
      mode: "single",
      choices: Object.values(presets).map((p) => p.title),
      tip: "Pick the closest starting point. You can change every decision that follows.",
    };
  const options = q.options || suggestions[q.key] || [];
  let pattern = Object.values(presets).find((p) =>
    [p.title, p.answers.idea].includes(answers.idea),
  );
  if (pattern && isDashboard(answers))
    pattern = {
      ...pattern,
      answers: {
        ...changeDashboardMode(
          pattern.answers,
          answers.dashboardMode || pattern.answers.dashboardMode,
        ),
      },
    };
  if (Object.hasOwn(multiple, q.key)) return multiGuidance(q.key, pattern);
  let first = "",
    tip = q.hint;
  if (q.key === "expectedRecovery") {
    const example = Object.values(presets).find(
      (p) => p.answers.exception === answers.exception,
    );
    if (example) {
      first = example.answers.expectedRecovery;
      tip =
        "This check follows the failure case you picked. Choose the outcome you actually want.";
    }
  }
  if (
    !first &&
    pattern &&
    ["audience", "workflow", "success", "later", "exception", "data"].includes(
      q.key,
    )
  ) {
    first = pattern.answers[q.key];
    tip =
      plannerText(locale, "Here is one starting point for a {recipe}. Choose it only if it fits your app.", {
        recipe: locale === "en" ? pattern.title.toLowerCase() : plannerText(locale, pattern.title),
      });
  }
  if (q.key === "roles" && answers.access === "Several client workspaces")
    tip =
      "A person can manage one client’s team and be a reader in another. Who grants each role?";
  if (
    q.key === "relational" &&
    answers.stack === "Starting fresh" &&
    answers.distribution === "Hobby project"
  )
    tip =
      "If the app needs relationships, the kit will suggest Neon Postgres for your new hobby project.";
  return {
    mode: "single",
    choices: [...new Set([first, ...options].filter(Boolean))],
    tip,
  };
}
