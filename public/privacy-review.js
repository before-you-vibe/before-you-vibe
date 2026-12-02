import { normalizeLocale } from "./i18n.js";
import { privacyCopy } from "./locales/kit-privacy.js";

const referenceUrls = [
  "https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng",
  "https://www.edpb.europa.eu/sme/learn-the-basics/data-protection-basics_en",
  "https://www.edpb.europa.eu/sme/be-compliant/respect-individuals-rights_en",
  "https://www.edpb.europa.eu/sme/assess-the-risks/data-breaches_en",
  "https://www.edpb.europa.eu/sme/be-compliant/be-compliant_en",
  "https://commission.europa.eu/law/law-topic/data-protection/information-business-and-organisations/legal-grounds-processing-data/are-there-any-specific-safeguards-data-about-children_en",
  "https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/new-standard-contractual-clauses-questions-and-answers-overview_en",
  "https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm",
  "https://www.gov.br/anpd/pt-br/canais_atendimento/agente-de-tratamento/comunicado-de-incidente-de-seguranca-cis",
  "https://europa.eu/youreurope/business/growing/digitalising/online-privacy/index_en.htm",
];
const featureSources = {
  checkout: "https://europa.eu/youreurope/business/selling-in-eu/selling-goods-services/ecommerce-distance-selling/index_en.htm",
  accessibility: "https://europa.eu/youreurope/business/selling-in-eu/selling-goods-services/accessibility/index_en.htm",
  licensing: "https://spdx.org/licenses/",
  ai: "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai",
};
const tableRow = (cells) => "| " + cells.join(" | ") + " |";
const link = (label, url) => "[" + label + "](" + url + ")";

export function localizedPrivacyReview(locale) {
  const copy = privacyCopy[normalizeLocale(locale)];
  return [
    "# " + copy.title,
    copy.intro,
    "## " + copy.markets,
    copy.scope,
    [
      tableRow(copy.marketColumns),
      tableRow(copy.marketColumns.map(() => "---")),
      tableRow(copy.marketExample.map((cell, index) => index === 2 ? cell + " " +
        link("CAI Québec", "https://www.cai.gouv.qc.ca/protection-renseignements-personnels/information-entreprises-privees/utilisation-communication-renseignements-personnels") + " · " +
        link("Canada", "https://www.priv.gc.ca/en/privacy-topics/privacy-laws-in-canada/02_05_d_15/") : cell)),
      tableRow(copy.marketColumns.map(() => "")),
    ].join("\n"),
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
    "## " + copy.features,
    Object.entries(copy.featureChecks).map(([id, [title, action, label]]) =>
      "- **" + title + ".** " + action + " " + link(label, featureSources[id])
    ).join("\n"),
    "## " + copy.evidence,
    copy.fields.map((field) => "- " + field + ":").join("\n"),
    "## " + copy.references,
    copy.links.map((label, index) => link(label, referenceUrls[index])).join(" · "),
  ].join("\n\n") + "\n";
}

export const privacyReview = localizedPrivacyReview("en");
