import { normalizeLocale } from "./i18n.js";
import { privacyCopy } from "./locales/kit-privacy.js";

export const privacyReview = `# Privacy review before real people use the app

Start with a fictional account. A completed worksheet records decisions for this deployment. The operator remains responsible for the actual processing, contracts and local law. Give unresolved legal questions to the person responsible for privacy.

## Inventory the first workflow

Example: a learner completes a lesson. Enrollment and a completion timestamp help show progress after reload. A date of birth, home address and advertising identifier would each need a separate justified purpose. Include infrastructure logs, email delivery, support tools, cookies, payment references, private files and any AI provider that receives real data, even when the app has no database.

| Activity and fields | Purpose and lawful basis | Who controls processing | Recipients and regions | Retention and deletion | Evidence and owner |
| --- | --- | --- | --- | --- | --- |
| Fictional lesson completion | Show progress; determine and document the applicable basis | Identify school, operator and processor roles | Database, hosting and relevant subprocessors | Set duration and deletion trigger | Assign reviewer |
| Add your activity | | | | | |

## Decide before collection

1. Assess territorial scope, roles and applicable markets. For each purpose select and justify the legal basis. Check additional conditions for sensitive data. Publish an understandable notice before collecting data. Explain purposes, recipients, retention, rights and a contact. If relying on consent, record the choice and make withdrawal as easy as giving it.
2. Review processor agreements, subprocessors, support access and international transfers. Identify a transfer mechanism and assess supplementary safeguards when needed. A region setting alone does not cover remote access. Review each provider's terms and processing agreement for the actual plan.
3. Keep optional analytics and marketing disabled until the applicable cookie and tracking rules are resolved. Where prior consent is required, test accept, refuse and withdraw paths with a fresh browser. Essential storage has a different purpose; document it.
4. If children may use the learning platform, identify ages, school and operator roles, and local education rules. Article 8 concerns online services offered directly to a child when consent is the basis; the national threshold may range from 13 to 16. Use age-appropriate notices and assess safeguards for profiling. Determine whether a DPIA is required before processing likely to result in high risk.
5. Assign a contact for access, rectification, erasure, restriction, objection and portability where applicable. Under GDPR, respond in principle within one month. A necessary extension of up to two further months for complexity or volume requires informing the person within the first month and explaining why. Verify identity proportionately and protect other people's data.
6. Set a retention and backup expiry for each store. Test deletion through downstream processors and prevent restoration from reactivating deleted accounts. Record lawful retention exceptions and the owner of each outstanding action.
7. Document all personal-data breaches. Processors notify the controller without undue delay. Controllers notify the competent authority without undue delay and, where feasible, within 72 hours of awareness unless risk to people is unlikely. Assess high risk separately for communicating with affected people without undue delay, including applicable exceptions. Record awareness time, mitigation, decisions and contacts.

## Release evidence

- Privacy owner, markets, date and reviewed version:
- Notice and processing inventory:
- Provider agreements, transfer assessment and retention settings:
- Fictional rights request and deletion/restore results:
- Child or high-risk assessment and DPIA decision:
- Incident rehearsal and follow-up:
- Remaining questions, responsible reviewer and due date:

## Official references

[GDPR](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng) · [EDPB scope and principles](https://www.edpb.europa.eu/sme/learn-the-basics/data-protection-basics_en) · [Rights](https://www.edpb.europa.eu/sme/be-compliant/respect-individuals-rights_en) · [Data breaches](https://www.edpb.europa.eu/sme/assess-the-risks/data-breaches_en) · [Risk and DPIAs](https://www.edpb.europa.eu/sme/be-compliant/secure-personal-data_en) · [European Commission guidance on children](https://commission.europa.eu/law/law-topic/data-protection/information-business-and-organisations/legal-grounds-processing-data/are-there-any-specific-safeguards-data-about-children_en) · [Processor contracts and transfers](https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/new-standard-contractual-clauses-questions-and-answers-overview_en)
`;

const referenceUrls = [...privacyReview.matchAll(/\]\((https:\/\/[^)]+)\)/g)]
  .map(([, url]) => url);
const tableRow = (cells) => "| " + cells.join(" | ") + " |";

export function localizedPrivacyReview(locale) {
  const copy = privacyCopy[normalizeLocale(locale)];
  if (!copy) return privacyReview;
  return [
    "# " + copy.title,
    copy.intro,
    "## " + copy.inventory,
    copy.example,
    [
      tableRow(copy.columns),
      tableRow(copy.columns.map(() => "---")),
      tableRow(copy.sample),
      tableRow([copy.add, ...copy.columns.slice(1).map(() => "")]),
    ].join("\n"),
    "## " + copy.decide,
    copy.decisions.map((point, index) => (index + 1) + ". " + point).join("\n"),
    "## " + copy.evidence,
    copy.fields.map((field) => "- " + field + ":").join("\n"),
    "## " + copy.references,
    copy.links.map((label, index) => "[" + label + "](" + referenceUrls[index] + ")").join(" · "),
  ].join("\n\n") + "\n";
}
