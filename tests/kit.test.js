import test from "node:test";
import assert from "node:assert/strict";
import { samples, visible } from "../public/catalog.js";
import { buildKit } from "../public/kit.js";
import { presets } from "../public/presets.js";
import { changeDashboardMode, dashboardModes } from "../public/dashboard.js";
import { acceptTurn, addTurn } from "../public/interview.js";
import { zip } from "../public/zip.js";
import { mkdtemp, writeFile, rm, readFile, readdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { execFileSync } from "node:child_process";

test("portal revokes Acme while keeping Birch; changing membership changes the expected result", () => {
  const kit = buildKit(samples.portal);
  assert.equal(kit.open.length, 0);
  assert.match(kit.files["VERIFICATION.md"], /Birch continues/);
  const single = buildKit({ ...samples.portal, membership: "No" });
  assert.match(single.files["VERIFICATION.md"], /one-workspace rule/);
  assert.doesNotMatch(single.files["VERIFICATION.md"], /Birch continues/);
  assert.notEqual(single.revision, kit.revision);
});
test("personal, existing-stack, public and static branches exclude irrelevant inputs", () => {
  const tracker = buildKit({
    ...samples.tracker,
    roles: "STALE PRIVATE VALUE",
  });
  assert.ok(tracker.files["reference/skills/neon/SKILL.md"]);
  assert.ok(!tracker.files["skills/neon/SKILL.md"]);
  assert.ok(!tracker.files["skills/ownership/SKILL.md"]);
  assert.doesNotMatch(JSON.stringify(tracker), /STALE PRIVATE VALUE/);
  assert.ok(
    !buildKit({
      ...samples.tracker,
      stack: "Keep an existing stack",
      existing: "Existing Postgres",
    }).files["skills/neon/SKILL.md"],
  );
  assert.ok(
    !buildKit({ ...samples.tracker, store: "No" }).files[
      "skills/records/SKILL.md"
    ],
  );
  assert.match(
    buildKit({ ...samples.tracker, distribution: "Paid service" }).files[
      "PRODUCT_SPEC.md"
    ],
    /skills\/payments\/SKILL.md/,
  );
});
test("draft is deterministic, keeps inputs open and traces every requirement to an unrun check", () => {
  for (const answers of [{}, ...Object.values(samples)]) {
    const kit = buildKit(answers);
    assert.deepEqual(kit, buildKit(answers));
    for (const row of kit.rows) {
      assert.ok(
        kit.files["VERIFICATION.md"].includes("· REQ-" + row.id + "\n"),
      );
      if (row.skill) assert.ok(kit.files["skills/" + row.skill + "/SKILL.md"]);
    }
    assert.equal(
      kit.files["VERIFICATION.md"].match(/Status: Not run/g).length,
      kit.rows.reduce((n, r) => n + r.checks.length, 0),
    );
  }
  assert.equal(buildKit({}).open.length, visible({}).length);
});
test("ZIP extracts in a standard reader and equals preview, including Unicode and multiple lines", async () => {
  const { files } = buildKit({
    ...samples.portal,
    idea: "Caffè 🛰️\nA new line",
  });
  const dir = await mkdtemp(join(tmpdir(), "byv-zip-"));
  try {
    const path = join(dir, "kit.zip");
    await writeFile(path, Buffer.from(await zip(files).arrayBuffer()));
    execFileSync("unzip", ["-q", path, "-d", dir]);
    for (const [name, body] of Object.entries(files))
      assert.equal(await readFile(join(dir, name), "utf8"), body);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
test("published fictional examples match live exports", async () => {
  for (const [name, example] of Object.entries(samples)) {
    const files = buildKit(example).files;
    for (const [path, body] of Object.entries(files))
      assert.equal(
        await readFile(
          new URL("../examples/" + name + "/" + path, import.meta.url),
          "utf8",
        ),
        body,
      );
    const skills = await readdir(
      new URL("../examples/" + name + "/skills/", import.meta.url),
    );
    assert.equal(
      skills.length,
      Object.keys(files).filter((path) => path.startsWith("skills/")).length,
    );
  }
});

test("an explicit confirmation never treats uncertainty in a supported language as settled", () => {
  for (const idea of ["I don’t know yet", "Non lo so.", "No lo sé", "Ainda não sei", "Je ne sais pas encore"]) {
    const kit = buildKit({ idea, confirmed: { idea: JSON.stringify([idea, ""]) } });
    assert.ok(kit.open.some((q) => q.key === "idea"));
    assert.ok(!kit.confirmed.some((q) => q.key === "idea"));
  }
});

test("the first rehearsal follows an edited result or ownership boundary", () => {
  const success = "The chosen company appears on a printable receipt.";
  for (const locale of ["en", "it", "es", "pt-BR", "fr"]) {
    const edited = buildKit({ ...samples.portal, success }, locale);
    assert.equal(edited.rehearsal[2], success);
    assert.ok(edited.files["FIRST_CHECK.md"].includes(success));
    const exclusive = buildKit({ ...samples.portal, membership: "No" }, locale);
    assert.doesNotMatch(exclusive.rehearsal.join(" "), /Birch/);
    assert.ok(exclusive.files["VERIFICATION.md"].includes("V-07d"));
  }
});

test("Supabase tenant policies use the existing data path and other database engines keep their own migrations", () => {
  const answers = { ...samples.portal, stack: "Keep an existing stack" };
  const supabase = buildKit({ ...answers, existing: "Supabase Auth and Data API" });
  assert.match(supabase.files["skills/rls/SKILL.md"], /Supabase Data API/);
  assert.match(supabase.rows.find(row => row.id === "32").checks[0].action, /actual driver or Data API/);
  const mysql = buildKit({ ...answers, existing: "Laravel and MySQL" });
  assert.ok(mysql.files["reference/skills/rls/SKILL.md"]);
  assert.ok(!mysql.rows.some(row => row.id === "32"));
  assert.ok(mysql.files["skills/ownership/SKILL.md"]);
});

test("an open data boundary leaves hosted procedures in the library until the route is decided", () => {
  const input = { ...presets.dashboard.answers, runtime: "Not sure", markets: "Not sure" };
  for (const lang of ["en", "it", "es", "pt-BR", "fr"]) {
    const draft = buildKit(input, lang);
    for (const id of ["01", "23", "40", "42"])
      assert.ok(draft.rows.find(row => row.id === id).missing.includes("runtime"));
    for (const skill of ["identity", "hosting", "neon"]) {
      assert.ok(draft.files["reference/skills/" + skill + "/SKILL.md"]);
      assert.ok(!draft.files["skills/" + skill + "/SKILL.md"]);
    }
    const local = buildKit({ ...input, runtime: "In this browser only" }, lang);
    assert.deepEqual(local.rows.find(row => row.id === "40").missing, []);
    assert.ok(local.rows.find(row => row.id === "24").missing.includes("markets"));
    assert.notEqual(draft.files["skills/security/SKILL.md"], local.files["skills/security/SKILL.md"]);
    const server = buildKit({ ...input, runtime: "On a server" }, lang);
    assert.ok(server.files["skills/identity/SKILL.md"]);
    assert.ok(server.files["skills/hosting/SKILL.md"]);
  }
});

test("a customized lesson uses the same workflow as the first check", () => {
  for (const lang of ["en", "it", "es", "pt-BR", "fr"]) {
    const a = { ...samples.portal, files: "No", membership: "No", stack: "Keep an existing stack", existing: "Rails, SQLite" };
    const kit = buildKit(a, lang);
    const lesson = kit.files["LEARN_THIS_RECIPE.md"];
    assert.ok(lesson.includes("[FIRST_CHECK.md](FIRST_CHECK.md)"));
    assert.ok(lesson.includes(a.existing));
    assert.doesNotMatch(lesson + kit.files["FIRST_CHECK.md"], /Birch/);
  }
});

test("the chosen dashboard exercise and the owner's additions reach every working document", () => {
  for (const locale of ["en", "it", "es", "pt-BR", "fr"]) {
    for (const mode of dashboardModes.slice(1)) {
      const answers = changeDashboardMode(presets.dashboard.answers, mode);
      const before = buildKit(answers, locale);
      assert.ok(before.files["LEARN_THIS_RECIPE.md"].includes(before.rehearsal[1]));
      assert.ok(before.files["LEARN_THIS_RECIPE.md"].includes(before.rehearsal[2]));
      answers.notes = {workflow: "Use test desk A.", success: "Compare both amounts before closing."};
      const kit = buildKit(answers, locale);
      for (const [index, note] of [[1, answers.notes.workflow], [2, answers.notes.success]]) {
        assert.ok(kit.rehearsal[index].includes(note));
        for (const name of ["FIRST_CHECK.md", "LEARN_THIS_RECIPE.md", "VERIFICATION.md", "PRODUCT_SPEC.md"])
          assert.ok(kit.files[name].includes(note), locale + " " + name);
      }
    }
  }
});

test("a previous hosted interview procedure stays available as a reference after switching to browser memory", () => {
  const a = { ...presets.dashboard.answers, store: "Yes", relational: "Yes" };
  const proposal = { explanation: "Use a Neon development project for a server prototype.",
    decision: {key: "project", value: "Test the online path with Neon."}, skills: ["neon"], complete: true, nextQuestion: "",
    check: "Read the saved record from Neon.", extension: { title: "Hosted prototype", instruction: "Use the approved development database.", targetSkill: "neon" } };
  const answers = acceptTurn(addTurn(a, "Where will it run?", "Test the server version.", proposal));
  const online = buildKit(answers);
  assert.ok(online.files["skills/neon/SKILL.md"]);
  for (const lang of ["en", "it", "es", "pt-BR", "fr"]) {
    const offline = buildKit({ ...answers, store: "No", runtime: "In this browser only" }, lang);
    assert.ok(offline.files["reference/skills/neon/SKILL.md"].includes("../project-interview-1/SKILL.md"));
    assert.ok(offline.files["reference/skills/project-interview-1/SKILL.md"].includes(proposal.extension.instruction));
    assert.ok(!offline.files["skills/neon/SKILL.md"]);
    assert.ok(!offline.files["skills/project-interview-1/SKILL.md"]);
    assert.ok(offline.files["PRODUCT_SPEC.md"].includes(proposal.decision.value));
    assert.ok(!offline.files["START_HERE.md"].includes("project-interview-1"));
    const existing = buildKit({ ...answers, stack: "Keep an existing stack", existing: "SQLite on the existing server" }, lang);
    assert.ok(existing.files["reference/skills/project-interview-1/SKILL.md"]);
    assert.ok(!existing.files["skills/neon/SKILL.md"]);
    const retained = buildKit({ ...answers, stack: "Keep an existing stack", existing: "Neon Postgres" }, lang);
    assert.ok(retained.files["skills/project-interview-1/SKILL.md"]);
  }
});
