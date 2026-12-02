// Only these fixed counters can be stored. Reports exclude the current UTC day.
export const events = ["start", "decision", "turn", "finish", "export"];
const dayMs = 86400000;
export function usageStore(run, clock = Date.now) {
  run("CREATE TABLE IF NOT EXISTS guide_counts (day INTEGER, channel TEXT, event TEXT, n INTEGER NOT NULL, PRIMARY KEY(day,channel,event))");
  const today = () => Math.floor(clock() / dayMs);
  return {
    record(channel, event) {
      if (!["web", "mcp"].includes(channel) || !events.includes(event)) throw new Error("Unknown counter");
      run("INSERT INTO guide_counts VALUES(?,?,?,1) ON CONFLICT(day,channel,event) DO UPDATE SET n=n+1", today(), channel, event);
    },
    report() {
      const end = today();
      const date = day => new Date(day * dayMs).toISOString().slice(0,10);
      const weeks = Array.from({length:8}, (_, index) => ({
        from:date(end - 7*(index+1)), through:date(end - 7*index - 1),
        totals:Object.fromEntries(events.map(event => [event, null])),
      }));
      const rows = run(`SELECT CAST((? - day - 1) / 7 AS INTEGER) AS week, event, sum(n) AS n
        FROM guide_counts WHERE day >= ? AND day < ? GROUP BY week,event HAVING sum(n) >= 5`, end, end-56, end);
      for (const {week,event,n} of rows) weeks[week].totals[event] = n;
      return { ...weeks[0], minimum:5, weeks };

    },
  };
}

export function usageHandler(store) {
  return async (req, res) => {
    res.setHeader("Cache-Control", "no-store");
    res.setHeader("X-Content-Type-Options", "nosniff");
    if (req.url.includes("?")) return res.writeHead(400).end();
    if (req.method === "GET") return res.writeHead(200, {"Content-Type":"application/json"}).end(JSON.stringify(store.report()));
    if (req.method !== "POST") return res.writeHead(405, { Allow: "GET, POST" }).end();
    const origin = req.headers.origin;
    if (!origin || !["http://"+req.headers.host, "https://"+req.headers.host].includes(origin)) return res.writeHead(403).end();
    if (req.headers["content-type"] !== "application/json") return res.writeHead(415).end();
    if (req.headers.dnt === "1" || req.headers["sec-gpc"] === "1") return res.writeHead(204).end();
    let body = "";
    for await (const chunk of req) {
      body += chunk;
      if (body.length > 64) return res.writeHead(413).end();
    }
    try {
      const data = JSON.parse(body);
      if (Object.keys(data).length !== 1 || !events.includes(data.event)) throw new Error();
      store.record("web", data.event);
    } catch { return res.writeHead(400).end(); }
    return res.writeHead(204).end();
  };
}
