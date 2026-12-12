// The owner can rehearse recovery even without Git or a hosting account.
export const recoveryTrial = {
  en: ["Identify a working version and one unrelated file to preserve.", "On a separate copy undo only the last task. Repeat the earlier check and compare the unrelated file with the original."],
  it: ["Individua una versione funzionante e un file estraneo alla modifica da preservare.", "Su una copia separata annulla solo l’ultimo intervento. Ripeti la prova iniziale e confronta il file estraneo con l’originale."],
  es: ["Identifica una versión funcional y un archivo ajeno al cambio que debas conservar.", "En una copia aparte deshaz solo la última intervención. Repite la prueba inicial y compara el archivo ajeno con el original."],
  "pt-BR": ["Identifique uma versão funcional e um arquivo fora da alteração que deve ser preservado.", "Em uma cópia separada desfaça apenas a última intervenção. Repita o teste inicial e compare o arquivo preservado com o original."],
  fr: ["Identifie une version fonctionnelle et un fichier sans rapport avec le changement à préserver.", "Sur une copie séparée, annule uniquement la dernière intervention. Refais le test initial et compare le fichier préservé à l’original."],
};

export const versionControl = {
  en: [
    "Save, review and undo a change",
    "Before editing files, taking over a project, using Git, reviewing a change or preparing a release.",
    "Find the project root and its rules. Check version history, branch, revision and pending work, including staged and untracked files. Preserve others’ changes and the staging area. If work overlaps, isolate yours or clarify the conflict. Without version control, keep a recoverable local copy before editing. Offer local Git only if useful. If Git is out of scope, skip its steps and verify the copy. No account is needed.",
    "Follow the project’s workflow. For shared work use a short branch from the agreed base unless conventions differ. Include only intended changes. Review the staged diff and check tracked files too. .gitignore cannot protect files already tracked. Keep secrets, private data and local outputs out. Make small authorized commits explaining why. Respect hooks. Before pushing, verify destination and automatic deployments. Push, merge and release only within authorization.",
    "Compare the final change against the base. In a clean disposable copy with no pending changes undo only your change, using a revert for shared history. Repeat the earlier check. Confirm other work survived. Record the branch, revision or fingerprint, local versus published state and recovery steps in PROJECT_STATE.md.",
  ],
  it: [
    "Salvare, rivedere e annullare una modifica",
    "Prima di modificare file, riprendere un progetto, usare Git, rivedere una modifica o preparare una versione.",
    "Individua la cartella principale e le regole del progetto. Controlla cronologia, ramo, revisione e lavoro in corso, inclusi file già preparati per il commit e file nuovi. Preserva le modifiche altrui e l’area di preparazione. Se il lavoro si sovrappone, isola la tua parte o chiarisci il conflitto. Senza controllo di versione, conserva una copia locale recuperabile prima di intervenire. Proponi Git locale se utile. Se Git è escluso, salta i relativi passaggi e verifica la copia. Non serve un account.",
    "Segui le convenzioni del progetto. Per il lavoro condiviso preferisci un ramo breve dalla base concordata. Seleziona solo le modifiche previste. Rileggi le differenze preparate e controlla i file già tracciati, che .gitignore non protegge. Escludi segreti, dati privati e risultati locali. Crea piccoli commit autorizzati spiegandone il motivo. Rispetta i controlli automatici. Prima del push verifica destinazione e pubblicazioni automatiche. Esegui push, merge e rilascio solo se autorizzati.",
    "Confronta le modifiche con la base. Su una copia di prova senza modifiche in sospeso annulla solo il tuo intervento, usando un revert per la cronologia condivisa. Ripeti la verifica iniziale. Controlla che il lavoro altrui sia intatto. Annota in PROJECT_STATE.md ramo, revisione o impronta, cosa resta locale, cosa è pubblicato e come tornare indietro.",
  ],
  es: [
    "Guardar, revisar y deshacer un cambio",
    "Antes de editar archivos, retomar un proyecto, usar Git, revisar cambios o preparar una versión.",
    "Identifica la raíz y las reglas del proyecto. Comprueba historial, rama, revisión y trabajo pendiente, incluidos los archivos preparados y los nuevos. Conserva los cambios ajenos y el área de preparación. Si hay solapamientos, aísla tu parte o aclara el conflicto. Sin control de versiones conserva una copia local recuperable antes de editar. Propón Git local si resulta útil. Si Git queda fuera del alcance, omite sus pasos y verifica la copia. No hace falta una cuenta.",
    "Sigue las convenciones del proyecto. Para colaborar prefiere una rama breve desde la base acordada. Selecciona solo los cambios previstos. Revisa las diferencias preparadas y también los archivos ya rastreados, que .gitignore no protege. Excluye secretos, datos privados y resultados locales. Haz pequeños commits autorizados que expliquen el motivo. Respeta las comprobaciones automáticas. Antes del push verifica el destino y los despliegues automáticos. Realiza push, merge y publicación solo con autorización.",
    "Compara los cambios con la base. En una copia de prueba sin cambios pendientes deshaz solo tu intervención, usando revert para el historial compartido. Repite la comprobación inicial. Verifica que el trabajo ajeno siga intacto. Anota en PROJECT_STATE.md la rama, revisión o huella, qué queda en local, qué se publicó y cómo recuperarlo.",
  ],
  "pt-BR": [
    "Salvar, revisar e desfazer uma alteração",
    "Antes de editar arquivos, retomar um projeto, usar Git, revisar alterações ou preparar uma versão.",
    "Identifique a raiz e as regras do projeto. Confira histórico, branch, revisão e trabalho pendente, inclusive arquivos preparados e novos. Preserve o trabalho de outras pessoas e a área de preparação. Se houver sobreposição, isole sua parte ou esclareça o conflito. Sem controle de versão, mantenha uma cópia local recuperável antes de editar. Sugira Git local se for útil. Se o Git estiver fora do escopo, pule as etapas dele e confira a cópia. Não é preciso criar conta.",
    "Siga as convenções do projeto. Para colaborar prefira uma branch curta a partir da base combinada. Selecione só as mudanças previstas. Revise as diferenças preparadas e os arquivos já rastreados, que o .gitignore não protege. Exclua segredos, dados privados e resultados locais. Faça pequenos commits autorizados explicando o motivo. Respeite as verificações automáticas. Antes do push confira destino e publicações automáticas. Faça push, merge e publicação só com autorização.",
    "Compare as mudanças com a base. Em uma cópia de teste sem alterações pendentes desfaça apenas sua alteração, usando revert no histórico compartilhado. Repita a verificação inicial. Confira se o trabalho alheio continua intacto. Registre em PROJECT_STATE.md a branch, revisão ou assinatura, o que ficou local, o que foi publicado e como voltar atrás.",
  ],
  fr: [
    "Enregistrer, relire et annuler une modification",
    "Avant de modifier des fichiers, reprendre un projet, utiliser Git, relire des changements ou préparer une version.",
    "Repère la racine et les règles du projet. Vérifie historique, branche, révision et travail en cours, y compris les fichiers indexés et les nouveaux. Préserve les changements des autres et l’index. En cas de chevauchement, isole ton travail ou clarifie le conflit. Sans gestion de versions, conserve une copie locale récupérable avant toute modification. Propose Git en local si utile. Si Git est exclu, ignore les étapes associées et vérifie la copie. Aucun compte requis.",
    "Suis les conventions du projet. Pour collaborer, préfère une branche courte depuis la base convenue. Sélectionne uniquement les modifications prévues. Relis les différences indexées et contrôle aussi les fichiers déjà suivis, que .gitignore ne protège pas. Exclus secrets, données privées et résultats locaux. Fais de petits commits autorisés en expliquant la raison. Respecte les contrôles automatiques. Avant le push, vérifie destination et déploiements automatiques. Ne fais un push, une fusion ou une publication qu’avec autorisation.",
    "Compare les changements à la base. Dans une copie de test sans modification en attente, annule uniquement ta modification, avec un revert pour un historique partagé. Répète le contrôle initial. Vérifie que le travail des autres reste intact. Note dans PROJECT_STATE.md la branche, révision ou empreinte, ce qui reste local, ce qui a été publié et comment revenir en arrière.",
  ],
};
