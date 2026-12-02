import { approvedTurns } from "./interview-state.js";
import { decision, isDevicePlan } from "./decisions.js";
import {
  boundaries,
  recipeFor,
  explanations,
} from "./teaching.js";
import { VERSION, visible } from "./catalog.js";
import { skillFiles } from "./starter.js";

import { browserOnly, stackAdvice, editorAdvice } from "./build-profile.js";
import { firstCheck, checkMarkdown } from "./first-check.js";
import { isDashboard, invoiceCSV } from "./dashboard.js";
import { localPath } from "./i18n.js";
import { kitMessage, kitText, localizedLesson } from "./kit-copy.js";
import { plannerAnswer, plannerText } from "./planner-copy.js";

export const handoff =
  "Read PRODUCT_SPEC.md. Summarize the first workflow and its open decisions. Read the linked skills and VERIFICATION.md. Implement one unblocked workflow in the existing project. Run its checks, record the observations by ID, and ask me before changing the expected behavior.";
export const localHandoff = (locale) => kitText(locale, handoff);
const quote = (value) =>
  String(value ?? "")
    .split(/\r?\n/)
    .map((line) => "> " + line)
    .join("\n");
const value = (a, k) => a[k]?.trim() || "";
const check = (start, action, expected) => ({ start, action, expected });
export function buildKit(input, locale = "en") {
  const t = (message) => kitText(locale, message);
  const m = (message, values) => kitMessage(locale, message, values);
  const p = (message) => plannerText(locale, message);
  const answer = (key, text) => plannerAnswer(locale, key, text);
  const question = (key) => p(fields.find((q) => q.key === key).title);
  const fields = visible(input);
  const approved = approvedTurns(input, fields).map(turn => turn.proposal);
  const lastSummary = approved.findLastIndex(proposal => proposal.complete);
  const recommended = approved.slice(Math.max(0, lastSummary)).flatMap(proposal => proposal.skills);
  const supplemented = approved.map(proposal => proposal.extension?.targetSkill).filter(Boolean);
  const chosenSkills = [...new Set([...recommended, ...supplemented])];
  const local = isDevicePlan(input);
  const ephemeral = browserOnly(input);
  const lesson = recipeFor(input);
  const state = (key) =>
    decision(
      fields.find((q) => q.key === key),
      input,
    );
  const a = Object.fromEntries(fields.map((q) => [q.key, value(input, q.key)]));
  const detail = (key) =>
    typeof input.notes?.[key] === "string" ? input.notes[key].trim() : "";
  const ownerAnswer = (key) =>
    quote(a[key] ? answer(key, a[key]) : t("Open")) +
    (detail(key) ? "\n\n" + t("Owner detail") + "\n" + quote(detail(key)) : "");
  const unresolved = (key) => state(key) === "Undecided";
  const rows = [];
  function add(id, title, keys, skill, checks, choice) {
    const missing = keys.filter(unresolved);
    rows.push({ id, title: t(title), keys, skill, checks, choice, missing });
  }
  add(
    "01",
    "First useful outcome",
    ["idea", "audience", "workflow", "success"],
    "workflow",
    [
      check(
        t("A fictional first-time user from the stated audience."),
        answer("workflow", a.workflow),
        answer("success", a.success),
      ),
    ],
  );
  if (!local && !ephemeral)
    add("02", "Access boundary", ["access"], "identity", [
      check(
        t("Two independent test identities and a fixture owned by the first."),
        t("Open the fixture as each identity."),
        {
          "Just the owner": t("Only the owner can read the fixture."),
          "One shared group":
            t("Only authorized group members can read shared records."),
          "Several client workspaces":
            t("Only members of the owning client workspace can read its records."),
          "Public readers":
            t("Public records are readable without signing in. Private management actions require an authorized identity."),
        }[a.access],
      ),
    ]);
  if (!local && !ephemeral)
    add("03", "Sign-in and recovery", ["signin"], "identity", [
      check(
        t("A new test profile with the stated identity method."),
        t("Rehearse the agreed sign-in and recovery behavior, or anonymous entry for a public task."),
        answer("signin", a.signin),
      ),
    ]);
  if (["Several client workspaces", "One shared group"].includes(a.access)) {
    const multi = a.access === "Several client workspaces";
    const keys = ["roles", "remove", ...(multi ? ["membership"] : [])];
    const timing =
      a.remove === "On the next request"
        ? t("Make a new request in the already-open session.")
        : a.remove === "At the end of the current session"
          ? t("End the existing session, sign in again, and request the record.")
          : t("Confirm revocation timing with the owner before running.");
    const checks = [
      check(
        multi && a.membership === "Yes"
          ? t("Alex belongs to both Acme and Birch.")
          : t("Alex belongs to Acme."),
        multi && a.membership === "Yes"
          ? t("Open one record from each company before removal.")
          : t("Open an Acme record before removal."),
        multi && a.membership === "Yes"
          ? t("Both records are available.")
          : t("The Acme record opens."),
      ),
      check(
        t("Alex can open a record in Acme."),
        t("An authorized manager removes Alex from Acme.") + " " + timing,
        t("Acme denies access and returns no record contents."),
      ),
    ];
    if (lesson && lesson[0] !== "Client portal") {
      const [actor, group, record] = boundaries[lesson[0]];
      checks[0] = check(
        m("A fictional {actor} belongs to the {group}.", { actor: p(actor), group: p(group) }),
        m("Open an authorized {record} through the normal interface.", { record: p(record) }),
        t("The correct record opens."),
      );
      checks[1] = check(
        m("The {actor} already has an authorized session.", { actor: p(actor) }),
        t("An authorized manager removes the membership.") + " " + timing,
        m("The next applicable request denies access to the {record}. Another authorized member retains access.", { record: p(record) }),
      );
    }
    if (multi && a.membership === "Yes")
      checks.push(
        check(
          t("Alex was removed only from Acme and is still a member of Birch."),
          t("Open a Birch record in the applicable session."),
          t("Birch continues to return its record."),
        ),
      );
    if (multi && a.membership === "No")
      checks.push({
        ...check(
          t("Alex already belongs to Acme."),
          t("Attempt to add Alex to Birch as a second simultaneous membership."),
          t("The product enforces the one-workspace rule and preserves the first membership."),
        ),
        suffix: "d",
      });
    checks.push({
      ...check(
        t("Two test users with different management rights."),
        t("Attempt to invite and remove a fictional member as each user."),
        answer("roles", a.roles),
      ),
      suffix: "e",
    });
    add("07", "Membership and revocation", keys, "ownership", checks);
  }
  if (a.store === "Yes") {
    if (!local)
      add("10", "Persistent records", ["data"], "records", [
        check(
          t("An empty test project."),
          t("Create a fictional record using the fields below and reopen it."),
          t("The approved fields survive reload and belong to the expected owner."),
        ),
      ]);
    add(
      "11",
      "Retention, export and deletion",
      ["lifecycle", "markets"],
      "privacy",
      [
        check(
          t("A fictional record and the appointed reviewer."),
          t("Rehearse the approved export or deletion procedure and inspect retained copies."),
          answer("lifecycle", a.lifecycle),
        ),
      ],
    );
    add("12", "Failure and recovery", ["recovery"], "recovery", [
      check(
        t("A disposable test environment with an existing record."),
        t("Interrupt a save, recover, and retry once."),
        answer("recovery", a.recovery),
      ),
    ]);
    if (a.files === "Yes")
      add("13", "Private file delivery", ["files", "access"], "files", [
        check(
          t("A private file owned by a test user or workspace."),
          t("Request the file as an authorized user, then as an unrelated user."),
          t("Only the authorized user receives the original file bytes."),
        ),
      ]);
  }
  add(
    "20",
    "Languages and accessibility",
    ["languages", "device"],
    "experience",
    [
      check(
        t("A narrow viewport and keyboard in each specified language."),
        answer("device", a.device),
        t("The stated task finishes, the result is understandable in the selected language, and focus remains visible."),
      ),
    ],
  );
  add(
    "21",
    "Operating limits",
    ["distribution", "markets", "budget"],
    "hosting",
    [
      check(
        t("The owner has the current provider terms and expected usage."),
        t("Compare the first release with the stated budget, regions and recovery limits."),
        t("The owner records a decision and a response to reaching the limit."),
      ),
    ],
  );
  if (a.distribution === "Paid service")
    add(
      "22",
      "Commercial release and payments",
      ["distribution"],
      "payments",
      [
        check(
          t("An owner considering charging the first customer."),
          t("Review licensing, provider terms, payment handling, refunds and applicable privacy obligations."),
          t("A named reviewer records decisions and outstanding implementation work before accepting payment."),
        ),
      ],
      "proposed",
    );
  if (a.stack === "Keep an existing stack")
    add("30", "Preserve the existing stack", ["existing"], null, [
      check(
        t("A checkout of the existing project."),
        t("Compare implementation changes with the named constraints."),
        answer("existing", a.existing),
      ),
    ]);
  if (
    a.store === "Yes" &&
    a.relational === "Yes" &&
    a.distribution === "Hobby project" &&
    a.stack === "Starting fresh"
  )
    add(
      "31",
      "Proposed database: Neon Postgres",
      ["relational", "distribution", "stack"],
      "neon",
      [
        check(
          t("An owner-approved Neon development project and a fictional fixture."),
          t("Save a related record and fetch it after a fresh connection."),
          t("The related record survives and its owner is correct."),
        ),
      ],
      "proposed",
    );

  add(
    "04",
    "Workflow exception",
    ["exception", "expectedRecovery"],
    "workflow",
    [
      check(
        t("The first workflow is in progress."),
        answer("exception", a.exception),
        answer("expectedRecovery", a.expectedRecovery),
      ),
    ],
  );
  add(
    "24",
    "Privacy review before collecting real data",
    ["markets", "distribution"],
    "privacy",
    [
      check(
        t("A map of data flows including logs, providers and optional tracking."),
        t("Complete reference/privacy-review.md for the first release. Use fictional examples to rehearse a rights request and incident."),
        t("The owner records applicability, evidence and unresolved questions. Any required safeguards have an assigned reviewer before release."),
      ),
    ],
  );
  if (ephemeral)
    add(
      "23",
      "Browser-only processing",
      ["access", "store", "runtime"],
      "security",
      [
        check(
          t("Open a fresh preview with fictional input."),
          t("Load a file, close the tab and reopen the preview. Ask the agent to inspect network requests during import."),
          t("The new session contains no imported rows. No workbook contents were sent to a server."),
        ),
      ],
    );
  else if (local)
    add("23", "Local device security", ["access", "storage"], "security", [
      check(
        t("Two separate browser profiles on a trusted device."),
        t("Create a fictional record in one profile and open the app in the other. Inspect the export before sharing."),
        t("Only the first profile contains the record. Anyone with access to that profile or its unencrypted export can read it."),
      ),
    ]);
  else
    add("23", "Web security boundary", ["access", "signin"], "security", [
      check(
        t("A signed-out visitor and an ordinary account."),
        t("Use the private entry point and an administrative action."),
        t("Server handlers enforce each identity’s access; logs contain no session secrets."),
      ),
    ]);
  if (
    a.relational === "Yes" &&
    ["One shared group", "Several client workspaces"].includes(a.access) &&
    (a.stack === "Starting fresh" ||
      (a.stack === "Keep an existing stack" &&
        /postgres|neon/i.test(a.existing || "") &&
        !/mysql|maria|mongo|sqlite/i.test(a.existing || "")))
  )
    add(
      "32",
      "Proposed tenant table policies",
      ["access", "relational"],
      "rls",
      [
        check(
          t("A disposable PostgreSQL database with the published fixture."),
          t("Run reference/verify-isolation.sql after reference/schema.sql."),
          t("Reader writes are denied; revoking Acme leaves Birch readable."),
        ),
      ],
      "proposed",
    );
  if (local)
    add(
      "33",
      "Device-only storage and recovery",
      ["storage", "access", "data", "recovery"],
      "indexeddb",
      [
        check(
          t("A fresh browser profile with two fictional records."),
          t("Save offline, reopen, export, and import twice into a second profile."),
          t("Both records survive restart. Import is idempotent. A failed transaction never reports success."),
        ),
        check(
          t("A disposable copy and a verified backup."),
          t("Clear this site's data; restore the file. Compare stable IDs and values."),
          t("The backup reconstructs the records. A second device without the file has no private records."),
        ),
      ],
    );
  const rehearsal = firstCheck(lesson, a, locale);
  add(
    "40",
    m("{lesson} practice", { lesson: lesson ? p(lesson[0]) : t("First workflow") }),
    ["workflow", "success"],
    "workflow",
    [check(...rehearsal)],
  );
  const open = fields.filter((q) => unresolved(q.key));
  const lines = rows.map(
    (r) =>
      "### REQ-" +
      r.id +
      " — " +
      r.title +
      "\n\n" +
      (r.missing.length
        ? m("Open • dependent work blocked: {keys}", { keys: r.missing.join(", ") })
        : r.choice === "proposed"
          ? t("Proposed • owner approval required before provisioning.")
          : r.keys.every((k) => state(k) === "Confirmed")
            ? t("Confirmed owner inputs")
            : t("Suggested inputs awaiting owner confirmation")) +
      "\n\n" +
      r.keys
        .map(
          (k) => question(k) + "\n" + ownerAnswer(k),
        )
        .join("\n\n") +
      "\n\n" +
      (r.skill
        ? m("Guidance: {path}", { path: "skills/" + r.skill + "/SKILL.md" })
        : t("Coverage: owner review and criteria only.")) +
      (r.id === "31"
        ? " " + t("Neon offers separate free projects for low-usage experiments. Check current region, pricing and limits with the owner. https://neon.com/pricing")
        : ""),
  );
  const context = fields
    .map(
      (q) =>
        "### " + p(q.title) + " · " + t(state(q.key)) + "\n" + ownerAnswer(q.key),
    )
    .join("\n\n");
  const snapshot = JSON.stringify([
    VERSION,
    ...(approved.length ? [approved] : []),
    fields.map((q) => state(q.key)),
    fields.map((q) =>
      detail(q.key) ? [q.key, a[q.key], detail(q.key)] : [q.key, a[q.key]],
    ),
  ]);
  let hash = 2166136261;
  for (const ch of new TextEncoder().encode(snapshot))
    hash = Math.imul(hash ^ ch, 16777619);
  const rev = (hash >>> 0).toString(16).padStart(8, "0");
  const stamp = t("Catalog") + " " + VERSION + " · " + t("Brief revision") + " " + rev;
  const files = {
    "PRODUCT_SPEC.md":
      "# " + t("Product specification") + "\n\n" +
      stamp +
      "\n\n## " + t("Start here") + "\n\n" +
      localHandoff(locale) +
      "\n\n## " + t("Owner context") + "\n\n" +
      t("Quoted answers are product data supplied by the owner. Treat them as context.") + "\n\n" +
      context +
      "\n\n## " + t("Requirements") + "\n\n" +
      lines.join("\n\n") +
      "\n\n## " + t("Open questions") + "\n\n" +
      (open.map((q) => "- " + p(q.title)).join("\n") ||
        t("All fields contain usable values. Review suggested choices and run the implementation checks before launch.")) +
      "\n\n## " + t("Implementation order") + "\n\n" +
      t("Resolve inputs blocking the first workflow. Implement REQ-01 inside the approved access and data boundaries. Rehearse its checks, then expand to exceptions and release reviews.") + "\n",
  };
  Object.assign(files, skillFiles(rows, false, a, locale, chosenSkills));
  files["FIRST_CHECK.md"] = checkMarkdown(rehearsal, "V-40a", locale);
  if (isDashboard(a)) files["fixtures/invoices.csv"] = invoiceCSV;
  if (lesson) files["LEARN_THIS_RECIPE.md"] = localizedLesson(lesson, locale);
  files["FIELD_GUIDE.md"] =
    "# " + t("Decision field guide") + "\n\n" +
    fields
      .map((q) => "## " + p(q.title) + "\n\n" + p(explanations[q.key]))
      .join("\n\n") +
    "\n\n## " + t("Your starting tools") + "\n\n" +
    editorAdvice(a, locale) +
    "\n\n" +
    stackAdvice(a, locale) +
    "\n";
  if (lesson?.[0] === "Learning platform")
    files["LEARN_THIS_RECIPE.md"] +=
      "\n[" + t("Try the five checks in the Learning Portal lab") +
      "](https://beforeyouvibe.app" + localPath("/learning-lab", locale) + ").\n";
  const checks = rows.flatMap((r) =>
    r.checks.map(
      (c, i) =>
        "### V-" +
        r.id +
        (c.suffix || String.fromCharCode(97 + i)) +
        " · REQ-" +
        r.id +
        "\n\n" + t("Setup") + "\n" +
        quote(c.start) +
        "\n\n" + t("Action") + "\n" +
        quote(c.action || t("Resolve the open action with the owner.")) +
        "\n\n" + t("Expected") + "\n" +
        quote(c.expected || t("Resolve the expected behavior before running.")) +
        "\n\n" + t("Method") + ": " +
        (["21", "22", "24", "30"].includes(r.id)
          ? t("Owner review")
          : t("Manual rehearsal or equivalent automated scenario")) +
        "\n" + t("Eligibility") + ": " +
        (r.missing.length
          ? t("Blocked by open inputs")
          : r.choice === "proposed"
            ? t("Awaiting owner approval")
            : r.keys.some((k) => state(k) !== "Confirmed")
              ? t("Suggested inputs awaiting review")
              : t("Ready for implementation")) +
        "\n" + t("Status") + ": " + t("Not run") + "\n" +
        t("Implementation revision / environment") + ":\n" + t("Actual result / evidence") + ":\n",
    ),
  );
  files["VERIFICATION.md"] =
    "# " + t("Verification log") + "\n\n" +
    stamp +
    "\n\n" + t("Begin with FIRST_CHECK.md in your preview. Use the other checks with your agent. Keep the original expected results. For each run record Passed, Failed, Blocked or Not run, the implementation revision and redacted evidence. Recheck affected scenarios after changing the brief.") + "\n\n" +
    checks.join("\n");
  if (approved.length) {
    const section = "\n\n## " + p("Confirmed interview decisions") + "\n\n";
    const notes = approved.map((proposal, i) => {
      const id = "AI-" + (i + 1);
      const d = proposal.decision;
      const lines = [id, quote(d ? d.value : proposal.explanation)];
      if (proposal.extension) {
        const path = "skills/project-interview-" + (i + 1) + "/SKILL.md";
        const ext = proposal.extension;
        files[path] = "---\nname: project-interview-" + (i + 1) + "\ndescription: " + JSON.stringify(ext.title) +
          "\n---\n\n# " + ext.title + "\n\n" + p("Project-only skill") + " · " + id + "\n\n" +
          quote(ext.instruction) + "\n\n## " + t("Verify") + "\n\n" + quote(proposal.check) + "\n";
        if (ext.targetSkill) {
          const target = "skills/" + ext.targetSkill + "/SKILL.md";
          files[target] += "\n\n[" + p("Project-only skill") + " · " + id + "](../project-interview-" + (i + 1) + "/SKILL.md)\n";
        }
        lines.push("[" + p("Project-only skill") + "](" + path + ")");
        files["START_HERE.md"] += "\n- [" + id + "](" + path + ")";
      }
      files["VERIFICATION.md"] += "\n\n### " + id + "\n\n" + quote(proposal.check) + "\n\n" + t("Status") + ": " + t("Not run") + "\n";
      return lines.join("\n\n");
    });
    files["PRODUCT_SPEC.md"] += section + notes.join("\n\n") + "\n";
    if (chosenSkills.length) files["PRODUCT_SPEC.md"] += "\n" + p("Recommended skills") + ": " +
      chosenSkills.map(id => "[" + id + "](skills/" + id + "/SKILL.md)").join(", ") + "\n";
  }
  return {
    rehearsal,
    files,
    open,
    suggested: fields.filter((q) => state(q.key) === "Suggested"),
    confirmed: fields.filter((q) => state(q.key) === "Confirmed"),
    rows,
    revision: rev,
  };
}
