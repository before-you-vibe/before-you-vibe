import { normalizeLocale } from "../i18n.js";

const editions = {
  en: {
    steps: [
      "Choose the folder that contains your app. For a new app, create an empty folder, for example MyDashboard.",
      "Extract the ZIP into a new subfolder of that folder, for example byv-kit. Open the application folder in your coding agent using Open Folder or Open Project. In its file list, check that you can see byv-kit/START_HERE.md.",
      "Attach START_HERE.md from that subfolder to the agent chat, or type its path. Send the message below.",
    ],
    prompt: "Work in the open application folder. Read PRODUCT_SPEC.md and BUILD_DECISIONS.md beside this START_HERE.md. Keep the app’s README, license, stack and database. Use the linked skills and respect who may see and change the data. Build one agreed task with fictional data. Ask me about any decision blocking it. Open a test preview or run the app’s usual command and show me how to repeat FIRST_CHECK.md myself. Keep the expected result and record observations separately in VERIFICATION.md.",
    repairTitle: "If the result differs or you get stuck",
    share: "Keep this sheet on your device. To ask for help, give your agent a copy with your observation and this message.",
    repair: "Reproduce the discrepancy using the setup, action and expected result on this sheet. Fix the app in its project folder. Reset the test copy to the same fictional starting data and show me how to repeat the same action. Keep my original observation and expected result.",
    rerun: "After the fix · revision, what I saw and outcome",
    record: "Record what you saw at {id} in VERIFICATION.md. Mark Passed, Failed or Blocked. If you got stuck, name the missing step.",
  },
  it: {
    steps: [
      "Scegli la cartella che contiene l’app. Per una nuova app crea una cartella vuota, per esempio MiaDashboard.",
      "Estrai lo ZIP in una nuova sottocartella, per esempio byv-kit. Nell’agente di coding scegli Apri cartella o Apri progetto e apri la cartella dell’app. Nell’elenco dei file verifica che si veda byv-kit/START_HERE.md.",
      "Allega alla chat dell’agente il file START_HERE.md della sottocartella oppure scrivi il suo percorso. Invia il messaggio qui sotto.",
    ],
    prompt: "Lavora nella cartella aperta dell’app. Leggi PRODUCT_SPEC.md e BUILD_DECISIONS.md accanto a questo START_HERE.md. Mantieni README, licenza, tecnologie e database dell’app. Segui le skill collegate e rispetta i permessi di lettura e modifica. Realizza una delle attività concordate con dati fittizi. Chiedimi le decisioni necessarie per procedere. Apri un’anteprima di prova o avvia l’app con il suo comando abituale e mostrami come ripetere in autonomia FIRST_CHECK.md. Conserva il risultato atteso e registra separatamente le osservazioni in VERIFICATION.md.",
    repairTitle: "Se il risultato è diverso o ti blocchi",
    share: "Conserva questa scheda sul tuo dispositivo. Per chiedere aiuto, dai all’agente una copia con la tua osservazione e questo messaggio.",
    repair: "Riproduci la differenza usando la preparazione, l’azione e il risultato atteso di questa scheda. Correggi l’app nella sua cartella. Riporta la copia di prova agli stessi dati fittizi iniziali e mostrami come ripetere la stessa azione. Conserva la mia prima osservazione e il risultato atteso.",
    rerun: "Dopo la correzione · versione, cosa ho visto ed esito",
    record: "Registra cosa hai visto alla voce {id} in VERIFICATION.md. Segna Superato, Fallito o Bloccato. Se ti sei bloccato, indica il passaggio mancante.",
  },
  es: {
    steps: [
      "Elige la carpeta que contiene tu aplicación. Para una aplicación nueva, crea una carpeta vacía, por ejemplo MiPanel.",
      "Extrae el ZIP en una subcarpeta nueva, por ejemplo byv-kit. En el agente de programación, elige Abrir carpeta o Abrir proyecto y abre la carpeta de la aplicación. Comprueba que en la lista de archivos aparece byv-kit/START_HERE.md.",
      "Adjunta el archivo START_HERE.md de esa subcarpeta al chat del agente o escribe su ruta. Envía el mensaje de abajo.",
    ],
    prompt: "Trabaja en la carpeta abierta de la aplicación. Lee PRODUCT_SPEC.md y BUILD_DECISIONS.md junto a este START_HERE.md. Conserva el README, la licencia, las tecnologías y la base de datos de la aplicación. Usa las habilidades vinculadas y respeta los permisos de lectura y edición. Implementa una tarea acordada con datos ficticios. Pregúntame por cualquier decisión necesaria para avanzar. Abre una vista previa de prueba o ejecuta el comando habitual de la aplicación y enséñame a repetir FIRST_CHECK.md por mi cuenta. Conserva el resultado esperado y registra por separado las observaciones en VERIFICATION.md.",
    repairTitle: "Si el resultado es distinto o te atascas",
    share: "Guarda esta hoja en tu dispositivo. Para pedir ayuda, entrega al agente una copia con tu observación y este mensaje.",
    repair: "Reproduce la discrepancia con la preparación, la acción y el resultado esperado de esta hoja. Corrige la aplicación en su carpeta. Restablece la copia de prueba con los mismos datos ficticios iniciales y enséñame a repetir la misma acción. Conserva mi primera observación y el resultado esperado.",
    rerun: "Después de la corrección · versión, qué vi y resultado",
    record: "Anota lo que viste en {id} de VERIFICATION.md. Marca la prueba como superada, fallida o bloqueada. Si te atascaste, indica el paso que falta.",
  },
  "pt-BR": {
    steps: [
      "Escolha a pasta que contém seu aplicativo. Para um aplicativo novo, crie uma pasta vazia, por exemplo MeuPainel.",
      "Extraia o ZIP em uma nova subpasta, por exemplo byv-kit. No agente de programação, escolha Abrir pasta ou Abrir projeto e abra a pasta do aplicativo. Confira se byv-kit/START_HERE.md aparece na lista de arquivos.",
      "Anexe o arquivo START_HERE.md dessa subpasta à conversa com o agente ou digite o caminho. Envie a mensagem abaixo.",
    ],
    prompt: "Trabalhe na pasta aberta do aplicativo. Leia PRODUCT_SPEC.md e BUILD_DECISIONS.md ao lado deste START_HERE.md. Preserve o README, a licença, as tecnologias e o banco de dados do aplicativo. Use as habilidades indicadas e respeite as permissões de leitura e edição. Implemente uma tarefa combinada usando dados fictícios. Pergunte sobre qualquer decisão necessária para avançar. Abra uma prévia de teste ou execute o comando habitual do aplicativo e me mostre como repetir FIRST_CHECK.md por conta própria. Mantenha o resultado esperado e registre as observações separadamente em VERIFICATION.md.",
    repairTitle: "Se o resultado for diferente ou você não conseguir continuar",
    share: "Guarde esta ficha no seu dispositivo. Para pedir ajuda, entregue ao agente uma cópia com sua observação e esta mensagem.",
    repair: "Reproduza a diferença usando a preparação, a ação e o resultado esperado desta ficha. Corrija o aplicativo na pasta do projeto. Restaure a cópia de teste com os mesmos dados fictícios iniciais e me mostre como repetir a mesma ação. Preserve minha primeira observação e o resultado esperado.",
    rerun: "Após a correção · versão, o que vi e resultado",
    record: "Registre o que você viu em {id} no arquivo VERIFICATION.md. Marque o teste como aprovado, reprovado ou bloqueado. Se não conseguiu continuar, indique a etapa que faltou.",
  },
  fr: {
    steps: [
      "Choisis le dossier de ton application. Pour une nouvelle application, crée un dossier vide, par exemple MonTableau.",
      "Décompresse le ZIP dans un nouveau sous-dossier, par exemple byv-kit. Dans ton agent de programmation, choisis Ouvrir un dossier ou Ouvrir un projet et ouvre le dossier de l’application. Vérifie que byv-kit/START_HERE.md apparaît dans la liste des fichiers.",
      "Joins le fichier START_HERE.md de ce sous-dossier à la conversation avec l’agent ou indique son chemin. Envoie le message ci-dessous.",
    ],
    prompt: "Travaille dans le dossier ouvert de l’application. Lis PRODUCT_SPEC.md et BUILD_DECISIONS.md à côté de ce fichier START_HERE.md. Conserve le README, la licence, les technologies et la base de données de l’application. Suis les compétences indiquées et respecte les droits de lecture et de modification. Réalise une tâche convenue avec des données fictives. Demande-moi de trancher toute question qui empêche d’avancer. Ouvre un aperçu de test ou lance la commande habituelle de l’application et montre-moi comment refaire FIRST_CHECK.md moi-même. Conserve le résultat attendu et consigne séparément les observations dans VERIFICATION.md.",
    repairTitle: "Si le résultat diffère ou si tu n’arrives pas à poursuivre",
    share: "Garde cette fiche sur ton appareil. Pour demander de l’aide, transmets à ton agent une copie avec ton observation et ce message.",
    repair: "Reproduis l’écart à partir de la préparation, de l’action et du résultat attendu de cette fiche. Corrige l’application dans son dossier. Rétablis les mêmes données fictives de départ dans la copie de test et montre-moi comment refaire la même action. Conserve ma première observation et le résultat attendu.",
    rerun: "Après la correction · version, observation et résultat",
    record: "Consigne ton observation à la rubrique {id} de VERIFICATION.md. Indique si le test a réussi, échoué ou été bloqué. En cas de blocage, précise l’étape manquante.",
  },
};

export const builderCopy = locale => editions[normalizeLocale(locale)];
