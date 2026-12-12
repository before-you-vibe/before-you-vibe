import { normalizeLocale } from "./i18n.js";
import { dependencyLink } from "./locales/dependencies.js";

// Link only to procedures selected for this export. The full library offers all alternatives.
const topics = [
  ["architecture", "records", "data-access", "indexeddb", "neon"],
  ["privacy", "payments"],
  ["ownership", "rls", "files"],
  ["experience", "localization"],
  ["workflow"],
  ["security", "identity", "api"],
  ["records", "payments", "workflow"],
  ["recovery", "indexeddb"],
  ["hosting", "performance"],
  ["version-control", "testing", "operations", "hosting"],
];

const copy = {
  en: {
    title: "Ten decisions for the first release",
    intro: "Read the repository instructions, manifests, migrations and product brief first. For each decision, write one line with the choice, reason and evidence or check ID. If it is outside this release, name what would make you revisit it. For an unknown, name who can decide and which work depends on it. Continue independent work with fictional data. For changes, mark affected tests to repeat in PROJECT_STATE.md. Keep the prior observations.",
    example: "Example for a personal invoice viewer — Process in browser memory. Closing the tab clears the rows. Revisit storage when a second person needs to edit the same invoices.",
    items: [
      ["Tools and data store", "Where does the first task run, what must survive a restart, and who shares it? Reuse the maintained stack. Choose memory, device storage or a shared service from those answers. Check the installed version, permissions and current provider limits before adding a service."],
      ["Legal obligations", "Identify the launch markets, people, data flows and paid or regulated features. Complete the linked worksheet for each applicable obligation. Record the source, accountable reviewer and release condition before activating the affected feature."],
      ["Ownership and tenants", "Decide whether records belong to a person, a shared group, a customer workspace or the public before defining keys. For shared records, name who may invite or revoke. If multiple memberships are allowed, remove one and verify the other still works. For exclusive membership, try a second assignment and confirm the original is preserved. Include exports and pending jobs when present. Confirm when revocation takes effect in PRODUCT_SPEC.md. Apply the same timing to each test."],
      ["Languages and accessibility", "Choose launch languages, fallback, currency and time zone before storing labels or dates. Check a real task in every supported language, including errors, keyboard focus and long text at phone width. For a single language, record it and the trigger for adding another."],
      ["First outcome and scope", "Write the actor, fictional input, visible result and one failure case. Put postponed features in the brief. Build one path from the normal entry point and have another person repeat it from the same starting state."],
      ["Identity, secrets and dependencies", "Map each private operation to an allowed role. Use environment-scoped credentials, record who owns updates and keep private data out of logs. For a browser-only tool, inspect network traffic during the first task. For a service, compare signed-out, ordinary and privileged sessions."],
      ["Integrity and external events", "Name the rule that must survive a retry or overlapping writes. For bookings it could be one owner per slot. Enforce it where writes commit. Replay a lost response, concurrent edit or duplicate provider event as applicable, and count the durable effects."],
      ["Migrations and recovery", "Before changing persistent data, run the migration on fictional records from the previous version. Restore an independent copy and compare IDs, totals and deletions. Measure time and data loss against the agreed limits. For ephemeral input, check that closing the session discards it."],
      ["Performance and cost", "Agree a representative input size and acceptable wait for the slowest important task. Measure it on the intended device. For metered services, estimate a busy month from requests, storage and transfer. Record the ceiling and what the app does when it is reached."],
      ["Release and operation", "Record the revision, reproducible run command and expected outcome. For a hosted service, name who responds to failures, what signal they see and when to roll back. Rehearse a failed task and recovery in staging. For a local tool, reopen the distributed build in a fresh profile and repeat the first check."],
    ],
  },
  it: {
    title: "Dieci decisioni per la prima versione",
    intro: "Leggi prima le istruzioni del repository, i manifest, le migrazioni e il brief. Per ogni decisione annota in una riga la scelta, il motivo e la prova o l’ID del controllo. Per ciò che è fuori ambito, indica quando andrà riesaminato. Per una questione aperta, indica chi può decidere e quale lavoro ne dipende. Prosegui sulle parti indipendenti con dati fittizi. Quando cambia una scelta, segna in PROJECT_STATE.md quali prove ripetere. Conserva le osservazioni precedenti.",
    example: "Esempio per un lettore personale di fatture — Elaborazione in memoria nel browser. Chiudendo la scheda, le righe scompaiono. Riesaminare l’archiviazione quando una seconda persona dovrà modificare le stesse fatture.",
    items: [
      ["Strumenti e database", "Dove si svolge il primo compito, cosa deve sopravvivere a un riavvio e chi condivide i dati? Riusa lo stack mantenuto dal team. Scegli tra memoria, archivio sul dispositivo e servizio condiviso in base alle risposte. Prima di aggiungere un servizio verifica versione in uso, permessi e limiti attuali del fornitore."],
      ["Obblighi legali", "Individua mercati di lancio, persone coinvolte, flussi di dati e funzioni a pagamento o regolamentate. Compila la scheda collegata per gli obblighi applicabili. Registra la fonte, chi risponde della verifica e le condizioni per attivare la funzione interessata."],
      ["Proprietà dei dati e isolamento dei clienti", "Prima di definire le chiavi, stabilisci se i record appartengono a una persona, a un gruppo, a un cliente o sono pubblici. Per i dati condivisi stabilisci chi può invitare e revocare. Se sono ammesse appartenenze multiple, revocane una e verifica che l’altra resti valida. Se sono esclusive, prova una seconda assegnazione e verifica che la prima resti intatta. Includi eventuali esportazioni e operazioni in coda. Conferma in PRODUCT_SPEC.md da quando vale la revoca. Rispetta lo stesso momento in ogni prova."],
      ["Lingue e accessibilità", "Scegli le lingue di lancio, la lingua di ripiego, la valuta e il fuso orario prima di memorizzare etichette o date. Prova un compito reale in ogni lingua prevista, inclusi errori, focus da tastiera e testi lunghi su schermo stretto. Per un’app monolingue annota la lingua e quando aggiungerne un’altra."],
      ["Primo risultato e ambito", "Indica chi agisce, un dato fittizio in ingresso, il risultato visibile e un caso di errore. Annota nel brief cosa può aspettare. Realizza un percorso dall’ingresso abituale e fallo ripetere a un’altra persona partendo dalla stessa situazione."],
      ["Identità, segreti e dipendenze", "Associa ogni operazione privata ai ruoli autorizzati. Separa le credenziali per ambiente, assegna la manutenzione delle dipendenze ed escludi i dati privati dai log. Per uno strumento nel browser osserva il traffico di rete durante il primo compito. Per un servizio confronta sessioni anonime, ordinarie e privilegiate."],
      ["Integrità e sistemi esterni", "Quale regola deve valere anche dopo un nuovo tentativo o due scritture simultanee? Per una prenotazione può essere un solo cliente per fascia oraria. Falla rispettare nel punto di scrittura. Simula una risposta persa, una modifica simultanea o un evento duplicato del fornitore, secondo il caso, e conta gli effetti registrati."],
      ["Migrazioni e ripristino", "Prima di cambiare i dati persistenti, prova la migrazione su record fittizi della versione precedente. Ripristina una copia indipendente e confronta ID, totali e cancellazioni. Misura tempi e perdita di dati rispetto ai limiti concordati. Per dati temporanei, verifica che la chiusura della sessione li elimini."],
      ["Prestazioni e costi", "Concorda un volume realistico di dati e il tempo di attesa accettabile per l’operazione critica più lenta. Misuralo sul dispositivo previsto. Per servizi a consumo stima un mese di punta usando richieste, spazio e traffico. Annota il tetto di spesa e il comportamento al suo raggiungimento."],
      ["Rilascio e gestione", "Annota revisione, comando per riprodurre l’avvio e risultato atteso. Per un servizio online indica chi risponde ai guasti, quale segnale riceve e quando ripristinare la versione precedente. Prova guasto e recupero in collaudo. Per uno strumento locale, riapri la versione distribuita in un profilo nuovo e ripeti il primo controllo."],
    ],
  },
  es: {
    title: "Diez decisiones para la primera versión",
    intro: "Lee primero las instrucciones del repositorio, los manifiestos, las migraciones y los requisitos del producto. Anota en una línea por decisión la elección, el motivo y la evidencia o el identificador de la prueba. Para lo que quede fuera, indica cuándo revisarlo. Si algo sigue abierto, anota quién decide y qué trabajo depende de ello. Continúa con las tareas independientes usando datos ficticios. Si cambia una decisión, marca en PROJECT_STATE.md las pruebas que repetir. Conserva las observaciones anteriores.",
    example: "Ejemplo para un visor personal de facturas — Procesar en la memoria del navegador. Cerrar la pestaña borra las filas. Revisar el almacenamiento cuando otra persona necesite editar las mismas facturas.",
    items: [
      ["Herramientas y almacenamiento", "¿Dónde se realiza la primera tarea, qué debe conservarse al reiniciar y quién comparte los datos? Reutiliza las herramientas que mantiene el equipo. Elige memoria, almacenamiento local o un servicio compartido según las respuestas. Antes de añadir un servicio comprueba la versión instalada, los permisos y los límites vigentes."],
      ["Obligaciones legales", "Identifica mercados de lanzamiento, personas, flujos de datos y funciones de pago o reguladas. Completa la ficha enlazada para cada obligación aplicable. Registra la fuente, quién la revisa y la condición para activar la función afectada."],
      ["Propiedad y separación entre clientes", "Antes de definir claves, decide si los registros son personales, compartidos por un grupo, exclusivos de un cliente o públicos. Para registros compartidos define quién invita o revoca. Si se admiten varias membresías, revoca una y verifica que se conserva la otra. Si son exclusivas, intenta asignar una segunda y comprueba que se mantiene la primera. Incluye las exportaciones y tareas pendientes que existan. Confirma en PRODUCT_SPEC.md cuándo se hace efectiva la revocación. Usa ese momento en cada prueba."],
      ["Idiomas y accesibilidad", "Elige idiomas de lanzamiento, idioma alternativo, moneda y zona horaria antes de guardar etiquetas o fechas. Prueba una tarea real en cada idioma, incluidos errores, foco del teclado y textos largos en una pantalla estrecha. Para un solo idioma, anota cuándo habría que añadir otro."],
      ["Primer resultado y alcance", "Describe la persona, el dato ficticio de entrada, el resultado visible y un fallo. Anota qué funciones pueden esperar. Implementa el recorrido desde el punto de entrada habitual y pide a otra persona que lo repita desde el mismo estado inicial."],
      ["Identidad, secretos y dependencias", "Asocia cada operación privada a los roles autorizados. Separa credenciales por entorno, asigna las actualizaciones y excluye datos privados de los registros. En una herramienta local revisa el tráfico de red durante la tarea. En un servicio compara sesiones anónimas, ordinarias y privilegiadas."],
      ["Integridad y eventos externos", "Define qué regla debe cumplirse tras reintentos o escrituras simultáneas. Por ejemplo, una sola reserva por franja. Aplícala donde se confirman las escrituras. Reproduce una respuesta perdida, una edición simultánea o un evento duplicado del proveedor, según corresponda, y cuenta los efectos persistentes."],
      ["Migraciones y recuperación", "Antes de cambiar datos persistentes, prueba la migración con registros ficticios de la versión anterior. Restaura una copia independiente y compara identificadores, totales y eliminaciones. Mide el tiempo y la pérdida de datos frente a lo acordado. Con datos temporales, comprueba que se descarten al cerrar la sesión."],
      ["Rendimiento y costes", "Acuerda un volumen representativo y la espera aceptable para la tarea importante más lenta. Mídela en el dispositivo previsto. Para servicios por consumo, calcula un mes de alta demanda según solicitudes, almacenamiento y tráfico. Anota el límite y el comportamiento al alcanzarlo."],
      ["Publicación y operación", "Registra la revisión, el comando de inicio reproducible y el resultado esperado. Para un servicio alojado, indica quién responde a los fallos, qué señal recibe y cuándo volver a la versión anterior. Ensaya el fallo y la recuperación en pruebas. Para una herramienta local, abre la versión distribuida en un perfil nuevo y repite la primera prueba."],
    ],
  },
  "pt-BR": {
    title: "Dez decisões para a primeira versão",
    intro: "Leia primeiro as instruções do repositório, os manifestos, as migrações e os requisitos do produto. Para cada decisão, registre em uma linha a escolha, o motivo e a evidência ou o ID do teste. Para o que ficar fora do escopo, indique quando reavaliar. Para uma questão em aberto, indique quem decide e o que depende dela. Prossiga com as tarefas independentes usando dados fictícios. Se uma decisão mudar, registre em PROJECT_STATE.md quais testes repetir. Preserve as observações anteriores.",
    example: "Exemplo para um leitor pessoal de faturas — Processar na memória do navegador. Fechar a aba descarta as linhas. Reavaliar o armazenamento quando outra pessoa precisar editar as mesmas faturas.",
    items: [
      ["Ferramentas e armazenamento", "Onde a primeira tarefa acontece, o que precisa persistir após reiniciar e quem compartilha os dados? Reaproveite as ferramentas mantidas pela equipe. Escolha memória, armazenamento no dispositivo ou serviço compartilhado conforme as respostas. Antes de adicionar um serviço, confira a versão instalada, as permissões e os limites atuais."],
      ["Obrigações legais", "Identifique mercados de lançamento, pessoas, fluxos de dados e recursos pagos ou regulados. Preencha a ficha vinculada para cada obrigação aplicável. Registre a fonte, quem responde pela revisão e as condições para ativar o recurso afetado."],
      ["Titularidade e isolamento entre clientes", "Antes de definir chaves, decida se os registros pertencem a uma pessoa, grupo ou cliente, ou se são públicos. Para dados compartilhados, defina quem convida e revoga. Se a pessoa puder participar de dois espaços, remova um vínculo e confira o outro. Se o vínculo for exclusivo, tente adicionar um segundo e confira se o primeiro foi preservado. Inclua exportações e tarefas pendentes quando existirem. Confirme em PRODUCT_SPEC.md quando a revogação entra em vigor. Respeite esse momento em cada teste."],
      ["Idiomas e acessibilidade", "Defina idiomas de lançamento, idioma alternativo, moeda e fuso horário antes de armazenar rótulos ou datas. Experimente uma tarefa real em cada idioma, incluindo erros, foco do teclado e textos longos na tela do celular. Para um único idioma, registre quando será preciso acrescentar outro."],
      ["Primeiro resultado e escopo", "Descreva quem realiza a tarefa, a entrada fictícia, o resultado visível e uma falha. Registre o que pode esperar. Implemente um percurso a partir da entrada habitual e peça a outra pessoa que o repita nas mesmas condições iniciais."],
      ["Identidade, segredos e dependências", "Associe cada operação privada às funções autorizadas. Separe as credenciais por ambiente, atribua as atualizações a alguém e exclua dados privados dos logs. Para uma ferramenta de navegador, inspecione o tráfego de rede durante a tarefa. Para um serviço, compare sessões anônimas, comuns e privilegiadas."],
      ["Integridade e eventos externos", "Qual regra deve valer mesmo após novas tentativas ou gravações simultâneas? Em reservas, pode ser uma pessoa por horário. Aplique a regra no momento da gravação. Simule uma resposta perdida, edição concorrente ou evento duplicado do provedor, conforme o caso, e conte os efeitos persistidos."],
      ["Migrações e recuperação", "Antes de alterar dados persistentes, teste a migração com registros fictícios da versão anterior. Restaure uma cópia independente e compare IDs, totais e exclusões. Meça tempo e perda de dados em relação ao combinado. Para dados temporários, confira o descarte ao fechar a sessão."],
      ["Desempenho e custos", "Combine um volume representativo de dados e a espera aceitável para a tarefa importante mais lenta. Meça no dispositivo previsto. Para serviços cobrados por uso, estime um mês de pico com base em requisições, armazenamento e tráfego. Anote o teto e como o aplicativo reage ao atingi-lo."],
      ["Lançamento e operação", "Registre a revisão, o comando para reproduzir a execução e o resultado esperado. Para um serviço hospedado, indique quem atende a falhas, que sinal recebe e quando voltar à versão anterior. Ensaie a falha e a recuperação em homologação. Para uma ferramenta local, abra a versão distribuída em um perfil novo e repita o primeiro teste."],
    ],
  },
  fr: {
    title: "Dix décisions pour la première version",
    intro: "Lis d’abord les consignes du dépôt, les manifestes, les migrations et le cahier des charges. Pour chaque décision, consigne en une ligne le choix, sa raison et la preuve ou l’identifiant du test. Pour un sujet hors périmètre, indique quand le réexaminer. Pour une question ouverte, précise qui peut trancher et quel travail en dépend. Avance sur les tâches indépendantes avec des données fictives. En cas de changement, note les tests à répéter dans PROJECT_STATE.md. Garde les observations précédentes.",
    example: "Exemple pour un lecteur personnel de factures — Traiter les données en mémoire dans le navigateur. Fermer l’onglet efface les lignes. Revoir le stockage lorsqu’une deuxième personne devra modifier les mêmes factures.",
    items: [
      ["Outils et stockage", "Où s’effectue la première tâche, que faut-il conserver après un redémarrage et qui partage les données ? Réutilise les outils maintenus par l’équipe. Choisis entre mémoire, stockage sur l’appareil et service partagé selon les réponses. Avant d’ajouter un service, vérifie la version installée, les permissions et les limites actuelles."],
      ["Obligations légales", "Recense les marchés de lancement, les personnes, les flux de données et les fonctions payantes ou réglementées. Remplis la fiche associée pour chaque obligation applicable. Consigne la source, la personne responsable de l’examen et les conditions d’activation de la fonction concernée."],
      ["Propriété des données et séparation des clients", "Avant de définir les clés, détermine si chaque enregistrement appartient à une personne, à un groupe, à un client ou au public. Pour les données partagées, précise qui invite et qui révoque. Si plusieurs appartenances sont permises, révoque l’une et vérifie l’autre. Si elles sont exclusives, tente une seconde affectation et vérifie que la première est conservée. Inclus les exports et tâches en attente s’il y en a. Confirme le moment de la révocation dans PRODUCT_SPEC.md. Applique le même délai à chaque test."],
      ["Langues et accessibilité", "Choisis les langues de lancement, la langue de repli, la devise et le fuseau horaire avant d’enregistrer libellés ou dates. Essaie une tâche réelle dans chaque langue, avec les erreurs, le focus clavier et les textes longs sur écran étroit. Pour une seule langue, précise quand en ajouter une autre."],
      ["Premier résultat et périmètre", "Décris la personne, une donnée fictive en entrée, le résultat visible et un cas d’échec. Inscris les fonctions reportées dans le cahier des charges. Réalise un parcours depuis le point d’entrée habituel et demande à une autre personne de le répéter dans les mêmes conditions."],
      ["Identité, secrets et dépendances", "Associe chaque opération privée aux rôles autorisés. Sépare les identifiants par environnement, attribue le suivi des mises à jour et exclus les données privées des journaux. Pour un outil sur navigateur, observe le trafic réseau pendant la tâche. Pour un service, compare les sessions anonymes, ordinaires et privilégiées."],
      ["Intégrité et événements externes", "Quelle règle doit rester vraie après un nouvel essai ou deux écritures simultanées ? Pour une réservation, ce peut être une seule personne par créneau. Applique cette règle à la validation des écritures. Rejoue, selon le cas, une réponse perdue, une modification concurrente ou un événement reçu en double et compte les effets enregistrés."],
      ["Migrations et restauration", "Avant de modifier des données persistantes, teste la migration sur des enregistrements fictifs de la version précédente. Restaure une copie indépendante et compare identifiants, totaux et suppressions. Mesure la durée et la perte de données par rapport aux limites convenues. Pour des données temporaires, vérifie leur effacement à la fermeture de la session."],
      ["Performances et coûts", "Conviens d’un volume représentatif et du délai acceptable pour la tâche importante la plus lente. Mesure-le sur l’appareil prévu. Pour les services facturés à l’usage, estime un mois de pointe selon les requêtes, le stockage et le trafic. Consigne le plafond et le comportement prévu lorsqu’il est atteint."],
      ["Livraison et exploitation", "Consigne la révision, la commande de lancement reproductible et le résultat attendu. Pour un service hébergé, indique qui intervient, quel signal lui parvient et quand revenir à la version précédente. Répète une panne et sa résolution en préproduction. Pour un outil local, ouvre la version distribuée dans un profil neuf et refais le premier test."],
    ],
  },
};

