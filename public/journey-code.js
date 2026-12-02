// The portable code contains both the encrypted snapshot and its key. Neither is sent to BYV.
const limit = 12 * 1024 * 1024;
export const maxCodeLength = Math.ceil(limit * 4 / 3) + 256;
const encode = bytes => {
  let text = "";
  for (let p = 0; p < bytes.length; p += 8192) text += String.fromCharCode(...bytes.subarray(p, p + 8192));
  return btoa(text).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
};
function decode(text) {
  if (!/^[A-Za-z0-9_-]+$/.test(text)) throw new Error("Invalid encoding");
  return Uint8Array.from(atob(text.replaceAll("-", "+").replaceAll("_", "/")), c => c.charCodeAt(0));
}
async function transform(bytes, stream) {
  const reader = new Blob([bytes]).stream().pipeThrough(stream).getReader();
  const parts = [];
  let length = 0;
  while (true) {
    const {done, value} = await reader.read();
    if (done) break;
    length += value.length;
    if (length > limit) { await reader.cancel(); throw new Error("Snapshot too large"); }
    parts.push(value);
  }
  return new Uint8Array(await new Blob(parts).arrayBuffer());
}
function cipher(iv, format) {
  return {name:"AES-GCM", iv, additionalData:new TextEncoder().encode("BYV1."+format)};
}
export async function makeCode(snapshot) {
  let bytes = new TextEncoder().encode(JSON.stringify(snapshot));
  if (bytes.length > limit - 1024) throw new Error("Snapshot too large");
  const format = typeof CompressionStream === "function" ? "gz" : "raw";
  if (format === "gz") bytes = await transform(bytes, new CompressionStream("gzip"));
  const secret = crypto.getRandomValues(new Uint8Array(32));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await crypto.subtle.importKey("raw", secret, "AES-GCM", false, ["encrypt"]);
  const encrypted = await crypto.subtle.encrypt(cipher(iv, format), key, bytes);
  const payload = [format, encode(iv), encode(new Uint8Array(encrypted))].join(".");
  return {code:"BYV1."+encode(secret)+"."+payload, file:"BYVF1."+payload, key:"BYVK1."+encode(secret)};
}
export async function readCode(input, file) {
  if (typeof input !== "string" || input.length > maxCodeLength || (file && file.length > maxCodeLength)) throw new Error("Invalid size");
  let parts = input.trim().split(".");
  if (file !== undefined) {
    const fields = file.trim().split(".");
    if (parts.length !== 2 || parts[0] !== "BYVK1" || fields.shift() !== "BYVF1") throw new Error("Invalid pair");
    parts = ["BYV1", parts[1], ...fields];
  }
  const [version, secret, format, nonce, data] = parts;
  if (parts.length !== 5 || version !== "BYV1" || secret.length !== 43 || nonce.length !== 16 || !["gz","raw"].includes(format)) throw new Error("Invalid code");
  const key = await crypto.subtle.importKey("raw", decode(secret), "AES-GCM", false, ["decrypt"]);
  let bytes = new Uint8Array(await crypto.subtle.decrypt(cipher(decode(nonce), format), key, decode(data)));
  if (format === "gz") bytes = await transform(bytes, new DecompressionStream("gzip"));
  if (bytes.length > limit) throw new Error("Snapshot too large");
  return JSON.parse(new TextDecoder().decode(bytes));
}
