// Shared portable transcript. Only explicitly accepted proposals contribute to a kit.
import { signature } from "./decisions.js";
import { playbooks } from "./playbooks.js";

export const turnLimit = 32;
export const interviewProviders = ["minimax", "anthropic", "openai"];
const bounded = (value, max) => typeof value === "string" && value.length <= max;
export const hasKitProposal = p => Boolean(p.decision || p.extension || p.skills.length || p.complete);
export function validProposal(p) {
  return p && bounded(p.explanation, 900) && p.explanation.trim() &&
    bounded(p.check, 450) && bounded(p.nextQuestion, 350) &&
    typeof p.complete === "boolean" && (p.complete || p.nextQuestion.trim()) &&
    (p.replaces === undefined || (Number.isInteger(p.replaces) && p.replaces >= 1 && p.replaces <= turnLimit)) &&
    (p.decision === null || (p.decision && bounded(p.decision.key, 64) && bounded(p.decision.value, 800) && p.decision.value.trim())) &&
    Array.isArray(p.skills) && p.skills.length <= Object.keys(playbooks).length && p.skills.every(id => Object.hasOwn(playbooks, id)) &&
    (p.extension === null || (p.extension && bounded(p.extension.title, 100) && p.extension.title.trim() &&
      (p.extension.targetSkill === undefined || Object.hasOwn(playbooks, p.extension.targetSkill)) && bounded(p.extension.instruction, 700) && p.extension.instruction.trim())) &&
    (!hasKitProposal(p) || Boolean(p.check.trim()));
}
export function copyInterview(source, target) {
  const turns = source?.interview;
  if (Array.isArray(turns) && turns.length && turns.length <= turnLimit &&
      turns.every(x => x && bounded(x.message, 800) && bounded(x.question, 350) && bounded(x.anchor, 16) &&
        (x.provider === undefined || interviewProviders.includes(x.provider)) &&
        typeof x.accepted === "boolean" && validProposal(x.proposal))) target.interview = structuredClone(turns);
  return target;
}
export function approvedTurns(answers, fields) {
  const keys = new Set(fields.map(q => q.key));
  const latest = new Map();
  const replaced = new Set();
  for (const turn of answers.interview || []) {
    if (turn.accepted && turn.proposal.replaces) replaced.add(turn.proposal.replaces);
    const d = turn.proposal.decision;
    if (turn.accepted && d && d.key !== "project") latest.set(d.key, turn);
  }
  return (answers.interview || []).filter((turn, i) => {
    if (!turn.accepted || replaced.has(i + 1)) return false;
    const d = turn.proposal.decision;
    return !d || d.key === "project" || (latest.get(d.key) === turn && keys.has(d.key) &&
      answers[d.key] === d.value && answers.confirmed?.[d.key] === signature(answers, d.key));
  });
}
