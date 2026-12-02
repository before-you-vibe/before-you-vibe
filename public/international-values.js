// The same fixtures and expected values are printed in every edition.
const fixtures = {
  money: {
    values: [
      'en-US "1,234.56" EUR = it-IT "1.234,56" EUR = 123456 × 10^-2 EUR',
      "1234 × 10^0 JPY = 1234 JPY",
      "1234 × 10^-3 KWD = 1.234 KWD",
    ],
    sources: [["Unicode CLDR", "https://www.unicode.org/cldr/charts/latest/supplemental/detailed_territory_currency_information.html"], ["Stripe", "https://docs.stripe.com/currencies"]],
  },
  dates: {
    values: [
      "2026-03-01 (DATE) → Europe/Rome = 2026-03-01, America/New_York = 2026-03-01",
      "2026-03-01T00:30:00Z → Europe/Rome = 2026-03-01 01:30, America/New_York = 2026-02-28 19:30",
    ],
    sources: [["PostgreSQL", "https://www.postgresql.org/docs/current/datatype-datetime.html"]],
  },
  schedule: {
    values: [
      "Europe/Rome 2026-03-29 02:30 → 0",
      "Europe/Rome 2026-10-25 02:30 → 2 (2026-10-25T00:30Z, 2026-10-25T01:30Z)",
    ],
    sources: [["TC39 Temporal", "https://tc39.es/proposal-temporal/docs/timezone.html"]],
  },
  language: {
    values: [
      'id = INV-42, name = "ليلى", currency = JPY, zone = America/New_York',
      "CLDR cardinal (0, 1, 2): en → other, one, other | fr → one, one, other",
    ],
    sources: [["W3C · Accept-Language", "https://www.w3.org/International/questions/qa-accept-lang-locales"], ["W3C · Bidi", "https://www.w3.org/International/articles/inline-bidi-markup/"], ["CLDR", "https://www.unicode.org/cldr/charts/latest/supplemental/language_plural_rules.html"]],
  },
};

