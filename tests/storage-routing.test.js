import test from "node:test";
import assert from "node:assert/strict";
import { samples } from "../public/catalog.js";
import { buildKit } from "../public/kit.js";
import { locales } from "../public/i18n.js";
import { fullStarter } from "../public/starter.js";
import { playbooks } from "../public/playbooks.js";
import { dataTopics } from "../public/storage-guides.js";

const existingProject = existing => ({
  ...samples.portal, stack: "Keep an existing stack", existing, files: "No",
});

test("data guides follow the selected engine, including compound stores and unknown engines", () => {
  for (const [stack, guides] of [
    ["Python with SQLite", ["sql", "sqlite"]],
    ["Kotlin with MongoDB", ["nosql", "mongodb"]],
    ["Dart with Cloud Firestore", ["nosql", "firestore"]],
    ["Go with DynamoDB", ["nosql"]],
    ["PHP with Aiven for MySQL", ["sql"]],
    ["Supabase and Redis", ["sql", "postgres", "supabase", "cache"]],
    ["Neon Postgres", ["sql", "postgres", "neon"]],
    ["Aiven for PostgreSQL and S3", ["sql", "postgres", "aiven", "objects"]],
    ["Rust with a custom embedded store", []],
  ]) {
    const answers = existingProject(stack);
    const topics = ["baseline", "tenancy", ...guides, "other"];
    assert.deepEqual(dataTopics(answers), topics, stack);
    const kit = buildKit(answers);
    const index = kit.files["reference/data-store.md"].split("\n---\n")[0];
    assert.deepEqual([...index.matchAll(/\(storage\/(.+?)\.md\)/g)].map(m => m[1]), topics);
    assert.equal(Boolean(kit.files["skills/rls/SKILL.md"]), guides.includes("postgres"));
    assert.equal(Boolean(kit.files["skills/neon/SKILL.md"]), guides.includes("neon"));
    for (const key of ["ownership", "data-access", "security", "testing", "architecture", "localization", "performance", "api", "operations"]) {
      const row = kit.rows.find(item => item.skill === key);
      assert.ok(row, key);
      assert.ok(kit.files["VERIFICATION.md"].includes(row.checks[0].expected), key);
    }
  }
});

test("a fresh project, an undecided brief and an ephemeral browser task imply no hosted database", () => {
  for (const a of [samples.tracker, samples.portal, {}, { ...samples.tracker, store: "No", runtime: "In this browser only" }]) {
    const {files} = buildKit(a);
    assert.doesNotMatch(files["PRODUCT_SPEC.md"], /Neon|Supabase|PostgreSQL/);
    for (const key of ["neon", "rls"]) assert.ok(!files["skills/" + key + "/SKILL.md"]);
    if (a.store !== "Yes") assert.ok(!files["skills/data-access/SKILL.md"]);
  }
});

test("every locale has one route per skill and code-free guidance, including the quick start", () => {
  for (const locale of Object.keys(locales)) {
    for (const files of [fullStarter(locale), buildKit({idea:"Agenda"}, locale).files]) {
      const skills = Object.keys(files).filter(p => p.endsWith("/SKILL.md"));
      assert.equal(skills.length, Object.keys(playbooks).length + 1);
      assert.match(files["skills/before-you-vibe/SKILL.md"], /reference\/data-store\.md/);
      for (const path of skills) {
        assert.equal(files["START_HERE.md"].split("](" + path + ")").length, 2, path);
        assert.match(files[path], /^---\nname: [a-z-]+\ndescription: ".+"\n---/);
      }
      for (const [path, body] of Object.entries(files)) {
        assert.ok(path === "LICENSE" || /\.(md|csv|xlsx)$/.test(path), path);
        assert.doesNotMatch(body, /reference\/(schema\.sql|verify-isolation\.sql|railway\.toml|read-document\.mjs)|\bundefined\b/, path);
      }
    }
  }
});

test("short briefs prioritize relevant reading without approving a database", () => {
  for (const [idea, guide] of [["Voglio usare SQLite", "sqlite"], ["Supabase o altro?", "supabase"], ["NoSQL", "nosql"]]) {
    const { files, rows } = buildKit({idea}, "it");
    assert.ok(files["reference/data-store.md"].split("\n---\n")[0].includes("storage/" + guide + ".md"));
    assert.ok(!rows.some(r => ["neon", "rls", "data-access"].includes(r.skill)));
  }
  const {files} = buildKit({...existingProject("SQLite"), idea:"Passare da Supabase a SQLite"});
  assert.doesNotMatch(files["reference/data-store.md"].split("\n---\n")[0], /storage\/supabase/);
});
