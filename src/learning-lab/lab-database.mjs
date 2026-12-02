import { DatabaseSync } from "node:sqlite";
import { tmpdir } from "node:os";
import { join } from "node:path";

export function localClassrooms(database = process.env.BYV_LAB_DB || join(tmpdir(), "byv-learning-v1.sqlite")) {
  const db = new DatabaseSync(database);
  db.exec("PRAGMA journal_mode=WAL; CREATE TABLE IF NOT EXISTS classrooms (id TEXT PRIMARY KEY, expires INTEGER NOT NULL, data TEXT NOT NULL)");
  const load = db.prepare("SELECT data FROM classrooms WHERE id=? AND expires>?");
  const write = db.prepare("UPDATE classrooms SET data=? WHERE id=?");
  const removeExpired = db.prepare("DELETE FROM classrooms WHERE expires<=?");
  const count = db.prepare("SELECT count(*) AS n FROM classrooms");
  const insert = db.prepare("INSERT INTO classrooms VALUES (?,?,?)");
  return {
    load: (id, now) => load.get(id, now),
    write: (id, data) => write.run(data, id),
    removeExpired: (now) => removeExpired.run(now),
    count: () => count.get().n,
    insert: (id, expires, data) => insert.run(id, expires, data),
  };
}
