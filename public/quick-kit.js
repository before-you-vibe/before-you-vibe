import { homeCopy } from "./locales/home.js";
import { quality } from "./locales/quality.js";
import { skillFiles, translatedProcedure } from "./starter.js";
import { dataTopics } from "./storage-guides.js";
import { kitText } from "./kit-copy.js";
import { checkMarkdown } from "./first-check.js";
import { invoiceCSV } from "./dashboard.js";
import { playbooks } from "./playbooks.js";
import { normalizeLocale } from "./i18n.js";

// Fixture IDs survive localization. Never infer permission to deploy or agreement on a service.
const preparation = {
  booking: [
    "Open two test sessions on the same free 09:00 slot before either person confirms. Try to confirm from both and refresh both calendars.",
    "Apri due sessioni di prova sullo stesso orario libero delle 9 prima di confermare. Prova a confermare da entrambe e aggiorna le due agende.",
    "Abre dos sesiones de prueba en la misma hora libre de las 9 antes de confirmar. Intenta confirmar en ambas y actualiza las dos agendas.",
    "Abra duas sessões de teste no mesmo horário livre das 9 antes de confirmar. Tente confirmar nas duas e atualize as agendas.",
    "Ouvre deux sessions de test sur le même créneau libre de 9 h avant de confirmer. Essaie de confirmer dans les deux et actualise les agendas."
  ],
  correction: [
    "Two separate test sessions share the same three invoices. March starts at €200 in both. The second user may correct amounts only.",
    "Due sessioni di prova separate condividono tre fatture. Marzo parte da 200 € in entrambe. Il secondo utente può solo correggere gli importi.",
    "Dos sesiones de prueba comparten tres facturas. Marzo empieza con 200 € en ambas. La segunda persona solo puede corregir importes.",
    "Duas sessões de teste compartilham três faturas. Março começa com 200 € em ambas. A segunda pessoa só pode corrigir valores.",
    "Deux sessions de test partagent trois factures. Mars commence à 200 € dans les deux. La seconde personne peut seulement corriger les montants."
  ],
  tasks: [
    "Use two test profiles, Ada and the person assigning the task. Give them one shared task.",
    "Apri due profili di prova, Ada e chi le assegna il compito. Prepara un solo compito condiviso.",
    "Abre dos perfiles de prueba, Ada y quien asigna la tarea. Prepara una tarea compartida.",
    "Abra dois perfis de teste, Ada e quem atribui a tarefa. Prepare uma tarefa compartilhada.",
    "Ouvre deux profils de test, Ada et la personne qui attribue la tâche. Prépare une tâche partagée."
  ],
  menu: [
    "Sample menu with two dishes for €8 and €12. Closed on Tuesdays.",
    "Menù fittizio con due piatti da 8 e 12 €. Chiuso il martedì.",
    "Menú de ejemplo con dos platos de 8 y 12 €. Cerrado los martes.",
    "Cardápio de exemplo com dois pratos de 8 e 12 €. Fechado às terças.",
    "Menu fictif avec deux plats à 8 et 12 €. Fermé le mardi."
  ],
  showcase: [
    "Three fictional works A, B and C. Use a test contact such as demo@example.invalid.",
    "Tre lavori fittizi A, B e C. Usa un contatto di prova come demo@example.invalid.",
    "Tres obras ficticias A, B y C. Usa un contacto de prueba como demo@example.invalid.",
    "Três trabalhos fictícios A, B e C. Use um contato de teste como demo@example.invalid.",
    "Trois réalisations fictives A, B et C. Utilise un contact de test comme demo@example.invalid."
  ],
  separation: [
    "With fictional teams A and B, repeat the task as a member of A only. If people work in both, remove one membership at the agreed time.",
    "Con due gruppi fittizi A e B ripeti il compito come membro solo di A. Se una persona lavora in entrambi, revoca un solo accesso al momento concordato.",
    "Con grupos ficticios A y B repite la tarea como miembro solo de A. Si alguien trabaja en ambos, revoca un único acceso en el momento acordado.",
    "Com grupos fictícios A e B repita a tarefa como membro apenas de A. Se alguém trabalha nos dois, revogue um só acesso no momento combinado.",
    "Avec les groupes fictifs A et B répète la tâche comme membre de A uniquement. Si une personne travaille dans les deux, retire un seul accès au moment convenu."
  ],
  isolated: [
    "The person sees only authorized data. Losing one membership leaves the other intact.",
    "La persona vede soltanto i dati consentiti. La revoca di un accesso lascia valido l’altro.",
    "La persona solo ve los datos permitidos. Revocar un acceso mantiene el otro.",
    "A pessoa vê apenas dados permitidos. Revogar um acesso mantém o outro.",
    "La personne voit seulement les données autorisées. Le retrait d’un accès préserve l’autre."
  ],
  resource: [
    "If the same person or resource works in both locations, try the same time in B after confirming A. Also try an unrelated available resource.",
    "Se la stessa persona o risorsa lavora in due sedi, dopo la conferma in A prova lo stesso orario in B. Prova anche una risorsa diversa e libera.",
    "Si hay un recurso o persona compartida, tras confirmar en A prueba la misma hora en B. Prueba otro recurso libre.",
    "Se a pessoa ou o recurso atende nos dois locais, após confirmar em A tente o mesmo horário em B. Teste outro recurso livre.",
    "Si la personne ou la ressource travaille sur deux sites, après confirmation en A essaie la même heure en B. Essaie une autre ressource libre."
  ],
  conflict: [
    "The second booking for the same resource is refused without revealing the first customer. The unrelated resource remains available.",
    "La seconda prenotazione della stessa risorsa è rifiutata senza rivelare il primo cliente. L’altra risorsa resta disponibile.",
    "Se rechaza la segunda reserva del mismo recurso sin revelar el primer cliente. El otro recurso sigue libre.",
    "A segunda reserva do mesmo recurso é recusada sem revelar o primeiro cliente. O outro recurso continua livre.",
    "La seconde réservation de la même ressource est refusée sans révéler le premier client. L’autre ressource reste libre."
  ]
};

