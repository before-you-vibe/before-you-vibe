import { previewKit, dataExpectations } from "./quick-kit.js";
import { recoveryTrial } from "./locales/version-control.js";
import { quality } from "./locales/quality.js";
import { approvedPlan } from "./project-plan.js";
import { approvedTurns } from "./interview-state.js";
import { decision, isDevicePlan, nativePlan, positiveLogin, sharedStore } from "./decisions.js";
import {
  boundaries,
  recipeFor,
  explanations,
} from "./teaching.js";
import { VERSION, visible } from "./catalog.js";
import { dataTopics } from "./storage-guides.js";
import { playbooks } from "./playbooks.js";
import { skillFiles, translatedProcedure } from "./starter.js";

import { browserOnly, stackAdvice, editorAdvice } from "./build-profile.js";
import { firstCheck, checkMarkdown, customRehearsal } from "./first-check.js";
import { dashboardModes, isDashboard, invoiceCSV } from "./dashboard.js";
import { localPath, normalizeLocale } from "./i18n.js";
import { kitMessage, kitText, localizedLesson, localHandoff } from "./kit-copy.js";
import { plannerAnswer, plannerText } from "./planner-copy.js";

export { handoff, localHandoff } from "./kit-copy.js";
const quote = (value) =>
  String(value ?? "")
    .split(/\r?\n/)
    .map((line) => "> " + line)
    .join("\n");
const value = (a, k) => a[k]?.trim() || "";
const check = (start, action, expected) => ({ start, action, expected });
function revision(snapshot) {
  let hash = 2166136261;
  for (const ch of new TextEncoder().encode(snapshot))
    hash = Math.imul(hash ^ ch, 16777619);
  return (hash >>> 0).toString(16).padStart(8, "0");
}

