// Each row contains English, Italian, Spanish, Brazilian Portuguese and French.
const rows = [
  ["Download local lab", "Scarica il laboratorio", "Descarga el laboratorio", "Baixe o laboratório", "Télécharger le labo"],
  ["Five checks to try", "Cinque verifiche da provare", "Cinco comprobaciones para practicar", "Cinco verificações para praticar", "Cinq vérifications à essayer"],
  ["Persistence.", "Persistenza.", "Persistencia.", "Persistência.", "Persistance."],
  ["Open Anna’s desk, complete the lesson twice, then reload. Expect 1 of 1 completed. For a real process restart, follow the local drill in the download.", "Apri la postazione di Anna, completa la lezione due volte e ricarica. Il risultato atteso è 1 lezione completata su 1. Per riavviare davvero il processo, segui le istruzioni nel download.", "Abre el espacio de Anna, completa la lección dos veces y recarga. Deberías ver 1 de 1 completada. Para reiniciar el proceso de verdad, sigue el ejercicio de la descarga.", "Abra a área da Anna, conclua a lição duas vezes e recarregue a página. O resultado esperado é 1 de 1 concluída. Para reiniciar o processo de verdade, siga o exercício do download.", "Ouvrez l’espace d’Anna, terminez deux fois la leçon, puis rechargez la page. Le résultat attendu est 1 leçon terminée sur 1. Pour redémarrer réellement le processus, suivez l’exercice dans le téléchargement."],
  ["Isolation.", "Isolamento.", "Aislamiento.", "Isolamento.", "Isolation."],
  ["Open Bruno’s desk. Expect 0 of 1. Use “Read Anna’s progress as Bruno”. Expect access denied.", "Apri la postazione di Bruno. Il risultato atteso è 0 su 1. Usa «Leggi i progressi di Anna come Bruno». L’accesso deve essere negato.", "Abre el espacio de Bruno. Deberías ver 0 de 1. Usa «Ver el progreso de Anna como Bruno». El acceso debe denegarse.", "Abra a área do Bruno. O resultado esperado é 0 de 1. Use “Ver o progresso da Anna como Bruno”. O acesso deve ser negado.", "Ouvrez l’espace de Bruno. Le résultat attendu est 0 sur 1. Choisissez « Voir la progression d’Anna en tant que Bruno ». L’accès doit être refusé."],
  ["Revocation.", "Revoca.", "Revocación.", "Revogação.", "Révocation."],
  ["Leave Anna’s desk open. In another tab open the instructor desk and revoke Anna. Reload Anna’s tab. Expect access denied, while Bruno still has access. Re-enroll Anna to continue.", "Lascia aperta la postazione di Anna. In un’altra scheda apri la postazione del docente e revoca l’iscrizione di Anna. Ricarica la scheda di Anna. L’accesso deve essere negato ad Anna e restare disponibile a Bruno. Iscrivi di nuovo Anna per continuare.", "Deja abierto el espacio de Anna. En otra pestaña, abre el espacio docente y revoca su inscripción. Recarga la pestaña de Anna. A Anna se le debe denegar el acceso y Bruno debe conservarlo. Vuelve a inscribir a Anna para continuar.", "Deixe a área da Anna aberta. Em outra aba, abra a área do instrutor e revogue a matrícula dela. Recarregue a aba da Anna. O acesso dela deve ser negado e o do Bruno deve continuar funcionando. Matricule Anna novamente para continuar.", "Laissez l’espace d’Anna ouvert. Dans un autre onglet, ouvrez l’espace de formation et révoquez son inscription. Rechargez l’onglet d’Anna. Son accès doit être refusé et Bruno doit conserver le sien. Réinscrivez Anna pour continuer."],
  ["Account recovery.", "Recupero dell’account.", "Recuperación de la cuenta.", "Recuperação da conta.", "Récupération du compte."],
  ["On Anna’s desk sign out the fictional session. Request a recovery message, then open the practice inbox and redeem it. Anna can read her progress again. Reuse the message and observe rejection. This lab simulates delivery to a test mailbox.", "Dalla postazione di Anna chiudi la sessione fittizia. Richiedi un messaggio di recupero, poi apri la casella di prova e usalo. Anna può leggere di nuovo i suoi progressi. Prova a riusare il messaggio e verifica che venga rifiutato. Il laboratorio simula la consegna in una casella di prova.", "Cierra la sesión ficticia desde el espacio de Anna. Solicita un mensaje de recuperación, abre el buzón de práctica y úsalo. Anna podrá volver a consultar su progreso. Reutiliza el mensaje y comprueba que se rechaza. El laboratorio simula la entrega en un buzón de prueba.", "Na área da Anna, encerre a sessão fictícia. Solicite uma mensagem de recuperação, abra a caixa de treinamento e use a mensagem. Anna volta a ver seu progresso. Tente usar a mensagem novamente e verifique a rejeição. O laboratório simula a entrega em uma caixa de testes.", "Déconnectez la session fictive depuis l’espace d’Anna. Demandez un message de récupération, ouvrez la boîte d’exercice et utilisez le message. Anna pourra de nouveau consulter sa progression. Réutilisez le message et constatez son rejet. Le labo simule l’envoi dans une boîte de test."],
  ["Recovery time.", "Tempo di ripristino.", "Tiempo de restauración.", "Tempo de restauração.", "Temps de restauration."],
  ["Complete Anna’s lesson. As instructor, take a checkpoint, start the loss drill, then restore. Aim for 60 seconds. Compare the measured time and both learners’ values with the checkpoint. Enrollment and sign-in changes remain in force.", "Completa la lezione di Anna. Come docente, salva un punto di ripristino, avvia la perdita simulata e poi ripristina i progressi. L’obiettivo è 60 secondi. Confronta il tempo misurato e i progressi dei due allievi con il punto di ripristino. Le modifiche a iscrizioni e sessioni rimangono valide.", "Completa la lección de Anna. Como docente, guarda un punto de restauración, inicia la simulación de pérdida y restaura el progreso. Intenta hacerlo en 60 segundos. Compara el tiempo medido y el progreso de ambos estudiantes con el punto guardado. Los cambios de inscripción y de sesión siguen vigentes.", "Conclua a lição da Anna. Como instrutor, salve um ponto de restauração, inicie a simulação de perda e restaure o progresso. Tente fazer tudo em 60 segundos. Compare o tempo medido e o progresso dos dois alunos com o ponto salvo. As mudanças de matrícula e sessão continuam valendo.", "Terminez la leçon d’Anna. Dans l’espace de formation, créez un point de restauration, simulez la perte des données, puis restaurez la progression. Visez 60 secondes. Comparez le temps mesuré et la progression des deux élèves au point sauvegardé. Les modifications des inscriptions et des sessions restent en vigueur."],
  ["Lesson complete. Repeating this action counts once.", "Lezione completata. Ripetere l’azione conta una sola volta.", "Lección completada. Si repites la acción, solo cuenta una vez.", "Lição concluída. Repetir a ação conta apenas uma vez.", "Leçon terminée. Répéter l’action ne compte qu’une fois."],
  ["Anna’s enrollment was revoked.", "L’iscrizione di Anna è stata revocata.", "Se revocó la inscripción de Anna.", "A matrícula da Anna foi revogada.", "L’inscription d’Anna a été révoquée."],
  ["Anna is enrolled.", "Anna è iscritta.", "Anna está inscrita.", "Anna está matriculada.", "Anna est inscrite."],
  ["Checkpoint saved for both learners.", "Punto di ripristino salvato per entrambi gli allievi.", "Punto de restauración guardado para ambos estudiantes.", "Ponto de restauração salvo para os dois alunos.", "Point de restauration enregistré pour les deux élèves."],
  ["Practice loss started. Learner progress was cleared.", "Perdita simulata avviata. I progressi degli allievi sono stati azzerati.", "Simulación de pérdida iniciada. Se borró el progreso de ambos estudiantes.", "Simulação de perda iniciada. O progresso dos alunos foi apagado.", "Perte simulée lancée. La progression des élèves a été effacée."],
  ["Checkpoint restored.", "Punto di ripristino recuperato.", "Punto de restauración recuperado.", "Ponto de restauração recuperado.", "Point de restauration récupéré."],
  ["Anna’s previous session is signed out.", "La sessione precedente di Anna è stata chiusa.", "Se cerró la sesión anterior de Anna.", "A sessão anterior da Anna foi encerrada.", "La session précédente d’Anna est fermée."],
  ["A fresh recovery message is waiting in the practice inbox.", "C’è un nuovo messaggio di recupero nella casella di prova.", "Hay un nuevo mensaje de recuperación en el buzón de práctica.", "Há uma nova mensagem de recuperação na caixa de treinamento.", "Un nouveau message de récupération attend dans la boîte d’exercice."],
  ["A new Anna session is active.", "Anna ha una nuova sessione attiva.", "Hay una nueva sesión activa para Anna.", "Uma nova sessão da Anna está ativa.", "Une nouvelle session d’Anna est active."],
  ["Access denied", "Accesso negato", "Acceso denegado", "Acesso negado", "Accès refusé"],
  ["Return to the classroom", "Torna all’aula", "Volver al aula", "Voltar à sala de aula", "Revenir à la salle de classe"],
  ["Use a form in your own classroom.", "Usa un modulo della tua aula.", "Usa un formulario de tu propia aula.", "Use um formulário da sua sala de aula.", "Utilisez un formulaire de votre salle de classe."],
  ["Classrooms are full", "Le aule sono al completo", "Las aulas están llenas", "As salas de aula estão lotadas", "Les salles de classe sont pleines"],
  ["Try again later.", "Riprova più tardi.", "Inténtalo más tarde.", "Tente novamente mais tarde.", "Réessayez plus tard."],
  ["Classroom unavailable", "Aula non disponibile", "Aula no disponible", "Sala de aula indisponível", "Salle de classe indisponible"],
  ["Your room is missing or expired.", "La tua aula non esiste o è scaduta.", "Tu aula no existe o ha caducado.", "Sua sala não existe ou expirou.", "Votre salle est introuvable ou a expiré."],
  ["Start a new classroom", "Avvia una nuova aula", "Iniciar una nueva aula", "Iniciar uma nova sala", "Ouvrir une nouvelle salle"],
  ["Learning Portal demo", "Demo del portale didattico", "Demostración del portal de aprendizaje", "Demonstração do portal de aprendizagem", "Démo du portail de formation"],
  ["Practice a one-lesson course with Anna, Bruno and their instructor. Your browser controls three fictional accounts in a private practice classroom. Rooms expire after 24 hours. Hosted redeployments can clear this lab.", "Prova un corso di una lezione con Anna, Bruno e il loro docente. Il browser controlla tre account fittizi in un’aula di prova privata. Le aule scadono dopo 24 ore. Una nuova pubblicazione del sito può azzerare il laboratorio.", "Practica con un curso de una lección con Anna, Bruno y su docente. Tu navegador controla tres cuentas ficticias en un aula de práctica privada. Las aulas caducan después de 24 horas. Una nueva publicación del sitio puede borrar el laboratorio.", "Pratique com um curso de uma lição com Anna, Bruno e seu instrutor. Seu navegador controla três contas fictícias em uma sala de treinamento privada. As salas expiram após 24 horas. Uma nova publicação do site pode limpar o laboratório.", "Testez un cours d’une leçon avec Anna, Bruno et leur formateur. Votre navigateur contrôle trois comptes fictifs dans une salle d’exercice privée. Les salles expirent après 24 heures. Une nouvelle mise en ligne du site peut réinitialiser le labo."],
  ["Start my practice classroom", "Avvia la mia aula di prova", "Iniciar mi aula de práctica", "Iniciar minha sala de treinamento", "Ouvrir ma salle d’exercice"],
  ["Your practice classroom", "La tua aula di prova", "Tu aula de práctica", "Sua sala de treinamento", "Votre salle d’exercice"],
  ["Open each desk in a separate tab. The classroom controller has access to all three fictional identities.", "Apri ogni postazione in una scheda separata. Chi gestisce l’aula ha accesso a tutte e tre le identità fittizie.", "Abre cada espacio en una pestaña distinta. Quien controla el aula tiene acceso a las tres identidades ficticias.", "Abra cada área em uma aba diferente. Quem controla a sala tem acesso às três identidades fictícias.", "Ouvrez chaque espace dans un onglet distinct. La personne qui contrôle la salle a accès aux trois identités fictives."],
  ["{name}’s desk", "Postazione di {name}", "Espacio de {name}", "Área de {name}", "Espace de {name}"],
  ["Instructor’s desk", "Postazione del docente", "Espacio docente", "Área do instrutor", "Espace de formation"],
  ["Instructor desk", "Postazione del docente", "Espacio docente", "Área do instrutor", "Espace de formation"],
  ["Page not found", "Pagina non trovata", "Página no encontrada", "Página não encontrada", "Page introuvable"],
  ["Invalid practice message.", "Messaggio di prova non valido.", "Mensaje de práctica no válido.", "Mensagem de treinamento inválida.", "Message d’exercice invalide."],
  ["Classroom expired.", "Aula scaduta.", "El aula ha caducado.", "A sala expirou.", "La salle a expiré."],
  ["Practice recovery for Anna. This one-use message expires after five minutes.", "Recupero di prova per Anna. Questo messaggio si usa una sola volta e scade dopo cinque minuti.", "Recuperación de prueba para Anna. Este mensaje de un solo uso caduca en cinco minutos.", "Recuperação de treinamento para Anna. Esta mensagem de uso único expira em cinco minutos.", "Récupération d’exercice pour Anna. Ce message à usage unique expire après cinq minutes."],
  ["Redeem recovery message", "Usa il messaggio di recupero", "Usar el mensaje de recuperación", "Usar mensagem de recuperação", "Utiliser le message de récupération"],
  ["The inbox is empty.", "La casella è vuota.", "El buzón está vacío.", "A caixa está vazia.", "La boîte est vide."],
  ["Practice inbox", "Casella di prova", "Buzón de práctica", "Caixa de treinamento", "Boîte d’exercice"],
  ["This recovery message has expired or was already redeemed.", "Il messaggio di recupero è scaduto o è già stato usato.", "El mensaje de recuperación ha caducado o ya se usó.", "A mensagem de recuperação expirou ou já foi usada.", "Ce message de récupération a expiré ou a déjà été utilisé."],
  ["Signed out", "Sessione chiusa", "Sesión cerrada", "Sessão encerrada", "Session fermée"],
  ["Request recovery message", "Richiedi il messaggio di recupero", "Solicitar un mensaje de recuperación", "Solicitar mensagem de recuperação", "Demander un message de récupération"],
  ["Open a new practice classroom.", "Apri una nuova aula di prova.", "Abre una nueva aula de práctica.", "Abra uma nova sala de treinamento.", "Ouvrez une nouvelle salle d’exercice."],
  ["Anna’s enrollment has been revoked.", "L’iscrizione di Anna è stata revocata.", "Se revocó la inscripción de Anna.", "A matrícula da Anna foi revogada.", "L’inscription d’Anna a été révoquée."],
  ["{count} of 1", "{count} su 1", "{count} de 1", "{count} de 1", "{count} sur 1"],
  ["Anna’s enrollment: {status}.", "Iscrizione di Anna: {status}.", "Inscripción de Anna: {status}.", "Matrícula da Anna: {status}.", "Inscription d’Anna : {status}."],
  ["active", "attiva", "activa", "ativa", "active"],
  ["revoked", "revocata", "revocada", "revogada", "révoquée"],
  ["Revoke Anna", "Revoca l’iscrizione di Anna", "Revocar la inscripción de Anna", "Revogar a matrícula da Anna", "Révoquer l’inscription d’Anna"],
  ["Re-enroll Anna", "Iscrivi di nuovo Anna", "Volver a inscribir a Anna", "Matricular Anna novamente", "Réinscrire Anna"],
  ["Take progress checkpoint", "Salva un punto di ripristino", "Guardar un punto de restauración", "Salvar ponto de restauração", "Créer un point de restauration"],
  ["Start practice loss", "Avvia la perdita simulata", "Iniciar la pérdida simulada", "Iniciar a perda simulada", "Démarrer la perte simulée"],
  ["Restore progress", "Ripristina i progressi", "Restaurar el progreso", "Restaurar progresso", "Restaurer la progression"],
  ["Measured recovery: {time} seconds. Target: 60 seconds.", "Tempo di ripristino: {time} secondi. Obiettivo: 60 secondi.", "Tiempo de restauración: {time} segundos. Objetivo: 60 segundos.", "Tempo de restauração: {time} segundos. Meta: 60 segundos.", "Temps de restauration : {time} secondes. Objectif : 60 secondes."],
  ["Target met.", "Obiettivo raggiunto.", "Objetivo alcanzado.", "Meta atingida.", "Objectif atteint."],
  ["Repeat to improve recovery time.", "Ripeti per migliorare il tempo di ripristino.", "Repite el ejercicio para mejorar el tiempo de restauración.", "Repita o exercício para melhorar o tempo de restauração.", "Répétez l’exercice pour réduire le temps de restauration."],
  ["Only the learner and the instructor can read that progress.", "Solo l’allievo e il docente possono leggere questi progressi.", "Solo el estudiante y su docente pueden consultar ese progreso.", "Apenas o aluno e o instrutor podem ver esse progresso.", "Seuls l’élève et le formateur peuvent consulter cette progression."],
  ["Lesson · Reliable retries", "Lezione · Ripetere un’azione senza duplicati", "Lección · Reintentos fiables", "Lição · Novas tentativas sem duplicidade", "Leçon · Réessais fiables"],
  ["A lesson completion belongs to one learner and one lesson. Submitting the same completion twice should leave one result.", "Ogni completamento riguarda un allievo e una lezione. Inviare due volte lo stesso completamento deve lasciare un solo risultato.", "Cada finalización pertenece a un estudiante y una lección. Enviar dos veces la misma finalización debe dejar un único resultado.", "Cada conclusão pertence a um aluno e a uma lição. Enviar a mesma conclusão duas vezes deve gerar um único resultado.", "Chaque validation correspond à un élève et à une leçon. Valider deux fois la même leçon doit produire un seul résultat."],
  ["Progress: {count} of 1 completed.", "Progressi: {count} lezione completata su 1.", "Progreso: {count} de 1 completada.", "Progresso: {count} de 1 concluída.", "Progression : {count} sur 1 terminée."],
  ["Complete lesson", "Completa la lezione", "Completar la lección", "Concluir a lição", "Terminer la leçon"],
  ["Sign out Anna", "Chiudi la sessione di Anna", "Cerrar la sesión de Anna", "Encerrar a sessão da Anna", "Déconnecter Anna"],
  ["Read Anna’s progress as Bruno", "Leggi i progressi di Anna come Bruno", "Ver el progreso de Anna como Bruno", "Ver o progresso da Anna como Bruno", "Voir la progression d’Anna en tant que Bruno"],
  ["Take a fresh checkpoint first", "Prima salva un nuovo punto di ripristino", "Guarda primero un nuevo punto de restauración", "Primeiro salve um novo ponto de restauração", "Créez d’abord un nouveau point de restauration"],
  ["Return to the instructor desk.", "Torna alla postazione del docente.", "Vuelve al espacio docente.", "Volte à área do instrutor.", "Revenez à l’espace de formation."],
  ["Start the drill first", "Prima avvia l’esercizio", "Inicia primero el ejercicio", "Primeiro inicie o exercício", "Lancez d’abord l’exercice"],
  ["Take a checkpoint, then start the practice loss.", "Salva un punto di ripristino, poi avvia la perdita simulata.", "Guarda un punto de restauración e inicia la pérdida simulada.", "Salve um ponto de restauração e inicie a perda simulada.", "Créez un point de restauration, puis lancez la perte simulée."],
  ["Unknown action", "Azione sconosciuta", "Acción desconocida", "Ação desconhecida", "Action inconnue"],
  ["That action is unavailable to this learner.", "Questa azione non è disponibile per l’allievo.", "La acción no está disponible para este estudiante.", "A ação não está disponível para este aluno.", "Cette action est indisponible pour cet élève."],
  ["Use an existing classroom database and a new backup file name.", "Usa un database dell’aula esistente e un nuovo nome per il file di backup.", "Usa una base de datos del aula existente y un nombre de archivo nuevo para la copia.", "Use um banco de dados existente da sala e um novo nome de arquivo para o backup.", "Utilisez une base de données de classe existante et un nouveau nom de fichier de sauvegarde."],
  ["Practice database backed up to {path}", "Backup del database di prova salvato in {path}", "Copia de la base de datos de práctica guardada en {path}", "Backup do banco de treinamento salvo em {path}", "Base de données d’exercice sauvegardée dans {path}"],
  ["Unable to process this practice request.", "Impossibile elaborare la richiesta del laboratorio.", "No se pudo procesar esta solicitud de práctica.", "Não foi possível processar esta solicitação de treinamento.", "Impossible de traiter cette requête d’exercice."],
  ["Open {url}", "Apri {url}", "Abre {url}", "Abra {url}", "Ouvrez {url}"],
];
const column = { en: 0, it: 1, es: 2, "pt-BR": 3, fr: 4 };
const messages = new Map(rows.map((row) => [row[0], row]));
export function labCopy(locale, english, fields = {}) {
  const message = messages.get(english)?.[column[locale]] ?? english;
  return message.replace(/\{(\w+)\}/g, (slot, field) => fields[field] ?? slot);
}

