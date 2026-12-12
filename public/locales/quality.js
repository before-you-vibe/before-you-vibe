// Verifiable outcomes are independent of the steps that produce them.
const outcomes = {
  "version-control": [
    "Only the intended change is included. The previous behavior can be restored on a copy, with unrelated work and private files untouched.",
    "È inclusa solo la modifica prevista. Su una copia si recupera il comportamento precedente. Il lavoro altrui e i file privati restano intatti.",
    "Solo se incluye el cambio previsto. En una copia se recupera el comportamiento anterior sin alterar el trabajo ajeno ni los archivos privados.",
    "Só a alteração prevista foi incluída. Em uma cópia é possível recuperar o comportamento anterior sem alterar o trabalho alheio nem os arquivos privados.",
    "Seule la modification prévue est incluse. Une copie permet de retrouver le comportement précédent en gardant intacts le travail des autres et les fichiers privés."
  ],
  architecture: [
    "A clean copy starts with the documented steps. Undoing this change preserves earlier work.",
    "Una copia pulita si avvia con i passi documentati. Annullando la modifica, il lavoro precedente rimane intatto.",
    "Una copia limpia arranca con los pasos documentados. Deshacer el cambio conserva el trabajo previo.",
    "Uma cópia limpa inicia com os passos documentados. Desfazer a mudança preserva o trabalho anterior.",
    "Une copie propre démarre avec les étapes documentées. Annuler la modification préserve le travail antérieur."
  ],
  testing: [
    "The expected result stays unchanged. The test catches the original defect or a deliberately wrong example and passes with the correct behavior.",
    "Il risultato atteso resta invariato. La prova rileva il difetto iniziale o un esempio volutamente errato e passa con il comportamento corretto.",
    "El resultado esperado no cambia. La prueba detecta el defecto original o un ejemplo erróneo y pasa con el comportamiento correcto.",
    "O resultado esperado permanece igual. O teste detecta a falha original ou um exemplo incorreto e passa com o comportamento correto.",
    "Le résultat attendu reste identique. Le test détecte le défaut initial ou un exemple erroné et réussit avec le bon comportement."
  ],
  localization: [
    "Each supported language conveys the same outcome, including errors. Record IDs, dates, amounts and access rights remain unchanged.",
    "Ogni lingua prevista comunica lo stesso esito, anche negli errori. Identificatori, date, importi e permessi rimangono invariati.",
    "Cada idioma comunica el mismo resultado, incluidos los errores. Identificadores, fechas, importes y permisos se conservan.",
    "Cada idioma comunica o mesmo resultado, inclusive nos erros. Identificadores, datas, valores e permissões permanecem iguais.",
    "Chaque langue communique le même résultat, erreurs comprises. Identifiants, dates, montants et droits restent inchangés."
  ],
  api: [
    "An invalid request has no effect. A valid retry produces the agreed result once. Only authorized fields are returned.",
    "Una richiesta non valida non ha effetto. Ripetendo una richiesta valida il risultato concordato si produce una sola volta. La risposta contiene solo i campi autorizzati.",
    "Una solicitud inválida no tiene efecto. Repetir una válida produce el resultado acordado una sola vez. Solo se devuelven campos permitidos.",
    "Uma solicitação inválida não tem efeito. Repetir uma válida produz o resultado combinado uma só vez. Apenas campos permitidos são retornados.",
    "Une demande invalide reste sans effet. Une demande valide répétée produit une seule fois le résultat convenu. Seuls les champs autorisés sont renvoyés."
  ],
  operations: [
    "The designated person notices the test failure, restores the agreed version and repeats the first task within the agreed recovery time.",
    "Il responsabile rileva il guasto simulato, ripristina la versione concordata e ripete il primo compito entro il tempo previsto.",
    "El responsable detecta el fallo simulado, restaura la versión acordada y repite la primera tarea dentro del plazo.",
    "O responsável detecta a falha simulada, restaura a versão combinada e repete a primeira tarefa no prazo.",
    "La personne responsable détecte la panne simulée, restaure la version convenue et répète la première tâche à temps."
  ],
  neon: [
    "Reconnecting preserves the saved record. A reused connection has no previous user's data or permissions.",
    "Dopo la riconnessione il dato salvato rimane disponibile. La connessione riutilizzata non conserva dati o permessi dell’utente precedente.",
    "Al reconectar se conserva el registro. La conexión reutilizada no conserva datos ni permisos del usuario anterior.",
    "Ao reconectar, o registro é preservado. A conexão reutilizada não mantém dados ou permissões do usuário anterior.",
    "Après reconnexion, la donnée subsiste. La connexion réutilisée ne garde ni données ni droits de l’utilisateur précédent."
  ],
  "data-access": [
    "Reopening returns the saved values exactly once. Reads stay within agreed time and volume limits. Missing measurements stay unverified.",
    "Alla riapertura ogni dato salvato compare una sola volta. Le letture rispettano i limiti concordati di durata e volume. Senza misure la verifica rimane aperta.",
    "Al reabrir cada dato aparece una sola vez. Las lecturas respetan los límites de tiempo y volumen. Sin mediciones queda pendiente.",
    "Ao reabrir cada dado aparece uma vez. As leituras respeitam os limites de tempo e volume. Sem medições a verificação fica pendente.",
    "Chaque donnée enregistrée apparaît une fois après réouverture. Les lectures respectent les limites de durée et de volume. Sans mesure, le résultat reste à vérifier."
  ],
  sqlite: [
    "During a conflicting write there is no silent overwrite or false success. A separate restored copy has the same IDs and values as the backup.",
    "Durante due scritture in conflitto non si perdono modifiche in silenzio e non compaiono falsi successi. Il ripristino separato conserva identificatori e valori della copia.",
    "Dos escrituras en conflicto no pierden cambios en silencio ni indican éxitos falsos. La restauración separada conserva los identificadores y valores de la copia.",
    "Duas gravações em conflito não perdem alterações em silêncio nem indicam falso sucesso. A restauração separada preserva os identificadores e valores da cópia.",
    "Deux écritures en conflit ne perdent aucune modification en silence et ne signalent aucun faux succès. La restauration séparée conserve les identifiants et valeurs de la copie."
  ],
  supabase: [
    "The actual client returns only allowed rows and files at the agreed time. A restored attachment matches the corresponding record when files are used.",
    "Il client reale restituisce solo righe e file consentiti al momento concordato. Se ci sono allegati, ogni file ripristinato corrisponde al suo record.",
    "El cliente real devuelve solo filas y archivos permitidos en el momento acordado. Cada adjunto restaurado corresponde a su registro.",
    "O cliente real retorna apenas linhas e arquivos permitidos no momento combinado. Cada anexo restaurado corresponde ao registro.",
    "Le client réel ne renvoie que les lignes et fichiers autorisés au moment convenu. Chaque pièce restaurée correspond à sa fiche."
  ],
  sql: [
    "Two attempts with the same unique key leave one valid record. Measurements for the main query include read and write costs before and after a proposed index.",
    "Due tentativi con la stessa chiave univoca lasciano un solo record valido. Le misure della query principale includono il costo di lettura e scrittura prima e dopo l’eventuale indice.",
    "Dos intentos con la misma clave única dejan un registro válido. Las medidas incluyen el coste de lectura y escritura antes y después del índice propuesto.",
    "Duas tentativas com a mesma chave única deixam um registro válido. As medições incluem o custo de leitura e gravação antes e depois do índice proposto.",
    "Deux essais avec la même clé unique laissent un seul enregistrement valide. Les mesures couvrent lectures et écritures avant et après l’index proposé."
  ],
  firestore: [
    "A denied query returns no private documents. Offline edits reconcile once after reconnecting. Measured reads match the agreed budget.",
    "Una query negata non restituisce documenti privati. Dopo la riconnessione le modifiche offline si applicano una sola volta. Le letture misurate rientrano nel budget concordato.",
    "Una consulta denegada no devuelve documentos privados. Al reconectar los cambios sin conexión se aplican una vez. Las lecturas medidas respetan el presupuesto.",
    "Uma consulta negada não retorna documentos privados. Ao reconectar as mudanças offline são aplicadas uma vez. As leituras medidas respeitam o orçamento.",
    "Une requête refusée ne renvoie aucun document privé. Après reconnexion les changements hors ligne sont appliqués une seule fois. Les lectures mesurées respectent le budget."
  ],
  nosql: [
    "A conflicting edit cannot silently erase a newer value. Measured items read per result stay within budget even for the busiest partition.",
    "Una modifica in conflitto non cancella in silenzio un valore più recente. Gli elementi letti per risultato rispettano il limite concordato anche nella partizione più attiva.",
    "Un cambio en conflicto no borra en silencio datos más recientes. Los elementos leídos por resultado respetan el límite incluso en la partición más activa.",
    "Uma alteração em conflito não apaga em silêncio dados recentes. Os itens lidos por resultado respeitam o limite até na partição mais ativa.",
    "Une modification en conflit n’efface pas en silence une valeur plus récente. Les éléments lus par résultat respectent la limite même sur la partition la plus active."
  ],
  cache: [
    "Switching accounts or permissions never reveals a previous private value, even on a cache hit.",
    "Cambiando account o permessi non compare mai un valore privato precedente, anche quando si usa la cache.",
    "Al cambiar de cuenta o permisos no aparece un valor privado previo ni siquiera en caché.",
    "Ao trocar de conta ou permissões não aparece um valor privado anterior, mesmo com cache.",
    "Changer de compte ou de droits ne révèle aucune ancienne valeur privée, même en cache."
  ],
  existing: [
    "The original task still produces the recorded output. Only the requested behavior changes. Existing data and unrelated work are intact.",
    "Il compito precedente dà ancora il risultato registrato. Cambia solo il comportamento richiesto. Dati e lavoro estraneo alla modifica restano intatti.",
    "La tarea anterior conserva el resultado registrado. Solo cambia el comportamiento pedido. Datos y trabajo ajeno se conservan.",
    "A tarefa anterior mantém o resultado registrado. Só muda o comportamento solicitado. Dados e outros trabalhos ficam intactos.",
    "La tâche initiale garde le résultat enregistré. Seul le comportement demandé change. Les données et travaux indépendants sont conservés."
  ]
};

