import { z } from "zod";
import { playbooks } from "../public/playbooks.js";
import { questions } from "../public/catalog.js";
import { hasKitProposal, interviewProviders, turnLimit } from "../public/interview-state.js";
const text = max => z.string().trim().min(1).max(max);
export const proposalSchema = z.strictObject({
  explanation: text(900), check: z.string().trim().max(450), nextQuestion: z.string().max(350), complete: z.boolean(),
  replaces: z.number().int().min(1).max(turnLimit).optional(),
  decision: z.strictObject({ key: z.enum(["project", ...questions.flat().map(q => q.key)]), value: text(800) }).nullable(),
  skills: z.array(z.enum(Object.keys(playbooks))).max(Object.keys(playbooks).length),
  extension: z.strictObject({title: text(100), instruction: text(700), targetSkill: z.enum(Object.keys(playbooks)).optional()}).nullable(),
}).refine(p => !hasKitProposal(p) || p.check.length > 0, { path: ["check"], message: "A kit proposal needs a verification step." });
export const interviewSchema = z.array(z.strictObject({
  question: z.string().max(350), message: z.string().max(800), proposal: proposalSchema,
  provider: z.enum(interviewProviders).optional(),
  accepted: z.boolean(), anchor: z.string().regex(/^[a-f0-9]{1,8}$/),
})).max(turnLimit);
