import { multiple } from "../public/multiple.js";
import { randomBytes } from "node:crypto";
import { questions } from "../public/catalog.js";
import { cleanAnswers, visibleAnswers, sequence } from "../public/planner.js";
import { z } from "zod";
const fields = Object.fromEntries(
  questions.flat().map((q) => [q.key, z.string().max(8000).optional()]),
);
export const answerSchema = z.strictObject({
  ...Object.fromEntries(
    questions.flat().map(({ key }) => [
      key,
      Object.hasOwn(multiple, key)
        ? z
            .union([
              z.string().max(8000),
              z
                .array(z.string().trim().min(1).max(8000))
                .max(40)
                .transform((items) => [...new Set(items)].join("\n"))
                .pipe(z.string().max(8000)),
            ])
            .optional()
        : fields[key],
    ]),
  ),
  confirmed: z
    .strictObject(
      Object.fromEntries(
        questions.flat().map((q) => [q.key, z.string().max(100000).optional()]),
      ),
    )
    .optional(),
  notes: z.strictObject(fields).optional(),
});
const lifetime = 10 * 60 * 1000,
  maxEntries = 160;
const entries = new Map();
const aliases = new Map();
const token = () => randomBytes(32).toString("base64url");
function remove(id, item) {
  entries.delete(id);
  if (item.share) aliases.delete(item.share);
}
const sweep = setInterval(() => {
  for (const [id, item] of entries)
    if (item.until <= Date.now()) remove(id, item);
}, 30000);
sweep.unref();
function put(item) {
  if (entries.size >= maxEntries)
    throw new Error("Temporary handoff capacity is full. Try again shortly.");
  const id = token();
  entries.set(id, { ...item, until: Date.now() + lifetime });
  return id;
}
function lookup(id, kind) {
  const item = entries.get(id);
  if (!item || item.kind !== kind || item.until <= Date.now())
    throw new Error("This link is invalid or expired. Start a new handoff.");
  return item;
}
export function requestShare() {
  const share = token();
  const receipt = put({ kind: "share", share });
  aliases.set(share, receipt);
  return { share, receipt };
}
export function approveShare(share, answers, cursor) {
  const item = lookup(aliases.get(share), "share");
  if (item.answers) throw new Error("Already shared.");
  item.answers = visibleAnswers(cleanAnswers(answerSchema.parse(answers)));
  item.cursor = sequence(item.answers).some((s) => s.q.key === cursor)
    ? cursor
    : null;
  aliases.delete(share);
}
export function takeShare(receipt) {
  const item = lookup(receipt, "share");
  if (!item.answers) return { state: "awaiting_user" };
  remove(receipt, item);
  return {
    state: "approved",
    answers: item.answers,
    focused_question: item.cursor,
  };
}
export function createReview(answers) {
  return put({
    kind: "review",
    answers: visibleAnswers(cleanAnswers({ ...answers, confirmed: {} })),
  });
}
export function readReview(id) {
  return lookup(id, "review").answers;
}
