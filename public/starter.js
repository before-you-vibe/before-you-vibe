import { recipeLessons, technologyNotes } from "./teaching.js";
import { license } from "./license.js";
import { localizedPrivacyReview } from "./privacy-review.js";
import { accountMarkdown } from "./accounts.js";
import { VERSION } from "./catalog.js";
import { playbooks } from "./playbooks.js";
import { recipes } from "./recipes.js";
import { buildDecisions, buildDecisionsLink } from "./build-decisions.js";
import { dataStoreGuide, dataStoreLink } from "./data-store.js";
import { internationalValuesGuide, internationalValuesLink } from "./international-values.js";

import { scopedSkill, editorAdvice, stackAdvice, portable, device } from "./build-profile.js";
import { checkMarkdown, correctionMarkdown, firstCheck } from "./first-check.js";
import { invoiceCSV } from "./dashboard.js";
import { presets } from "./presets.js";
import { kitText, localizedLesson, localHandoff } from "./kit-copy.js";
import { builderCopy } from "./locales/builder-handoff.js";
import { plannerText } from "./planner-copy.js";
import { normalizeLocale } from "./i18n.js";
import { skillCopy } from "./locales/kit-skills.js";
import { scopedSkillCopy } from "./locales/kit-scoped-skills.js";

// Keys are stable archive paths. The provider label tells the agent when to open the worked example.
const providerExamples = {
  rls: ["PostgreSQL · node-postgres", "postgres-server"],
  records: ["PostgreSQL · Drizzle", "postgres-drizzle"],
  identity: ["Next.js · Better Auth", "better-auth"],
  hosting: ["Railway", "railway"],
  experience: ["Next.js · next-intl", "next-intl"],
  recovery: ["PostgreSQL · pg_dump", "postgres-backup"],
  files: ["S3", "s3"],
  payments: ["Stripe Checkout", "stripe"],
};

