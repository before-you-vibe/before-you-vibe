import { homeCopy } from "./locales/home.js";
import { decision, signature } from "./decisions.js";

export const interests = {
  work: ["invoice", "stock"],
  personal: ["expenses", "books"], people: ["booking", "tasks"],
  share: ["events", "portfolio"], play: ["quiz", "memory"],
};

// No remote inference. For ambiguous descriptions let the visitor pick the first action.
const patterns = {
  stock: /\b(magazzin\w*|inventar\w*|stock\w*|estoque\w*|almacen\w*)\b/,
  invoice: /\b(fattur\w*|invoic\w*|factur\w*|fatur\w*)\b/,
  shop: /\b(negozio|e-?commerce|shop|shopping|tienda|loja|boutique|carrell\w*)\b/,
  members: /\b(iscritt\w*|abbonament\w*|palestr\w*|gym|membership\w*|gimnasio|academia|adherent\w*)\b/,
  booking: /\b(prenot\w*|booking\w*|reserv\w*|rendez.vous|agendamento\w*|appuntament\w*)\b/,
  events: /\b(concert\w*|show[s]?|event\w*|evenement\w*|conciert\w*|spettacol\w*)\b/,
  expenses: /\b(spes[ae]|expens\w*|despes\w*|gast[oi]s?|depense\w*)\b/,
  books: /\b(libr[oi]s?|livres?|livros?|books?|letture|reading)\b/,
  portfolio: /\b(portf[oó]lio|portafolio|portfolio|fotograf\w*|photograph\w*)\b/,
  quiz: /\b(quiz\w*|questionari\w*|cuestionari\w*)\b/,
  memory: /\b(memory game|gioco di memoria|jeu de memoire|juego de memoria|jogo da memoria)\b/,
  tasks: /\b(task\w*|compit[oi]|tarefas?|tareas?|taches?|kanban)\b/,
};
export function matchIdea(text) {
  const clean = text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
  if (patterns.booking.test(clean)) return "booking";
  const matches = Object.keys(patterns).filter(key => patterns[key].test(clean));
  return matches.length === 1 ? matches[0] : null;
}

export function proposal(locale, key, custom = "") {
  const [idea, workflow, success] = homeCopy[locale].examples[key];
  return { idea: custom.trim() || idea, workflow, success };
}

export function approvedPlan(plan) {
  const answers = { confirmed: {} };
  for (const key of ["idea", "workflow", "success"]) {
    if (typeof plan[key] !== "string" || decision({key}, plan) === "Undecided") throw new Error(key);
    answers[key] = plan[key].trim();
    answers.confirmed[key] = signature(answers, key);
  }
  return answers;
}
