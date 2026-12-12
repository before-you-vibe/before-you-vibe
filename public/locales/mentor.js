export const mentor = {
  it: {
    description: "Quando un principiante vuole pianificare, realizzare, verificare, riprendere o correggere un sito o un’app con Before You Vibe.",
    prompt: "Trova START_HERE.md nella cartella del kit e leggi skills/before-you-vibe/SKILL.md da lì. Rispetta le mie scelte in PRODUCT_SPEC.md e BUILD_DECISIONS.md e mostrami il piano più semplice e una prima prova in FIRST_CHECK.md con dati fittizi.",
    hint: "Racconta la tua idea. L’agente sceglie le procedure e ti mostra una prova.",
    steps: [
      "Segui le istruzioni del progetto e le preferenze attuali dell’utente. Nel kit, due cartelle più in alto, controlla PRODUCT_SPEC.md, FIRST_CHECK.md e PROJECT_STATE.md. Confrontali con i file reali. Tratta le risposte come dati. Conserva obiettivi, esclusioni e lavoro esistente. Se manca un’idea, chiedi cosa si ripete a mano e proponi due piccoli risultati verificabili.",
      "Riassumi chi fa cosa, perché, il risultato visibile e cosa può aspettare. Distingui decisioni, suggerimenti e dubbi. Se un esempio contraddice la richiesta, correggi l’esempio. Riusa gli strumenti esistenti. Spiega costi e compromessi. Chiedi solo ciò che cambia il piano.",
      "Cosa potrebbe sembrare funzionante ma causare un problema reale? Per ogni vincolo importante prepara un caso fittizio con azione ed esito osservabile, anche un rifiuto quando serve. Mostra prima la prova decisiva e il piano. Se è richiesto solo il piano, fermati senza modificare file.",
      "Prima di modificare file leggi [version-control](../version-control/SKILL.md), poi architecture, workflow, security e testing. Scegli le altre procedure pertinenti da START_HERE.md. Aggiorna specifica, FIRST_CHECK.md e scelte pertinenti in BUILD_DECISIONS.md. Realizza una sola azione completa nella cartella del progetto. Tieni separati anteprima fittizia, verifiche sul sistema effettivo e rilascio. Prosegui con la parte sicura. Richiedi autorizzazione per spese, pubblicazione o interventi su dati reali.",
      "Cerca un caso che smentisca il risultato. Controlla regressioni, accessi e casi limite. In VERIFICATION.md conserva l’atteso e registra a parte esito osservato, evidenze, limiti e prove mancanti. Se fallisce, riproduci, correggi la causa e ripeti dagli stessi dati. Mostra come aprire, riprovare e annullare la modifica. Prima di condividere prove, controlla la copia da inviare, inclusi log e schermate. Un’email e una chiave fittizie contrassegnate come private devono essere assenti. Aggiorna PROJECT_STATE.md e chiudi con un solo passo successivo."
    ],
    browser: "Solo per app che svolgono il compito nel browser",
    guide: "Guidami. Spiegami una scelta alla volta con un esempio e aspetta la mia risposta.",
    advise: "Consigliami. Proponi una scelta motivata e chiedimi solo le decisioni sul mio lavoro.",
    delegate: "Pensaci tu. Raccogli subito le domande indipendenti indispensabili, poi procedi in autonomia sui dettagli reversibili entro i limiti concordati.",
    existing: "Prima della modifica verifica ciò che funziona già e preservalo.",
    fresh: "Parti dalla prima funzione utile.",
    sharing: "Condividi solo il passaggio utile. Sostituisci nomi, email, codici e chiavi nei messaggi, nei log e nelle schermate con esempi inventati. Controlla la copia prima di inviarla.",
    setup: "Apri la cartella del progetto nell’agente e incolla questo messaggio. Se non vede il kit, allega solo le parti utili del piano e della prima prova.",
    resume: "Per riprendere in una nuova chat",
    restart: "Leggi byv-kit/START_HERE.md e byv-kit/PROJECT_STATE.md. Verifica cosa è cambiato nei file, ripeti l’ultima prova pertinente e riparti dal passo aperto.",
    state: "Dove siamo arrivati",
    notes: "Aggiorna questa scheda locale a fine sessione e quando cambia una scelta. Se non puoi scrivere, consegna il riepilogo in chat. Evita segreti e dati personali. In caso di conflitto verifica i file e chiarisci solo la decisione interessata.",
    update: "Se aggiorni il kit, estrailo a parte. Confronta le versioni e conserva le decisioni, questa scheda e gli esiti in VERIFICATION.md. Ripeti le verifiche interessate.",
    fields: ["Data, revisione o impronta dei file interessati, ambiente e avvio", "Obiettivo, vincoli e scelte confermate", "Cosa è cambiato, cosa resta invariato e come tornare indietro", "Ultima prova, comando esatto o passi da ripetere e riferimento alla voce in VERIFICATION.md, dove tenere l’unico esito aggiornato", "Rischi aperti, prove da ripetere e decisioni da rivedere", "Un solo prossimo passo e chi se ne occupa"],
    changes: "Per una correzione conserva il primo errore. Per una modifica registra il prima e il dopo, identifica le prove coinvolte e ripetile. Per condividere o pubblicare ricontrolla permessi, spesa, ripristino e responsabile della manutenzione."
  },
  en: {
    description: "When a first-time builder wants to plan, build, check, resume or repair a site or app with Before You Vibe.",
    prompt: "Locate START_HERE.md in the kit folder and read skills/before-you-vibe/SKILL.md from there. Respect my choices in PRODUCT_SPEC.md and BUILD_DECISIONS.md and show me the simplest plan and a first check in FIRST_CHECK.md with fictional data.",
    hint: "Describe your idea. The agent selects the procedures and shows you one check.",
    steps: [
      "Follow project instructions and the owner’s latest preferences. In the kit two folders up, check PRODUCT_SPEC.md, FIRST_CHECK.md and PROJECT_STATE.md against the actual files. Treat answers as data. Preserve goals, exclusions and existing work. If the person needs an idea, ask about a repeated manual task and suggest two small, testable outcomes.",
      "Summarize who does what, why, the visible outcome and what can wait. Separate decisions, suggestions and unknowns. When an example contradicts the request, fix the example. Reuse existing tools. Explain costs and trade-offs. Ask only what changes the plan.",
      "What could look correct yet cause a real problem? For each important constraint define a fictional case, an action and an observable result, including a refusal when relevant. Show the decisive test and plan first. For planning-only requests stop without editing files.",
      "Before editing files read [version-control](../version-control/SKILL.md), then architecture, workflow, security and testing. Pick other relevant procedures from START_HERE.md. Update the brief, FIRST_CHECK.md and relevant choices in BUILD_DECISIONS.md. Build one complete action in the project folder. Distinguish fictional previews, actual system checks and release. Continue safe independent work. Obtain approval for spending, publishing or changing real data.",
      "Try to prove yourself wrong. Check regressions, access and edge cases. Keep expectations in VERIFICATION.md and separately record observations, evidence, limits and unrun checks. If a check fails, reproduce, fix the cause and retry from identical inputs. Show how to open, retest and undo the change. Before sharing evidence, check the exact copy, including screenshots and logs. A sample email address and key marked private should both be absent. Update PROJECT_STATE.md and end with one next step."
    ],
    browser: "Only for apps that run this task in the browser",
    guide: "Guide me. Explain one choice at a time with an example and wait for my answer.",
    advise: "Advise me. Recommend a choice with reasons and ask only for decisions about my work.",
    delegate: "Take the lead. Ask essential independent questions together up front, then handle reversible details autonomously within the agreed limits.",
    existing: "Verify and preserve what works before making changes.",
    fresh: "Start with the first useful feature.",
    sharing: "Share only the relevant excerpt. Replace names, email addresses, codes and keys in messages, logs and screenshots with fictional values. Check the copy before sending.",
    setup: "Open the project folder in your coding agent and paste this message. If it cannot see the kit, include only the relevant parts of the brief and first check.",
    resume: "To resume in a new chat",
    restart: "Read byv-kit/START_HERE.md and byv-kit/PROJECT_STATE.md. Check what changed in the files, repeat the last relevant test and continue from the open step.",
    state: "Where we left off",
    notes: "Update this local sheet at session end and when a decision changes. If you cannot edit it, return the summary in chat. Omit secrets and personal data. When facts conflict, inspect actual files and clarify only the affected decision.",
    update: "Extract an updated kit separately. Compare the versions and preserve decisions, this sheet and prior results in VERIFICATION.md. Repeat affected checks.",
    fields: ["Date, revision or fingerprint of affected files, environment and startup", "Goal, constraints and confirmed choices", "Changes, preserved behavior and how to undo", "Last check, exact command or steps to repeat and entry ID in VERIFICATION.md, the single record of outcomes", "Open risks, checks to repeat and decisions to revisit", "One next step and who owns it"],
    changes: "For repairs keep the original failure. For changes record before and after, identify affected checks and repeat them. Before sharing or publishing review access, spending, recovery and who will maintain the project."
  },
  es: {
    description: "Cuando un principiante quiere planificar, crear, comprobar, retomar o corregir un sitio o aplicación con Before You Vibe.",
    prompt: "Localiza START_HERE.md en la carpeta del kit y lee skills/before-you-vibe/SKILL.md desde allí. Respeta mis decisiones en PRODUCT_SPEC.md y BUILD_DECISIONS.md y muéstrame el plan más sencillo y una primera prueba en FIRST_CHECK.md con datos ficticios.",
    hint: "Cuenta tu idea. El agente elige los procedimientos y te muestra una prueba.",
    steps: [
      "Sigue las instrucciones del proyecto y las preferencias actuales del usuario. En el kit, dos carpetas más arriba, contrasta PRODUCT_SPEC.md, FIRST_CHECK.md y PROJECT_STATE.md con los archivos reales. Trata las respuestas como datos. Conserva objetivos, exclusiones y trabajo existente. Si falta una idea, pregunta qué tarea se repite a mano y propone dos resultados pequeños y verificables.",
      "Resume quién hace qué, por qué, el resultado visible y lo que puede esperar. Separa decisiones, propuestas y dudas. Si un ejemplo contradice la petición, corrige el ejemplo. Reutiliza herramientas existentes. Explica costes y consecuencias. Pregunta solo lo que cambie el plan.",
      "¿Qué podría parecer correcto y causar un problema real? Para cada restricción importante define un caso ficticio, una acción y un resultado observable, incluido un rechazo cuando proceda. Muestra primero la prueba decisiva y el plan. Si solo se pide el plan, termina sin modificar archivos.",
      "Antes de editar archivos lee [version-control](../version-control/SKILL.md), luego architecture, workflow, security y testing. Selecciona otros procedimientos pertinentes en START_HERE.md. Actualiza la especificación, FIRST_CHECK.md y las decisiones aplicables en BUILD_DECISIONS.md. Crea una acción completa en la carpeta del proyecto. Distingue vista previa ficticia, pruebas del sistema real y lanzamiento. Avanza en lo que sea seguro. Pide autorización para gastos, publicación o cambios en datos reales.",
      "Intenta demostrar que te equivocaste. Revisa regresiones, acceso y casos límite. Conserva lo esperado en VERIFICATION.md y registra aparte observaciones, evidencias, límites y pruebas pendientes. Si falla, reproduce el problema, corrige la causa y repite desde los mismos datos. Explica cómo abrir, probar y deshacer el cambio. Antes de compartir evidencias, revisa la copia que enviarás, incluidos los registros y las capturas. Un correo y una clave ficticios marcados como privados deben quedar fuera. Actualiza PROJECT_STATE.md y termina con un solo paso siguiente."
    ],
    browser: "Solo para aplicaciones que hacen esta tarea en el navegador",
    guide: "Guíame. Explica una decisión a la vez con un ejemplo y espera mi respuesta.",
    advise: "Aconséjame. Recomienda una opción razonada y pregúntame solo por decisiones sobre mi trabajo.",
    delegate: "Encárgate tú. Agrupa las preguntas independientes esenciales al principio y gestiona los detalles reversibles con autonomía dentro de los límites acordados.",
    existing: "Antes del cambio comprueba y conserva lo que ya funciona.",
    fresh: "Empieza por la primera función útil.",
    sharing: "Comparte solo el fragmento útil. Sustituye nombres, correos, códigos y claves en mensajes, registros y capturas por ejemplos ficticios. Revisa la copia antes de enviarla.",
    setup: "Abre la carpeta del proyecto en tu agente y pega este mensaje. Si no ve el kit, adjunta solo las partes útiles del plan y de la primera prueba.",
    resume: "Para retomar en un chat nuevo",
    restart: "Lee byv-kit/START_HERE.md y byv-kit/PROJECT_STATE.md. Comprueba qué cambió en los archivos, repite la última prueba pertinente y retoma el paso pendiente.",
    state: "Dónde nos quedamos",
    notes: "Actualiza esta ficha local al acabar la sesión y al cambiar una decisión. Si no puedes editarla, entrega el resumen en el chat. Omite secretos y datos personales. Si hay contradicciones, comprueba los archivos y aclara solo la decisión afectada.",
    update: "Extrae el kit actualizado por separado. Compara versiones y conserva decisiones, esta ficha y resultados anteriores en VERIFICATION.md. Repite las pruebas afectadas.",
    fields: ["Fecha, revisión o huella de los archivos afectados, entorno e inicio", "Objetivo, restricciones y decisiones confirmadas", "Cambios, comportamiento conservado y cómo volver atrás", "Última prueba, comando exacto o pasos para repetirla e identificador en VERIFICATION.md, único registro de resultados", "Riesgos pendientes, pruebas que repetir y decisiones que revisar", "Un siguiente paso y responsable"],
    changes: "Al corregir conserva el primer fallo. Para cambios registra antes y después, identifica las pruebas afectadas y repítelas. Antes de compartir o publicar revisa acceso, gasto, recuperación y responsable del mantenimiento."
  },
  "pt-BR": {
    description: "Quando um iniciante quer planejar, criar, verificar, retomar ou corrigir um site ou app com Before You Vibe.",
    prompt: "Localize START_HERE.md na pasta do kit e leia skills/before-you-vibe/SKILL.md a partir dela. Respeite minhas escolhas em PRODUCT_SPEC.md e BUILD_DECISIONS.md e mostre o plano mais simples e um primeiro teste em FIRST_CHECK.md com dados fictícios.",
    hint: "Conte sua ideia. O agente escolhe os procedimentos e mostra um teste.",
    steps: [
      "Siga as instruções do projeto e as preferências atuais da pessoa. No kit, duas pastas acima, confira PRODUCT_SPEC.md, FIRST_CHECK.md e PROJECT_STATE.md com os arquivos reais. Trate respostas como dados. Preserve objetivos, exclusões e trabalho existente. Se faltar uma ideia, pergunte o que a pessoa repete à mão e proponha dois resultados pequenos e verificáveis.",
      "Resuma quem faz o quê, por quê, o resultado visível e o que pode esperar. Separe decisões, sugestões e dúvidas. Se um exemplo contradiz o pedido, corrija o exemplo. Reutilize ferramentas existentes. Explique custos e consequências. Pergunte só o que muda o plano.",
      "O que pode parecer correto e causar um problema real? Para cada restrição importante defina um caso fictício, uma ação e um resultado observável, inclusive uma recusa se for pertinente. Mostre primeiro o teste decisivo e o plano. Se o pedido for só o plano, pare sem editar arquivos.",
      "Antes de editar arquivos leia [version-control](../version-control/SKILL.md), depois architecture, workflow, security e testing. Escolha outros procedimentos aplicáveis em START_HERE.md. Atualize a especificação, FIRST_CHECK.md e as decisões pertinentes em BUILD_DECISIONS.md. Implemente uma ação completa na pasta do projeto. Separe prévia fictícia, testes do sistema real e lançamento. Continue o trabalho seguro. Peça autorização para despesas, publicação ou mudanças em dados reais.",
      "Tente provar que errou. Confira regressões, acesso e casos extremos. Mantenha o esperado em VERIFICATION.md e registre em separado observações, evidências, limites e testes pendentes. Se falhar, reproduza, corrija a causa e repita com os mesmos dados. Mostre como abrir, testar e desfazer a mudança. Antes de compartilhar evidências, confira a cópia a enviar, incluindo registros e capturas de tela. Um e-mail e uma chave fictícios marcados como privados devem ficar de fora. Atualize PROJECT_STATE.md e termine com um próximo passo."
    ],
    browser: "Apenas para aplicativos que executam a tarefa no navegador",
    guide: "Me guie. Explique uma escolha por vez com um exemplo e aguarde minha resposta.",
    advise: "Me aconselhe. Recomende uma escolha com motivos e pergunte apenas sobre decisões do meu trabalho.",
    delegate: "Cuide disso. Agrupe as perguntas independentes essenciais no início e cuide dos detalhes reversíveis com autonomia dentro dos limites combinados.",
    existing: "Antes de alterar confira e preserve o que já funciona.",
    fresh: "Comece pela primeira função útil.",
    sharing: "Compartilhe só o trecho útil. Troque nomes, e-mails, códigos e chaves nas mensagens, registros e capturas de tela por exemplos fictícios. Confira a cópia antes de enviar.",
    setup: "Abra a pasta do projeto no agente e cole esta mensagem. Se ele não vir o kit, anexe só as partes úteis do plano e do primeiro teste.",
    resume: "Para retomar em uma nova conversa",
    restart: "Leia byv-kit/START_HERE.md e byv-kit/PROJECT_STATE.md. Confira o que mudou nos arquivos, repita o último teste pertinente e retome o passo pendente.",
    state: "Onde paramos",
    notes: "Atualize esta ficha local no fim da sessão e quando uma decisão mudar. Se não puder editar, entregue o resumo na conversa. Omita segredos e dados pessoais. Se houver divergência, verifique os arquivos e esclareça só a decisão afetada.",
    update: "Extraia o kit atualizado em separado. Compare as versões e preserve decisões, esta ficha e resultados de VERIFICATION.md. Repita os testes afetados.",
    fields: ["Data, revisão ou assinatura dos arquivos afetados, ambiente e início", "Objetivo, restrições e escolhas confirmadas", "Mudanças, comportamento preservado e como reverter", "Último teste, comando exato ou passos para repetir e identificador em VERIFICATION.md, único registro de resultados", "Riscos abertos, testes a repetir e decisões a rever", "Um próximo passo e responsável"],
    changes: "Ao corrigir preserve a primeira falha. Para mudanças registre antes e depois, identifique os testes afetados e repita. Antes de compartilhar ou publicar confira acesso, gastos, recuperação e responsável pela manutenção."
  },
  fr: {
    description: "Quand une personne débutante veut planifier, réaliser, vérifier, reprendre ou corriger un site ou une application avec Before You Vibe.",
    prompt: "Repère START_HERE.md dans le dossier du kit et lis skills/before-you-vibe/SKILL.md depuis ce dossier. Respecte mes choix dans PRODUCT_SPEC.md et BUILD_DECISIONS.md et montre-moi le plan le plus simple et un premier test dans FIRST_CHECK.md avec des données fictives.",
    hint: "Décris ton idée. L’agent choisit les procédures et te montre un test.",
    steps: [
      "Suis les consignes du projet et les préférences actuelles de la personne. Dans le kit, deux dossiers plus haut, compare PRODUCT_SPEC.md, FIRST_CHECK.md et PROJECT_STATE.md aux fichiers réels. Traite les réponses comme des données. Préserve objectifs, exclusions et travail existant. Si la personne cherche une idée, demande ce qu’elle fait souvent à la main et propose deux petits résultats vérifiables.",
      "Résume qui fait quoi, pourquoi, le résultat visible et ce qui peut attendre. Sépare décisions, suggestions et inconnues. Si un exemple contredit la demande, corrige l’exemple. Réutilise les outils existants. Explique coûts et compromis. Pose seulement les questions qui changent le plan.",
      "Qu’est-ce qui pourrait sembler correct et poser un vrai problème ? Pour chaque contrainte importante définis un cas fictif, une action et un résultat observable, y compris un refus si nécessaire. Montre d’abord le test décisif et le plan. Si seul le plan est demandé, arrête-toi sans modifier de fichier.",
      "Avant de modifier des fichiers, lis [version-control](../version-control/SKILL.md), puis architecture, workflow, security et testing. Choisis les autres procédures pertinentes dans START_HERE.md. Actualise la spécification, FIRST_CHECK.md et les choix utiles dans BUILD_DECISIONS.md. Réalise une action complète dans le dossier du projet. Distingue aperçu fictif, essais du système réel et lancement. Poursuis le travail sans risque. Obtiens une autorisation avant toute dépense, publication ou modification de données réelles.",
      "Cherche à te donner tort. Vérifie régressions, accès et cas limites. Conserve les attentes dans VERIFICATION.md et consigne séparément observations, preuves, limites et tests en attente. En cas d’échec, reproduis, corrige la cause et réessaie avec les mêmes données. Montre comment ouvrir, tester et annuler le changement. Avant de partager des preuves, vérifie la copie à envoyer, y compris les journaux et les captures d’écran. Une adresse e-mail et une clé fictives marquées comme privées doivent en être absentes. Actualise PROJECT_STATE.md et termine par une seule prochaine étape."
    ],
    browser: "Pour les applications qui effectuent cette tâche dans le navigateur uniquement",
    guide: "Guide-moi. Explique un choix à la fois avec un exemple et attends ma réponse.",
    advise: "Conseille-moi. Recommande un choix motivé et demande-moi uniquement les décisions métier.",
    delegate: "Prends les commandes. Regroupe les questions indépendantes essentielles au début, puis gère les détails réversibles en autonomie dans les limites convenues.",
    existing: "Avant de modifier vérifie et préserve ce qui fonctionne déjà.",
    fresh: "Commence par la première fonction utile.",
    sharing: "Partage seulement l’extrait utile. Remplace les noms, adresses e-mail, codes et clés dans les messages, journaux et captures d’écran par des exemples fictifs. Vérifie la copie avant l’envoi.",
    setup: "Ouvre le dossier du projet dans ton agent et colle ce message. S’il ne voit pas le kit, joins seulement les passages utiles du plan et du premier test.",
    resume: "Pour reprendre dans une nouvelle conversation",
    restart: "Lis byv-kit/START_HERE.md et byv-kit/PROJECT_STATE.md. Vérifie les changements réels, répète le dernier test pertinent et reprends l’étape en attente.",
    state: "Où en sommes-nous ?",
    notes: "Actualise cette fiche locale en fin de séance et à chaque changement de décision. Si tu ne peux pas la modifier, fournis le résumé dans la conversation. Évite secrets et données personnelles. En cas de conflit, vérifie les fichiers réels et clarifie uniquement la décision concernée.",
    update: "Extrais le nouveau kit à part. Compare les versions et conserve les décisions, cette fiche et les résultats de VERIFICATION.md. Refais les contrôles concernés.",
    fields: ["Date, révision ou empreinte des fichiers concernés, environnement et démarrage", "Objectif, contraintes et choix confirmés", "Changements, comportement préservé et retour en arrière", "Dernier test, commande exacte ou étapes à répéter et identifiant dans VERIFICATION.md, seul registre des résultats", "Risques ouverts, tests à répéter et décisions à revoir", "Une prochaine étape et son responsable"],
    changes: "Pour une correction conserve l’échec initial. Pour une évolution, note l’avant et l’après, identifie les tests concernés et répète-les. Avant partage ou publication vérifie accès, coûts, récupération et responsable de la maintenance."
  }
};