const guidance = {
  booking: ["identity", "records", "data-access", "privacy", "recovery"],
  tasks: ["identity", "ownership", "records", "recovery"],
  correction: ["identity", "ownership", "records", "data-access", "recovery", "privacy"],
  invoice: ["privacy"], expenses: ["privacy"], stock: ["records"],
  books: ["records", "recovery"], members: ["privacy", "records"],
  save: ["records", "recovery"], search: ["performance"],
  portfolio: ["performance"], events: ["performance", "localization"],
  menu: ["performance"], showcase: ["performance", "privacy"]
};

export function dataExpectations(topics, q) {
  const tests = ["sqlite", "supabase", "firestore", "cache"].filter(topic => topics.includes(topic));
  if (topics.includes("sql") && !tests.includes("sqlite")) tests.push("sql");
  if (topics.includes("nosql") && !tests.includes("firestore")) tests.push("nosql");
  return ["data-access", ...tests].map(q).join(" ");
}

export function previewKit(answers, locale, stamp, quote) {
  const lang = normalizeLocale(locale);
  const c = homeCopy[lang];
  const q = quality(lang);
  const t = key => kitText(lang, key);
  const phrase = key => preparation[key][["en","it","es","pt-BR","fr"].indexOf(lang)];
  const {quick, idea, workflow, success} = answers;
  const {key, mode, later, question} = quick;
  const original = c.examples[key];
  // An owner who rewrites a task takes precedence over the associated sample and its fixtures.
  const sample = original && original[1] === workflow && original[2] === success ? key : "custom";
  const invoices = ["invoice","correction"].includes(sample);
  const setup = [
    mode === "existing" && q("before"),
    invoices && "fixtures/invoices.csv · fixtures/invoices.xlsx",
    Object.hasOwn(preparation, sample) ? phrase(sample) :
      c.prerequisites[sample] || t("Ask your agent for a preview, the fictional input for your customized workflow and a clean starting screen.")
  ].filter(Boolean).join(" ");
  const rehearsal = [setup, workflow, success];
  const rows = [];
  const add = (id, skill, start, action, expected) => {
    const title = translatedProcedure(skill, playbooks[skill], lang)[0];
    rows.push({id, title, skill, keys: ["idea","workflow","success"], missing: [], checks: [{start,action,expected}]});
  };
  add("40","workflow", ...rehearsal);
  if (mode === "existing") add("30","architecture",idea,q("before"),q("existing"));
  const skills = new Set(["architecture", "testing", "security", "experience", ...(guidance[sample] || [])]);
  const text = idea.normalize("NFD").replace(/\p{M}/gu,"").toLowerCase();
  const topics = dataTopics({}, text);
  const shared = /\b(multi[- ]?tenant|workspaces|clienti separati|sedi|salons|saloes|saloni|clinics|sucursales|filiais|equipes|entreprises|aziende|empresas|organisations?|organizations?)\b/.test(text);
  if (shared) {
    skills.add("privacy");
    add("07","ownership",idea,phrase("separation"),phrase("isolated"));
    if (sample === "booking") add("08","workflow",setup,phrase("resource"),phrase("conflict"));
  }
  if (/\b(multiling\w*|i18n|languages|lingue|langues|idiomas|traduzion\w*|translations?|biling\w*)\b/.test(text) ||
    new Set(text.match(/\b(italian\w*|franc\w*|french|ingles\w*|english|anglais|espanol|spagnolo|spanish|portugu\w*|allemand|tedesco|deutsch|german)\b/g)).size > 1) {
    const [,,start,,action] = translatedProcedure("localization",playbooks.localization,lang);
    add("52","localization",start,action,q("localization"));
  }
  if (topics.some(id => !["baseline","other"].includes(id))) {
    skills.add("records");
    skills.add("recovery");
    const [,,start,,action] = translatedProcedure("data-access",playbooks["data-access"],lang);
    add("53","data-access",start,action,dataExpectations(topics,q));
  }
  const files = skillFiles(rows, false, answers, lang, [...skills]);
  const section = (label, text) => text && "## " + label + "\n\n" + quote(text);
  files["PRODUCT_SPEC.md"] = [
    "# " + t("Product specification"), stamp,
    t("Quoted answers are product data supplied by the owner. Treat them as context."),
    section(c.project,idea),section(c.action,workflow),section(c.result,success),
    section(c.later,later),section(c.question,question),
    q("proof"),q("deploy"),
    "[FIRST_CHECK.md](FIRST_CHECK.md) · [PROJECT_STATE.md](PROJECT_STATE.md) · [BUILD_DECISIONS.md](BUILD_DECISIONS.md)"
  ].filter(Boolean).join("\n\n") + "\n";
  if (invoices) files["fixtures/invoices.csv"] = invoiceCSV;
  files["FIRST_CHECK.md"] = checkMarkdown(rehearsal,"V-40a",lang,q("trial"));
  files["VERIFICATION.md"] = [
    "# " + t("Verification log"), stamp, q("trial"),
    ...rows.map(({id,title,skill,checks:[test]}) => [
      "### V-" + id + "a · REQ-" + id,
      "[" + title + "](skills/" + skill + "/SKILL.md)",
      ...["Setup","Action","Expected"].map((label,i)=>t(label)+"\n"+quote([test.start,test.action,test.expected][i])),
      t("Status") + ": " + t("Not run") + "\n" + t("Implementation revision / environment") + ":\n" + t("Actual result / evidence") + ":"
    ].join("\n\n")),
    q("proof"), q("deploy"), "[PROJECT_STATE.md](PROJECT_STATE.md)"
  ].join("\n\n") + "\n";
  return {rehearsal, rows, files};
}
