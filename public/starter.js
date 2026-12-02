import { recipeLessons, lessonMarkdown, technologyNotes } from "./teaching.js";
import { license } from "./license.js";
import { privacyReview } from "./privacy-review.js";
import { accountMarkdown } from "./accounts.js";
import { VERSION } from "./catalog.js";
import { playbooks } from "./playbooks.js";
import { recipes } from "./recipes.js";

import { scopedSkill, editorAdvice, stackAdvice } from "./build-profile.js";
import { checkMarkdown, firstCheck } from "./first-check.js";
import { invoiceCSV } from "./dashboard.js";
import { presets } from "./presets.js";

export function skillFiles(rows, full = false, answers = {}) {
  const files = {
      ...recipes,
      LICENSE: license,
      "FREE_ACCOUNTS.md": accountMarkdown(),
      "reference/privacy-review.md": privacyReview,
    },
    index = [];
  for (const [key, original] of Object.entries(playbooks)) {
    const linked = rows
      .filter((r) => r.skill === key)
      .map((r) => "REQ-" + r.id);
    const [title, when, setup, implementation, verify, ...sources] =
      linked.length ? scopedSkill(key, original, answers) : original;
    const path =
      (full || linked.length ? "skills/" : "reference/skills/") +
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
          : full
            ? "apply when relevant"
            : "optional reference"),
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
        ? "Linked requirements: " + linked.join(", ") + ".\n\n"
        : "") +
      "## Prepare\n\n" +
      setup +
      "\n\n## Implement\n\n" +
      implementation +
      "\n\n## Verify\n\n" +
      verify +
      "\n\n## Official references\n\n" +
      sources.map((s) => "- " + s).join("\n") +
      "\n";
  }
  files["START_HERE.md"] =
    "# Before You Vibe starter kit\n\nCatalog " +
    VERSION +
    " · " +
    (full ? "Complete reference edition" : "Guided edition") +
    "\n\n## Open your project\n\n" +
    editorAdvice(answers) +
    "\n\n## Build the first workflow\n\n" +
    (full
      ? "Fill in PRODUCT_SPEC.md. Write down the editor and account you will use and any stack your team maintains. Open FIRST_CHECK.md to choose a worked exercise and use the matching skills. Confirm the stack before installing tools."
      : stackAdvice(answers) +
        "\n\nRead PRODUCT_SPEC.md and its linked skills. Prepare a disposable preview for FIRST_CHECK.md and use fictional data. Record observations in VERIFICATION.md.") +
    "\n\n[Account setup and allowances](FREE_ACCOUNTS.md)\n\n## Technical library\n\n" +
    index.join("\n") +
    (full || rows.some((r) => r.skill === "rls")
      ? "\n\n## Optional PostgreSQL exercise\n\nUse only an approved disposable PostgreSQL database. Apply reference/schema.sql and then reference/verify-isolation.sql. Record the result."
      : "") +
    "\n\n## After your first verified build\n\nBuilt something with BYV? The upcoming Hall of Fame will let you share your app and one check another maker can repeat. [See the roadmap](https://github.com/before-you-vibe/before-you-vibe/blob/main/docs/ROADMAP.md). The included MIT license covers BYV materials. Check the licenses of the dependencies and content you add.\n";
  return files;
}
export function fullStarter() {
  const files = skillFiles([], true);
  for (const [id, lesson] of Object.entries(recipeLessons))
    files["lessons/" + id + ".md"] =
      lessonMarkdown(lesson) +
      "\n" +
      checkMarkdown(
        firstCheck(lesson, presets[id].answers),
        "the matching skill",
      );
  files["fixtures/invoices.csv"] = invoiceCSV;
  files["FIRST_CHECK.md"] =
    "# Choose your first check\n\nOpen the lesson for the kind of app you want to build. Each includes fictional inputs, a task to try in the preview and a visible result.\n\n" +
    Object.entries(recipeLessons)
      .map(([id, lesson]) => "- [" + lesson[0] + "](lessons/" + id + ".md)")
      .join("\n") +
    "\n";
  files["TECHNOLOGIES.md"] =
    technologyNotes
      .map(([name, text]) => "## " + name + "\n\n" + text)
      .join("\n\n") + "\n";
  files["PRODUCT_SPEC.md"] =
    "# Product worksheet\n\nThis edition supplies the complete technical library. Use these blanks for your own app, or download a filled-in preset from the website.\n\nPrimary user:\nFirst action:\nObservable result:\nData and ownership:\nFailure case:\nDeferred scope:\nExisting constraints:\n";
  files["VERIFICATION.md"] =
    "# Starter verification log\n\nRun only the scenarios for your chosen product. Record environment, revision, observed behavior and evidence under each check.\n\n" +
    Object.entries(playbooks)
      .map(
        ([key, entry]) =>
          "## " +
          entry[0] +
          "\n\nSkill: skills/" +
          key +
          "/SKILL.md\n\n" +
          entry[4] +
          "\n\nStatus: Not run\nEvidence:\n",
      )
      .join("\n");
  return files;
}