const readmes = {
  it: `# Laboratorio del portale didattico

Installa Node.js 24 o successivo. Estrai la cartella, apri un terminale al suo interno ed esegui \`node run.mjs\`. Apri l’indirizzo stampato nel terminale. Prova le cinque verifiche nella pagina dell’aula e usa lo stesso profilo del browser durante l’esercizio. Non occorrono npm, un servizio di autenticazione o un account cloud.

## Verifica che i dati sopravvivano a un riavvio

1. Avvia un’aula, apri la postazione di Anna e completa la lezione due volte. Annota il conteggio.
2. Arresta il processo con Ctrl+C ed esegui di nuovo \`node run.mjs\` nella stessa cartella. Ricarica la scheda di Anna. Il risultato atteso è 1 su 1 per Anna e 0 su 1 per Bruno.
3. Per il recupero, apri la casella di prova in due schede. Usa il messaggio in entrambe. Deve funzionare una sola volta. L’aula ti dà accesso alla casella di prova e alle tre postazioni fittizie.
4. Dalla postazione del docente esegui il ripristino a tempo. Annota il tempo e verifica che l’iscrizione sia corretta. Il punto di ripristino salva solo i progressi nello stesso database.
5. Per una copia indipendente, con il server attivo esegui \`node run.mjs --backup classroom-backup.sqlite\` in un secondo terminale nella stessa cartella. Usa ogni volta un nuovo nome. Modifica i progressi, arresta il server e avvia \`node run.mjs --database classroom-backup.sqlite\`. Ricarica la scheda e confronta i dati con il momento del backup. Il ripristino dell’intero file recupera anche lo stato degli accessi di quel momento. In un servizio reale occorre riconciliare revoche e cancellazioni prima di riaprire l’accesso.

L’aula usa SQLite e scade dopo 24 ore. La versione online usa un disco temporaneo e può essere azzerata da una pubblicazione. Nella tua applicazione dovrai implementare autenticazione, invio effettivo delle email, hosting persistente e backup indipendenti. Usa solo dati fittizi.
`,
  es: `# Laboratorio del portal de aprendizaje

Instala Node.js 24 o posterior. Extrae esta carpeta, abre una terminal dentro de ella y ejecuta \`node run.mjs\`. Abre la dirección que aparece en la terminal. Prueba las cinco comprobaciones de la página del aula y usa el mismo perfil del navegador durante el ejercicio. No hace falta instalar paquetes, usar un servicio de autenticación ni abrir una cuenta en la nube.

## Comprueba que los datos sobreviven a un reinicio

1. Abre un aula, entra en el espacio de Anna y completa la lección dos veces. Anota el recuento.
2. Detén el proceso con Ctrl+C y ejecuta de nuevo \`node run.mjs\` en la misma carpeta. Recarga la pestaña de Anna. Anna debe tener 1 de 1 y Bruno, 0 de 1.
3. Para probar la recuperación, abre el buzón en dos pestañas y usa el mensaje en ambas. Solo debe funcionar una vez. El aula te da acceso al buzón de prueba y a los tres espacios ficticios.
4. Cronometra la restauración desde el espacio docente. Anota el tiempo y comprueba la inscripción. El punto de restauración guarda solo el progreso en la misma base de datos.
5. Para guardar una copia independiente, mantén el servidor en marcha y ejecuta \`node run.mjs --backup classroom-backup.sqlite\` en otra terminal dentro de la misma carpeta. Usa un nombre nuevo cada vez. Cambia el progreso, detén el servidor y ejecuta \`node run.mjs --database classroom-backup.sqlite\`. Recarga la pestaña y compara los datos con el momento de la copia. Restaurar el archivo entero recupera también el estado de los accesos de aquel momento. Antes de reabrir el acceso en un servicio real, incorpora las revocaciones y eliminaciones posteriores.

El aula usa SQLite y caduca a las 24 horas. La versión alojada usa un disco temporal y puede reiniciarse con una nueva publicación. Tu aplicación deberá implementar la autenticación, el envío real de correos, el alojamiento persistente y las copias independientes. Usa solo datos ficticios.
`,
  "pt-BR": `# Laboratório do portal de aprendizagem

Instale o Node.js 24 ou mais recente. Extraia esta pasta, abra um terminal nela e execute \`node run.mjs\`. Abra o endereço exibido no terminal. Faça as cinco verificações da página da sala e mantenha o mesmo perfil do navegador durante o exercício. Não é preciso instalar pacotes, usar um serviço de autenticação nem criar uma conta na nuvem.

## Verifique se os dados sobrevivem a uma reinicialização

1. Abra uma sala, acesse a área da Anna e conclua a lição duas vezes. Anote a contagem.
2. Encerre o processo com Ctrl+C e execute de novo \`node run.mjs\` na mesma pasta. Recarregue a aba da Anna. O resultado esperado é 1 de 1 para Anna e 0 de 1 para Bruno.
3. Para testar a recuperação, abra a caixa de treinamento em duas abas e use a mensagem nas duas. Ela deve funcionar uma única vez. A sala dá acesso à caixa de teste e às três áreas fictícias.
4. Cronometre a restauração na área do instrutor. Anote o tempo e confira a matrícula. O ponto de restauração salva só o progresso no mesmo banco de dados.
5. Para criar uma cópia independente, mantenha o servidor aberto e execute \`node run.mjs --backup classroom-backup.sqlite\` em outro terminal na mesma pasta. Dê um novo nome ao arquivo a cada vez. Altere o progresso, pare o servidor e execute \`node run.mjs --database classroom-backup.sqlite\`. Recarregue a aba e compare os dados com os do momento do backup. A restauração do arquivo inteiro recupera também o estado dos acessos daquele momento. Em um serviço real, reconcilie revogações e exclusões antes de reabrir o acesso.

A sala usa SQLite e expira após 24 horas. A versão hospedada usa um disco temporário e pode ser reiniciada após uma publicação. Implemente autenticação, envio real de e-mail, hospedagem persistente e backups independentes no seu aplicativo. Use apenas dados fictícios.
`,
  fr: `# Labo du portail de formation

Installez Node.js 24 ou une version ultérieure. Extrayez ce dossier, ouvrez-y un terminal et lancez \`node run.mjs\`. Ouvrez l’adresse affichée dans le terminal. Faites les cinq vérifications proposées sur la page de la classe et gardez le même profil de navigateur pendant l’exercice. Aucun paquet npm, service d’authentification ou compte cloud n’est nécessaire.

## Vérifier que les données survivent à un redémarrage

1. Ouvrez une salle, accédez à l’espace d’Anna et terminez deux fois la leçon. Notez le compteur.
2. Arrêtez le processus avec Ctrl+C, puis relancez \`node run.mjs\` dans le même dossier. Rechargez l’onglet d’Anna. Le résultat attendu est de 1 sur 1 pour Anna et de 0 sur 1 pour Bruno.
3. Pour tester la récupération, ouvrez la boîte d’exercice dans deux onglets et utilisez le message dans chacun. Une seule utilisation doit fonctionner. La salle vous donne accès à la boîte de test et aux trois espaces fictifs.
4. Chronométrez la restauration depuis l’espace de formation. Notez le temps et vérifiez l’inscription. Le point de restauration sauvegarde uniquement la progression, dans la même base de données.
5. Pour créer une copie indépendante, laissez le serveur tourner et exécutez \`node run.mjs --backup classroom-backup.sqlite\` dans un second terminal, dans le même dossier. Utilisez un nouveau nom à chaque fois. Modifiez la progression, arrêtez le serveur, puis lancez \`node run.mjs --database classroom-backup.sqlite\`. Rechargez l’onglet et comparez les données à celles du moment de la sauvegarde. Restaurer le fichier entier rétablit aussi l’état des accès à cet instant. Dans un service réel, réconciliez les révocations et suppressions avant de rouvrir l’accès.

La salle utilise SQLite et expire après 24 heures. La version hébergée utilise un disque temporaire et peut être réinitialisée à chaque mise en ligne. Dans votre application, prévoyez l’authentification, l’envoi réel des courriels, un hébergement persistant et des sauvegardes indépendantes. Utilisez uniquement des données fictives.
`,
};

export function labReadme(locale, english) {
  return readmes[locale] ?? english;
}
