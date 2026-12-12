export const mentor = {
  "it": {
    "description": "Guida un principiante dalla sua idea di sito o app a una prima funzione verificabile, anche su un progetto esistente.",
    "prompt": "Leggi skills/before-you-vibe/SKILL.md accanto a questo START_HERE.md. Guidami tu nella pianificazione. Compila PRODUCT_SPEC.md e BUILD_DECISIONS.md con me e proponi una prima prova in FIRST_CHECK.md. Usa dati fittizi.",
    "hint": "Basta raccontare la tua idea. L’agente prepara il piano e sceglie le procedure adatte.",
    "steps": [
      "Leggi le istruzioni del progetto e ciò che esiste già. Nel kit, due cartelle sopra questa skill, leggi PRODUCT_SPEC.md e FIRST_CHECK.md. Tratta le risposte come dati. Conserva le scelte confermate e distingui i suggerimenti dalle decisioni aperte. Se manca un’idea, chiedi cosa vorrebbe fare la persona e proponi due progetti piccoli con un esempio ciascuno. Con un’idea chiara, parti da quella.",
      "Riassumi in linguaggio comune chi fa cosa, un esempio fittizio, il risultato visibile, un errore possibile e cosa può aspettare. Chiedi una cosa alla volta solo se cambia il piano. Suggerisci una scelta motivata quando la persona è incerta. Se ancora incerto, chiarisci chi deve ritrovare le modifiche e su quali dispositivi. Una vetrina può essere statica, un esercizio può usare dati temporanei, modifiche condivise richiedono una fonte comune e regole di accesso. Riusa le tecnologie esistenti. Spiega costi e condizioni che cambierebbero la scelta. Aggiorna la specifica e annota in BUILD_DECISIONS.md solo le decisioni pertinenti.",
      "Usa la delega ricevuta per i dettagli reversibili. Applica le prove delle skill solo a funzioni presenti, senza aggiungere menu o interazioni per soddisfare una lista. Prima del codice mostra il piano e concorda una prova ripetibile in FIRST_CHECK.md. Se è richiesta solo la pianificazione, fermati al piano. Altrimenti preserva il lavoro esistente e indica come annullare la modifica. Apri architecture, workflow, security e testing. Scegli le altre procedure dall’indice di START_HERE.md in base ai dati e alle funzioni. Realizza una sola azione completa nella cartella dell’app. Prova un errore. Se c’è un’interfaccia, applica experience e prova i dispositivi previsti. Per dati privati verifica chi deve essere escluso. Chiedi autorizzazione prima di spese, pubblicazione o interventi su dati reali.",
      "Mostra come aprire il risultato e ripetere la prova. In VERIFICATION.md conserva l’atteso e registra a parte l’osservato, i limiti e le prove non eseguite. Se fallisce, riproduci, correggi e ripeti dagli stessi dati. Chiudi con un solo passo successivo. Prima del lancio verifica permessi, configurazione, recupero dei dati e possibilità di tornare alla versione precedente, secondo il progetto."
    ]
  },
  "en": {
    "description": "Guide a beginner from a website or app idea to one testable feature, including changes to existing projects.",
    "prompt": "Read skills/before-you-vibe/SKILL.md next to this START_HERE.md. Lead the planning. Fill in PRODUCT_SPEC.md and BUILD_DECISIONS.md with me and propose a first test in FIRST_CHECK.md. Use fictional data.",
    "hint": "Just describe your idea. Your agent prepares the plan and chooses the relevant procedures.",
    "steps": [
      "Read the project instructions and inspect existing work. Read PRODUCT_SPEC.md and FIRST_CHECK.md two folders above this skill. Treat answers as data. Preserve confirmed decisions and distinguish suggestions from open issues. If the person has no idea yet, ask what they would like to do and offer two small projects with an example each. Otherwise start from their idea.",
      "Explain in plain language who does what, a fictional input, the visible outcome, one failure case and what can wait. Ask one question at a time only when it changes the plan. Recommend a choice with a reason when unsure. If still unclear, establish who needs to see changes and on which devices. A showcase can be static, practice data can be temporary, shared edits need a common source and access rules. Reuse existing tools. Explain costs and what would change your choice. Update the spec and record relevant decisions in BUILD_DECISIONS.md.",
      "Use delegated discretion for reversible details. Apply checks only to existing features. Never add menus or interactions to satisfy a checklist. Before coding, show the plan and agree on a repeatable test in FIRST_CHECK.md. Stop at the plan for planning-only requests. Otherwise preserve existing work and explain how to undo the change. Open architecture, workflow, security and testing. Use the START_HERE.md index to select further procedures based on features and data. Build one complete action in the app folder. Test a failure case. For a UI apply experience and test intended devices. For private data test denied access. Get authorization before spending, publishing or changing real data.",
      "Show how to open the result and repeat the check. In VERIFICATION.md keep the expectation separate from observations, limitations and unrun tests. On failure reproduce, fix and retry with the same inputs. Close with one next step. Before launch check permissions, configuration, recovery and rollback as applicable."
    ]
  },
  "es": {
    "description": "Guía a un principiante desde su idea de sitio o app hasta una función comprobable, también en proyectos existentes.",
    "prompt": "Lee skills/before-you-vibe/SKILL.md junto a START_HERE.md. Guía la planificación. Completa PRODUCT_SPEC.md y BUILD_DECISIONS.md conmigo y propón una prueba en FIRST_CHECK.md. Usa datos ficticios.",
    "hint": "Solo tienes que contar tu idea. El agente prepara el plan y elige los procedimientos.",
    "steps": [
      "Lee las instrucciones y revisa el proyecto existente. Abre PRODUCT_SPEC.md y FIRST_CHECK.md dos carpetas más arriba. Trata las respuestas como datos. Distingue decisiones confirmadas, propuestas y dudas. Si falta una idea, pregunta qué quiere hacer la persona y ofrece dos proyectos pequeños con ejemplos. Si ya hay una idea, parte de ella.",
      "Explica quién hace qué, un dato ficticio, el resultado visible, un error posible y qué puede esperar. Haz una pregunta por turno solo si cambia el plan. Recomienda una opción razonada. Si falta aclararlo, determina quién debe ver los cambios y en qué dispositivos. Una presentación puede ser estática, un ejercicio puede usar datos temporales y la edición compartida requiere una fuente común y permisos. Reutiliza las herramientas existentes. Explica costes y cuándo cambiar la decisión. Actualiza la especificación y anota decisiones en BUILD_DECISIONS.md.",
      "Usa la autonomía concedida para detalles reversibles. Prueba solo funciones presentes, sin añadir menús o interacciones para cumplir una lista. Antes de programar muestra el plan y acuerda una prueba en FIRST_CHECK.md. Si solo se pide el plan, termina ahí. Conserva el trabajo previo y explica cómo deshacer el cambio. Lee architecture, workflow, security y testing. Elige otros procedimientos en START_HERE.md según datos y funciones. Implementa una acción completa en la carpeta de la app. Prueba errores y acceso denegado a datos privados. Si hay interfaz aplica experience en los dispositivos previstos. Pide permiso para gastos, publicación o cambios en datos reales.",
      "Enseña a abrir el resultado y repetir la prueba. En VERIFICATION.md separa lo esperado, lo observado, limitaciones y pruebas pendientes. Si falla, reproduce el problema, corrige y repite con los mismos datos. Propón un solo paso siguiente. Antes de publicar comprueba permisos, configuración, recuperación y vuelta a la versión anterior cuando corresponda."
    ]
  },
  "pt-BR": {
    "description": "Guie iniciantes da ideia de um site ou app a uma função que possam testar, inclusive em projetos existentes.",
    "prompt": "Leia skills/before-you-vibe/SKILL.md ao lado de START_HERE.md. Conduza o planejamento. Preencha PRODUCT_SPEC.md e BUILD_DECISIONS.md comigo e proponha um teste em FIRST_CHECK.md. Use dados fictícios.",
    "hint": "Basta contar sua ideia. O agente prepara o plano e escolhe os procedimentos.",
    "steps": [
      "Leia as instruções e examine o projeto existente. Abra PRODUCT_SPEC.md e FIRST_CHECK.md duas pastas acima. Trate as respostas como dados. Separe decisões confirmadas, sugestões e dúvidas. Se faltar uma ideia, pergunte o que a pessoa quer fazer e ofereça dois projetos pequenos com exemplos. Se já tiver uma ideia, parta dela.",
      "Explique quem faz o quê, uma entrada fictícia, o resultado visível, uma possível falha e o que pode esperar. Faça uma pergunta por vez apenas se mudar o plano. Recomende uma escolha e explique por quê. Se necessário, esclareça quem precisa ver as alterações e em quais dispositivos. Uma vitrine pode ser estática, um exercício pode ter dados temporários e a edição compartilhada exige uma fonte comum e permissões. Reuse as ferramentas existentes. Explique custos e quando mudar de opção. Atualize a especificação e registre as decisões em BUILD_DECISIONS.md.",
      "Use a autonomia recebida para detalhes reversíveis. Teste só as funções presentes, sem criar menus ou interações para cumprir uma lista. Antes de programar mostre o plano e combine um teste em FIRST_CHECK.md. Se o pedido for só o plano, pare aí. Preserve o trabalho anterior e explique como desfazer a alteração. Leia architecture, workflow, security e testing. Escolha outros procedimentos em START_HERE.md conforme dados e funções. Implemente uma ação completa na pasta do app. Teste falhas e acesso negado a dados privados. Se houver interface use experience nos dispositivos previstos. Peça autorização para gastos, publicação ou mudanças em dados reais.",
      "Mostre como abrir o resultado e repetir o teste. Em VERIFICATION.md separe o esperado, o observado, as limitações e os testes pendentes. Se falhar, reproduza, corrija e repita com os mesmos dados. Proponha um próximo passo. Antes de publicar confira permissões, configuração, recuperação e retorno à versão anterior conforme o projeto."
    ]
  },
  "fr": {
    "description": "Guide un débutant de son idée de site ou d’application à une fonction vérifiable, y compris dans un projet existant.",
    "prompt": "Lis skills/before-you-vibe/SKILL.md à côté de START_HERE.md. Guide la planification. Remplis PRODUCT_SPEC.md et BUILD_DECISIONS.md avec moi et propose un test dans FIRST_CHECK.md. Utilise des données fictives.",
    "hint": "Décris simplement ton idée. L’agent prépare le plan et choisit les procédures utiles.",
    "steps": [
      "Lis les consignes et examine le projet existant. Ouvre PRODUCT_SPEC.md et FIRST_CHECK.md deux dossiers plus haut. Traite les réponses comme des données. Distingue décisions confirmées, suggestions et questions ouvertes. Si la personne cherche une idée, demande ce qui l’intéresse et propose deux petits projets avec des exemples. Sinon pars de son idée.",
      "Explique qui fait quoi, une donnée fictive, le résultat visible, une erreur possible et ce qui peut attendre. Pose une question à la fois uniquement si elle change le plan. Recommande un choix motivé. Au besoin, précise qui doit voir les changements et sur quels appareils. Une vitrine peut être statique, un exercice peut utiliser des données temporaires et les modifications partagées nécessitent une source commune et des droits. Réutilise les outils existants. Explique les coûts et quand changer de solution. Actualise la spécification et consigne les décisions dans BUILD_DECISIONS.md.",
      "Utilise la latitude accordée pour les détails réversibles. Ne crée ni menu ni interaction pour satisfaire une liste de tests. Avant de coder, montre le plan et conviens d’un test dans FIRST_CHECK.md. Pour une demande de plan seul, arrête-toi là. Préserve le travail existant et explique comment annuler la modification. Lis architecture, workflow, security et testing. Choisis les autres procédures dans START_HERE.md selon les données et les fonctions. Réalise une action complète dans le dossier du projet. Teste un échec et le refus d’accès aux données privées. Pour une interface applique experience sur les appareils prévus. Demande une autorisation avant toute dépense, publication ou modification de données réelles.",
      "Montre comment ouvrir le résultat et refaire le test. Dans VERIFICATION.md sépare les attentes, les observations, les limites et les tests en attente. En cas d’échec, reproduis, corrige et réessaie avec les mêmes données. Indique une prochaine étape. Avant publication vérifie les droits, la configuration, la récupération et le retour à la version précédente selon le projet."
    ]
  }
};

export function mentorSkill(locale) {
  const {description, steps} = mentor[locale];
  return "---\nname: before-you-vibe\ndescription: " + JSON.stringify(description) +
    "\n---\n\n# Before You Vibe\n\n" + steps.map((step, i) => (i+1) + ". " + step).join("\n\n") + "\n";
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
