import test from "node:test";
import assert from "node:assert/strict";
import { spawn, execFileSync } from "node:child_process";
import { once } from "node:events";
import { mkdtemp, rm } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { createInterface } from "node:readline";
import { fileURLToPath } from "node:url";

test("a beginner can check access, recovery, retries, process restart and a separate SQLite backup", async () => {
  const cwd = await mkdtemp(join(tmpdir(), "byv-room-"));
  const exe = fileURLToPath(
    new URL("../src/learning-lab/run.mjs", import.meta.url),
  );
  const jar = new Map();
  let child, base;
  async function start(database) {
    child = spawn(process.execPath, [exe, "--database", database], {
      cwd,
      env: { ...process.env, PORT: "0" },
      stdio: ["ignore", "pipe", "inherit"],
    });
    const lines = createInterface({ input: child.stdout });
    try {
      for await (const line of lines) {
        base = new URL(line.slice(5)).origin;
        return;
      }
    } finally {
      lines.close();
    }
    throw new Error("Practice server exited before announcing its port.");
  }
  async function stop() {
    if (child && child.exitCode === null && child.signalCode === null) {
      const closed = once(child, "close");
      child.kill();
      await closed;
    }
  }
  async function req(path, method = "GET", body) {
    const r = await fetch(base + "/learning-lab/" + path, {
      method,
      redirect: "manual",
      body,
      headers: {
        origin: base,
        cookie: [...jar].map(([k, v]) => k + "=" + v).join("; "),
      },
    });
    for (const cookie of r.headers.getSetCookie()) {
      const [k, v] = cookie.split(";")[0].split("=");
      jar.set(k, v);
    }
    return { status: r.status, body: await r.text() };
  }
  const post = async (p) => assert.equal((await req(p, "POST")).status, 303, p);
  try {
    await start("practice.sqlite");
    const entry=await fetch(base+"/learning-lab");
    assert.equal(entry.headers.get("referrer-policy"),"same-origin");
    assert.match(entry.headers.get("content-security-policy"), /default-src 'none'/);
    assert.doesNotMatch(entry.headers.get("content-security-policy"), /script-src/);
    const opaque=await fetch(base+"/learning-lab/start",{method:"POST",headers:{Origin:"null"}});
    assert.equal(opaque.status,403);
    await post("start");
    await post("anna/complete");
    await post("anna/complete");
    assert.match((await req("anna")).body, /1 of 1 completed/);
    assert.match((await req("bruno")).body, /0 of 1 completed/);
    assert.equal((await req("bruno?record=anna")).status, 403);
    await post("instructor/revoke");
    assert.equal((await req("anna")).status, 403);
    assert.equal((await req("bruno")).status, 200);
    await post("instructor/enroll");
    await post("anna/signout");
    assert.equal((await req("anna")).status, 401);
    await post("anna/recover");
    const code = (await req("anna/inbox")).body.match(
      /name="code" value="([a-f0-9]+)"/,
    )[1];
    assert.equal(
      (await req("anna/redeem", "POST", "code=" + code)).status,
      303,
    );
    assert.equal(
      (await req("anna/redeem", "POST", "code=" + code)).status,
      403,
    );
    await post("instructor/backup");
    await post("instructor/loss");
    assert.match((await req("anna")).body, /0 of 1 completed/);
    await post("instructor/restore");
    assert.match((await req("instructor")).body, /Target met/);
    await stop();
    await start("practice.sqlite");
    assert.match((await req("anna")).body, /1 of 1 completed/);
    execFileSync(process.execPath, [exe, "--backup", "backup.sqlite"], {
      cwd,
      env: { ...process.env, BYV_LAB_DB: "practice.sqlite" },
    });
    await post("instructor/loss");
    await stop();
    await start("backup.sqlite");
    assert.match((await req("anna")).body, /1 of 1 completed/);
  } finally {
    await stop();
    await rm(cwd, { recursive: true, force: true });
  }
});
