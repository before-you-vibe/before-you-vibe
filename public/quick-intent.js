import { dataTopics } from "./storage-guides.js";

// Hints for reading and rehearsals only. Neither open questions nor postponed work
// (quick.question and quick.later) establish a feature, a provider or a permission.
const boundary = /[.,;!?\n]|\b(?:ma|pero|but|instead|invece|mas|mais|plutot)\b(?! (?:tarde|adelante))/;
// A negative acceptance test ("non può vedere ...") can still describe a required boundary.
const excluded = /\b(?:senza|nessun\w*|niente|non(?! puo\b)|no(?! puede\b)|not|don.t|without|sin|sem|nao(?! pode\b)|sans|pas de|aucun\w*)\b/;
const deferred = /\b(?:piu avanti|in futuro|rimand\w*|rinvi\w*|puo aspettare|later|postpone\w*|defer\w*|in the future|mas adelante|mas tarde|aplaz\w*|mais tarde|adiar|para depois|plus tard|reporter|a l.avenir)\b/;
const ruledOut = /\b(?:non (?:serv\w*|richiest\w*)|not (?:needed|required)|esclus[aeio]|excluded|excluid[oa]s?|exclue?s?)\b/;

function currentScope(value) {
  return value.split(boundary)
    .filter(part => !deferred.test(part) && !ruledOut.test(part))
    .map(part => part.split(excluded, 1)[0])
    .join("\n");
}

const languages = [
  /\b(?:italian[oa]?|italien)\b/,
  /\b(?:francais|frances[ei]?|french)\b/,
  /\b(?:ingles[ei]?|english|anglais)\b/,
  /\b(?:espanol|spagnolo|spanish|espanhol|espagnol)\b/,
  /\b(?:portuguese|portugues[ei]?|portugais)\b/,
  /\b(?:allemand|tedesco|deutsch|german|aleman|alemao)\b/
];
const authentication = /\b(?:login|log in|sign in|auth|autenticazion\w*|autenticacion|autenticacao|authentification|authentication)\b/;

export function quickIntent({idea, workflow, success}) {
  const raw = [idea, workflow, success].join("\n").normalize("NFD").replace(/\p{M}/gu,"").toLowerCase();
  const text = currentScope(raw);
  const shared = /\b(multi[- ]?tenant|workspaces|clienti separati|sedi|salons|saloes|saloni|clinics|sucursales|filiais|equipes|entreprises|aziende|empresas|companies|organisations|organizations)\b/.test(text);
  const multilingual = /\b(multiling\w*|i18n|languages|lingue|langues|idiomas|traduzion\w*|translations?|biling\w*)\b/.test(text) ||
    languages.filter(pattern => pattern.test(text)).length > 1;
  const skills = [];
  if (/\b(?:private (?:pdfs?|(?:pdf )?(?:files?|documents?|uploads?))|(?:files?|document\w*|archivos?|arquivos?|fichiers?|pdfs?) (?:pdf )?(?:privat\w*|privad\w*|prive\w*|riservat\w*))\b/.test(text))
    skills.push("files", "privacy");
  if (/\b(?:stripe|paypal|pagament\w*|payments?|pagos?|paiements?)\b/.test(text))
    skills.push("payments");
  if (/\b(?:apis?|webhooks?)\b/.test(text)) skills.push("api");
  if (authentication.test(text)) skills.push("identity");
  if (/\b(?:quota|quotas|metered|budget|performance|prestazioni|velocit[aà]|rendimiento|desempenho|rapidite|latency|latenza|latence)\b/.test(text)) skills.push("performance");
  if (/\b(?:deploy|deployment|hosting|messa in produzione|pubblicare online|mise en production|puesta en produccion|colocar em producao)\b/.test(text)) skills.push("hosting");
  const skipIdentity = authentication.test(raw) && !authentication.test(text);
  return {topics: dataTopics({}, text), shared, multilingual, skills, skipIdentity};
}
