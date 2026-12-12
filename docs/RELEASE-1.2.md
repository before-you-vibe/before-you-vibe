# Before You Vibe 1.2 · Revisione delle pratiche di sviluppo

12 dicembre 2026 · [Sito italiano](https://beforeyouvibe.app/it/) · [Kit italiano](https://beforeyouvibe.app/it/downloads/starter.zip) · [Versione precedente](RELEASE-1.1.md)

## So tornare indietro se qualcosa va storto?

La nuova skill `version-control` chiede all’agente di identificare il lavoro in corso prima di toccare i file. Se il progetto usa Git, verifica anche il ramo, le modifiche già preparate da altre persone e la destinazione di una pubblicazione. Se il progetto è una cartella locale, si può lavorare con una copia recuperabile. La prima verifica del prodotto resta V-40a. Con V-56a si controlla su una copia separata che sia possibile annullare la modifica senza perdere il resto.

Il kit mantiene una guida principale e 22 procedure. Le indicazioni specifiche per GitHub, GitLab e Bitbucket sono in `reference/collaboration.md`. Si leggono solo per il servizio scelto. Prima di aprire un progetto su una piattaforma, verifica se esiste già un repository e chi può accedervi. La creazione di un account, il push, il merge e la messa online sono scelte distinte.

## Cosa abbiamo trovato

| Area | Lacuna della 1.1 | Cosa chiedere all’agente per verificarla |
| --- | --- | --- |
| Git e collaborazione | Le indicazioni sull’account lasciavano implicito il lavoro quotidiano. | Mostrami quali file hai incluso, cosa è rimasto locale, quale revisione ha superato i controlli e come l’hai annullata su una copia. |
| Scelta delle procedure | Un requisito scritto solo nell’azione o nell’esito poteva lasciare fuori pagamenti, permessi, file privati e lingue. | Scrivi «Condividi file PDF privati tra aziende» nell’azione e «Uso SQLite» nell’esito. Controlla che il kit includa isolamento, file e archivio. Rinvia i pagamenti e verifica che non vengano attivati. |
| Dipendenze e avvio | Mancavano controlli prima dell’installazione e un modo ripetibile per ricostruire l’ambiente. | Mostrami da dove proviene il pacchetto, cosa esegue durante l’installazione e quali dipendenze indirette cambiano. Parti da una copia pulita, usa configurazione fittizia e ripeti la prima prova con le versioni documentate. |
| Condivisione con l’AI | Un log o uno screenshot allegato poteva includere dettagli estranei. | Simula un indirizzo e una chiave privati. Verifica che la copia da inviare contenga solo l’estratto necessario, senza quei valori. Il promemoria richiede una verifica umana. |
| Ripristino | Una copia dei dati poteva riattivare invii, notifiche o pagamenti. | Isola la copia e simula i servizi. Con una richiesta già completata e una in attesa, controlla che parta solo la seconda, una volta. Per file locali verifica gli identificativi e l’integrità degli originali. |
| Spesa a consumo | Il piano citava il tetto di spesa senza far provare quando il limite interviene. | Se la quota è vincolante, simula due richieste per l’ultima unità. Controlla quanto è stato autorizzato, cosa avviene al nuovo tentativo e quando la quota si rinnova. |
| Pubblicazione | Un esito positivo in anteprima poteva chiudere la verifica. | Dopo un rilascio autorizzato, controlla in una nuova sessione l’indirizzo, la versione e un’azione in sola lettura. Applica i criteri di ripristino concordati se la prova fallisce. |
| Ripresa | Aggiornare le istruzioni rischiava di sovrascrivere il registro. Il kit chiedeva l’esito in due posti. | Estrai la nuova versione a parte, conserva le decisioni e registra gli esiti in `VERIFICATION.md`. La scheda di ripresa conserva i passaggi e rimanda alla voce da rileggere. |

## Cosa era già presente

L’analisi ha ricontrollato le 22 skill precedenti. Abbiamo conservato la pianificazione per obiettivi e l’architettura minima, le prove di regressione, l’accessibilità, le lingue, la misurazione delle prestazioni, l’identità e la revoca, la separazione fra clienti, le regole per i diversi archivi, le migrazioni, le API, i pagamenti, i file privati e le procedure di esercizio. Le istruzioni vanno applicate alla tecnologia e alle condizioni del singolo progetto.

## Due prove con agenti indipendenti

**Magazzino con Git.** Una cartella di prova conteneva un README già pronto per il commit, una bozza modificata e due file locali. Togliendo quattro pezzi da tre si otteneva −1. L’agente ha corretto il comportamento e salvato solo la funzione e il suo test. Due controlli su tre fallivano prima. Tutti e tre sono passati dopo la correzione. Sono rimasti invariati i contenuti precedenti e l’area di preparazione. Su una copia pulita il revert ha recuperato l’albero originale, compreso il difetto.

**Cassa senza Git.** Una funzione Python contava le voci invece di sommarne i valori. Per due e tre restituiva due. Prima fallivano tre prove su cinque. Dopo la correzione tutte e cinque sono passate. Una copia locale separata ha permesso di riprodurre i tre errori iniziali e di ripristinare il risultato corretto. Il file di appunti è rimasto identico.

Le prove hanno portato a eliminare il riferimento obbligatorio a finestre e schermate per strumenti da terminale. Hanno usato dati fittizi e due sessioni dello stesso modello su progetti locali. Non misurano il successo dei principianti. Le regole di un repository remoto, le credenziali, i costi e il comportamento dei servizi vanno verificati in ciascun ambiente autorizzato. Il riconoscimento del testo libero resta basato su regole locali. Il piano finale rimane modificabile.

## Approfondimenti verificati

Per il controllo di versione abbiamo consultato [Git sui file già tracciati](https://git-scm.com/docs/gitignore), [Git sul ripristino](https://git-scm.com/docs/git-revert), [GitHub flow](https://docs.github.com/en/get-started/using-github/github-flow) e [GitHub Actions](https://docs.github.com/en/actions/reference/security/secure-use). Le note sui permessi distinguono [GitLab](https://docs.gitlab.com/user/project/repository/branches/protected/) e [Bitbucket Cloud](https://support.atlassian.com/bitbucket-cloud/docs/use-branch-permissions/).

La verifica delle dipendenze segue la [guida OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Software_Supply_Chain_Security_Cheat_Sheet.html). Per la gestione degli incidenti si vedano [credenziali esposte su GitHub](https://docs.github.com/en/code-security/tutorials/remediate-leaked-secrets/remediating-a-leaked-secret) e [registri applicativi secondo OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html). Un esempio della distinzione tra notifiche di spesa e limiti effettivi si trova nella [guida ai budget di Google Cloud](https://docs.cloud.google.com/billing/docs/how-to/budgets).
