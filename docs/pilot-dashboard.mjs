// Fictional facilitator fixture. Run a private copy with a BYV kit's invoices.csv.
import { readFileSync } from "node:fs";
import { createServer } from "node:http";

const [csv, locale = "en"] = process.argv.slice(2);
const labels = {
  en: ["Session", "Month", "Invoices", "Total", "Save"],
  it: ["Sessione", "Mese", "Fatture", "Totale", "Salva"],
  es: ["Sesión", "Mes", "Facturas", "Total", "Guardar"],
  "pt-BR": ["Sessão", "Mês", "Faturas", "Total", "Salvar"],
  fr: ["Session", "Mois", "Factures", "Total", "Enregistrer"],
};
if (!csv || !Object.hasOwn(labels, locale)) {
  throw new Error("node pilot-dashboard.mjs <kit/fixtures/invoices.csv> [en|it|es|pt-BR|fr]");
}
const [sessionLabel, monthLabel, countLabel, totalLabel, saveLabel] = labels[locale];
const [header, ...lines] = readFileSync(csv, "utf8").trim().split(/\r?\n/);
if (header !== "invoice,contractor,date,amount_eur") throw new Error("Use the BYV invoice fixture.");
const invoices = lines.map((line) => {
  const [id, , date, amount] = line.split(",");
  if (!/^INV-\d+$/.test(id) || !/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d+$/.test(amount))
    throw new Error("Use the BYV invoice fixture.");
  return { id, month: date.slice(0, 7), amount: Number(amount) };
});
const colleagueView = invoices.map((invoice) => ({ ...invoice }));
const invoice = invoices.find((row) => row.id === "INV-102");
if (!invoice) throw new Error("INV-102 is missing.");
let origin;
const server = createServer(async (request, response) => {
  const url = new URL(request.url, origin);
  if (request.headers.host !== new URL(origin).host || !["/a", "/b"].includes(url.pathname)) {
    response.writeHead(404).end();
    return;
  }
  if (request.method === "POST") {
    if (url.pathname !== "/a" || request.headers.origin !== origin ||
        Number(request.headers["content-length"]) > 64 || request.headers["transfer-encoding"]) {
      response.writeHead(403).end();
      return;
    }
    let body = "";
    for await (const part of request) body += part;
    const amount = new URLSearchParams(body).get("amount") || "";
    if (!/^\d{1,5}$/.test(amount)) {
      response.writeHead(400).end();
      return;
    }
    invoice.amount = Number(amount);
    response.writeHead(303, { Location: "/a?month=2026-03" }).end();
    return;
  }
  if (request.method !== "GET") {
    response.writeHead(405).end();
    return;
  }
  const month = url.searchParams.get("month") === "2026-04" ? "2026-04" : "2026-03";
  const rows = (url.pathname === "/a" ? invoices : colleagueView).filter((row) => row.month === month);
  const total = rows.reduce((sum, row) => sum + row.amount, 0);
  const session = sessionLabel + " " + url.pathname.slice(1).toUpperCase();
  const edit = url.pathname === "/a" ? `<form action="/a" method="post"><label>INV-102 (EUR)
    <input name="amount" type="number" min="0" max="99999" required value="${invoice.amount}"></label>
    <button>${saveLabel}</button></form>` : "";
  response.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store",
    "Content-Security-Policy": "default-src 'none'; form-action 'self'; frame-ancestors 'none'" });
  response.end(`<!doctype html><html lang="${locale}"><meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${session}</title><main><h1>${session}</h1><nav aria-label="${monthLabel}">${monthLabel}
    <a href="?month=2026-03">2026-03</a> · <a href="?month=2026-04">2026-04</a></nav>
    <h2>${month}</h2><ul>${rows.map((row) => `<li>${row.id} · EUR ${row.amount}</li>`).join("")}</ul>
    <p>${countLabel} <strong>${rows.length}</strong> · ${totalLabel} <strong>EUR ${total}</strong></p>
    ${edit}</main></html>`);
});
server.listen(Number(process.env.PORT || 0), "127.0.0.1", () => {
  origin = "http://127.0.0.1:" + server.address().port;
  console.log("A: " + origin + "/a\nB: " + origin + "/b");
});
