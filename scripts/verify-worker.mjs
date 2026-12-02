import assert from "node:assert/strict";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

const base = new URL(process.argv[2] ?? "http://127.0.0.1:8787").origin;
const get = (path, init) => fetch(base + path, { signal: AbortSignal.timeout(12000), ...init });
assert.equal(await (await get("/health")).text(), "ok");
const sitemap = await (await get("/sitemap.xml")).text();
for (const [code, prefix] of [["en", ""], ["it", "/it"], ["es", "/es"], ["pt-BR", "/pt-br"], ["fr", "/fr"]]) {
  for (const path of ["/", "/bakery", "/shelter", "/accounts", "/partners", "/blog", "/blog/excel-dashboard-from-pc-to-team",
    "/blog/free-coding-stack-december-2026", "/bakery/guide?sample=dashboard&start=1", "/shelter/connect", "/learning-lab"]) {
    const page = await get(prefix + path);
    assert.equal(page.status, 200, prefix + path);
    assert.equal(page.headers.get("content-language"), code, prefix + path);
    const html = await page.text();
    assert.match(html, new RegExp('<html lang="' + code + '"'));
    assert.ok(html.includes("data-language-header"), prefix + path);
    if (path === "/shelter/connect") assert.ok(html.includes(base + "/mcp"), prefix + path);
    if (path === "/bakery") assert.ok(html.includes(base + "/assets/"), prefix + path);
  }
  assert.ok(sitemap.includes("<loc>" + base + prefix + "/</loc>"), code);
  for (const path of ["/downloads/dashboard.zip", "/learning-lab/download"]) {
    const download = await get(prefix + path);
    assert.equal(download.status, 200, prefix + path);
    assert.equal(download.headers.get("content-language"), code, prefix + path);
    assert.equal(new TextDecoder().decode((await download.bytes()).slice(0, 2)), "PK");
  }
}
assert.match((await get("/guide.js")).headers.get("content-type"), /javascript/);
assert.match(await (await get("/fr/assets/account-bakery-neon.svg")).text(), /Créez un projet/);

const jar = new Map();
const classroom = async (path, method, body) => {
  const headers = { origin: base, cookie: [...jar].map(([name, value]) => name + "=" + value).join("; ") };
  const r = await get(path, { headers, method, body, redirect: "manual" });
  for (const cookie of r.headers.getSetCookie()) {
    const first = cookie.split(";")[0];
    const equals = first.indexOf("=");
    jar.set(first.slice(0, equals), first.slice(equals + 1));
  }
  return [r.status, await r.text()];
};
assert.equal((await classroom("/learning-lab/start", "POST"))[0], 303);
assert.equal(jar.size, 4);
assert.equal((await classroom("/learning-lab/anna/complete", "POST"))[0], 303);
assert.equal((await classroom("/fr/learning-lab/anna/complete", "POST"))[0], 303);
assert.match((await classroom("/fr/learning-lab/anna"))[1], /1 sur 1 terminée/);
assert.equal((await classroom("/learning-lab/bruno?record=anna"))[0], 403);
assert.equal((await classroom("/fr/learning-lab/instructor/revoke", "POST"))[0], 303);
assert.equal((await classroom("/learning-lab/anna"))[0], 403);
assert.equal((await classroom("/learning-lab/bruno"))[0], 200);
assert.equal((await classroom("/learning-lab/instructor/enroll", "POST"))[0], 303);
assert.equal((await classroom("/learning-lab/anna/signout", "POST"))[0], 303);
assert.equal((await classroom("/learning-lab/anna/recover", "POST"))[0], 303);
const inbox = (await classroom("/learning-lab/anna/inbox"))[1];
const code = inbox.match(/name="code" value="([a-f0-9]+)"/)[1];
assert.equal((await classroom("/learning-lab/anna/redeem", "POST", "code=" + code))[0], 303);
assert.equal((await classroom("/learning-lab/anna/redeem", "POST", "code=" + code))[0], 403);
assert.equal((await classroom("/learning-lab/instructor/backup", "POST"))[0], 303);
assert.equal((await classroom("/learning-lab/instructor/loss", "POST"))[0], 303);
assert.equal((await classroom("/learning-lab/instructor/restore", "POST"))[0], 303);
assert.match((await classroom("/learning-lab/anna"))[1], /1 of 1 completed/);

const client = new Client({ name: "byv-worker-verification", version: "1.0.0" });
try {
  await client.connect(new StreamableHTTPClientTransport(new URL(base + "/mcp?lang=fr")));
  const call = async (name, args = {}) => {
    const reply = await client.callTool({ name, arguments: args });
    assert.ok(!reply.isError, JSON.stringify(reply));
    return JSON.parse(reply.content[0].text);
  };
  assert.ok((await client.listTools()).tools.some(tool => tool.name === "adaptive_interview"));
  const kits = await call("list_app_kits");
  assert.equal(kits.length, 11);
  assert.ok(kits.every(({ download }) => download.startsWith(base + "/fr/downloads/")));
  const { approval_url, receipt } = await call("request_browser_draft");
  const approval = new URL(approval_url);
  assert.equal(approval.origin, base);
  assert.equal(approval.pathname, "/fr/connect.html");
  const post = (path, json, origin = base) =>
    get(path, { method: "POST", headers: { "Content-Type": "application/json", origin }, body: JSON.stringify(json) });
  assert.equal((await call("read_shared_draft", { receipt })).state, "awaiting_user");
  const key = new URLSearchParams(approval.hash.slice(1)).get("share");
  assert.equal((await post("/api/share", { key, answers: {} }, "https://unrelated.example")).status, 403);
  assert.equal((await post("/api/share", { key, answers: { idea: "Fictional appointment calendar" }, cursor: "idea" })).status, 200);
  assert.equal((await post("/api/share", { key, answers: {} })).status, 400);
  const reads = await Promise.all([
    client.callTool({ name: "read_shared_draft", arguments: { receipt } }),
    client.callTool({ name: "read_shared_draft", arguments: { receipt } }),
  ]);
  assert.equal(reads.filter((reply) => !reply.isError).length, 1);
  const review = new URL((await call("open_plan_review", { answers: { idea: "Fictional team board" } })).review_url);
  assert.equal(review.origin, base);
  assert.equal(review.pathname, "/fr/guide");
  const reviewKey = new URLSearchParams(review.hash.slice(1)).get("review");
  assert.equal((await (await post("/api/review", { key: reviewKey })).json()).answers.idea, "Fictional team board");
} finally {
  await client.close();
}
console.log("Verified: 55 localized pages, 10 ZIP downloads, assets, sitemap, all Lab exercises, MCP handoffs and one-use receipt.");
