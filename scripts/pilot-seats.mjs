// Keep link files outside the repository. Only the SHA-256 digests go to the Worker.
import { createHash, randomBytes } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const folder = fileURLToPath(new URL("../../MiniMax-privato/",import.meta.url));
const [operation, index] = process.argv.slice(2);
const prefix = "https://beforeyouvibe.app/it/bakery/guide?start=1&pilot=1#invite=";
const path = i => join(folder, "tester-" + String(i).padStart(2,"0") + ".txt");
async function issue(i, flag) {
  const url = prefix + randomBytes(32).toString("base64url");
  await writeFile(path(i), url + "\n", {mode:0o600, flag});
}
if (operation === "create") {
  await mkdir(folder, {mode:0o700});
  for (let i=1;i<=10;i++) await issue(i,"wx");
} else if (operation === "hashes") {
  const hashes = [];
  for (let i=1;i<=10;i++) {
    const link = (await readFile(path(i),"utf8")).trim();
    if (link === "REVOKED") { hashes.push(null); continue; }
    const token = link.slice(prefix.length);
    if (!link.startsWith(prefix) || !/^[a-zA-Z0-9_-]{43}$/.test(token)) throw Error("Invalid seat " + i);
    hashes.push(createHash("sha256").update(token).digest("hex"));
  }
  if (new Set(hashes.filter(Boolean)).size !== hashes.filter(Boolean).length) throw Error("Repeated invitation");
  process.stdout.write(JSON.stringify(hashes));
} else if (["rotate","revoke"].includes(operation) && /^([1-9]|10)$/.test(index)) {
  if (operation === "rotate") await issue(index,"w");
  else await writeFile(path(index),"REVOKED\n",{mode:0o600});
} else {
  throw Error("Use create, hashes, rotate N or revoke N (1–10).");
}