function translatedProcedure(key, entry, language) {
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

export function skillFiles(rows, full = false, answers = {}, locale = "en", interviewSkills = [], reviewingBoundary = false) {
  const t = (message) => kitText(locale, message);
  const language = normalizeLocale(locale);
  const files = {
    ...recipes,
    LICENSE: license,
    "FREE_ACCOUNTS.md": accountMarkdown(locale),
    "reference/data-store.md": dataStoreGuide(language),
    "reference/international-values.md": internationalValuesGuide(language),
    "reference/privacy-review.md": localizedPrivacyReview(locale),
  };
  const index = [];
  for (const [key, original] of Object.entries(playbooks)) {
    const linked = rows.filter(row => row.skill === key).map(row => "REQ-" + row.id);
    const selected = linked.length > 0 || interviewSkills.includes(key);
    const primary = full ? (portable[key] ?? original) : selected ? scopedSkill(key, original, answers, reviewingBoundary) : original;
    const entry = translatedProcedure(key, primary, language);
    const [title, when] = entry;
    const directory = (full || selected ? "skills/" : "reference/skills/") + key + "/";
    const path = directory + "SKILL.md";
    const applicability = full || selected ? t("apply when relevant") : t("optional reference");
    index.push("- [" + title + "](" + path + ") — " + (linked.join(", ") || applicability));

    const instructions = ["---\nname: " + key + "\ndescription: " + JSON.stringify(when) + "\n---", "# " + title, when];
    if (linked.length) instructions.push(t("Linked requirements") + ": " + linked.join(", ") + ".");
    if (["indexeddb", "neon", "records", "rls"].includes(key)) instructions.push(dataStoreLink(language, path));
    if (key === "records" || key === "experience") instructions.push(internationalValuesLink(language, path));
    if (key === "experience") instructions.push(t("For a web interface, open the menu at 320 and 390 CSS pixels. Check both edges and activate the first and last links. With the menu closed, tap the visible download or primary action and inspect the file or destination it opens. Use the keyboard to open and dismiss the menu, then check where focus returns. In the accessibility tree read the name and destination of any link whose text disappears on mobile. Record each observed result and mark any untested device or screen reader as not run.") + "\n\n[W3C · Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) · [W3C · Name, Role, Value](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)");
    if (key === "privacy") {
      const prefix = path.startsWith("reference/") ? "../../" : "../../reference/";
      instructions.push("[reference/privacy-review.md](" + prefix + "privacy-review.md)");
    }
    if (full) {
      const alternatives = [];
      function addReference(localFile, label, alternative) {
        const translated = translatedProcedure(key, alternative, language);
        files[directory + localFile] = "# " + translated[0] + "\n\n" + translated[1] + "\n\n" + procedureBody(translated, t);
        alternatives.push("- [" + label + "](" + localFile + ")");
      }
      if (device[key]) addReference("references/browser.md", t("When the task runs entirely on the device"), device[key]);
      if (providerExamples[key]) {
        const [label, slug] = providerExamples[key];
        addReference("references/" + slug + ".md", label, original);
      }
      if (alternatives.length) {
        instructions.push(t("Use a linked procedure if it matches the project. Otherwise follow the steps below.") + "\n\n" + alternatives.join("\n"));
      }
    }
    instructions.push(procedureBody(entry, t));
    files[path] = instructions.join("\n\n");
  }
  files["BUILD_DECISIONS.md"] = buildDecisions(files, locale);
  files["START_HERE.md"] =
    "# " + t("Before You Vibe starter kit") + "\n\n" + t("Catalog") + " " +
    VERSION +
    " · " +
    (full ? t("Complete reference edition") : t("Guided edition")) +
    "\n\n## " + t("Open your project") + "\n\n" +
    builderCopy(locale).steps.map((step, i) => (i + 1) + ". " + step).join("\n") +
    "\n\n> " + localHandoff(locale) + "\n\n" +
    "[" + t("I already have an app. What can I test?") + "](FIRST_CHECK.md)\n\n" +
    (full ? "" : editorAdvice(answers, locale) + "\n\n") +
    "## " + t("Build the first workflow") + "\n\n" +
    buildDecisionsLink(locale) + "\n\n" +
    (full
      ? t("Fill in PRODUCT_SPEC.md with the first action and its visible result. Give that file to your agent. Use FIRST_CHECK.md to pick a rehearsal and open the skills needed for that task. Review the legal worksheet before enabling a feature with real users.")
      : stackAdvice(answers, locale) +
        "\n\n" + t("Read PRODUCT_SPEC.md and its linked skills. Prepare a disposable preview for FIRST_CHECK.md and use fictional data. Record observations in VERIFICATION.md.")) +
    "\n\n[" + t("Account setup and allowances") + "](FREE_ACCOUNTS.md)\n\n## " + t("Technical library") + "\n\n" +
    index.join("\n") +
    (full || rows.some((r) => r.skill === "rls")
      ? "\n\n## " + t("Optional PostgreSQL exercise") + "\n\n" + t("Use only an approved disposable PostgreSQL database. Apply reference/schema.sql and then reference/verify-isolation.sql. Record the result.")
      : "") +
    "\n\n## " + t("After your first verified build") + "\n\n" + t("Built something with BYV? The upcoming Hall of Fame will let you share your app and one check another maker can repeat. [See the roadmap](https://github.com/before-you-vibe/before-you-vibe/blob/main/docs/ROADMAP.md). The included MIT license covers BYV materials. Check the licenses of the dependencies and content you add.") + "\n";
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
  files["TECHNOLOGIES.md"] =
    technologyNotes
      .map(([name, text]) => "## " + plannerText(locale, name) + "\n\n" + plannerText(locale, text))
      .join("\n\n") + "\n";
  files["PRODUCT_SPEC.md"] =
    "# " + t("Product worksheet") + "\n\n" +
    localHandoff(locale) + "\n\n" +
    t("This edition supplies the complete technical library. Use these blanks for your own app, or download a filled-in preset from the website.") + "\n\n" +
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
          translatedProcedure(key, portable[key] ?? original, language)[0] +
          "\n\n[" + t("Skill") + "](skills/" + key + "/SKILL.md)\n\n" +
          t("Expected") + ":" +
          "\n\n" + t("Status") + ": " + t("Not run") + "\n" + t("Evidence") + ":\n",
      )
      .join("\n");
  return files;
}
