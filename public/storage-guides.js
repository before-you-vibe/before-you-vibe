// Portable practices and conditional, non-executable notes. A match routes reading only.
export const storageNotes = {
  "baseline": {
    "en": [
      "Before choosing",
      "Follow the data through creation, access, change and deletion. For a one-off calculation prefer memory. For one device consider a local file or embedded store. Shared edits require an authoritative source. Keep a working solution unless measured limits justify migration. Record ownership, expected reads and writes, simultaneous writers, offline needs, sensitivity, loss tolerance, cost and who maintains it.",
      "Confirm service, version, environment, client and effective permissions before acting. Use read-only inspection. Rehearse writes on isolated synthetic data. Map permissions for reads, writes, backups, logs and exports. Check encryption in transit and at rest, secret rotation, retention and restore. Version migrations and verify old and new clients during transition."
    ],
    "it": [
      "Prima di scegliere",
      "Segui creazione, lettura, modifica e cancellazione. Per un calcolo usa memoria, per un dispositivo considera file locale o archivio integrato. Per modifiche condivise serve una fonte autorevole. Conserva ciò che funziona salvo limiti misurati. Annota proprietà, letture e scritture previste, autori simultanei, uso offline, sensibilità, perdita tollerabile, costo e manutentore.",
      "Conferma servizio, versione, ambiente, client e permessi effettivi. Ispeziona in sola lettura. Prova scritture su dati sintetici isolati. Mappa permessi di lettura, scrittura, backup, log ed esportazioni. Verifica cifratura in transito e a riposo, rotazione dei segreti, conservazione e ripristino. Versiona le migrazioni e verifica vecchi e nuovi client durante la transizione."
    ],
    "es": [
      "Antes de elegir",
      "Sigue creación, lectura, cambio y borrado. Para un cálculo usa memoria, en un dispositivo considera archivo o almacén integrado. Para edición compartida define la fuente autorizada. Mantén lo que funciona salvo límites medidos. Anota propiedad, lecturas, escrituras simultáneas, uso sin conexión, sensibilidad, pérdida tolerable, coste y mantenimiento.",
      "Confirma servicio, versión, entorno, cliente y permisos. Inspecciona en solo lectura. Prueba escrituras con datos ficticios aislados. Revisa permisos de lectura, escritura, copias, registros y exportación. Verifica cifrado en tránsito y reposo, rotación, conservación y restauración. Versiona migraciones y prueba clientes antiguos y nuevos."
    ],
    "pt-BR": [
      "Antes de escolher",
      "Siga criação, leitura, mudança e exclusão. Para um cálculo use memória, em um dispositivo considere arquivo ou banco embutido. Para edição compartilhada defina a fonte oficial. Mantenha o que funciona salvo limites medidos. Registre propriedade, leituras, escritas simultâneas, uso offline, sensibilidade, perda aceitável, custo e manutenção.",
      "Confirme serviço, versão, ambiente, cliente e permissões. Inspecione só para leitura. Teste escritas com dados fictícios isolados. Confira acesso a leituras, escritas, cópias, logs e exportações. Verifique criptografia em trânsito e repouso, rotação, retenção e restauração. Versione migrações e teste clientes antigos e novos."
    ],
    "fr": [
      "Avant de choisir",
      "Suis création, lecture, modification et suppression. Pour un calcul utilise la mémoire, sur un appareil envisage fichier ou base embarquée. Pour une édition partagée définis la source de référence. Garde l’existant sauf limites mesurées. Note propriété, lectures, écritures simultanées, usage hors ligne, sensibilité, perte acceptable, coût et maintenance.",
      "Confirme service, version, environnement, client et droits. Inspecte en lecture seule. Teste les écritures sur données fictives isolées. Vérifie droits sur lectures, écritures, sauvegardes, journaux et exports. Contrôle chiffrement en transit et au repos, rotation, conservation et restauration. Versionne les migrations et teste anciens et nouveaux clients."
    ],
    "refs": [
      "https://cheatsheetseries.owasp.org/cheatsheets/Database_Security_Cheat_Sheet.html"
    ]
  },
  "tenancy": {
    "en": [
      "Multiple customers",
      "Choose shared rows, separate namespaces or isolated databases according to access, cost and recovery needs. Derive membership from verified identity. Scope identifiers, relationships, uniqueness, indexes, caches, search, events, jobs, files, exports and quotas by tenant. Deny missing context. Provision and remove access deliberately.",
      "Test two tenants with identical local IDs, different permissions and a queued export. Revoke one membership. Verify read, write, counts, cache and delivery independently. When migrating, quarantine ambiguous rows, reconcile links and counts by tenant and rehearse a single-tenant restore without changing the other."
    ],
    "it": [
      "Più clienti",
      "Scegli righe condivise, spazi separati o database isolati in base a permessi, costi e recupero. Ricava l’appartenenza dall’identità verificata. Includi il tenant in ID, relazioni, unicità, indici, cache, ricerche, eventi, code, file, esportazioni e quote. Senza contesto nega l’accesso. Pianifica attivazione e rimozione.",
      "Prova due clienti con ID locali uguali, permessi diversi e un’esportazione in coda. Revoca una sola appartenenza. Verifica separatamente letture, scritture, conteggi, cache e consegna. In migrazione isola righe ambigue, riconcilia legami e conteggi per cliente e prova il ripristino di un cliente senza toccare l’altro."
    ],
    "es": [
      "Varios clientes",
      "Elige filas, espacios o bases separadas según permisos, coste y recuperación. Deriva la pertenencia de identidad verificada. Delimita por cliente identificadores, relaciones, unicidad, índices, caché, búsquedas, eventos, colas, archivos, exportaciones y cuotas. Deniega sin contexto.",
      "Prueba dos clientes con IDs iguales, permisos distintos y una exportación en cola. Revoca un acceso. Comprueba lectura, escritura, conteos, caché y entrega. Aísla filas ambiguas, reconcilia relaciones y restaura un cliente sin cambiar el otro."
    ],
    "pt-BR": [
      "Vários clientes",
      "Escolha linhas, espaços ou bancos separados conforme permissões, custo e recuperação. Derive o vínculo da identidade verificada. Isole por cliente IDs, relações, unicidade, índices, cache, busca, eventos, filas, arquivos, exportações e cotas. Negue sem contexto.",
      "Teste dois clientes com IDs iguais, permissões diferentes e exportação na fila. Revogue um acesso. Verifique leitura, escrita, contagens, cache e entrega. Isole linhas ambíguas, reconcilie relações e restaure um cliente sem mudar o outro."
    ],
    "fr": [
      "Plusieurs clients",
      "Choisis lignes, espaces ou bases séparées selon droits, coût et reprise. Déduis l’appartenance de l’identité vérifiée. Isole par client identifiants, relations, unicité, index, cache, recherche, événements, files, fichiers, exports et quotas. Refuse sans contexte.",
      "Teste deux clients avec mêmes identifiants, droits différents et export en attente. Révoque un accès. Vérifie lecture, écriture, compteurs, cache et livraison. Isole les lignes ambiguës, rapproche les liens et restaure un client sans modifier l’autre."
    ],
    "refs": [
      "https://cheatsheetseries.owasp.org/cheatsheets/Multi_Tenant_Security_Cheat_Sheet.html"
    ]
  },
  "sql": {
    "en": [
      "Relational SQL",
      "Enforce keys, constraints, precise money with currency, tenant-scoped uniqueness and foreign keys. Choose transaction isolation for the invariant. Order locks consistently. Expand, backfill, validate and only then retire old columns. Bound pool size across replicas. Use a separate migration role.",
      "Inspect EXPLAIN with representative cardinality and the restricted role. Compare estimated and actual rows, loops, scans, sorts and reads. Analysis modes may execute statements. Use only safe reads in isolated tests. Compare a composite index matching filters and ordering against write and storage costs. Test concurrent booking and bounded retries."
    ],
    "it": [
      "SQL relazionale",
      "Imponi chiavi, vincoli, importi esatti con valuta, unicità e chiavi esterne per cliente. Scegli isolamento transazionale in base alla regola da preservare. Ordina i blocchi in modo coerente. Estendi, popola, verifica e solo dopo ritira colonne. Limita il pool fra repliche. Separa il ruolo di migrazione.",
      "Esamina EXPLAIN con volumi realistici e ruolo limitato. Confronta righe stimate e reali, cicli, scansioni, ordinamenti e letture. Alcune modalità eseguono le istruzioni. Usa solo letture sicure in prova isolata. Valuta un indice composto su filtri e ordinamento contro costi di scrittura e spazio. Prova prenotazioni simultanee e tentativi limitati."
    ],
    "es": [
      "SQL relacional",
      "Impón claves, restricciones, importes exactos con moneda, unicidad y relaciones por cliente. Elige aislamiento y orden estable de bloqueos. Amplía, rellena y valida antes de retirar columnas. Limita conexiones entre réplicas y separa el rol de migración.",
      "Usa EXPLAIN con volumen realista y rol limitado. Compara filas estimadas y reales, ciclos, escaneos y ordenación. Algunos modos ejecutan consultas. Solo lecturas seguras en pruebas aisladas. Compara índice compuesto para filtros y orden con coste de escritura y espacio. Prueba reservas simultáneas y reintentos limitados."
    ],
    "pt-BR": [
      "SQL relacional",
      "Imponha chaves, restrições, valores exatos com moeda, unicidade e relações por cliente. Escolha isolamento e ordem estável de bloqueios. Expanda, preencha e valide antes de retirar colunas. Limite conexões entre réplicas e separe o papel de migração.",
      "Use EXPLAIN com volume realista e papel limitado. Compare linhas estimadas e reais, ciclos, varreduras e ordenação. Alguns modos executam consultas. Só leituras seguras em testes isolados. Compare índice composto para filtros e ordem com custo de escrita e espaço. Teste reservas simultâneas e tentativas limitadas."
    ],
    "fr": [
      "SQL relationnel",
      "Impose clés, contraintes, montants exacts avec devise, unicité et relations par client. Choisis isolation et ordre stable des verrous. Étends, remplis et valide avant de retirer des colonnes. Limite les connexions entre répliques et sépare le rôle de migration.",
      "Utilise EXPLAIN avec volume réaliste et rôle limité. Compare lignes estimées et réelles, boucles, parcours et tris. Certains modes exécutent les requêtes. Limite-les aux lectures sûres en test isolé. Compare index composé pour filtres et tri au coût d’écriture et d’espace. Teste réservations simultanées et essais limités."
    ],
    "refs": [
      "https://www.postgresql.org/docs/current/using-explain.html",
      "https://dev.mysql.com/doc/refman/8.4/en/explain.html"
    ]
  },
  "sqlite": {
    "en": [
      "SQLite",
      "Check persistent disk and permissions including sidecar files. Enable and verify foreign keys on each connection before transactions. Allow for one writer at a time. Keep writes short with bounded busy waits. Consider WAL only for compatible local storage and monitor checkpoints.",
      "Inspect EXPLAIN QUERY PLAN. Test concurrent access, a busy writer, interrupted migration and restart. Use a consistent native backup of a live database. Restore separately and verify integrity and foreign keys. Do not copy just the main file during WAL writes."
    ],
    "it": [
      "SQLite",
      "Controlla disco persistente e permessi inclusi i file ausiliari. Abilita e verifica le chiavi esterne su ogni connessione prima delle transazioni. Prevedi un solo scrittore alla volta, operazioni brevi e attesa limitata. Valuta WAL solo su archivi locali compatibili e controlla i checkpoint.",
      "Usa EXPLAIN QUERY PLAN. Prova accessi simultanei, scrittore occupato, migrazione interrotta e riavvio. Usa un backup nativo coerente del database attivo. Ripristina a parte e verifica integrità e chiavi esterne. Evita la copia del solo file principale durante scritture WAL."
    ],
    "es": [
      "SQLite",
      "Comprueba disco persistente y permisos incluidos archivos auxiliares. Activa y verifica claves externas en cada conexión antes de transacciones. Un escritor a la vez, escrituras breves y espera limitada. Evalúa WAL solo en disco local compatible y revisa checkpoints.",
      "Usa EXPLAIN QUERY PLAN. Prueba concurrencia, bloqueo, migración interrumpida y reinicio. Haz una copia nativa consistente, restaura aparte y comprueba integridad y relaciones. No copies solo el archivo principal durante escrituras WAL."
    ],
    "pt-BR": [
      "SQLite",
      "Confira disco persistente e permissões dos arquivos auxiliares. Ative e verifique chaves estrangeiras em cada conexão antes das transações. Um escritor por vez, escritas curtas e espera limitada. Avalie WAL só em disco local compatível e monitore checkpoints.",
      "Use EXPLAIN QUERY PLAN. Teste concorrência, bloqueio, migração interrompida e reinício. Faça backup nativo consistente, restaure à parte e confira integridade e relações. Não copie apenas o arquivo principal durante gravações WAL."
    ],
    "fr": [
      "SQLite",
      "Vérifie disque persistant et permissions des fichiers annexes. Active et contrôle les clés étrangères pour chaque connexion avant transaction. Un seul écrivain, écritures courtes et attente limitée. Évalue WAL uniquement sur stockage local compatible et surveille les points de contrôle.",
      "Utilise EXPLAIN QUERY PLAN. Teste accès simultanés, blocage, migration interrompue et redémarrage. Sauvegarde avec un mécanisme natif cohérent, restaure ailleurs et vérifie intégrité et relations. Évite de copier uniquement le fichier principal pendant les écritures WAL."
    ],
    "refs": [
      "https://sqlite.org/foreignkeys.html",
      "https://sqlite.org/wal.html",
      "https://www.sqlite.org/backup.html",
      "https://www.sqlite.org/eqp.html"
    ]
  },
  "nosql": {
    "en": [
      "NoSQL",
      "Identify the engine and model first. List reads and writes before designing keys. Choose distribution by tenant and load, avoid hot partitions, define consistency per action and the atomic unit. Use conditional updates or revisions to prevent lost writes. Bound item size and fan-out. Validate shape and version.",
      "Simulate uneven tenants, stale reads and simultaneous writers. Measure scanned versus returned items, latency, request cost and index maintenance. Prefer bounded queries to scans. Reconcile duplicated data and demonstrate restore."
    ],
    "it": [
      "NoSQL",
      "Identifica prima motore e modello. Elenca letture e scritture prima di progettare le chiavi. Distribuisci per cliente e carico evitando partizioni sovraccariche. Definisci coerenza per azione e unità atomica. Usa scritture condizionali o revisioni contro aggiornamenti persi. Limita dimensione e ramificazione delle richieste. Valida struttura e versione.",
      "Simula clienti sbilanciati, letture obsolete e scritture simultanee. Misura elementi letti e restituiti, latenza, costo delle operazioni e manutenzione indici. Preferisci query limitate alle scansioni. Riconcilia duplicati e dimostra il ripristino."
    ],
    "es": [
      "NoSQL",
      "Identifica motor y modelo. Enumera accesos antes de diseñar claves. Distribuye por cliente y carga, evita particiones saturadas y define consistencia y unidad atómica. Usa escrituras condicionales o revisiones. Limita tamaño y consultas derivadas. Valida estructura y versión.",
      "Prueba clientes desiguales, lecturas obsoletas y escrituras simultáneas. Mide elementos leídos y devueltos, latencia, coste e índices. Prefiere consultas limitadas. Reconcilia copias y prueba restauración."
    ],
    "pt-BR": [
      "NoSQL",
      "Identifique mecanismo e modelo. Liste acessos antes de definir chaves. Distribua por cliente e carga, evite partições saturadas e defina consistência e unidade atômica. Use gravações condicionais ou revisões. Limite tamanho e consultas derivadas. Valide estrutura e versão.",
      "Teste clientes desiguais, leituras antigas e escritas simultâneas. Meça itens lidos e devolvidos, latência, custo e índices. Prefira consultas limitadas. Reconcilie cópias e teste restauração."
    ],
    "fr": [
      "NoSQL",
      "Identifie moteur et modèle. Liste les accès avant de définir les clés. Répartis par client et charge, évite les partitions saturées et définis cohérence et unité atomique. Utilise écritures conditionnelles ou révisions. Borne taille et requêtes dérivées. Valide structure et version.",
      "Teste clients inégaux, lectures périmées et écritures simultanées. Mesure éléments lus et rendus, latence, coût et index. Privilégie les requêtes bornées. Réconcilie les copies et teste la restauration."
    ],
    "refs": [
      "https://www.mongodb.com/docs/manual/data-modeling/best-practices/",
      "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-design.html"
    ]
  },
  "mongodb": {
    "en": [
      "MongoDB",
      "Embed bounded data read together. Reference independently growing relationships. Validate document types, use atomic document updates and choose read and write concerns for the required durability.",
      "Inspect explain for a common filtered sort. Compare documents and keys examined with returned documents. Test simultaneous edits, array growth and a schema version transition."
    ],
    "it": [
      "MongoDB",
      "Incorpora dati limitati letti insieme. Usa riferimenti per relazioni che crescono autonomamente. Valida i tipi, usa aggiornamenti atomici del documento e scegli garanzie di lettura e scrittura in base alla durabilità richiesta.",
      "Esamina explain per un filtro con ordinamento frequente. Confronta documenti e chiavi esaminati con i risultati. Prova modifiche simultanee, crescita degli array e cambio versione dello schema."
    ],
    "es": [
      "MongoDB",
      "Incrusta datos acotados que se leen juntos. Referencia relaciones crecientes. Valida tipos y usa operaciones atómicas por documento. Elige garantías de lectura y escritura.",
      "Usa explain con filtro y orden. Compara claves y documentos examinados con resultados. Prueba edición simultánea, crecimiento de listas y cambio de esquema."
    ],
    "pt-BR": [
      "MongoDB",
      "Incorpore dados limitados lidos juntos. Referencie relações crescentes. Valide tipos e use operações atômicas por documento. Escolha garantias de leitura e gravação.",
      "Use explain com filtro e ordem. Compare chaves e documentos examinados com resultados. Teste edição simultânea, crescimento de listas e mudança de esquema."
    ],
    "fr": [
      "MongoDB",
      "Imbrique les données bornées lues ensemble. Référence les relations croissantes. Valide les types, utilise des opérations atomiques par document et choisis les garanties de lecture et écriture.",
      "Utilise explain avec filtre et tri. Compare clés et documents examinés aux résultats. Teste modification simultanée, croissance des listes et changement de schéma."
    ],
    "refs": [
      "https://www.mongodb.com/docs/manual/data-modeling/best-practices/"
    ]
  },
  "firestore": {
    "en": [
      "Cloud Firestore",
      "Check Security Rules for client requests and IAM plus application authorization for server SDKs. Queries must match the rules. Limit indexes and listener scope. Avoid sequential hot keys and side effects inside retried transactions.",
      "Use the emulator to check roles and disallowed queries. Test offline reconciliation, concurrent edits and listener cleanup. Measure billed reads and index writes in an authorized test project."
    ],
    "it": [
      "Cloud Firestore",
      "Verifica Security Rules per i client e IAM più autorizzazione applicativa per gli SDK server. Le query devono rispettare le regole. Limita indici e ascoltatori. Evita chiavi sequenziali calde ed effetti esterni nelle transazioni ripetibili.",
      "Prova ruoli e query negate nell’emulatore. Verifica riconciliazione offline, modifiche simultanee e chiusura degli ascoltatori. Misura letture fatturate e scritture degli indici in un progetto di prova autorizzato."
    ],
    "es": [
      "Cloud Firestore",
      "Comprueba Security Rules para clientes e IAM y autorización para SDK de servidor. Alinea consultas y reglas. Limita índices y escuchas. Evita claves secuenciales saturadas y efectos externos en transacciones repetibles.",
      "Prueba roles y denegaciones en el emulador, sincronización offline, concurrencia y cierre de escuchas. Mide lecturas y escrituras de índices en pruebas autorizadas."
    ],
    "pt-BR": [
      "Cloud Firestore",
      "Confira Security Rules para clientes e IAM e autorização para SDK de servidor. Alinhe consultas e regras. Limite índices e ouvintes. Evite chaves sequenciais saturadas e efeitos externos em transações repetíveis.",
      "Teste papéis e recusas no emulador, sincronização offline, concorrência e fim dos ouvintes. Meça leituras e gravações de índices em testes autorizados."
    ],
    "fr": [
      "Cloud Firestore",
      "Vérifie Security Rules côté client et IAM avec autorisation côté serveur. Aligne requêtes et règles. Limite index et abonnements. Évite clés séquentielles saturées et effets externes des transactions rejouées.",
      "Teste rôles et refus dans l’émulateur, synchronisation hors ligne, concurrence et arrêt des abonnements. Mesure lectures et écritures d’index en test autorisé."
    ],
    "refs": [
      "https://firebase.google.com/docs/firestore/security/get-started",
      "https://firebase.google.com/docs/firestore/best-practices"
    ]
  },
  "cache": {
    "en": [
      "Cache and Redis",
      "Identify the source of truth. Include tenant, authorization scope, locale and version in keys where relevant. Set expiration, memory bound and eviction policy. Invalidate after writes and revocation. For durable use verify persistence and failover separately.",
      "Simulate cache loss, simultaneous misses, permission changes and a backend outage. Check no private data crosses users, recovery is bounded and stale results meet the stated policy."
    ],
    "it": [
      "Cache e Redis",
      "Identifica la fonte autorevole. Nelle chiavi includi quando necessari tenant, diritti, lingua e versione. Definisci scadenza, limite di memoria e politica di espulsione. Invalida dopo scritture e revoche. Per dati durevoli verifica separatamente persistenza e subentro in caso di guasto.",
      "Simula perdita della cache, richieste simultanee a vuoto, cambio permessi e indisponibilità del servizio. Controlla isolamento, recupero limitato e politica sui dati obsoleti."
    ],
    "es": [
      "Caché y Redis",
      "Identifica la fuente oficial. Incluye cliente, permisos, idioma y versión en las claves pertinentes. Define vencimiento, memoria y expulsión. Invalida tras cambios y revocaciones. Comprueba persistencia y conmutación si procede.",
      "Simula pérdida de caché, fallos simultáneos, cambios de permisos y caída del servicio. Comprueba aislamiento, recuperación y caducidad."
    ],
    "pt-BR": [
      "Cache e Redis",
      "Identifique a fonte oficial. Inclua cliente, permissões, idioma e versão nas chaves pertinentes. Defina validade, memória e remoção. Invalide após mudanças e revogações. Confira persistência e contingência se necessário.",
      "Simule perda de cache, falhas simultâneas, mudança de permissões e queda do serviço. Confira isolamento, recuperação e validade."
    ],
    "fr": [
      "Cache et Redis",
      "Identifie la source de référence. Inclus client, droits, langue et version dans les clés pertinentes. Définis expiration, mémoire et éviction. Invalide après modification et révocation. Vérifie persistance et bascule si nécessaire.",
      "Simule perte du cache, absences simultanées, changement de droits et panne du service. Vérifie isolation, reprise et péremption."
    ],
    "refs": [
      "https://redis.io/docs/latest/develop/reference/eviction/",
      "https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside"
    ]
  },
  "objects": {
    "en": ["Files and object storage", "Choose local or shared persistence and verify durability. Keep private storage out of public paths. Authorize each operation, generate keys, validate actual type and size, check integrity. Use atomic replacement where supported or versioned writes with conflict checks. Limit signed links, retention, versions and transfer costs.", "Interrupt an upload, retry it and test simultaneous edits. Check expiry, unauthorized listing and download, orphan cleanup and restore of both metadata and bytes."],
    "it": ["File e archivi a oggetti", "Verifica durata e condivisione del disco. Tieni i file privati fuori dai percorsi pubblici. Autorizza ogni operazione, genera le chiavi e controlla tipo reale, dimensione e integrità. Usa sostituzione atomica se supportata o versioni con controllo dei conflitti. Limita durata dei link firmati, conservazione, versioni e costi di trasferimento.", "Interrompi e ripeti un caricamento. Prova modifiche simultanee, scadenza, elenco e download senza permessi, pulizia dei file orfani e ripristino di metadati e contenuto."],
    "es": ["Archivos y objetos", "Verifica duración y acceso al disco. Separa archivos privados de rutas públicas. Autoriza cada operación, genera claves y valida tipo real, tamaño e integridad. Usa reemplazo atómico si se admite o versiones con control de conflictos. Limita enlaces firmados, retención, versiones y costes de transferencia.", "Interrumpe y repite una carga. Prueba cambios simultáneos, caducidad, listado y descarga sin permiso, limpieza de huérfanos y restauración de metadatos y contenido."],
    "pt-BR": ["Arquivos e objetos", "Confira durabilidade e acesso ao disco. Separe arquivos privados de caminhos públicos. Autorize cada operação, gere chaves e valide tipo real, tamanho e integridade. Use substituição atômica se disponível ou versões com controle de conflitos. Limite links assinados, retenção, versões e custos de transferência.", "Interrompa e repita um envio. Teste edições simultâneas, expiração, listagem e download sem permissão, limpeza de órfãos e restauração de metadados e conteúdo."],
    "fr": ["Fichiers et objets", "Vérifie persistance et partage du disque. Garde les fichiers privés hors des chemins publics. Autorise chaque opération, génère les clés et vérifie type réel, taille et intégrité. Utilise un remplacement atomique si possible ou des versions avec contrôle des conflits. Limite liens signés, conservation, versions et coûts de transfert.", "Interromps et répète un envoi. Teste éditions simultanées, expiration, liste et téléchargement sans droits, suppression des orphelins et restauration des métadonnées et du contenu."],
    "refs": ["https://docs.aws.amazon.com/AmazonS3/latest/userguide/security-best-practices.html", "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html"]
  },
  "other": {
    "en": [
      "Other systems and mixed storage",
      "For any unlisted engine or a mix, confirm product and version. Consult its official documentation for authorization, consistency, partitioning, query costs, limits, migrations, backup and failure semantics. Cite the applicable sections, state uncertainty and avoid assuming SQL or a specific provider. Identify the authoritative copy of each field.",
      "Write a short project-specific procedure. Prove permitted and denied access, conflict resolution, bounded reads, recovery and migration with synthetic data. For local files verify permissions, atomic replacement support, interrupted writes and a separate backup. For object stores check versions, private delivery and cleanup. Record anything untested before release."
    ],
    "it": [
      "Altri sistemi e archivi misti",
      "Per ogni motore non elencato o combinazione conferma prodotto e versione. Consulta la documentazione ufficiale su autorizzazione, coerenza, partizioni, costo delle query, limiti, migrazioni, backup e guasti. Cita le sezioni, esplicita le incertezze e non dare per scontati SQL o un fornitore. Identifica la copia autorevole di ogni campo.",
      "Scrivi una breve procedura specifica. Prova accesso autorizzato e negato, conflitti, letture limitate, ripristino e migrazione con dati fittizi. Per file locali verifica permessi, supporto alla sostituzione atomica, interruzione e copia separata. Per oggetti verifica versioni, consegna privata e pulizia. Registra le verifiche mancanti prima del rilascio."
    ],
    "es": [
      "Otros sistemas y combinaciones",
      "Confirma producto y versión. Consulta documentación oficial sobre autorización, consistencia, particiones, coste, límites, migraciones, copias y fallos. Cita secciones, señala dudas y evita suponer SQL o proveedor. Identifica la fuente oficial por campo.",
      "Redacta una guía específica. Prueba permisos, denegaciones, conflictos, lecturas acotadas, restauración y migración con datos ficticios. Para archivos verifica permisos, reemplazo atómico, interrupción y copia. Para objetos comprueba versiones, entrega privada y limpieza. Registra pendientes."
    ],
    "pt-BR": [
      "Outros sistemas e combinações",
      "Confirme produto e versão. Consulte documentação oficial sobre autorização, consistência, partições, custo, limites, migrações, cópias e falhas. Cite seções, indique dúvidas e evite presumir SQL ou fornecedor. Identifique a fonte oficial por campo.",
      "Escreva um guia específico. Teste permissões, recusas, conflitos, leituras limitadas, restauração e migração com dados fictícios. Para arquivos verifique permissões, troca atômica, interrupção e cópia. Para objetos confira versões, entrega privada e limpeza. Registre pendências."
    ],
    "fr": [
      "Autres systèmes et combinaisons",
      "Confirme produit et version. Consulte la documentation officielle sur droits, cohérence, partitions, coût, limites, migrations, sauvegardes et pannes. Cite les sections, note les doutes et évite de présumer SQL ou un fournisseur. Identifie la source de référence par champ.",
      "Rédige un guide spécifique. Teste autorisation, refus, conflits, lectures bornées, restauration et migration avec données fictives. Pour les fichiers vérifie droits, remplacement atomique, interruption et copie. Pour les objets contrôle versions, livraison privée et nettoyage. Note les tests en attente."
    ],
    "refs": [
      "https://cheatsheetseries.owasp.org/cheatsheets/Database_Security_Cheat_Sheet.html"
    ]
  }
};