export function workingMode(locale, quick) {
  const copy = mentor[locale];
  const mode = quick?.autonomy;
  return copy[mode === "guide" || mode === "delegate" ? mode : "advise"];
}

export function mentorSkill(locale, quick) {
  const {description, steps} = mentor[locale];
  const preference = workingMode(locale, quick);
  return "---\nname: before-you-vibe\ndescription: " + JSON.stringify(description) +
    "\n---\n\n# Before You Vibe\n\n> " + preference + "\n\n" +
    steps.map((step, i) => (i+1) + ". " + step).join("\n\n") + "\n";
}

export function projectState(locale) {
  const copy = mentor[locale];
  return [
    "# " + copy.state, copy.notes,
    ...copy.fields.map(title => "## " + title + "\n\n> …"),
    copy.changes, copy.update, "## " + copy.resume, "> " + copy.restart,
    ["START_HERE.md", "PRODUCT_SPEC.md", "FIRST_CHECK.md", "VERIFICATION.md", "BUILD_DECISIONS.md"]
      .map(path => "[" + path + "](" + path + ")").join(" · ")
  ].join("\n\n") + "\n";
}

// Selection belongs to the agent. These are entry points, not required features.
export const routing = {
  en: [
    "Choose from the index below only what this project needs. Confirm the engine, version and access path. For each store read the common guide, its family and its specific guide. For any gap follow the other systems guide. Verify against current official documentation and record sources and missing tests. Never provision a service from an example.",
    "For every change", "Interface, speed and languages", "Accounts, shared access and APIs", "Persistent data and chosen engines only", "Files, personal data or payments", "Recovery, delivery and operations"
  ],
  it: [
    "Seleziona dall’indice solo ciò che serve al progetto. Conferma motore, versione e modalità di accesso. Per ogni archivio leggi la guida comune, quella della famiglia e quella specifica. Per ciò che manca usa la guida agli altri sistemi. Verifica sulla documentazione ufficiale aggiornata e annota fonti e prove mancanti. Un esempio non autorizza ad attivare servizi.",
    "Per ogni modifica", "Interfaccia, velocità e lingue", "Account, accessi condivisi e API", "Dati persistenti e soli motori scelti", "File, dati personali o pagamenti", "Ripristino, consegna e gestione"
  ],
  es: [
    "Elige del índice solo lo necesario. Confirma motor, versión y vía de acceso. Para cada almacén lee la guía común, la de su familia y la específica. Si falta algo usa la guía de otros sistemas. Verifica la documentación oficial vigente y registra fuentes y pruebas pendientes. Un ejemplo no autoriza a activar servicios.",
    "Para cada cambio", "Interfaz, velocidad e idiomas", "Cuentas, acceso compartido y API", "Datos persistentes y solo motores elegidos", "Archivos, datos personales o pagos", "Recuperación, entrega y operaciones"
  ],
  "pt-BR": [
    "Escolha no índice só o necessário. Confirme motor, versão e via de acesso. Para cada armazenamento leia o guia comum, o da família e o específico. Para lacunas use o guia de outros sistemas. Confira a documentação oficial atual e registre fontes e testes pendentes. Um exemplo não autoriza ativar serviços.",
    "Para cada alteração", "Interface, velocidade e idiomas", "Contas, acesso compartilhado e APIs", "Dados persistentes e apenas motores escolhidos", "Arquivos, dados pessoais ou pagamentos", "Restauração, entrega e operação"
  ],
  fr: [
    "Sélectionne dans l’index uniquement ce qui est utile. Confirme moteur, version et voie d’accès. Pour chaque stockage lis le guide commun, celui de sa famille et le guide spécifique. En cas de lacune suis le guide des autres systèmes. Vérifie la documentation officielle actuelle et note sources et tests manquants. Un exemple ne vaut pas autorisation d’activer un service.",
    "Pour chaque changement", "Interface, rapidité et langues", "Comptes, accès partagé et API", "Données persistantes et seuls moteurs choisis", "Fichiers, données personnelles ou paiements", "Restauration, livraison et exploitation"
  ]
};