const editions = {
  en: {
    title: "International dates, amounts and text",
    intro: "Choose the cases your product supports. Enter each fixture through its normal input or import flow. Compare the value after save and reload with what the user sees. If a currency or format is outside the input contract, expect a clear rejection and verify that the existing record stays intact.",
    money: ["Currency and decimal input", "Declare the input locale or file format before parsing. If the convention is unknown, ask how to interpret 1,234 before saving. Round-trip the EUR amount through export and import. A mixed JPY/KWD report must keep separate totals unless the product defines an explicit conversion. Check the currency scale and rounding required by the payment provider for the actual operation."],
    dates: ["Calendar date and timestamp", "Use the first value as an invoice date and the second as its submission time. Open the record in both zones. The invoice stays in the March group. Its submission belongs to February in New York when grouped by the viewer’s local month. Check numeric date components across locales."],
    schedule: ["Nonexistent and repeated times", "For an app accepting appointments in local time, enter both slots below. The number is the count of corresponding instants. Apply the agreed policy for a missing or ambiguous time and show the choice to the user. When a recurring appointment must follow the local clock, store its local time, recurrence rule and IANA zone. Save and reopen the resolved occurrence."],
    language: ["Language switching and user content", "Open the fixture, choose another supported language, then reload. The record ID, original name, currency, time zone and chosen market keep their values. Check an unsupported language and a missing message against the documented fallback. Check the cardinal plural for the UI language unless the product supplies an explicit zero message. Display the Arabic name next to the record number with directional isolation and inspect the order at phone width."],
  },
  it: {
    title: "Date, importi e testi in un prodotto internazionale",
    intro: "Scegli i casi previsti dal prodotto. Inserisci i dati dal modulo o dall’importazione abituale. Confronta il valore dopo salvataggio e riapertura con ciò che vede l’utente. Per una valuta o un formato esclusi dalle specifiche, verifica che il rifiuto sia comprensibile e che il record esistente resti intatto.",
    money: ["Valuta e separatore decimale", "Definisci la convenzione locale di inserimento o il formato del file prima di interpretare le cifre. Se la convenzione è ignota, chiedi come interpretare 1,234 prima del salvataggio. Esporta e reimporta l’importo in EUR. Un report con JPY e KWD deve tenere distinti i totali salvo una regola esplicita di conversione. Verifica per la singola operazione i decimali e gli arrotondamenti richiesti dal fornitore di pagamenti."],
    dates: ["Data di calendario e istante", "Usa il primo valore come data della fattura e il secondo come istante di invio. Apri il record nei due fusi. La fattura rimane nel gruppo di marzo. Se raggruppi gli invii per mese locale di chi legge, a New York l’invio rientra in febbraio. Confronta anno, mese e giorno nelle varie lingue."],
    schedule: ["Orari inesistenti o ripetuti", "Se l’app accetta prenotazioni in ora locale, inserisci entrambi gli orari. Il numero indica quanti istanti vi corrispondono. Applica la regola concordata per orari inesistenti o ambigui e mostra la scelta all’utente. Se un appuntamento ricorrente deve seguire l’orologio locale, conserva ora locale, regola di ricorrenza e fuso IANA. Salva e riapri la singola occorrenza risolta."],
    language: ["Cambio di lingua e contenuti dell’utente", "Apri il record, scegli un’altra lingua supportata e ricarica. ID, nome originale, valuta, fuso e mercato scelto conservano i propri valori. Prova una lingua non supportata e un messaggio mancante secondo la regola di ripiego documentata. Verifica la categoria di plurale della lingua, tenendo conto di eventuali messaggi specifici per lo zero. Isola la direzione del nome arabo accanto al numero del record e controlla l’ordine su uno schermo stretto."],
  },
  es: {
    title: "Fechas, importes y texto en un producto internacional",
    intro: "Elige los casos que admita el producto. Introduce los datos mediante el formulario o la importación habitual. Compara el valor guardado tras volver a abrirlo con lo que ve la persona usuaria. Para una moneda o un formato fuera de las especificaciones, comprueba que el rechazo sea claro y que el registro existente se conserve.",
    money: ["Moneda y separador decimal", "Define la convención regional de entrada o el formato del archivo antes de interpretar las cifras. Si desconoces la convención, confirma cómo interpretar 1,234 antes de guardar. Exporta y vuelve a importar el importe en EUR. Un informe con JPY y KWD debe mantener totales separados, salvo que el producto defina una conversión explícita. Comprueba los decimales y el redondeo que exige el proveedor de pagos para esa operación."],
    dates: ["Fecha de calendario e instante", "Usa el primer valor como fecha de factura y el segundo como instante de envío. Abre el registro en ambas zonas. La factura sigue en el grupo de marzo. Si los envíos se agrupan por mes local de quien los consulta, en Nueva York el envío corresponde a febrero. Comprueba el año, el mes y el día en los distintos idiomas."],
    schedule: ["Horas inexistentes o repetidas", "Si la aplicación admite citas en hora local, introduce ambos horarios. El número indica cuántos instantes corresponden a cada uno. Aplica la regla acordada para una hora inexistente o ambigua y muestra la opción elegida. Si una cita recurrente debe seguir la hora local, guarda esa hora, la regla de repetición y la zona IANA. Guarda y vuelve a abrir la cita concreta una vez resuelta la ambigüedad."],
    language: ["Cambio de idioma y contenido de la persona usuaria", "Abre el registro, elige otro idioma admitido y vuelve a cargar la página. El identificador, el nombre original, la moneda, la zona horaria y el mercado elegido conservan sus valores. Prueba un idioma no admitido y un mensaje ausente según la regla de reserva documentada. Comprueba la categoría de plural del idioma, teniendo en cuenta los mensajes específicos para el cero. Aísla la dirección del nombre árabe junto al número del registro y revisa el orden en una pantalla estrecha."],
  },
  "pt-BR": {
    title: "Datas, valores e textos em um produto internacional",
    intro: "Escolha os casos previstos pelo produto. Insira os dados pelo formulário ou pela importação habitual. Compare o valor salvo após reabrir o registro com o que a pessoa vê. Para uma moeda ou um formato fora das especificações, confira se a recusa é clara e se o registro existente continua intacto.",
    money: ["Moeda e separador decimal", "Defina a convenção regional de entrada ou o formato do arquivo antes de interpretar os números. Se a convenção for desconhecida, confirme como interpretar 1,234 antes de salvar. Exporte e importe novamente o valor em EUR. Um relatório com JPY e KWD deve manter totais separados, salvo quando o produto definir uma conversão explícita. Confira as casas decimais e o arredondamento exigidos pelo provedor de pagamentos para a operação."],
    dates: ["Data de calendário e instante", "Use o primeiro valor como data da fatura e o segundo como instante de envio. Abra o registro nos dois fusos. A fatura continua no grupo de março. Se os envios forem agrupados pelo mês local de quem consulta, o envio entra em fevereiro em Nova York. Confira ano, mês e dia nos diferentes idiomas."],
    schedule: ["Horários inexistentes ou repetidos", "Se o aplicativo aceitar agendamentos no horário local, insira os dois horários. O número indica quantos instantes correspondem a cada um. Aplique a regra combinada para um horário inexistente ou ambíguo e mostre a escolha à pessoa. Se um agendamento recorrente deve seguir o relógio local, armazene a hora local, a regra de recorrência e o fuso IANA. Salve e reabra a ocorrência resolvida."],
    language: ["Troca de idioma e conteúdo da pessoa usuária", "Abra o registro, escolha outro idioma disponível e recarregue a página. ID, nome original, moeda, fuso e mercado escolhido mantêm seus valores. Teste um idioma não disponível e uma mensagem ausente segundo a regra de fallback documentada. Confira a categoria de plural do idioma, considerando eventuais mensagens específicas para zero. Isole a direção do nome em árabe ao lado do número do registro e confira a ordem em uma tela estreita."],
  },
  fr: {
    title: "Dates, montants et textes dans un produit international",
    intro: "Choisis les cas prévus par le produit. Saisis les données avec le formulaire ou l’import habituel. Compare la valeur enregistrée après réouverture avec celle qui s’affiche. Pour une devise ou un format hors spécifications, vérifie que le refus est compréhensible et que l’enregistrement existant reste intact.",
    money: ["Devise et séparateur décimal", "Définis la convention régionale de saisie ou le format du fichier avant d’interpréter les chiffres. Si la convention est inconnue, demande comment interpréter 1,234 avant d’enregistrer. Exporte le montant en EUR puis importe-le à nouveau. Un rapport contenant des JPY et des KWD doit conserver des totaux distincts, sauf si le produit définit une conversion explicite. Vérifie les décimales et l’arrondi exigés par le prestataire de paiement pour cette opération."],
    dates: ["Date calendaire et instant", "Utilise la première valeur comme date de facture et la seconde comme instant d’envoi. Ouvre l’enregistrement dans les deux fuseaux. La facture reste dans le groupe de mars. Si les envois sont regroupés selon le mois local du lecteur, l’envoi appartient à février à New York. Vérifie l’année, le mois et le jour dans les différentes langues."],
    schedule: ["Heures inexistantes ou répétées", "Si l’application accepte des rendez-vous en heure locale, saisis les deux horaires. Le nombre indique combien d’instants correspondent à chacun. Applique la règle convenue pour une heure inexistante ou ambiguë et présente le choix à la personne. Si un rendez-vous récurrent doit suivre l’heure locale, conserve l’heure locale, la règle de récurrence et le fuseau IANA. Enregistre et rouvre l’occurrence ainsi déterminée."],
    language: ["Changement de langue et contenu saisi", "Ouvre l’enregistrement, choisis une autre langue disponible et recharge la page. L’identifiant, le nom d’origine, la devise, le fuseau et le marché choisi conservent leurs valeurs. Essaie une langue indisponible et un message manquant en suivant la règle de repli prévue. Vérifie la catégorie de pluriel de la langue, en tenant compte des messages spécifiques à zéro. Isole la direction du nom arabe à côté du numéro d’enregistrement et vérifie leur ordre sur un écran étroit."],
  },
};

export function internationalValuesGuide(locale) {
  const edition = editions[locale];
  const sections = Object.entries(fixtures).map(([key, { values, sources }]) => {
    const [title, instructions] = edition[key];
    const links = sources.map(([name, url]) => "[" + name + "](" + url + ")").join(" · ");
    return ["## " + title, instructions, values.map(value => "    " + value).join("\n"), links].join("\n\n");
  });
  return ["# " + edition.title, edition.intro, ...sections].join("\n\n") + "\n";
}

export function internationalValuesLink(locale, skillPath) {
  const folder = skillPath.startsWith("skills/") ? "../../reference/" : "../../";
  return "[" + editions[locale].title + "](" + folder + "international-values.md)";
}