const copy = {
  before: [
    "Record one working example on a copy before editing. Repeat after the change.",
    "Registra un esempio funzionante su una copia prima della modifica. Ripetilo dopo.",
    "Registra un ejemplo que funcione en una copia antes del cambio. Repítelo después.",
    "Registre um exemplo que funcione em uma cópia antes da alteração. Repita depois.",
    "Note un exemple fonctionnel sur une copie avant la modification. Répète-le ensuite."
  ],
  trial: [
    "Preview only. Use fictional data in isolation. Keep the agreed outcome even if the example below needs adapting.",
    "Solo anteprima. Usa dati inventati in un ambiente isolato. Conserva l’esito concordato anche se devi adattare l’esempio.",
    "Solo vista previa. Usa datos ficticios aislados. Conserva el resultado acordado aunque debas adaptar el ejemplo.",
    "Apenas prévia. Use dados fictícios isolados. Mantenha o resultado combinado mesmo se precisar adaptar o exemplo.",
    "Aperçu uniquement. Utilise des données fictives isolées. Conserve le résultat convenu même si tu dois adapter l’exemple."
  ],
  deploy: [
    "Before real use, confirm who has access, what persists and the cost limit. Recheck relevant cases in the chosen environment. A preview proves only the behavior observed there.",
    "Prima dell’uso reale concorda accessi, dati da conservare e limite di spesa. Ripeti le prove pertinenti nell’ambiente scelto. L’anteprima dimostra solo il comportamento osservato lì.",
    "Antes del uso real confirma accesos, persistencia y presupuesto. Repite las pruebas pertinentes en el entorno elegido. La vista previa demuestra solo lo observado allí.",
    "Antes do uso real confirme acessos, persistência e orçamento. Repita os testes pertinentes no ambiente escolhido. A prévia demonstra só o que foi observado nela.",
    "Avant l’usage réel confirme les accès, les données à conserver et le budget. Répète les tests pertinents dans l’environnement choisi. L’aperçu prouve seulement ce qui y est observé."
  ],
  proof: [
    "Confirm each constraint against the brief and project. Propose a case that must succeed and one that must fail. Keep only applicable checks. Mark missing access or measurements as unverified.",
    "Confronta ogni vincolo con la richiesta e il progetto. Proponi un caso che deve riuscire e uno che deve fallire. Tieni solo le verifiche pertinenti. Segna accessi o misure mancanti come non verificati.",
    "Contrasta cada condición con el proyecto. Propón un caso que debe funcionar y otro que debe fallar. Conserva solo pruebas pertinentes. Marca accesos o medidas ausentes como no verificados.",
    "Confira cada condição com o pedido e o projeto. Proponha um caso que deve funcionar e outro que deve falhar. Mantenha só testes pertinentes. Marque acessos ou medidas ausentes como não verificados.",
    "Compare chaque contrainte à la demande et au projet. Propose une réussite et un refus. Garde seulement les contrôles pertinents. Marque tout accès ou mesure manquant comme non vérifié."
  ],
  native: [
    "Open an isolated local copy. Repeat the first action offline, restart and inspect local files and exports.",
    "Apri una copia locale isolata. Ripeti la prima azione offline, riavvia e controlla i file locali e le eventuali esportazioni.",
    "Abre una copia local aislada. Repite la primera acción sin conexión, reinicia y revisa archivos y exportaciones.",
    "Abra uma cópia local isolada. Repita a primeira ação offline, reinicie e confira arquivos e exportações.",
    "Ouvre une copie locale isolée. Répète la première action hors ligne, redémarre et contrôle fichiers et exports."
  ],
  nativeResult: [
    "Only the agreed data remains. No private information is sent or exposed to another local user.",
    "Rimangono solo i dati concordati. Nessuna informazione privata è inviata o esposta a un altro utente locale.",
    "Solo quedan los datos acordados. No se envían ni exponen datos privados a otro usuario local.",
    "Ficam apenas os dados combinados. Nenhuma informação privada é enviada ou exposta a outro usuário local.",
    "Seules les données convenues restent. Aucune information privée n’est envoyée ni exposée à un autre utilisateur local."
  ],
  public: [
    "Open the public page as a visitor on a phone. Check its main action, destination and accessible name without sending a real message.",
    "Apri la pagina pubblica da visitatore su telefono. Verifica azione principale, destinazione e nome accessibile senza inviare messaggi reali.",
    "Abre la página pública como visitante en el teléfono. Comprueba acción principal, destino y nombre accesible sin enviar mensajes reales.",
    "Abra a página pública como visitante no celular. Confira ação principal, destino e nome acessível sem enviar mensagens reais.",
    "Ouvre la page publique sur téléphone comme visiteur. Vérifie l’action principale, la destination et le nom accessible sans envoyer de message réel."
  ],
  publicResult: [
    "A visitor completes the agreed task without signing in. The page and sharing preview contain only approved public content.",
    "Il visitatore completa il compito concordato senza accesso autenticato. Pagina e anteprima di condivisione contengono solo contenuti pubblici approvati.",
    "El visitante completa la tarea sin iniciar sesión. La página y la vista compartida solo incluyen contenido público aprobado.",
    "O visitante conclui a tarefa sem entrar. A página e a prévia de compartilhamento só mostram conteúdo público aprovado.",
    "Le visiteur termine la tâche sans connexion. La page et l’aperçu de partage affichent uniquement le contenu public approuvé."
  ],
  group: [
    "Two members of one group with different roles and one unrelated account.",
    "Due membri di un gruppo con ruoli diversi e un account estraneo.",
    "Dos miembros de un grupo con roles distintos y una cuenta ajena.",
    "Dois membros de um grupo com papéis diferentes e uma conta externa.",
    "Deux membres d’un groupe de rôles différents et un compte extérieur."
  ],
  driver: [
    "Read and edit through the actual driver or Data API with the agreed roles. Remove one membership.",
    "Leggi e modifica tramite il driver reale o la Data API con i ruoli concordati. Revoca una sola appartenenza.",
    "Lee y modifica mediante el controlador real o la Data API con los roles acordados. Revoca una pertenencia.",
    "Leia e altere pelo driver real ou pela Data API com os papéis combinados. Revogue uma participação.",
    "Lis et modifie via le pilote réel ou la Data API avec les rôles convenus. Révoque une seule appartenance."
  ]
};
export function quality(locale) {
  const language = Math.max(0, ["en", "it", "es", "pt-BR", "fr"].indexOf(locale));
  return key => (outcomes[key] ?? copy[key])[language];
}