export function dataTopics(answers, mentioned = "") {
  const topics = new Set(["baseline"]);
  if (["One shared group","Several client workspaces"].includes(answers.access)) topics.add("tenancy");
  if (answers.store === "No") return [...topics];
  const raw = answers.stack === "Keep an existing stack" ? answers.existing || "" : mentioned;
  // Keep the positive part of mixed briefs such as "SQLite, senza Supabase o Redis".
  const excluded = /\b(?:senza|nessun|niente|non|no|not|without|sin|sem|n[aã]o|sans|pas de|aucun)(?:\s+(?:voglio|uso|usare|use|using|quiero|usar|quero|utiliser|de)){0,2}\s+$/i;
  const engine = /\b(?:postgres(?:ql)?|supabase|mysql|mariadb|sqlite|neon|sql server|oracle database|aiven|mongo(?:db)?|firestore|nosql|dynamodb|cassandra|documentdb|cosmos db|redis|valkey|memcached?|indexeddb|s3|r2|gcs|blob|object storage)\b/gi;
  let end = -1;
  const description = raw.replace(engine, (name, offset) => {
    if (excluded.test(raw.slice(0, offset)) ||
        (end >= 0 && /^\s+(?:o|or|ou|né|ni|nor)\s+$/i.test(raw.slice(end, offset)))) {
      end = offset + name.length;
      return "";
    }
    return name;
  });
  // An identity provider can be unrelated to the data store. Preserve explicit Postgres or Data API usage.
  const identityOnly = /supabase\s+(auth(?:entication)?|login|identity|per (?:il )?login|pour l.auth|para (?:el )?login)\b|\bauth\s+(?:via |con |with )?supabase\b/i.test(description);
  const store = identityOnly && !/postgres|data api|supabase (?:db|database|storage)/i.test(description)
    ? description.replace(/supabase/gi, "") : description;
  if (/postgres|supabase|mysql|mariadb|sqlite|\bneon\b|sql server|oracle database/i.test(store)) topics.add("sql");
  if (/sqlite/i.test(store)) topics.add("sqlite");
  if (/postgres|supabase|\bneon\b/i.test(store)) topics.add("postgres");
  if (/supabase/i.test(store)) topics.add("supabase");
  if (/\bneon\b/i.test(store)) topics.add("neon");
  if (/aiven/i.test(store) && /postgres/i.test(store)) topics.add("aiven");
  if (/mongo|firestore|nosql|dynamodb|cassandra|documentdb|cosmos db/i.test(store)) topics.add("nosql");
  if (/mongo/i.test(store)) topics.add("mongodb");
  if (/firestore/i.test(store)) topics.add("firestore");
  if (/redis|valkey|memcache/i.test(store)) topics.add("cache");
  if (/indexeddb/i.test(store) || answers.storage === "On one device with IndexedDB") topics.add("browser");
  if (answers.files === "Yes" || /\b(s3|r2|gcs|blob)\b|object storage/i.test(store)) topics.add("objects");
  topics.add("other");
  return [...topics];
}