export function buildKit(input, locale = "en") {
  const q = quality(locale);
  const t = (message) => kitText(locale, message);
  const m = (message, values) => kitMessage(locale, message, values);
  const p = (message) => plannerText(locale, message);
  const answer = (key, text) => plannerAnswer(locale, key, text);
  const question = (key) => p(fields.find((q) => q.key === key).title);
  const fields = visible(input);
  if (input.quick && !input.interview && ["idea","workflow","success"].every(key =>
      decision(fields.find(f => f.key === key),input) === "Confirmed")) {
    const {idea, workflow, success} = input;
    const brief = approvedPlan({...input.quick, idea, workflow, success});
    const rev = revision(JSON.stringify([VERSION, brief]));
    const stamp = t("Catalog") + " " + VERSION + " · " + t("Brief revision") + " " + rev;
    return {
      ...previewKit(brief, locale, stamp, quote), revision: rev,
      confirmed: fields.filter(f => Object.hasOwn(brief.confirmed, f.key)),
      open: fields.filter(f => !Object.hasOwn(brief.confirmed, f.key)), suggested: []
    };
  }
  const turns = approvedTurns(input, fields);
  const approved = turns.map(turn => turn.proposal);
  const lastSummary = approved.findLastIndex(proposal => proposal.complete);
  const recommended = approved.slice(Math.max(0, lastSummary)).flatMap(proposal => proposal.skills);
  const supplemented = approved.map(proposal => proposal.extension?.targetSkill).filter(Boolean);
  const local = isDevicePlan(input);
  const ephemeral = browserOnly(input);
  const native = nativePlan(input);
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
  const topics = dataTopics(a);
  // Older briefs may have no storage field. Keep explicit local or hosted choices and accepted interview guidance.
  const established = native || positiveLogin(a.signin) ||
    topics.some(id => ["neon", "supabase", "firestore", "aiven"].includes(id)) ||
    recommended.some(key => ["neon", "api", "hosting"].includes(key));
  const boundaryKeys = fields.map(field => field.key).filter(key =>
    ["access", "store", "runtime"].includes(key) || (key === "storage" && (a.storage || !established)));
  const publicPage = a.access === "Public readers" && a.store === "No" && !positiveLogin(a.signin);
  const offline = local || ephemeral || native;
  const openBoundary = boundaryKeys.filter(unresolved);
  const planning = openBoundary.length > 0;
  const rows = [];
  function add(id, title, keys, skill, checks, choice) {
    const missing = keys.filter(unresolved);
    rows.push({ id, title: t(title), keys, skill, checks, choice, missing });
  }
  add(
    "01",
    "First useful outcome",
    ["idea", "audience", "workflow", "success", ...boundaryKeys],
    "workflow",
    [
      check(
        t("A fictional first-time user from the stated audience."),
        answer("workflow", a.workflow),
        answer("success", a.success),
      ),
    ],
  );
  if (!offline && !publicPage)
    add("02", "Access boundary", ["access"], planning ? null : "identity", [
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
  if (!offline && !publicPage && !planning)
    add("03", "Sign-in and recovery", ["signin"], "identity", [
      check(
        t("A new test profile with the stated identity method."),
        t("Rehearse the agreed sign-in and recovery behavior, or anonymous entry for a public task."),
        answer("signin", a.signin),
      ),
    ]);
  const timing =
    a.remove === "On the next request"
        ? t("Make a new request in the already-open session.")
        : a.remove === "At the end of the current session"
          ? t("End the existing session, sign in again, and request the record.")
          : t("Confirm revocation timing with the owner before running.");
  if (["Several client workspaces", "One shared group"].includes(a.access)) {
    const multi = a.access === "Several client workspaces";
    const keys = ["roles", "remove", ...(multi ? ["membership"] : [])];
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
    if (!local && !planning)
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
    add("12", "Failure and recovery", ["recovery", ...openBoundary], planning ? null : "recovery", [
      check(
        t("A disposable test environment with an existing record."),
        t("Interrupt a save, recover, and retry once."),
        answer("recovery", a.recovery),
      ),
    ]);
    if (a.files === "Yes")
      add("13", "Private file delivery", ["files", "access"], planning ? null : "files", [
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
    planning || native ? null : "hosting",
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
  if (planning)
    add("23", "Confirm the data boundary", openBoundary, "security", [
      check(t("A fictional input for the first task."),
        t("Trace who can use the input, where it may be processed and what may remain after closing the app."),
        t("The owner records the open access and storage choices before the implementation handles real data.")),
    ], "review");
  else if (native || publicPage)
    add("23", native ? "Local device security" : "Access boundary", ["access", "store"], "security", [
      check(t("Open a fresh preview with fictional input."), q(native ? "native" : "public"), q(native ? "nativeResult" : "publicResult")),
    ]);
  else if (ephemeral)
    add(
      "23",
      "Browser-only processing",
      ["access", "store", "runtime"],
      "security",
      [
        check(
          t("Open a fresh preview with fictional input."),
          t("Complete the first task with fictional input, inspect network requests, close the app and reopen it."),
          t("The input stays in the browser and the new session starts without the previous input or result."),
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
  const existingPostgres = topics.includes("postgres");
  if (!planning && existingPostgres && a.store === "Yes" &&
      ["One shared group", "Several client workspaces"].includes(a.access))
    add(
      "32",
      "Proposed tenant table policies",
      ["access", "existing", "remove"],
      "rls",
      [
        check(
          a.access === "One shared group" ? q("group") : t("Two fictional workspaces and a restricted runtime identity on the chosen PostgreSQL access path."),
          q("driver") + " " + timing,
          t("Only authorized records are visible. A reader cannot change them. Revocation removes only the specified access."),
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
  const rehearsal = firstCheck(lesson, { ...a, notes: input.notes }, locale);
  add("41", "Response time at expected volume", ["workflow", "device"], "performance", [
    check(
      t("A representative fictional input and a response-time target agreed for the intended device."),
      t("Run the first task at the typical and largest supported input sizes. Record size, elapsed time and outcome for both."),
      t("Both runs meet the agreed time and produce the expected result. Record any missed target with its measured value."),
    ),
  ]);
  add("42", "Release and recovery rehearsal", ["workflow", "distribution", ...boundaryKeys], planning || native ? null : "hosting", [
    planning
      ? check(t("A fictional input for the first task."),
        t("Resolve the open access and storage choices before selecting a release rehearsal."),
        t("The agreed delivery method determines where the first task will be repeated."))
      : native
      ? check(t("Open a fresh preview with fictional input."),q("native"),q("nativeResult"))
      : local || ephemeral
      ? check(
        t("The distributed build in a fresh browser profile with the fictional input."),
        t("Open the build as the user would, run the first task, close it and reopen it."),
        t("The task is repeatable and data after reopening matches the agreed storage choice."),
      )
      : check(
        t("A disposable deployment with its revision, rollback procedure and alert recipient recorded."),
        t("Rehearse an interrupted first task in staging. Inspect the operational signal, restore the agreed revision and repeat the task."),
        t("The responsible person can find the failure without private data in logs. The first task succeeds on the restored release, including access to earlier records when the app stores data."),
      ),
  ]);
  add(
    "40",
    m("{lesson} practice", { lesson: lesson ? p(lesson[0]) : t("First workflow") }),
    ["workflow", "success", ...boundaryKeys],
    "workflow",
    [check(...rehearsal)],
  );
  // A procedure is an action. The expected result must be separately observable.
  function procedure(id, skill, keys) {
    const [title, , setup, , action] = translatedProcedure(skill, playbooks[skill], locale);
    const expected = skill === "data-access" ? dataExpectations(topics,q) : q(skill);
    add(id, title, keys, skill, [check(setup, action, expected)]);
  }
  procedure("50", "architecture", ["workflow"]);
  procedure("51", "testing", ["workflow", "success"]);
  const [versionTitle] = translatedProcedure("version-control", playbooks["version-control"], locale);
  add("56", versionTitle, ["workflow"], "version-control", [
    check(...recoveryTrial[normalizeLocale(locale)], q("version-control")),
  ]);
  if (!unresolved("languages")) procedure("52", "localization", ["languages"]);
  if (!planning) {
    if (a.store === "Yes") procedure("53", "data-access", ["store", "access"]);
    if (topics.includes("neon") && a.store === "Yes" && !offline) procedure("31", "neon", ["existing"]);
    if (!offline && !publicPage) {
      if (a.runtime === "On a server" || a.storage === sharedStore ||
          ["One shared group", "Several client workspaces"].includes(a.access) ||
          (a.store === "Yes" && (a.access === "Public readers" || positiveLogin(a.signin))))
        procedure("54", "api", boundaryKeys);
      if (!unresolved("distribution")) procedure("55", "operations", ["distribution"]);
    }
  }
  const open = fields.filter((q) => unresolved(q.key));
  const lines = rows.map(
    (r) =>
      "### REQ-" +
      r.id +
      " — " +
      r.title +
      "\n\n" +
      (r.choice === "review"
        ? t("Owner review")
        : r.missing.length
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
        : t("Coverage: owner review and criteria only.")),
  );
  const context = fields
    .map(
      (q) =>
        "### " + p(q.title) + " · " + t(state(q.key)) + "\n" + ownerAnswer(q.key),
    )
    .join("\n\n");
  const snapshot = JSON.stringify([
    VERSION,
    ...(turns.length ? [turns.map(turn => [input.interview.indexOf(turn) + 1, turn.proposal])] : []),
    fields.map((q) => state(q.key)),
    fields.map((q) =>
      detail(q.key) ? [q.key, a[q.key], detail(q.key)] : [q.key, a[q.key]],
    ),
  ]);
  const rev = revision(snapshot);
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
  // Reconcile accepted interview notes with the project's current storage and access decisions.
  const storageServices = ["neon", "rls", "identity", "ownership", "records", "files", "api", "operations"];
  const fitsBoundary = key => {
    if (rows.some(row => row.skill === key)) return true;
    if (planning) return false;
    if (native && ["neon", "rls", "identity", "ownership", "api", "operations", "hosting", "indexeddb"].includes(key)) return false;
    if (publicPage && ["identity","api","ownership","operations"].includes(key)) return false;
    if (key === "indexeddb" && (a.access !== "Just the owner" || a.storage === sharedStore)) return false;
    if (key === "files" && a.files === "No") return false;
    if (key === "rls" && !existingPostgres) return false;
    if (a.stack === "Keep an existing stack") {
      if (key === "neon" && !/\bneon\b/i.test(a.existing || "")) return false;
    }
    if (a.store === "No" && ["neon", "records", "rls", "files", "indexeddb", "recovery", "data-access"].includes(key)) return false;
    return !(local || ephemeral) || !storageServices.includes(key);
  };
  const chosenSkills = [...new Set([...recommended, ...supplemented])].filter(fitsBoundary);
  Object.assign(files, skillFiles(rows, false, a, locale, chosenSkills));
  const boundaryNotice = t("Use a fictional sketch while the access or storage decision is open. Confirm the boundary in PRODUCT_SPEC.md before implementing or verifying the real workflow.");
  files["FIRST_CHECK.md"] = checkMarkdown(rehearsal, "V-40a", locale, planning ? boundaryNotice : "");
  if (isDashboard(a)) files["fixtures/invoices.csv"] = invoiceCSV;
  if (lesson) {
    const sharedDashboard = isDashboard(a) && dashboardModes.slice(1).includes(a.dashboardMode);
    files["LEARN_THIS_RECIPE.md"] = sharedDashboard || customRehearsal(lesson, a) || detail("workflow") || detail("success")
      ? ["# " + t("Learn the recipe"), p(lesson[0]), "## " + t("Try it"),
          quote(rehearsal[1]), quote(rehearsal[2]), "[FIRST_CHECK.md](FIRST_CHECK.md)", "## " + t("Storage choice"),
          planning ? boundaryNotice : stackAdvice(a, locale), "[PRODUCT_SPEC.md](PRODUCT_SPEC.md)"].join("\n\n") + "\n"
      : localizedLesson(lesson, locale);
  }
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
        (r.choice === "review" || ["21", "22", "24", "30"].includes(r.id)
          ? t("Owner review")
          : t("Manual rehearsal or equivalent automated scenario")) +
        "\n" + t("Eligibility") + ": " +
        (r.choice === "review"
          ? t("Owner review")
          : r.missing.length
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
      const number = input.interview.indexOf(turns[i]) + 1;
      const id = "AI-" + number;
      const d = proposal.decision;
      const deferred = proposal.extension?.targetSkill
        ? !fitsBoundary(proposal.extension.targetSkill)
        : proposal.skills.length > 0 && !proposal.skills.some(fitsBoundary);
      const review = t("Revisit this earlier interview item if the current access or storage boundary changes.");
      const lines = [id, ...(deferred ? [review] : []), quote(d ? d.value : proposal.explanation)];
      if (proposal.extension) {
        const base = deferred ? "reference/skills/" : "skills/";
        const folder = "project-interview-" + number;
        const path = base + folder + "/SKILL.md";
        const ext = proposal.extension;
        files[path] = "---\nname: " + folder + "\ndescription: " + JSON.stringify(ext.title) +
          "\n---\n\n# " + ext.title + "\n\n" + p("Project-only skill") + " · " + id + "\n\n" +
          (deferred ? review + "\n\n" : "") +
          quote(ext.instruction) + "\n\n## " + t("Verify") + "\n\n" + quote(proposal.check) + "\n";
        if (ext.targetSkill) {
          const target = base + ext.targetSkill + "/SKILL.md";
          files[target] += "\n\n[" + p("Project-only skill") + " · " + id + "](../" + folder + "/SKILL.md)\n";
        }
        lines.push("[" + p("Project-only skill") + "](" + path + ")");
        if (!deferred) files["START_HERE.md"] += "\n- [" + id + "](" + path + ")";
      }
      files["VERIFICATION.md"] += "\n\n### " + id + "\n\n" + (deferred ? review + "\n\n" : "") + quote(proposal.check) + "\n\n" + t("Status") + ": " + t("Not run") + "\n";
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
