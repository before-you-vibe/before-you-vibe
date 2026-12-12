# Before You Vibe 1.0 · Revisione delle skill

Catalogo 1.0.4 · 12 dicembre 2026

Il principiante racconta cosa vuole ottenere. L’agente sceglie le procedure pertinenti, conserva gli strumenti già in uso e mostra una prova che la persona possa ripetere. Il punto di partenza è un solo messaggio in START_HERE.md. Per esempio, «Devo prenotare un appuntamento» richiede prima di capire chi può prenotare, se persone diverse condividono l’agenda e cosa deve succedere quando chiedono lo stesso orario.

## Cosa ho trovato

La 1.0.3 era già utile su proprietà dei dati, revoca dei permessi e recupero. Imponeva però una scelta prematura proponendo Neon per un progetto personale relazionale. Includeva schemi SQL, un esempio JavaScript e una configurazione di hosting. La velocità era accorpata all’esperienza utente. Alcune prove presupponevano menu o fogli di calcolo anche quando il prodotto non li prevedeva. Mancava una procedura esplicita per un archivio sconosciuto.

Ho separato le decisioni generali dalle istruzioni legate a un prodotto. Il kit completo italiano passa da 15 a 22 skill e da 16.534 a 15.965 parole nei documenti Markdown, contando le sequenze separate da spazi. La guida iniziale ne usa 375. Le 21 procedure tecniche vanno da 94 a 239, mediana 138. Le 15 schede sugli archivi si consultano per necessità. I file CSV e XLSX contengono dati fittizi. Non ci sono modelli eseguibili.

## Quali procedure usare e come giudicarle

Le prime cinque formano il percorso comune. Le altre entrano in gioco quando la funzione o il rischio esistono. L’indice dello ZIP risolve i percorsi anche quando una skill si trova nella biblioteca facoltativa.

| Skill | Quando serve | Evidenza da chiedere |
|---|---|---|
| before-you-vibe | Idea, dubbio o modifica | Una persona, un risultato, un errore, una prova e un solo passo successivo. Si ferma al piano se richiesto. |
| architecture | Prima di scegliere strumenti | Rispetto delle convenzioni esistenti, costo della scelta, avvio ripetibile e modo di annullare la modifica. |
| workflow | Prima funzione | Dato inventato, azione completa ed effetto osservabile anche al secondo tentativo. |
| security | Input e confini di fiducia | Azioni consentite e negate, segreti assenti da log e build, rischi residui. |
| testing | Funzioni, bug e refactoring | Il test rileva il difetto originale. Risultato osservato e atteso restano distinti. |
| experience | Interfaccia | Percorso e correzione accessibili con i dispositivi previsti, anche senza mouse quando applicabile. |
| performance | Rallentamento o rilascio | Confronto a parità di dati e dispositivo, campioni, latenza e consumo di risorse. |
| localization | Lingue, date, valute | Cambio lingua senza perdita di dati o permessi, plurali, fusi, testi lunghi e direzione di scrittura. |
| identity | Sessioni e recupero | Dopo l’uscita il dato privato è inaccessibile. Il recupero monouso non si ripete. |
| ownership | Gruppi e più clienti | Revocando un cliente, gli altri accessi validi restano disponibili. Provare anche cache e lavori in coda se esistono. |
| api | Servizi, chiamate ed eventi | Una consegna duplicata produce un solo effetto. Un risultato tardivo non sovrascrive quello corrente. |
| records | Persistenza e migrazioni | Vincoli e identificatori stabili. La versione precedente legge ancora i dati previsti. |
| data-access | Letture e scritture | Autorizzazione, parametri, paginazione stabile, piano o costo delle letture, concorrenza e costo degli indici. |
| rls | PostgreSQL con controllo di riga | Prova col ruolo applicativo effettivo, contesto mancante, revoca e riuso delle connessioni. |
| neon | Solo se scelto | Progetto e ramo giusti, credenziali distinte e verifica del pool. |
| indexeddb | Persistenza nel browser | Riapertura offline, cambio versione e ripristino in altro profilo. |
| files | Caricamenti privati | I byte consegnati sono quelli approvati. Verificare anche scadenza, anteprima e revoca. |
| privacy | Dati personali | Campi e scopi documentati, cancellazione e verifica del contenuto esportato. |
| payments | Acquisto o abilitazione | In ambiente di prova, duplicato, interruzione e rimborso rispettano l’ordine e i diritti acquistati. |
| recovery | Dati da recuperare | Ripristino separato, confronto dei record e tempo misurato. |
| hosting | Distribuzione | Configurazione, costo, verifica della revisione e ritorno alla precedente. |
| operations | Rilascio e manutenzione | Un guasto innocuo in prova genera un segnale utile. Il responsabile ripristina la funzione. |

## Stessa agenda, archivi diversi

Prima prova comune con due studi e due utenti fittizi. Chiedere lo stesso orario due volte nello stesso studio, poi nello studio diverso. Il primo studio conserva una sola prenotazione. Il secondo può usare lo stesso orario e non può leggere i dati del primo. Ripetere dopo la revoca di un utente. Decidere prima se una persona può appartenere a entrambi gli studi.

- Con SQLite verificare le [chiavi esterne su ogni connessione](https://sqlite.org/foreignkeys.html), la [concorrenza in WAL](https://sqlite.org/wal.html) se adottato e il [ripristino da una copia coerente](https://www.sqlite.org/backup.html).
- Con Supabase verificare [ruoli e policy](https://supabase.com/docs/guides/database/postgres/row-level-security) dal client reale, [connessioni](https://supabase.com/docs/guides/database/connecting-to-postgres) dal server e [backup separato degli oggetti](https://supabase.com/docs/guides/platform/backups). Misurare il [piano PostgreSQL](https://www.postgresql.org/docs/current/using-explain.html) con dati rappresentativi.
- Con NoSQL identificare il motore. In [MongoDB](https://www.mongodb.com/docs/manual/data-modeling/best-practices/) decidere il confine del documento. In [Firestore](https://firebase.google.com/docs/firestore/security/get-started) distinguere il percorso dei client da quello dei server. Misurare letture e contesa sulle chiavi più usate.
- Per altri sistemi o combinazioni, leggere la documentazione della versione in uso. Scrivere una breve procedura specifica con fonti, limiti, permessi, conflitti, costi e ripristino. Annotare qualsiasi verifica che richieda accessi o dati non disponibili.

Le verifiche trasversali si appoggiano alle indicazioni di [OWASP per applicazioni multi-tenant](https://cheatsheetseries.owasp.org/cheatsheets/Multi_Tenant_Security_Cheat_Sheet.html), [W3C per accessibilità](https://www.w3.org/WAI/WCAG22/quickref/) e [internazionalizzazione](https://www.w3.org/International/quicktips/) e alle [metriche web](https://web.dev/articles/vitals) per il solo browser.

## Cosa è stato verificato

Validazione strutturale di 22 skill in cinque lingue, controllo dei collegamenti locali e prove del generatore su nove combinazioni di archiviazione, più progetti nuovi, temporanei o ancora aperti. Una tecnologia citata nella prima frase cambia l’ordine di lettura. Non autorizza l’attivazione di servizi. Gli esempi nel pacchetto sono esercizi da svolgere sul progetto reale.

Le verifiche sul generatore dimostrano quali istruzioni vengono consegnate. Non dimostrano che ogni agente le segua o che ogni motore sia stato installato e collaudato. Rimane da osservare un principiante che usa da solo la guida, ripete la prova e spiega il risultato. Il kit non certifica la sicurezza o la conformità di un prodotto.
