import { recipeLessons, technologyNotes } from "./teaching.js";
import { license } from "./license.js";
import { localizedPrivacyReview } from "./privacy-review.js";
import { accountMarkdown } from "./accounts.js";
import { VERSION } from "./catalog.js";
import { playbooks } from "./playbooks.js";
import { recipes } from "./recipes.js";

import { scopedSkill, editorAdvice, stackAdvice } from "./build-profile.js";
import { checkMarkdown, firstCheck } from "./first-check.js";
import { invoiceCSV } from "./dashboard.js";
import { presets } from "./presets.js";
import { kitText, localizedLesson } from "./kit-copy.js";
import { plannerText } from "./planner-copy.js";
import { normalizeLocale } from "./i18n.js";
import { skillCopy } from "./locales/kit-skills.js";
import { scopedSkillCopy } from "./locales/kit-scoped-skills.js";

export function skillFiles(rows, full = false, answers = {}, locale = "en", interviewSkills = []) {
  const t = (message) => kitText(locale, message);
  const language = normalizeLocale(locale);
  const column = ["it", "es", "pt-BR", "fr"].indexOf(language);
  const files = {
      ...recipes,
      LICENSE: license,
      "FREE_ACCOUNTS.md": accountMarkdown(locale),
      "reference/privacy-review.md": localizedPrivacyReview(locale),
    },
    index = [];
  for (const [key, original] of Object.entries(playbooks)) {
    const linked = rows
      .filter((r) => r.skill === key)
      .map((r) => "REQ-" + r.id);
    const entry = linked.length ? scopedSkill(key, original, answers) : original;
    const reference = skillCopy[key]?.[language];
    const scoped = scopedSkillCopy[entry[0]]?.[column];
    const copy = entry === original
      ? reference
      : scoped && [scoped[0], t(entry[1]), ...scoped.slice(1)];
    const [title, when, setup, implementation, verify] = copy ?? entry;
    const sources = entry.slice(5);
    const path =
      (full || linked.length || interviewSkills.includes(key) ? "skills/" : "reference/skills/") +
      key +
      "/SKILL.md";
    index.push(
      "- [" +
        title +
        "](" +
        path +
        ") — " +
        (linked.length
          ? linked.join(", ")
          : full || interviewSkills.includes(key)
            ? t("apply when relevant")
            : t("optional reference")),
    );
    files[path] =
      "---\nname: " +
      key +
      "\ndescription: " +
      JSON.stringify(when) +
      "\n---\n\n# " +
      title +
      "\n\n" +
      when +
      "\n\n" +
      (linked.length
        ? t("Linked requirements") + ": " + linked.join(", ") + ".\n\n"
        : "") +
      "## " + t("Prepare") + "\n\n" +
      setup +
      "\n\n## " + t("Implement") + "\n\n" +
      implementation +
      "\n\n## " + t("Verify") + "\n\n" +
      verify +
      "\n\n## " + t("Official references") + "\n\n" +
      sources.map((s) => "- " + s).join("\n") +
      "\n";
  }
  files["START_HERE.md"] =
    "# " + t("Before You Vibe starter kit") + "\n\n" + t("Catalog") + " " +
    VERSION +
    " · " +
    (full ? t("Complete reference edition") : t("Guided edition")) +
    "\n\n## " + t("Open your project") + "\n\n" +
    editorAdvice(answers, locale) +
    "\n\n## " + t("Build the first workflow") + "\n\n" +
    (full
      ? t("Fill in PRODUCT_SPEC.md. Write down the editor and account you will use and any stack your team maintains. Open FIRST_CHECK.md to choose a worked exercise and use the matching skills. Confirm the stack before installing tools.")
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
        t("the matching skill"),
        locale,
      );
  files["fixtures/invoices.csv"] = invoiceCSV;
  files["FIRST_CHECK.md"] =
    "# " + t("Choose your first check") + "\n\n" + t("Open the lesson for the kind of app you want to build. Each includes fictional inputs, a task to try in the preview and a visible result.") + "\n\n" +
    Object.entries(recipeLessons)
      .map(([id, lesson]) => "- [" + plannerText(locale, lesson[0]) + "](lessons/" + id + ".md)")
      .join("\n") +
    "\n";
  files["TECHNOLOGIES.md"] =
    technologyNotes
      .map(([name, text]) => "## " + plannerText(locale, name) + "\n\n" + plannerText(locale, text))
      .join("\n\n") + "\n";
  files["PRODUCT_SPEC.md"] =
    "# " + t("Product worksheet") + "\n\n" +
    t("This edition supplies the complete technical library. Use these blanks for your own app, or download a filled-in preset from the website.") + "\n\n" +
    ["Primary user", "First action", "Observable result", "Data and ownership", "Failure case", "Deferred scope", "Existing constraints"]
      .map((label) => t(label) + ":\n").join("");
  files["VERIFICATION.md"] =
    "# " + t("Starter verification log") + "\n\n" + t("Run only the scenarios for your chosen product. Record environment, revision, observed behavior and evidence under each check.") + "\n\n" +
    Object.entries(playbooks)
      .map(
        ([key, entry]) =>
          "## " +
          (skillCopy[key]?.[language]?.[0] ?? entry[0]) +
          "\n\n" + t("Skill") + ": skills/" +
          key +
          "/SKILL.md\n\n" +
          (skillCopy[key]?.[language]?.[4] ?? entry[4]) +
          "\n\n" + t("Status") + ": " + t("Not run") + "\n" + t("Evidence") + ":\n",
      )
      .join("\n");
  return files;
}
