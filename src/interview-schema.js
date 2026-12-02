import { z } from "zod";
import { playbooks } from "../public/playbooks.js";
import { questions } from "../public/catalog.js";
import { turnLimit } from "../public/interview-state.js";
const text = max => z.string().trim().min(1).max(max);
export const proposalSchema = z.strictObject({
  explanation: text(900), check: text(450), nextQuestion: z.string().max(350), complete: z.boolean(),
  replaces: z.number().int().min(1).max(turnLimit).optional(),
  decision: z.strictObject({ key: z.enum(["project", ...questions.flat().map(q => q.key)]), value: text(800) }).nullable(),
  skills: z.array(z.enum(Object.keys(playbooks))).max(Object.keys(playbooks).length),
  extension: z.strictObject({title: text(100), instruction: text(700), targetSkill: z.enum(Object.keys(playbooks)).optional()}).nullable(),
});
export const interviewSchema = z.array(z.strictObject({
  question: z.string().max(350), message: z.string().max(800), proposal: proposalSchema,
  accepted: z.boolean(), anchor: z.string().regex(/^[a-f0-9]{1,8}$/),
})).max(turnLimit);
