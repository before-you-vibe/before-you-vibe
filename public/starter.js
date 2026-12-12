import { mentor, mentorSkill, projectState, routing, workingMode } from "./locales/mentor.js";
import { dependencyGuide, dependencyLink } from "./locales/dependencies.js";
import { collaborationGuide, collaborationLink } from "./locales/collaboration.js";
import { recipeLessons } from "./teaching.js";
import { license } from "./license.js";
import { localizedPrivacyReview } from "./privacy-review.js";
import { accountMarkdown } from "./accounts.js";
import { VERSION } from "./catalog.js";
import { playbooks } from "./playbooks.js";
import { buildDecisions, buildDecisionsLink } from "./build-decisions.js";
import { storageLibrary, dataStoreLink } from "./data-store.js";
import { internationalValuesGuide, internationalValuesLink } from "./international-values.js";

import { scopedSkill, editorAdvice, stackAdvice, device } from "./build-profile.js";
import { checkMarkdown, correctionMarkdown, firstCheck } from "./first-check.js";
import { invoiceCSV } from "./dashboard.js";
import { presets } from "./presets.js";
import { kitText, localizedLesson, localHandoff } from "./kit-copy.js";
import { builderCopy } from "./locales/builder-handoff.js";
import { plannerText } from "./planner-copy.js";
import { normalizeLocale } from "./i18n.js";
import { skillCopy } from "./locales/kit-skills.js";
import { scopedSkillCopy } from "./locales/kit-scoped-skills.js";

export function translatedProcedure(key, entry, language) {
  const column = ["it", "es", "pt-BR", "fr"].indexOf(language);
  const translated = entry === playbooks[key]
    ? skillCopy[key]?.[language]
    : scopedSkillCopy[entry[0]]?.[column];
  return translated ? [...translated, ...entry.slice(5)] : entry;
}

function procedureBody(entry, t) {
  const [, , setup, implement, verify, ...sources] = entry;
  return ["## " + t("Prepare"), setup, "## " + t("Implement"), implement,
    "## " + t("Verify"), verify, "## " + t("Official references"),
    sources.map(url => "- " + url).join("\n")].join("\n\n") + "\n";
}

