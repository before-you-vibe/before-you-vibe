// A practice classroom with pre-issued fictional sessions. Each browser gets a separate room.
import { DatabaseSync } from "node:sqlite";
import { randomBytes, timingSafeEqual } from "node:crypto";
import { tmpdir } from "node:os";
import { join } from "node:path";
const root = "/learning-lab";
const token = () => randomBytes(24).toString("hex");
const same = (a, b) =>
  typeof a === "string" &&
  typeof b === "string" &&
  a.length === 48 &&
  /^[a-f0-9]{48}$/.test(a) &&
  /^[a-f0-9]{48}$/.test(b) &&
  timingSafeEqual(Buffer.from(a), Buffer.from(b));
const people = { anna: "Anna", bruno: "Bruno", instructor: "Instructor" };
const ttl = 24 * 60 * 60 * 1000;
const cookieName = (id) => "byv-lab-" + id;
const form = (label, action, hidden = "") =>
  `<form method="post" action="${root}/${action}">${hidden}<button>${label}</button></form>`;
const instructions = `<section><h2>Five checks to try</h2>
<ol><li><b>Persistence.</b> Open Anna’s desk, complete the lesson twice, then reload. Expect 1 of 1 completed. For a real process restart, follow the local drill in the download.</li>
<li><b>Isolation.</b> Open Bruno’s desk. Expect 0 of 1. Use “Read Anna’s progress as Bruno”. Expect access denied.</li>
<li><b>Revocation.</b> Leave Anna’s desk open. In another tab open the instructor desk and revoke Anna. Reload Anna’s tab. Expect access denied, while Bruno still has access. Re-enroll Anna to continue.</li>
<li><b>Account recovery.</b> On Anna’s desk sign out the fictional session. Request a recovery message, then open the practice inbox and redeem it. Anna can read her progress again. Reuse the message and observe rejection. This lab simulates delivery to a test mailbox.</li>
<li><b>Recovery time.</b> Complete Anna’s lesson. As instructor, take a checkpoint, start the loss drill, then restore. Aim for 60 seconds. Compare the measured time and both learners’ values with the checkpoint. Enrollment and sign-in changes remain in force.</li></ol></section>`;
const messages = {
  saved: "Lesson complete. Repeating this action counts once.",
  revoked: "Anna’s enrollment was revoked.",
  enrolled: "Anna is enrolled.",
  captured: "Checkpoint saved for both learners.",
  lost: "Practice loss started. Learner progress was cleared.",
  restore: "Checkpoint restored.",
  signedout: "Anna’s previous session is signed out.",
  sent: "A fresh recovery message is waiting in the practice inbox.",
  recovered: "A new Anna session is active.",
};
function frame(heading, body) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${heading} · BYV Learning Lab</title><link rel="stylesheet" href="${root}/lab.css"></head>
  <body><header><a href="${root}">BYV Learning Lab</a><a href="${root}/download">Download local lab</a></header><main><h1>${heading}</h1>${body}</main></body></html>`;
}
export function learningLab({
  database = process.env.BYV_LAB_DB || join(tmpdir(), "byv-learning-v1.sqlite"),
  asset,
} = {}) {
  const db = new DatabaseSync(database);
  db.exec(
    "PRAGMA journal_mode=WAL; CREATE TABLE IF NOT EXISTS classrooms (id TEXT PRIMARY KEY, expires INTEGER NOT NULL, data TEXT NOT NULL)",
  );
  const load = db.prepare(
    "SELECT data FROM classrooms WHERE id=? AND expires>?",
  );
  const write = db.prepare("UPDATE classrooms SET data=? WHERE id=?");
  const send = (res, n, h, b) => {
    res.writeHead(n, { "Content-Type": "text/html; charset=utf-8" });
    res.end(frame(h, b));
  };
  const deny = (res, reason) =>
    send(
      res,
      403,
      "Access denied",
      `<p>${reason}</p><a href="${root}">Return to the classroom</a>`,
    );
  return async function handle(req, res, url) {
    res.setHeader("Cache-Control", "no-store");
    res.setHeader("Referrer-Policy", "same-origin");
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader(
      "Content-Security-Policy",
      "default-src 'none'; style-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
    );
    const route = url.pathname.slice(root.length).replace(/^\//, "");
    if (req.method === "GET" && ["lab.css", "download"].includes(route))
      return asset(route, res);
    if (!["GET", "POST"].includes(req.method)) {
      res.writeHead(405, { Allow: "GET, POST" }).end();
      return;
    }
    const cookies = Object.fromEntries(
      (req.headers.cookie || "").split(/;\s*/).map((s) => {
        const i = s.indexOf("=");
        return [s.slice(0, i), s.slice(i + 1)];
      }),
    );
    const secure =
      req.socket.encrypted || req.headers["x-forwarded-proto"] === "https";
    const cookie = (name, value) =>
      cookieName(name) +
      "=" +
      value +
      "; Path=" +
      root +
      "; HttpOnly; SameSite=Strict; Max-Age=86400" +
      (secure ? "; Secure" : "");
    const id = cookies[cookieName("room")] || "";
    const row = load.get(id, Date.now());
    const room = row ? JSON.parse(row.data) : null;
    const redirect = (dest, msg) =>
      res
        .writeHead(303, {
          Location:
            root + (dest ? "/" + dest : "") + (msg ? "?result=" + msg : ""),
        })
        .end();
    if (req.method === "POST") {
      const origin = req.headers.origin;
      if (
        origin !== (secure ? "https://" : "http://") + req.headers.host ||
        req.headers["sec-fetch-site"] === "cross-site"
      )
        return deny(res, "Use a form in your own classroom.");
      if (route === "start") {
        if (room) return redirect("");
        db.prepare("DELETE FROM classrooms WHERE expires<=?").run(Date.now());
        if (db.prepare("SELECT count(*) AS n FROM classrooms").get().n >= 5000)
          return send(res, 503, "Classrooms are full", "Try again later.");
        const newId = token(),
          sessions = { anna: token(), bruno: token(), instructor: token() };
        const initial = {
          sessions,
          enrolled: true,
          progress: { anna: false, bruno: false },
          checkpoint: null,
          recovery: null,
          lossAt: null,
          elapsed: null,
        };
        db.prepare("INSERT INTO classrooms VALUES (?,?,?)").run(
          newId,
          Date.now() + ttl,
          JSON.stringify(initial),
        );
        res.setHeader("Set-Cookie", [
          cookie("room", newId),
          ...Object.entries(sessions).map(([k, v]) => cookie(k, v)),
        ]);
        return redirect("");
      }
    }
    if (!room)
      return route && route !== "start"
        ? send(
            res,
            401,
            "Classroom unavailable",
            `<p>Your room is missing or expired.</p><a href="${root}">Start a new classroom</a>`,
          )
        : send(
            res,
            200,
            "Learning Portal demo",
            `<p>Practice a one-lesson course with Anna, Bruno and their instructor. Your browser controls three fictional accounts in a private practice classroom. Rooms expire after 24 hours. Hosted redeployments can clear this lab.</p>${form("Start my practice classroom", "start")}${instructions}`,
          );
    const [actor, action, extra] = route.split("/");
    const msg = Object.hasOwn(messages, url.searchParams.get("result"))
      ? messages[url.searchParams.get("result")]
      : "";
    const notice = msg ? "<p role=status>" + msg + "</p>" : "";
    if (!route && req.method === "GET")
      return send(
        res,
        200,
        "Your practice classroom",
        `<p>Open each desk in a separate tab. The classroom controller has access to all three fictional identities.</p><nav>${Object.entries(
          people,
        )
          .map(([k, n]) => `<a href="${root}/${k}">${n}’s desk</a>`)
          .join(" ")}</nav>${instructions}`,
      );
    if (!Object.hasOwn(people, actor) || extra)
      return send(res, 404, "Page not found", "");
    // All mutations after an awaited request-body read must re-read the current state.
    let submitted;
    if (req.method === "POST" && action === "redeem") {
      let body = "";
      for await (const chunk of req) {
        body += chunk;
        if (body.length > 512) return deny(res, "Invalid practice message.");
      }
      submitted = new URLSearchParams(body).get("code");
      const latest = load.get(id, Date.now());
      if (!latest) return deny(res, "Classroom expired.");
      Object.assign(room, JSON.parse(latest.data));
    }
    const save = () => write.run(JSON.stringify(room), id);
    const signedIn = same(cookies[cookieName(actor)], room.sessions[actor]);
    if (actor === "anna" && action === "recover" && req.method === "POST") {
      room.recovery = { code: token(), expires: Date.now() + 300000 };
      save();
      return redirect("anna/inbox", "sent");
    }
    if (actor === "anna" && action === "inbox" && req.method === "GET") {
      const body = room.recovery
        ? `<p>Practice recovery for Anna. This one-use message expires after five minutes.</p>${form("Redeem recovery message", "anna/redeem", `<input type="hidden" name="code" value="${room.recovery.code}">`)}`
        : "<p>The inbox is empty.</p>";
      return send(res, 200, "Practice inbox", notice + body);
    }
    if (actor === "anna" && action === "redeem" && req.method === "POST") {
      if (
        !room.recovery ||
        room.recovery.expires < Date.now() ||
        !same(submitted, room.recovery.code)
      )
        return deny(
          res,
          "This recovery message has expired or was already redeemed.",
        );
      room.recovery = null;
      room.sessions.anna = token();
      save();
      res.setHeader("Set-Cookie", cookie("anna", room.sessions.anna));
      return redirect("anna", "recovered");
    }
    if (!signedIn)
      return send(
        res,
        401,
        "Signed out",
        actor === "anna"
          ? form("Request recovery message", "anna/recover")
          : "Open a new practice classroom.",
      );
    if (actor === "anna" && !room.enrolled)
      return deny(res, "Anna’s enrollment has been revoked.");
    if (req.method === "GET" && !action) {
      if (actor === "instructor") {
        const summary = Object.entries(room.progress)
          .map(([k, v]) => people[k] + ": " + Number(v) + " of 1")
          .join(" · ");
        return send(
          res,
          200,
          "Instructor desk",
          notice +
            `<p>${summary}</p><p>Anna’s enrollment: ${room.enrolled ? "active" : "revoked"}.</p>` +
            form("Revoke Anna", "instructor/revoke") +
            form("Re-enroll Anna", "instructor/enroll") +
            form("Take progress checkpoint", "instructor/backup") +
            form("Start practice loss", "instructor/loss") +
            form("Restore progress", "instructor/restore") +
            (room.elapsed === null
              ? ""
              : `<p>Measured recovery: ${room.elapsed.toFixed(2)} seconds. Target: 60 seconds. ${room.elapsed <= 60 ? "Target met." : "Repeat to improve recovery time."}</p>`),
        );
      }
      if (
        url.searchParams.has("record") &&
        url.searchParams.get("record") !== actor
      )
        return deny(
          res,
          "Only the learner and the instructor can read that progress.",
        );
      return send(
        res,
        200,
        people[actor] + "’s desk",
        notice +
          `<h2>Lesson · Reliable retries</h2><p>A lesson completion belongs to one learner and one lesson. Submitting the same completion twice should leave one result.</p><p>Progress: ${Number(room.progress[actor])} of 1 completed.</p>` +
          form("Complete lesson", actor + "/complete") +
          (actor === "anna"
            ? form("Sign out Anna", "anna/signout")
            : `<a href="${root}/bruno?record=anna">Read Anna’s progress as Bruno</a>`),
      );
    }
    if (req.method !== "POST") return send(res, 404, "Page not found", "");
    let feedback;
    if (action === "complete" && actor !== "instructor") {
      room.progress[actor] = true;
      feedback = "saved";
    } else if (actor === "anna" && action === "signout") {
      room.sessions.anna = token();
      feedback = "signedout";
    } else if (actor === "instructor") {
      switch (action) {
        case "revoke":
          room.enrolled = false;
          feedback = "revoked";
          break;
        case "enroll":
          room.enrolled = true;
          feedback = "enrolled";
          break;
        case "backup":
          room.checkpoint = { ...room.progress };
          room.lossAt = null;
          room.elapsed = null;
          feedback = "captured";
          break;
        case "loss":
          if (!room.checkpoint || room.lossAt !== null)
            return send(
              res,
              409,
              "Take a fresh checkpoint first",
              "Return to the instructor desk.",
            );
          room.progress = { anna: false, bruno: false };
          room.lossAt = Date.now();
          room.elapsed = null;
          feedback = "lost";
          break;
        case "restore":
          if (!room.checkpoint || room.lossAt === null)
            return send(
              res,
              409,
              "Start the drill first",
              "Take a checkpoint, then start the practice loss.",
            );
          room.progress = { ...room.checkpoint };
          room.elapsed = (Date.now() - room.lossAt) / 1000;
          room.lossAt = null;
          feedback = "restore";
          break;
        default:
          return send(res, 404, "Unknown action", "");
      }
    } else return deny(res, "That action is unavailable to this learner.");
    save();
    return redirect(actor, feedback);
  };
}