export function buildDecisionsLink(locale) {
  return "[" + copy[normalizeLocale(locale)].title + "](BUILD_DECISIONS.md)";
}

export function buildDecisions(files, locale) {
  const { title, intro, example, items } = copy[normalizeLocale(locale)];
  const sections = items.map(([heading, prompt], index) => {
    const links = topics[index]
      .map(key => "skills/" + key + "/SKILL.md")
      .filter(path => Object.hasOwn(files, path))
      .map(path => "[" + path.split("/")[1] + "](" + path + ")");
    if (index === 0) links.push("[reference/data-store.md](reference/data-store.md)", "[FREE_ACCOUNTS.md](FREE_ACCOUNTS.md)");
    if (index === 5) links.push(dependencyLink(locale));
    if (index === 1) links.push("[reference/privacy-review.md](reference/privacy-review.md)");
    if (index === 3) links.push("[reference/international-values.md](reference/international-values.md)");
    if (index === 4) links.push("[FIRST_CHECK.md](FIRST_CHECK.md)");
    if (index === 9) links.push("[VERIFICATION.md](VERIFICATION.md)", "[PROJECT_STATE.md](PROJECT_STATE.md)");
    return ["## " + (index + 1) + ". " + heading, prompt, links.join(" · "), "> …"].filter(Boolean).join("\n\n");
  });
  return ["# " + title, intro, example, ...sections].join("\n\n") + "\n";
}
