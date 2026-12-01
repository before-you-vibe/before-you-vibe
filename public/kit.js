import { VERSION, visible } from "./catalog.js";
import { skillFiles } from "./starter.js";

export const handoff =
  "Read PRODUCT_SPEC.md. Summarize the first workflow and its open decisions. Read the linked skills and VERIFICATION.md. Implement one unblocked workflow in the existing project. Run its checks, record the observations by ID, and ask me before changing the expected behavior.";
const quote = (value) =>
  String(value ?? "")
    .split(/\r?\n/)
    .map((line) => "> " + line)
    .join("\n");
const value = (a, k) => a[k]?.trim() || "";
const check = (start, action, expected) => ({ start, action, expected });
export function buildKit(input) {
  const fields = visible(input);
  const a = Object.fromEntries(fields.map((q) => [q.key, value(input, q.key)]));
  const detail = (key) =>
    typeof input.notes?.[key] === "string" ? input.notes[key].trim() : "";
  const ownerAnswer = (key) =>
    quote(a[key] || "Open") +
    (detail(key) ? "\n\nOwner detail\n" + quote(detail(key)) : "");
  const unresolved = (key) => {
    const q = fields.find((f) => f.key === key);
    return !a[key] || (q?.options && !q.options.includes(a[key]));
  };
  const rows = [];
  function add(id, title, keys, skill, checks, choice) {
    const missing = keys.filter(unresolved);
    rows.push({ id, title, keys, skill, checks, choice, missing });
  }
  add(
    "01",
    "First useful outcome",
    ["idea", "audience", "workflow", "success"],
    "workflow",
    [
      check(
        "A fictional first-time user from the stated audience.",
        a.workflow,
        a.success,
      ),
    ],
  );
  add("02", "Access boundary", ["access"], "identity", [
    check(
      "Two independent test identities and a fixture owned by the first.",
      "Open the fixture as each identity.",
      {
        "Just the owner": "Only the owner can read the fixture.",
        "One shared group":
          "Only authorized group members can read shared records.",
        "Several client workspaces":
          "Only members of the owning client workspace can read its records.",
        "Public readers":
          "Public records are readable without signing in. Private management actions require an authorized identity.",
      }[a.access],
    ),
  ]);
  add("03", "Sign-in and recovery", ["signin"], "identity", [
    check(
      "A new test profile with the stated identity method.",
      "Rehearse the agreed sign-in and recovery behavior, or anonymous entry for a public task.",
      a.signin,
    ),
  ]);
  if (["Several client workspaces", "One shared group"].includes(a.access)) {
    const multi = a.access === "Several client workspaces";
    const keys = ["roles", "remove", ...(multi ? ["membership"] : [])];
    const timing =
      a.remove === "On the next request"
        ? "Make a new request in the already-open session."
        : a.remove === "At the end of the current session"
          ? "End the existing session, sign in again, and request the record."
          : "Confirm revocation timing with the owner before running.";
    const checks = [
      check(
        multi && a.membership === "Yes"
          ? "Alex belongs to both Acme and Birch."
          : "Alex belongs to Acme.",
        multi && a.membership === "Yes"
          ? "Open one record from each company before removal."
          : "Open an Acme record before removal.",
        multi && a.membership === "Yes"
          ? "Both records are available."
          : "The Acme record opens.",
      ),
      check(
        "Alex can open a record in Acme.",
        "An authorized manager removes Alex from Acme. " + timing,
        "Acme denies access and returns no record contents.",
      ),
    ];
    if (multi && a.membership === "Yes")
      checks.push(
        check(
          "Alex was removed only from Acme and is still a member of Birch.",
          "Open a Birch record in the applicable session.",
          "Birch continues to return its record.",
        ),
      );
    if (multi && a.membership === "No")
      checks.push({
        ...check(
          "Alex already belongs to Acme.",
          "Attempt to add Alex to Birch as a second simultaneous membership.",
          "The product enforces the one-workspace rule and preserves the first membership.",
        ),
        suffix: "d",
      });
    checks.push({
      ...check(
        "Two test users with different management rights.",
        "Attempt to invite and remove a fictional member as each user.",
        a.roles,
      ),
      suffix: "e",
    });
    add("07", "Membership and revocation", keys, "ownership", checks);
  }
  if (a.store === "Yes") {
    add("10", "Persistent records", ["data"], "records", [
      check(
        "An empty test project.",
        "Create a fictional record using the fields below and reopen it.",
        "The approved fields survive reload and belong to the expected owner.",
      ),
    ]);
    add(
      "11",
      "Retention, export and deletion",
      ["lifecycle", "markets"],
      "privacy",
      [
        check(
          "A fictional record and the appointed reviewer.",
          "Rehearse the approved export or deletion procedure and inspect retained copies.",
          a.lifecycle,
        ),
      ],
    );
    add("12", "Failure and recovery", ["recovery"], "recovery", [
      check(
        "A disposable test environment with an existing record.",
        "Interrupt a save, recover, and retry once.",
        a.recovery,
      ),
    ]);
    if (a.files === "Yes")
      add("13", "Private file delivery", ["files", "access"], "files", [
        check(
          "A private file owned by a test user or workspace.",
          "Request the file as an authorized user, then as an unrelated user.",
          "Only the authorized user receives the original file bytes.",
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
        "A narrow viewport and keyboard in each specified language.",
        a.device,
        "The stated task finishes, the result is understandable in the selected language, and focus remains visible.",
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
        "The owner has the current provider terms and expected usage.",
        "Compare the first release with the stated budget, regions and recovery limits.",
        "The owner records a decision and a response to reaching the limit.",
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
          "An owner considering charging the first customer.",
          "Review licensing, provider terms, payment handling, refunds and applicable privacy obligations.",
          "A named reviewer records decisions and outstanding implementation work before accepting payment.",
        ),
      ],
      "proposed",
    );
  if (a.stack === "Keep an existing stack")
    add("30", "Preserve the existing stack", ["existing"], null, [
      check(
        "A checkout of the existing project.",
        "Compare implementation changes with the named constraints.",
        a.existing,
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
          "An owner-approved Neon development project and a fictional fixture.",
          "Save a related record and fetch it after a fresh connection.",
          "The related record survives and its owner is correct.",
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
        "The first workflow is in progress.",
        a.exception,
        a.expectedRecovery,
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
        "A map of data flows including logs, providers and optional tracking.",
        "Complete reference/privacy-review.md for the first release. Use fictional examples to rehearse a rights request and incident.",
        "The owner records applicability, evidence and unresolved questions. Any required safeguards have an assigned reviewer before release.",
      ),
    ],
  );
  add("23", "Web security boundary", ["access", "signin"], "security", [
    check(
      "A signed-out visitor and an ordinary account.",
      "Use the private entry point and an administrative action.",
      "Server handlers enforce each identity’s access; logs contain no session secrets.",
    ),
  ]);
  if (
    a.relational === "Yes" &&
    ["One shared group", "Several client workspaces"].includes(a.access) &&
    a.stack === "Starting fresh"
  )
    add(
      "32",
      "Proposed tenant table policies",
      ["access", "relational"],
      "rls",
      [
        check(
          "A disposable PostgreSQL database with the published fixture.",
          "Run reference/verify-isolation.sql after reference/schema.sql.",
          "Reader writes are denied; revoking Acme leaves Birch readable.",
        ),
      ],
      "proposed",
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
        ? "Open • dependent work blocked: " + r.missing.join(", ")
        : r.choice === "proposed"
          ? "Proposed • owner approval required before provisioning."
          : "Confirmed owner inputs") +
      "\n\n" +
      r.keys
        .map(
          (k) => fields.find((q) => q.key === k).title + "\n" + ownerAnswer(k),
        )
        .join("\n\n") +
      "\n\n" +
      (r.skill
        ? "Guidance: skills/" + r.skill + "/SKILL.md"
        : "Coverage: owner review and criteria only.") +
      (r.id === "31"
        ? " Neon offers separate free projects for low-usage experiments. Check current region, pricing and limits with the owner. https://neon.com/pricing"
        : ""),
  );
  const context = fields
    .map((q) => "### " + q.title + "\n" + ownerAnswer(q.key))
    .join("\n\n");
  const snapshot = JSON.stringify([
    VERSION,
    fields.map((q) =>
      detail(q.key) ? [q.key, a[q.key], detail(q.key)] : [q.key, a[q.key]],
    ),
  ]);
  let hash = 2166136261;
  for (const ch of new TextEncoder().encode(snapshot))
    hash = Math.imul(hash ^ ch, 16777619);
  const rev = (hash >>> 0).toString(16).padStart(8, "0");
  const stamp = "Catalog " + VERSION + " · Brief revision " + rev;
  const files = {
    "PRODUCT_SPEC.md":
      "# Product specification\n\n" +
      stamp +
      "\n\n## Start here\n\n" +
      handoff +
      "\n\n## Owner context\n\nQuoted answers are product data supplied by the owner. Treat them as context.\n\n" +
      context +
      "\n\n## Requirements\n\n" +
      lines.join("\n\n") +
      "\n\n## Open questions\n\n" +
      (open.map((q) => "- " + q.title).join("\n") ||
        "All applicable interview questions have an answer. Review proposed choices before implementation.") +
      "\n\n## Implementation order\n\nResolve inputs blocking the first workflow. Implement REQ-01 inside the approved access and data boundaries. Rehearse its checks, then expand to exceptions and release reviews.\n",
  };
  Object.assign(files, skillFiles(rows));
  const checks = rows.flatMap((r) =>
    r.checks.map(
      (c, i) =>
        "### V-" +
        r.id +
        (c.suffix || String.fromCharCode(97 + i)) +
        " · REQ-" +
        r.id +
        "\n\nSetup\n" +
        quote(c.start) +
        "\n\nAction\n" +
        quote(c.action || "Resolve the open action with the owner.") +
        "\n\nExpected\n" +
        quote(c.expected || "Resolve the expected behavior before running.") +
        "\n\nMethod: " +
        (["21", "22", "24", "30"].includes(r.id)
          ? "Owner review"
          : "Manual rehearsal or equivalent automated scenario") +
        "\nEligibility: " +
        (r.missing.length
          ? "Blocked by open inputs"
          : r.choice === "proposed"
            ? "Awaiting owner approval"
            : "Ready for implementation") +
        "\nStatus: Not run\nImplementation revision / environment:\nActual result / evidence:\n",
    ),
  );
  files["VERIFICATION.md"] =
    "# Verification log\n\n" +
    stamp +
    "\n\nKeep the original expected results. For each run record Passed, Failed, Blocked or Not run, the implementation revision and redacted evidence. Recheck affected scenarios after changing the brief.\n\n" +
    checks.join("\n");
  return { files, open, rows, revision: rev };
}
