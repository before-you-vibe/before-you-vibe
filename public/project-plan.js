import { homeCopy } from "./locales/home.js";
import { decision, signature } from "./decisions.js";

export const interests = {
  work: ["invoice", "stock"],
  personal: ["expenses", "books"], people: ["booking", "tasks"],
  share: ["events", "portfolio"], play: ["quiz", "memory"],
};

// No remote inference. A noun alone can describe the business rather than a feature.
const patterns = {
  stock: /\b(magazzin\w*|inventar\w*|stock\w*|estoque\w*|almacen\w*)\b/,
  invoice: /\b(fattur\w*|invoic\w*|factur\w*|fatur\w*)\b/,
  shop: /\b(e-?commerce|shopping|carrell\w*|cart|carrito|carrinho|panier|checkout|sell\w*|vend\w*|ventes?)\b/,
  members: /\b(iscritt\w*|abbonament\w*|palestr\w*|gym|membership\w*|gimnasio|academia|adherent\w*)\b/,
  booking: /\b(prenot\w*|bookings?|book (?:an? )?(?:appointment|time|slot|table|room|class)|reserv\w*|rendez.vous|agendament\w*|appuntament\w*|appointments?)\b/,
  events: /\b(concert\w*|show[s]?|event\w*|evenement\w*|conciert\w*|spettacol\w*)\b/,
  expenses: /\b(spes[ae]|expens\w*|despes\w*|gast[oi]s?|depense\w*)\b/,
  books: /\b(libr[oi]s?|livres?|books?|letture|reading|lectura|leitura|lecture)\b/,
  portfolio: /\b(portf[oó]lio|portafolio|portfolio|fotograf\w*|photograph\w*)\b/,
  quiz: /\b(quiz\w*|questionari\w*|cuestionari\w*)\b/,
  memory: /\b(memory game|matching game|gioco di memoria|jeu de memoire|juego de memoria|jogo da memoria)\b/,
  tasks: /\b(task\w*|compit[oi]|tarefas?|tareas?|taches?|kanban|bacheca|tablero|quadro da equipe|tableau d.equipe)\b/,
  showcase: /\b(vetrina|vitrine|showcase|galleri\w*|gallery|galeri\w*|contatt\w*|contact\w*|contato\w*)\b/,
  menu: /\b(menus?|carta del restaurante|cardapio)\b/,
};
const storefront = /\b(negozio|shop|tienda|loja|boutique|store)\b/;
const restaurant = /\b(pizzeri\w*|ristorant\w*|restauran\w*|pizzari\w*)\b/;
const correction = /\b(correg\w*|corrig\w*|correz\w*|corre[ct]\w*|modific\w*|rettific\w*|edit\w*|adjust\w*|modifier\w*|cambi\w*|alterar\w*)\b/;
const existing = /\b(ho gia|esistent\w*|uso gia|already|exist\w*|i use|tengo (?:ya )?un\w*|ya (?:tengo|uso)|ja (?:tenho|uso)|j.ai deja|j.utilise|actuel\w*)\b/;
const shared = /\b(colleg\w*|colleague\w*|team|companer\w*|coleg\w*|collabor\w*|equipe|employ\w*|staff|condivis\w*|shared|compartid\w*|compartilhad\w*|partage\w*)\b/;
const normalized = text => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();

// Test each mention locally so that "a menu without reservations" does not activate booking.
function positive(text, pattern) {
  for (const match of text.matchAll(new RegExp(pattern, "g"))) {
    const before = text.slice(0, match.index);
    const after = text.slice(match.index + match[0].length);
    if (/\b(non|senza|niente|nessun\w*|no|not|don.t|without|sin|sem|nao|sans|pas de|aucun\w*)\b(?:[ '\u2019-]+\w+){0,4}[ '\u2019-]*$/.test(before)) continue;
    if (/^\s+(?:non (?:serv\w*|richiest\w*)|not (?:needed|required)|excluded|esclus\w*)\b/.test(after)) continue;
    return true;
  }
  return false;
}

export function candidates(text) {
  const clean = normalized(text);
  const hits = Object.keys(patterns).filter(key => positive(clean, patterns[key]));
  if (hits.includes("invoice") && positive(clean, correction) && positive(clean, shared)) return ["correction"];
  if (hits.includes("booking") && hits.every(k => ["booking", "members"].includes(k))) return ["booking"];
  if (hits.includes("menu") && !positive(clean, restaurant) && !/\b(piatti|dish(?:es)?|platos?|pratos?|plats?|cafe|bar|cardapio|orari|horarios?|opening hours|horaires)\b/.test(clean))
    hits.splice(hits.indexOf("menu"), 1);
  if (!hits.length && positive(clean, storefront)) {
    if (patterns.shop.test(clean)) return ["showcase"];
    return ["showcase", "shop"];
  }
  return hits;
}

export function matchIdea(text) {
  const hits = candidates(text);
  return hits.length === 1 ? hits[0] : null;
}

export function proposal(locale, key, custom = "") {
  const c = homeCopy[locale];
  const [idea, workflow, success] = c.examples[key];
  const [later, question] = c.next[key];
  const mode = positive(normalized(custom), existing) || key === "correction" ? "existing" : "new";
  return { idea: custom.trim() || idea, workflow, success, key, mode, autonomy: "advise", later, question };
}

export function approvedPlan(plan) {
  const answers = { confirmed: {} };
  for (const key of ["idea", "workflow", "success"]) {
    if (typeof plan[key] !== "string" || decision({key}, plan) === "Undecided") throw new Error(key);
    answers[key] = plan[key].trim();
    answers.confirmed[key] = signature(answers, key);
  }
  const hint = value => typeof value === "string" ? value.trim().slice(0,800) : "";
  // These are routing hints only. Never imply permission, an approved stack or a data boundary.
  answers.quick = {
    key: typeof plan.key === "string" && Object.hasOwn(homeCopy.en.examples, plan.key) ? plan.key : "custom",
    mode: plan.mode === "existing" ? "existing" : "new",
    autonomy: ["guide","advise","delegate"].includes(plan.autonomy) ? plan.autonomy : "advise",
    later: hint(plan.later), question: hint(plan.question),
  };
  return answers;
}

export function agentMessage(locale, answers, task = "start", detail = "") {
  const c = homeCopy[locale];
  const q = answers.quick;
  const text = [
    c.message, ...(q.mode === "existing" ? [c.upgrade] : []), c.tasks[task][1],
    task === "start" ? c.modes[q.mode][1] : c.modes.existing[1],
    c.autonomies[q.autonomy][1], c.boundary, c.context,
  ];
  for (const [label, value] of [[c.project, answers.idea], [c.action, answers.workflow], [c.result, answers.success],
    [c.later, q.later], [c.question, q.question], [c.note, task === "start" ? "" : detail.trim()]]) {
    if (value) text.push(label + "\n" + value.split("\n").map(line => "> " + line).join("\n"));
  }
  return text.join("\n\n");
}

// Translate generated examples only. Keep the original brief, any owner edits and choices intact.
export function localizeSuggestion(plan, previousLocale, locale, edited = []) {
  if (!Object.hasOwn(homeCopy, previousLocale) || previousLocale === locale ||
      !Object.hasOwn(homeCopy[locale].examples, plan.key)) return plan;
  const previous = proposal(previousLocale, plan.key);
  const next = proposal(locale, plan.key);
  const result = {...plan};
  for (const key of ["idea", "workflow", "success", "later", "question"]) {
    if (!edited.includes(key) && plan[key] === previous[key]) result[key] = next[key];
  }
  return result;
}