export function skillFiles(rows, full = false, answers = {}, locale = "en", interviewSkills = []) {
  const t = (message) => kitText(locale, message);
  const language = normalizeLocale(locale);
  const files = {
    LICENSE: license,
    "PROJECT_STATE.md": projectState(language),
    "reference/collaboration.md": collaborationGuide(language),
    "reference/dependencies.md": dependencyGuide(language),
    "FREE_ACCOUNTS.md": accountMarkdown(locale),
    ...storageLibrary(language, answers),
    "reference/international-values.md": internationalValuesGuide(language),
    "reference/privacy-review.md": localizedPrivacyReview(locale),
  };
  const [selection, ...headings] = routing[language];
  const groups = [
    ["architecture", "workflow", "version-control", "security", "testing"],
    ["experience", "performance", "localization"],
    ["identity", "ownership", "api"],
    ["records", "data-access", "rls", "neon", "indexeddb"],
    ["files", "privacy", "payments"],
    ["recovery", "hosting", "operations"],
  ];
  const paths = {};
  const mentorPath = "skills/before-you-vibe/SKILL.md";
  files[mentorPath] = mentorSkill(language, answers.quick) + "\n[START_HERE.md](../../START_HERE.md) · [PROJECT_STATE.md](../../PROJECT_STATE.md) · " + dataStoreLink(language, mentorPath) + "\n";
  const index = ["- [Before You Vibe](skills/before-you-vibe/SKILL.md)"];
  for (const [key, original] of Object.entries(playbooks)) {
    const linked = rows.filter(row => row.skill === key).map(row => "REQ-" + row.id);
    const selected = key === "version-control" || linked.length > 0 || interviewSkills.includes(key);
    const primary = !full && selected ? scopedSkill(key, original, answers) : original;
    const entry = translatedProcedure(key, primary, language);
    const [title, when] = entry;
    const directory = (full || selected ? "skills/" : "reference/skills/") + key + "/";
    const path = directory + "SKILL.md";
    const applicability = full || selected ? t("apply when relevant") : t("optional reference");
    paths[key] = "- [" + title + "](" + path + ") — " + (linked.join(", ") || applicability);

    const instructions = ["---\nname: " + key + "\ndescription: " + JSON.stringify(when) + "\n---", "# " + title];
    if (linked.length) instructions.push(t("Linked requirements") + ": " + linked.join(", ") + ".");
    if (["indexeddb", "neon", "records", "rls", "ownership", "data-access", "architecture", "files", "recovery"].includes(key)) instructions.push(dataStoreLink(language, path));
    if (key === "records" || key === "localization") instructions.push(internationalValuesLink(language, path));
    const prefix = path.startsWith("reference/") ? "../../" : "../../reference/";
    if (key === "privacy") instructions.push("[reference/privacy-review.md](" + prefix + "privacy-review.md)");
    if (key === "version-control") instructions.push(collaborationLink(language, prefix));
    if (key === "security" || key === "architecture") instructions.push(dependencyLink(language, prefix));
    if (full) {
      const alternatives = [];
      function addReference(localFile, label, alternative) {
        const translated = translatedProcedure(key, alternative, language);
        files[directory + localFile] = "# " + translated[0] + "\n\n" + translated[1] + "\n\n" + procedureBody(translated, t);
        alternatives.push("- [" + label + "](" + localFile + ")");
      }
      if (device[key]) addReference("references/browser.md", mentor[language].browser, device[key]);
      if (alternatives.length) {
        instructions.push(t("Use a linked procedure if it matches the project. Otherwise follow the steps below.") + "\n\n" + alternatives.join("\n"));
      }
    }
    instructions.push(procedureBody(entry, t));
    files[path] = instructions.join("\n\n");
  }
  for (const [i, keys] of groups.entries()) {
    index.push("\n### " + headings[i] + "\n", ...keys.map(key => paths[key]));
  }
  files["BUILD_DECISIONS.md"] = buildDecisions(files, locale);
  const copy = mentor[language];
  const { quick } = answers;
  const gettingStarted = quick
    ? [
        copy.setup,
        "> " + copy.prompt + " " + (quick.mode === "existing" ? copy.existing : copy.fresh) + " " + workingMode(language, quick),
        "[PRODUCT_SPEC.md](PRODUCT_SPEC.md) · [FIRST_CHECK.md](FIRST_CHECK.md)",
      ].join("\n\n")
    : "## " + t("Open your project") + "\n\n" +
    builderCopy(locale).steps.map((step, i) => (i + 1) + ". " + step).join("\n") +
    "\n\n> " + localHandoff(locale) + "\n\n" +
    "[" + t("I already have an app. What can I test?") + "](FIRST_CHECK.md)\n\n" +
    (full ? "" : editorAdvice(answers, locale) + "\n\n") +
    "## " + t("Build the first workflow") + "\n\n" +
    buildDecisionsLink(locale) + "\n\n" +
    (full
      ? mentor[language].hint
      : stackAdvice(answers, locale) +
        "\n\n" + t("Read PRODUCT_SPEC.md and its linked skills. Prepare a disposable preview for FIRST_CHECK.md and use fictional data. Record observations in VERIFICATION.md.")) +
    "\n\n[" + t("Account setup and allowances") + "](FREE_ACCOUNTS.md)";
  files["START_HERE.md"] =
    "# " + t("Before You Vibe starter kit") + "\n\n" + t("Catalog") + " " +
    VERSION + " · " + (full ? t("Complete reference edition") : t("Guided edition")) +
    "\n\n" + copy.sharing + "\n\n" + gettingStarted +
    "\n\n## " + copy.resume + "\n\n> " + copy.restart +
    "\n\n[" + copy.state + "](PROJECT_STATE.md)" +
    "\n\n## " + t("Technical library") + "\n\n" +
    (quick ? buildDecisionsLink(locale) + " · [VERIFICATION.md](VERIFICATION.md)\n\n" : "") +
    selection + "\n\n" + "[reference/data-store.md](reference/data-store.md)\n\n" + index.join("\n") +
    "\n";
  return files;
}
export function fullStarter(locale = "en") {
  const t = (message) => kitText(locale, message);
  const language = normalizeLocale(locale);
  const files = skillFiles([], true, {}, locale);
  for (const [id, lesson] of Object.entries(recipeLessons))
    files["lessons/" + id + ".md"] =
      localizedLesson(lesson, locale) +
      "\n" +
      checkMarkdown(
        firstCheck(lesson, presets[id].answers, locale),
        "V-40a",
        locale,
      ) + "\n[V-40a](../VERIFICATION.md#v-40a)\n";
  files["fixtures/invoices.csv"] = invoiceCSV;
  files["FIRST_CHECK.md"] =
    "# " + t("Choose your first check") + "\n\n" + t("Open the lesson for the kind of app you want to build. Each includes fictional inputs, a task to try in the preview and a visible result.") + "\n\n" +
    t("For a custom app, take the first action and observable result from PRODUCT_SPEC.md. Add one fictional input and record the rehearsal at V-40a in VERIFICATION.md.") + "\n\n" +
    Object.entries(recipeLessons)
      .map(([id, lesson]) => "- [" + plannerText(locale, lesson[0]) + "](lessons/" + id + ".md)")
      .join("\n") +
    "\n\n" + correctionMarkdown(locale);
  files["PRODUCT_SPEC.md"] =
    "# " + t("Product worksheet") + "\n\n" +
    localHandoff(locale) + "\n\n" +
    mentor[language].hint + "\n\n" +
    buildDecisionsLink(locale) + "\n\n" +
    ["Primary user", "First action", "Observable result", "Data and ownership", "Failure case", "Deferred scope", "Existing constraints"]
      .map((label) => "## " + t(label) + "\n\n> …\n").join("\n");
  files["VERIFICATION.md"] =
    "# " + t("Starter verification log") + "\n\n" + t("Run only the scenarios that apply. For an unused feature, write “Out of scope” and what would change that decision. Record the environment, revision and observed evidence for every test you actually run.") + "\n\n" +
    t("For each applicable skill, copy the expected result from the procedure you actually selected before running it.") + "\n\n" +
    "## V-40a\n\n" + t("Copy the fictional input, action and expected result from the chosen lesson or your brief before running the check.") +
    "\n\n" + [t("Setup"), t("Action"), t("Expected")].map(label => "- " + label + ":").join("\n") + "\n\n" + t("Status") + ": " + t("Not run") +
    "\n" + t("Implementation revision / environment") + ":\n" + t("Actual result / evidence") + ":\n\n" +
    Object.entries(playbooks)
      .map(
        ([key, original]) =>
          "## " +
          translatedProcedure(key, original, language)[0] +
          "\n\n[" + t("Skill") + "](skills/" + key + "/SKILL.md)\n\n" +
          t("Expected") + ":" +
          "\n\n" + t("Status") + ": " + t("Not run") + "\n" + t("Evidence") + ":\n",
      )
      .join("\n");
  return files;
}
