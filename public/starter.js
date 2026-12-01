import { recipeLessons, lessonMarkdown, technologyNotes } from "./teaching.js";
import { license } from "./license.js";
import { privacyReview } from "./privacy-review.js";
import { accountMarkdown } from "./accounts.js";
import { VERSION } from "./catalog.js";
import { playbooks } from "./playbooks.js";
import { recipes } from "./recipes.js";

export function skillFiles(rows, full = false) {
  const files = {
      ...recipes,
      LICENSE: license,
      "FREE_ACCOUNTS.md": accountMarkdown(),
      "reference/privacy-review.md": privacyReview,
    },
    index = [];
  for (const [
    key,
    [title, when, setup, implementation, verify, ...sources],
  ] of Object.entries(playbooks)) {
    const linked = rows
      .filter((r) => r.skill === key)
      .map((r) => "REQ-" + r.id);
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
    "\n\n## First time setting up accounts?\n\nRead [Free account setup](FREE_ACCOUNTS.md) for account creation, included usage and billing boundaries.\n\n## Give this to your agent\n\nOpen the extracted folder in your coding agent. Ask the agent to follow this instruction:\n\n> Read START_HERE.md, PRODUCT_SPEC.md and VERIFICATION.md. Identify the first user action and the affected tables. Use the relevant skills for that action. Summarize the stack and unresolved choices before implementation. Build one slice and record the observed results.\n\n## Reference stack\n\nFor a fresh small web app, consider Next.js with TypeScript, Neon Postgres, Drizzle migrations, Better Auth, next-intl and Railway. Keep an existing stack when specified. A personal app can skip workspace management. Use Stripe Checkout only when taking payments.\n\n## Technical library\n\n" +
    index.join("\n") +
    "\n\n## Optional shared PostgreSQL exercise\n\nUse a fresh disposable PostgreSQL database. Read the rls skill, run reference/schema.sql and then reference/verify-isolation.sql with psql and ON_ERROR_STOP. Adapt reference/read-document.mjs at the trusted server boundary. Check the deployed readiness path in Railway settings. reference/railway.toml documents the legacy mapping. Resolve all paths from the extracted kit root.\n\n## After your first verified build\n\nBuilt something with BYV? The upcoming Hall of Fame will let you share your app and one check another maker can repeat. [See the roadmap](https://github.com/before-you-vibe/before-you-vibe/blob/main/docs/ROADMAP.md). The included MIT license covers BYV materials. Check the licenses of the dependencies and content you add.\n";
  return files;
}
export function fullStarter() {
  const files = skillFiles([], true);
  for (const [id, lesson] of Object.entries(recipeLessons))
    files["lessons/" + id + ".md"] = lessonMarkdown(lesson);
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
