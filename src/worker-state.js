import { DurableObject } from "cloudflare:workers";
import { usageStore, usageHandler } from "./usage.js";
import { createTutor } from "./tutor.js";
import { createExchange } from "./exchange.js";
import { workerConnector } from "./connector.js";
import { siteHandler, siteLab } from "./site-handler.js";
import { nodeResponse } from "./worker-response.js";

function classrooms(sql) {
  sql.exec("CREATE TABLE IF NOT EXISTS classrooms (id TEXT PRIMARY KEY, expires INTEGER NOT NULL, data TEXT NOT NULL)");
  return {
    load: (id, now) => [...sql.exec("SELECT data FROM classrooms WHERE id=? AND expires>?", id, now)][0],
    write: (id, data) => sql.exec("UPDATE classrooms SET data=? WHERE id=?", data, id),
    removeExpired: (now) => sql.exec("DELETE FROM classrooms WHERE expires<=?", now),
    count: () => sql.exec("SELECT count(*) AS n FROM classrooms").one().n,
    insert: (id, expires, data) => sql.exec("INSERT INTO classrooms VALUES (?,?,?)", id, expires, data),
  };
}

function handoffs(sql) {
  sql.exec("CREATE TABLE IF NOT EXISTS handoffs (id TEXT PRIMARY KEY, share TEXT UNIQUE, expires INTEGER NOT NULL, data TEXT NOT NULL)");
  const find = (query, value) => {
    const row = [...sql.exec(query, value)][0];
    return row && JSON.parse(row.data);
  };
  return {
    read: (id) => find("SELECT data FROM handoffs WHERE id=?", id),
    findShare: (share) => find("SELECT data FROM handoffs WHERE share=?", share),
    write: (item) => sql.exec(
      "INSERT INTO handoffs VALUES (?,?,?,?) ON CONFLICT(id) DO UPDATE SET share=excluded.share, data=excluded.data",
      item.id, item.share ?? null, item.until, JSON.stringify(item),
    ),
    remove: (id) => sql.exec("DELETE FROM handoffs WHERE id=?", id),
    removeExpired: (now) => sql.exec("DELETE FROM handoffs WHERE expires<=?", now),
    count: () => sql.exec("SELECT count(*) AS n FROM handoffs").one().n,
  };
}

export class SiteState extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    const sql = ctx.storage.sql;
    this.tutor = createTutor(env, { reserve(day, cap) {
      sql.exec("CREATE TABLE IF NOT EXISTS tutor_usage (id INTEGER PRIMARY KEY, day TEXT NOT NULL, attempts INTEGER NOT NULL)");
      return [...sql.exec(
        `INSERT INTO tutor_usage VALUES (1, ?, 1)
         ON CONFLICT(id) DO UPDATE SET
           day = excluded.day,
           attempts = CASE WHEN day = excluded.day THEN attempts + 1 ELSE 1 END
         WHERE day <> excluded.day OR attempts < ?
         RETURNING attempts`,
        day, cap,
      )].length === 1;
    } });
    this.rooms = classrooms(sql);
    this.handoffs = handoffs(sql);
    this.exchange = createExchange(this.handoffs);
    this.handleLab = siteHandler({ lab: siteLab(this.rooms) });
  }

  counters() {
    return this.counts ??= usageStore((query, ...args) => [...this.ctx.storage.sql.exec(query, ...args)]);
  }

  async recordMcp(event) { this.counters().record("mcp", event); }

  async scheduleCleanup() {
    // No request can use an expired row. The alarm also removes it when idle.
    const { expiry } = this.ctx.storage.sql.exec(
      "SELECT min(expires) AS expiry FROM (SELECT expires FROM classrooms UNION ALL SELECT expires FROM handoffs)",
    ).one();
    if (expiry === null) return;
    const scheduled = await this.ctx.storage.getAlarm();
    if (scheduled === null || expiry < scheduled) await this.ctx.storage.setAlarm(expiry);
  }

  async alarm() {
    const now = Date.now();
    this.rooms.removeExpired(now);
    this.handoffs.removeExpired(now);
    await this.scheduleCleanup();
  }

  async fetch(request) {
    const path = new URL(request.url).pathname;
    if (path === "/api/usage") return nodeResponse(request, usageHandler(this.counters()));
    if (path === "/api/tutor") return nodeResponse(request, this.tutor);
    const response = path === "/mcp" || path.startsWith("/api/")
      ? await workerConnector(request, this.exchange, event => this.env.SITE_STATE.getByName("guide-counts").recordMcp(event))
      : await nodeResponse(request, this.handleLab);
    if (request.method === "POST") await this.scheduleCleanup();
    return response;
  }
}
