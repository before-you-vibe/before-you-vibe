import { interviewSchema } from "./interview-schema.js";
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
  interview: interviewSchema.optional(),
});
export const handoffLifetime = 10 * 60 * 1000;
const maxEntries = 160;
const token = () => randomBytes(32).toString("base64url");

function memoryStore() {
  const entries = new Map();
  return {
    read: (id) => entries.get(id),
    findShare: (share) => [...entries.values()].find((item) => item.share === share),
    write: (item) => entries.set(item.id, item),
    remove: (id) => entries.delete(id),
    removeExpired: (now) => {
      for (const [id, item] of entries) if (item.until <= now) entries.delete(id);
    },
    count: () => entries.size,
  };
}

export function createExchange(store = memoryStore()) {
  function put(item) {
    const now = Date.now();
    store.removeExpired(now);
    if (store.count() >= maxEntries)
      throw new Error("Temporary handoff capacity is full. Try again shortly.");
    const id = token();
    store.write({ ...item, id, until: now + handoffLifetime });
    return id;
  }

  function lookup(item, kind) {
    if (!item || item.kind !== kind || item.until <= Date.now())
      throw new Error("This link is invalid or expired. Start a new handoff.");
    return item;
  }

  return {
    requestShare() {
      const share = token();
      return { share, receipt: put({ kind: "share", share }) };
    },
    approveShare(share, answers, cursor) {
      const item = lookup(store.findShare(share), "share");
      const visible = visibleAnswers(cleanAnswers(answerSchema.parse(answers)));
      store.write({
        ...item,
        share: null,
        answers: visible,
        cursor: sequence(visible).some((s) => s.q.key === cursor) ? cursor : null,
      });
    },
    takeShare(receipt) {
      const item = lookup(store.read(receipt), "share");
      if (!item.answers) return { state: "awaiting_user" };
      store.remove(receipt);
      return { state: "approved", answers: item.answers, focused_question: item.cursor };
    },
    createReview(answers) {
      // Adaptive drafts carry the owner's recorded confirmations, including decisions made in the guide before the interview.
      // cleanAnswers checks each signature against its current answer and note.
      const confirmed = answers.interview?.length ? answers.confirmed : {};
      return put({ kind: "review", answers: visibleAnswers(cleanAnswers({ ...answers, confirmed })) });
    },
    readReview(id) {
      return lookup(store.read(id), "review").answers;
    },
  };
}

const store = memoryStore();
export const inMemoryExchange = createExchange(store);
export const sweepMemoryExchange = () => store.removeExpired(Date.now());
export const { requestShare, approveShare, takeShare, createReview, readReview } = inMemoryExchange;
