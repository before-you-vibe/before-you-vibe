export const deviceStore = "On one device with IndexedDB";
export const sharedStore = "On a server for sync or account recovery";
export function canUseDeviceStore(a) {
  return (
    a.store === "Yes" &&
    a.access === "Just the owner" &&
    a.stack === "Starting fresh" &&
    a.files === "No" &&
    a.relational === "No" &&
    a.distribution === "Hobby project"
  );
}
export const isDevicePlan = (a) =>
  canUseDeviceStore(a) && a.storage === deviceStore;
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
