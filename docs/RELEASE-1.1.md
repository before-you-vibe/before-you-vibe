# Before You Vibe 1.1 · 12 dicembre 2026

[Apri la guida](https://beforeyouvibe.app/it/) · [Scarica le skill](https://beforeyouvibe.app/it/downloads/starter.zip) · [Confronta la revisione 1.0.4](REVISIONE-SKILL-1.0.md)

## Cosa riceve chi comincia

Chi sa cosa vuole fare può partire da zero o modificare un progetto. Chi cerca un’idea sceglie un’esigenza e confronta due risultati, con difficoltà e prerequisiti. La proposta si può correggere prima di scaricare il kit. Descrive la prima funzione, come provarla e cosa rimandare. I suggerimenti locali usano regole linguistiche che possono fraintendere un testo libero. Il messaggio per l’agente conserva anche le parole della persona.

La modalità iniziale è **Consigliami**. **Guidami** presenta una domanda alla volta. **Pensaci tu** raccoglie le decisioni essenziali all’inizio e delega i passi reversibili entro i limiti concordati. Una scelta di autonomia non autorizza spese, pubblicazione o interventi distruttivi.

## Come lavora l’agente

La guida principale e le 21 procedure mantengono gli identificatori esistenti. Ogni kit comprende tutta la biblioteca, anche offline. Nella guida rapida le procedure iniziali dipendono dal compito. Il primo esercizio usa dati fittizi. Le decisioni su permessi, dati reali, servizi e messa online restano aperte fino alla conferma.

- `PRODUCT_SPEC.md` conserva la richiesta e il risultato concordato. Per una modifica si verifica prima il comportamento da preservare su una copia.
- `FIRST_CHECK.md` indica la prova da ripetere sull’anteprima. `VERIFICATION.md` raccoglie esito osservato, ambiente e prove, compresi i tentativi da rifiutare.
- `PROJECT_STATE.md` conserva i riferimenti per riprendere in una nuova chat. L’agente ricontrolla i file e indica il comando o i passaggi per ripetere la verifica.
- La scelta di un archivio dipende dal dispositivo, dagli utenti, dall’accesso alla rete e dal progetto esistente. Per un motore non riconosciuto si verificano versione e fonti con l’agente. I controlli senza accesso al sistema restano da eseguire.

## Prove ripetibili

La matrice di [test dei kit rapidi](../tests/preview-kit.test.js) comprende dieci esempi in cinque lingue. Ogni lingua ha otto combinazioni da sei a undici skill inizialmente attive. In tutti i 50 kit la prima prova è disponibile e contrassegnata come ancora da eseguire. Il controllo riguarda il contenuto generato. Ogni singola app richiede la propria implementazione e la propria verifica.

| Richiesta | Cosa controllare |
| --- | --- |
| Galleria di ceramiche senza vendita online | Da telefono si prepara una richiesta sull’opera scelta. Il carrello resta escluso. |
| Correggere una fattura esistente | Marzo passa da 200 a 210 euro. Aprile resta a 50. La collega può correggere e non può cancellare. |
| Una parrucchiera lavora in più sedi | Una sola prenotazione per lo stesso orario. La sede che riceve il rifiuto non vede il nome del cliente. Verificare anche la revoca selettiva e la stabilità del dato al cambio di lingua. |
| Programma personale Python con SQLite | Controllare riapertura e ripristino offline. Il piano locale evita dipendenze da servizi web. |

In una prova tecnica due sessioni indipendenti dello stesso agente hanno usato il kit italiano dei saloni. La prima ha sviluppato una dimostrazione locale con Python e SQLite. Due connessioni hanno tentato di prenotare la stessa persona alle 9 in sedi diverse. È rimasta una sola prenotazione. La seconda sessione ha ripreso il progetto e ripetuto il controllo e la prova di revoca. L’esercizio usa dati inventati, permessi simulati, un giorno fisso e intervalli di un’ora. Restano da verificare l’identità reale degli utenti, il carico di produzione e l’uso da parte di principianti.

## Studio con i partecipanti

Il [protocollo](PILOT.md) e la [scheda locale](pilot-review.html) permettono di confrontare la guida gratuita con il pilota privato su dieci posti. Le soglie proposte sono otto persone autonome alla prima prova e sette capaci di ripeterla e riconoscere un errore il giorno dopo. Sono obiettivi da concordare prima dell’avvio. La scheda è vuota.
