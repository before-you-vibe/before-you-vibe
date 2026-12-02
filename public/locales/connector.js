import { normalizeLocale } from "../i18n.js";

const copy = {
  sending: ["Sharing the selected draft…", "Condivisione della bozza selezionata in corso…", "Enviando el borrador seleccionado…", "Enviando o rascunho selecionado…", "Envoi du brouillon sélectionné…"],
  retryShare: ["Delivery could not be confirmed. Check the conversation or try sending this same draft again.", "La consegna è incerta. Controlla la conversazione oppure riprova a inviare la stessa bozza.", "No se pudo confirmar la entrega. Revisa la conversación o vuelve a enviar el mismo borrador.", "Não foi possível confirmar a entrega. Confira a conversa ou tente enviar o mesmo rascunho novamente.", "La remise du brouillon reste incertaine. Vérifiez la conversation ou réessayez d’envoyer le même brouillon."],
  previewUnavailable: ["The preview could not load. Check your connection and reopen the original approval link.", "Impossibile caricare l’anteprima. Controlla la connessione e riapri il link di approvazione originale.", "No se pudo cargar la vista previa. Revisa la conexión y abre de nuevo el enlace de aprobación original.", "Não foi possível carregar a prévia. Verifique a conexão e reabra o link de aprovação original.", "L’aperçu n’a pas pu se charger. Vérifiez votre connexion et rouvrez le lien d’approbation d’origine."],
  chooseDraft: ["Choose the draft to share", "Scegli la bozza da condividere", "Elige el borrador que quieres compartir", "Escolha o rascunho para compartilhar", "Choisissez le brouillon à partager"],
  approve: ["Share these answers with my AI", "Condividi queste risposte con la mia IA", "Compartir estas respuestas con mi IA", "Compartilhar estas respostas com minha IA", "Partager ces réponses avec mon IA"],
  untitled: ["Untitled draft", "Bozza senza titolo", "Borrador sin título", "Rascunho sem título", "Brouillon sans titre"],
  currentQuestion: ["Current question", "Domanda attuale", "Pregunta actual", "Pergunta atual", "Question actuelle"],
  checking: ["Looking for an open guide or a saved draft in this browser…", "Cerco una guida aperta o una bozza salvata in questo browser…", "Buscando una guía abierta o un borrador guardado en este navegador…", "Procurando um guia aberto ou um rascunho salvo neste navegador…", "Recherche d’un guide ouvert ou d’un brouillon enregistré dans ce navigateur…"],
  savedDraft: ["Saved draft", "Bozza salvata", "Borrador guardado", "Rascunho salvo", "Brouillon enregistré"],
  openGuide: ["Open guide", "Guida aperta", "Guía abierta", "Guia aberto", "Guide ouvert"],
  noAnswers: ["No answers found. Open your guide in this browser and request a new link from your AI.", "Nessuna risposta trovata. Apri la guida in questo browser e chiedi un nuovo link alla tua IA.", "No se encontraron respuestas. Abre la guía en este navegador y pide un enlace nuevo a tu IA.", "Nenhuma resposta encontrada. Abra o guia neste navegador e peça um novo link à sua IA.", "Aucune réponse trouvée. Ouvrez votre guide dans ce navigateur et demandez un nouveau lien à votre IA."],
  shared: ["Shared. Return to the same AI conversation and tell it to continue.", "Risposte condivise. Torna alla stessa conversazione con la tua IA e chiedile di continuare.", "Respuestas compartidas. Vuelve a la misma conversación con tu IA y pídele que continúe.", "Respostas compartilhadas. Volte à mesma conversa com sua IA e peça para continuar.", "Réponses partagées. Revenez à la même conversation avec votre IA et demandez-lui de continuer."],
  shareError: ["Could not share this draft. Request a fresh link from your AI.", "Impossibile condividere la bozza. Chiedi un nuovo link alla tua IA.", "No se pudo compartir el borrador. Pide un enlace nuevo a tu IA.", "Não foi possível compartilhar o rascunho. Peça um novo link à sua IA.", "Impossible de partager le brouillon. Demandez un nouveau lien à votre IA."],
  handoffError: ["Invalid, completed or expired handoff. Request a fresh link in your AI client.", "Passaggio non valido, già completato o scaduto. Chiedi un nuovo link nella conversazione con la tua IA.", "Transferencia no válida, ya completada o caducada. Pide un enlace nuevo en tu cliente de IA.", "Transferência inválida, concluída ou expirada. Peça um novo link no seu cliente de IA.", "Transfert invalide, achevé ou expiré. Demandez un nouveau lien dans votre client IA."],
  outsidePath: ["That question is outside the current path.", "La domanda non appartiene al percorso attuale.", "Esa pregunta queda fuera del recorrido actual.", "Essa pergunta não faz parte do percurso atual.", "Cette question ne fait pas partie du parcours actuel."],
  fileIndex: ["Choose a path from the kit index.", "Scegli un percorso dall’indice del kit.", "Elige una ruta del índice del kit.", "Escolha um caminho no índice do kit.", "Choisissez un chemin dans l’index du kit."],
};
const column = { en: 0, it: 1, es: 2, "pt-BR": 3, fr: 4 };

export function connectorText(locale, key) {
  return copy[key][column[normalizeLocale(locale)]];
}
