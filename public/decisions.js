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
const placeholder =
  /^(?:tbd|to decide|unknown|not sure|undecided|to be determined)[.!?]?$/i;
export function decision(q, a) {
  const answer = a[q.key]?.trim();
  if (
    !answer ||
    placeholder.test(answer) ||
    (q.options && !q.options.includes(answer))
  )
    return "Undecided";
  const note = a.notes?.[q.key]?.trim();
  if (!note || placeholder.test(note)) {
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
