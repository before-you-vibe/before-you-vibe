export const deviceStore = "On one device with IndexedDB";
export const sharedStore = "On a server for sync or account recovery";
export const nativeStore = "Local files or an embedded database on this device";
export const nativeRuntime = "Local app without a server";
export const canUseDeviceStore = a =>
  a.store === "Yes" && a.access === "Just the owner" && Boolean(a.stack);
export const isDevicePlan = a => canUseDeviceStore(a) && a.storage === deviceStore;

export function nativePlan(a) {
  if (a.access !== "Just the owner") return false;
  if (a.store === "No") return a.runtime === nativeRuntime;
  if (!canUseDeviceStore(a) || a.storage === sharedStore || isDevicePlan(a)) return false;
  if (a.storage === nativeStore) return true;
  // Older briefs may have no storage choice. Infer only the checks to suggest, never a new service.
  const stack = a.stack === "Keep an existing stack" ? a.existing || "" : "";
  const context = [stack, a.idea, a.workflow].join(" ");
  const remote = /https?:|\b(api|hosted|hosting|web|backend|cloud|django|flask|rails|laravel|supabase|sync)\b/i.test(context) ||
    /\bserver\b/i.test(context.replace(/(?:senza|nessun|no|without|sin|sem|sans) (?:un |a )?server/gi,""));
  return !remote && (/\b(offline|desktop|cli|terminal\w*|locale|local|macos|standalone|pstore)\b/i.test(context) ||
    (/sqlite/i.test(stack) && !positiveLogin(a.signin)));
}

export function positiveLogin(value = "") {
  return value.split("\n").some(line => Boolean(line.trim()) && !/^(?:no|none|anonymous|n\/a|not required|public only|nessun\w*|senza|anonim\w*|non serv\w*|non richiest\w*|sin|ningun\w*|sem|nenhum\w*|sans|aucun\w*|anonyme)\b/i.test(line.trim()));
}
export const signature = (a, k) =>
  JSON.stringify([a[k]?.trim() || "", a.notes?.[k]?.trim() || ""]);
const uncertainAnswers = new Set([
  "tbd", "to decide", "unknown", "not sure", "not sure yet", "undecided", "to be determined", "i don't know", "i don't know yet",
  "non lo so", "non lo so ancora", "non so", "da decidere",
  "no sé", "no lo sé", "todavía no lo sé", "aún no lo sé", "por decidir",
  "não sei", "ainda não sei", "não sei ainda", "a decidir",
  "je ne sais pas", "je ne sais pas encore", "à décider",
]);
export function isUncertain(value) {
  const phrase = value.trim().normalize("NFC").toLowerCase().replaceAll("’", "'").replace(/[.!?…]+$/, "").trim();
  return uncertainAnswers.has(phrase);
}
export function decision(q, a) {
  const answer = a[q.key]?.trim();
  if (
    !answer ||
    isUncertain(answer) ||
    (q.options && !q.options.includes(answer))
  )
    return "Undecided";
  const note = a.notes?.[q.key]?.trim();
  if (!note || isUncertain(note)) {
    if (
      q.key === "markets" &&
      /confirm jurisdiction before release/i.test(answer)
    )
      return "Undecided";
    if (
      q.key === "budget" &&
      /set a (monthly )?spending ceiling/i.test(answer) &&
      !/\d|zero/i.test(answer)
    )
      return "Undecided";
  }
  return a.confirmed?.[q.key] === signature(a, q.key)
    ? "Confirmed"
    : "Suggested";
}
