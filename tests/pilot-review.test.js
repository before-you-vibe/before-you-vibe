import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { matchIdea } from "../public/project-plan.js";

// Exercise the model actually shipped in the offline sheet. No browser or storage access.
const html = readFileSync(new URL("../docs/pilot-review.html", import.meta.url), "utf8");
const logic = html.match(/<script id="study">([\s\S]*?)<\/script>/)[1];
const { blank, readStudy, schedule, counts, choices, tasks } =
  runInNewContext(logic + "\n({ blank, readStudy, schedule, counts, choices, tasks })", {});

test("each fictional pilot route gets five starts and five of each task", () => {
  const people = blank().people;
  assert.equal(people.length, 10);
  const runs = people.map((_, i) => schedule(i));
  for (const pair of runs) {
    for (const [, task] of pair) assert.equal(matchIdea(tasks[task][1]), task);
    assert.equal(new Set(pair.map(x => x[0])).size, 2);
    assert.equal(new Set(pair.map(x => x[1])).size, 2);
  }
  for (const route of ["free", "pilot"]) {
    assert.equal(runs.filter(pair => pair[0][0] === route).length, 5);
    for (const task of ["stock", "expenses"]) {
      assert.equal(runs.flat().filter(([r, t]) => r === route && t === task).length, 5);
    }
  }
});

test("saved observations keep assistance, route switches and missing returns distinct", () => {
  const study = blank();
  assert.equal(counts(study).missing, 10);
  const [a, b, c] = study.people;
  a.free.result = choices.result[0];
  a.free.minutes = "12";
  a.free.aligned = "Sì";
  a.free.started = "Sì";
  a.pilot.result = choices.result[1];
  a.consent = "Sì";
  a.follow = choices.follow[0];
  b.free.result = choices.result[3];
  b.pilot.result = choices.result.at(-1);
  c.consent = "Sì";
  c.follow = choices.follow.at(-1);
  study.agents[1][2] = "No";
  const loaded = readStudy(JSON.stringify(study));
  assert.deepEqual(loaded, study);
  const stats = counts(loaded);
  assert.equal(stats.free.done, 1);
  assert.equal(stats.free.pairedDone, 1);
  assert.equal(stats.free.aligned, 1);
  assert.equal(stats.free.started, 1);
  assert.equal(stats.free.median, 12);
  assert.equal(stats.free.blocked, 1);
  assert.equal(stats.pilot.done, 0);
  assert.equal(stats.paired, 1);
  assert.equal(stats.changed, 1);
  assert.equal(stats.returned, 1);
  assert.equal(stats.missing, 9);
  assert.equal(stats.follow, 1);
});

test("only fixed fields and bounded values can be reloaded into the pilot sheet", () => {
  for (const mutate of [
    x => x.people.pop(), x => x.people[1].privateText = "extra",
    x => x.people[1].free.minutes = "-2", x => x.people[1].free.result = "invented",
    x => x.people[1].follow = choices.follow[0], x => x.agents[0].push("Sì"),
    x => x.people[1].free.result = choices.result.at(-1),
  ]) {
    const data = blank();
    mutate(data);
    assert.throws(() => readStudy(JSON.stringify(data)));
  }
});

test("route comparisons keep timed observations separate from interruptions and absent data", () => {
  const study = blank();
  const [a,b,c] = study.people;
  a.free.minutes = "3";
  a.free.result = choices.result[0];
  a.pilot.result = choices.result[3];
  b.free.minutes = "10";
  b.free.result = choices.result[2];
  b.pilot.result = choices.result[0];
  c.free.minutes = "99";
  const result = counts(study);
  assert.equal(result.free.median, 6.5);
  assert.equal(result.free.timed, 2);
  assert.equal(result.paired, 1);
  assert.equal(result.free.pairedDone, 0);
  assert.equal(result.pilot.pairedDone, 1);
});
