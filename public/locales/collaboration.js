const copy = {
  it: [
    "Git e collaborazione",
    "Per configurare Git, condividere il lavoro o preparare un rilascio, segui la sezione pertinente.",
    "Primo progetto",
    "Se Git è stato scelto, inizializzalo alla radice solo se manca, controllando anche le cartelle superiori. Il primo commit deve consentire un avvio pulito. Nel README indica prerequisiti, configurazione fittizia, preparazione dei dati, avvio e test. Controlla le esclusioni prima di aggiungere file. Tieni fuori credenziali, archivi locali e note personali del kit. Se serve un servizio remoto, proponi un repository privato e verifica proprietario, accessi e autenticazione a due fattori.",
    "Revisione e controlli",
    "Confronta col ramo di destinazione aggiornato. In caso di conflitto capisci entrambe le modifiche, conserva gli intenti compatibili e ripeti i test. Se cambia una decisione di prodotto, chiariscila. Nella richiesta di revisione descrivi obiettivo, rischi, prova ripetibile e come annullare. Leggi i commenti, risolvi i rilievi e ricontrolla l’ultima revisione dopo ogni modifica.",
    "Verifica le regole effettive e le funzioni del piano prima di proporre modifiche. Proteggi il ramo di rilascio da scritture dirette e forzate quando serve revisione. Automatizza i controlli del progetto in un ambiente isolato e con permessi minimi. Le proposte esterne non devono ricevere segreti o privilegi di pubblicazione.",
    "Usa pull request e verifica protezioni o ruleset, revisioni e controlli richiesti. In GitHub Actions limita GITHUB_TOKEN per attività e fissa le azioni esterne a uno SHA completo verificato. Su una modifica di prova isolata, verifica che un controllo richiesto fallito impedisca il merge. Se non puoi provarlo, segnalalo.",
    "Verifica le regole del ramo e distingui chi può fare push diretto da chi può unire la merge request. Controlla la pipeline della revisione proposta.",
    "Verifica separatamente permessi di scrittura e merge tramite pull request. Controlla l’esito di Pipelines e quali controlli bloccano davvero l’unione.",
    "Rilascio e recupero",
    "Associa la versione al commit verificato e, se previsto, a un tag nuovo. Documenta novità, incompatibilità, migrazioni e rientro. Controlla l’artefatto pubblicato. Evita di riscrivere la cronologia condivisa. Il ripristino del codice richiede una verifica separata dei dati. Se un segreto è esposto, ferma la diffusione, avvisa il responsabile senza riportarne il valore e coordinane revoca o rotazione immediata. Verifica gli accessi e i servizi coinvolti anche dopo la rimozione dal codice."
  ],
  en: [
    "Git and collaboration",
    "For Git setup, shared work or releases, follow the applicable section.",
    "First project",
    "If Git was chosen, check parent folders and initialize only at the project root if missing. The first commit should support a clean start. Document prerequisites, sample configuration, data setup, startup and tests in the README. Check exclusions before adding files. Leave out credentials, local data stores and personal kit notes. If a remote service is needed, suggest a private repository and verify owner, access and two-factor authentication.",
    "Review and checks",
    "Compare against the current target branch. Understand both sides of conflicts, preserve compatible intentions and retest. Clarify conflicting product decisions. Describe the goal, risks, repeatable test and reversal in the review request. Address feedback and check the latest revision after each change.",
    "Inspect effective rules and plan capabilities before proposing changes. Where review is needed, protect the release branch against direct and forced updates. Automate project checks with isolation and minimal permissions. Keep secrets and deployment privileges away from external contributions.",
    "Use pull requests and verify protections or rulesets, required reviews and checks. In GitHub Actions limit GITHUB_TOKEN per job and pin external actions to a verified full commit SHA. On an isolated trial change, verify that a failing required check prevents merging. Report if untested.",
    "Check branch rules and distinguish direct push rights from permission to merge a merge request. Inspect the pipeline for the proposed revision.",
    "Check write access separately from merging via pull request. Verify the Pipelines result and which checks actually block merging.",
    "Release and recovery",
    "Tie the version to the tested commit and a fresh tag when appropriate. Document changes, incompatibilities, migrations and rollback. Verify the published artifact. Avoid rewriting shared history. Check data recovery separately from code rollback. If a secret leaks, stop distribution, notify the owner without revealing its value and coordinate immediate revocation or rotation. Check access and affected services even after removing it from code."
  ],
  es: [
    "Git y colaboración",
    "Para configurar Git, compartir trabajo o publicar, sigue la sección pertinente.",
    "Primer proyecto",
    "Si se eligió Git, revisa las carpetas superiores e inicialízalo en la raíz del proyecto solo si falta. El primer commit debe permitir un arranque limpio. Documenta en el README requisitos, configuración ficticia, preparación de datos, arranque y pruebas. Revisa las exclusiones antes de añadir archivos. Excluye credenciales, bases locales y notas personales del kit. Si hace falta un servicio remoto, sugiere un repositorio privado y verifica titular, accesos y autenticación de dos factores.",
    "Revisión y controles",
    "Compara con la rama de destino actualizada. Ante conflictos comprende ambos cambios, conserva las intenciones compatibles y repite las pruebas. Aclara decisiones de producto incompatibles. En la solicitud de revisión describe objetivo, riesgos, prueba repetible y reversión. Resuelve los comentarios y comprueba la última revisión tras cada cambio.",
    "Revisa las reglas efectivas y funciones del plan antes de proponer cambios. Cuando se requiera revisión, protege la rama de publicación frente a escrituras directas o forzadas. Automatiza controles en un entorno aislado con permisos mínimos. Evita dar secretos o privilegios de publicación a contribuciones externas.",
    "Usa pull requests y verifica protecciones o reglas, revisiones y controles obligatorios. En GitHub Actions limita GITHUB_TOKEN por tarea y fija las acciones externas a un SHA completo verificado. Comprueba con un cambio aislado que un control obligatorio fallido impide la fusión. Indica si queda pendiente.",
    "Revisa las reglas de la rama y distingue el permiso de push directo del de fusionar la merge request. Comprueba la ejecución de la pipeline para la revisión propuesta.",
    "Distingue la escritura directa de la fusión mediante pull request. Comprueba el resultado de Pipelines y qué controles bloquean realmente la fusión.",
    "Publicación y recuperación",
    "Vincula la versión al commit probado y a una etiqueta nueva cuando corresponda. Documenta cambios, incompatibilidades, migraciones y reversión. Verifica el artefacto publicado. Evita reescribir el historial compartido. Verifica por separado la recuperación de datos. Si se filtra un secreto, detén la difusión, avisa al responsable sin revelar su valor y coordina su revocación o rotación inmediata. Revisa accesos y servicios afectados incluso después de retirarlo del código."
  ],
  "pt-BR": [
    "Git e colaboração",
    "Para configurar Git, compartilhar o trabalho ou publicar, siga a seção pertinente.",
    "Primeiro projeto",
    "Se o Git foi escolhido, confira as pastas superiores e inicialize na raiz do projeto somente se necessário. O primeiro commit deve permitir iniciar do zero. Documente no README os requisitos, a configuração fictícia, a preparação de dados, a inicialização e os testes. Confira as exclusões antes de adicionar arquivos. Exclua credenciais, bases locais e anotações pessoais do kit. Se precisar de serviço remoto, sugira um repositório privado e confira titular, acessos e autenticação de dois fatores.",
    "Revisão e verificações",
    "Compare com a branch de destino atualizada. Entenda os dois lados de um conflito, preserve intenções compatíveis e refaça os testes. Esclareça decisões de produto incompatíveis. Descreva objetivo, riscos, teste repetível e reversão na solicitação de revisão. Resolva os comentários e confira a última revisão após cada mudança.",
    "Confira regras efetivas e recursos do plano antes de propor mudanças. Quando exigir revisão, proteja a branch de publicação contra alterações diretas e forçadas. Automatize verificações com isolamento e permissões mínimas. Mantenha segredos e privilégios de publicação longe das contribuições externas.",
    "Use pull requests e confira proteções ou regras, revisões e verificações obrigatórias. No GitHub Actions limite GITHUB_TOKEN por tarefa e fixe ações externas a um SHA completo verificado. Em uma alteração isolada, verifique se uma falha obrigatória impede o merge. Informe se não foi testado.",
    "Confira regras da branch e diferencie o direito de push direto da permissão para integrar uma merge request. Confira a execução da pipeline da revisão proposta.",
    "Confira separadamente a escrita e o merge por pull request. Verifique o resultado do Pipelines e quais controles impedem de fato o merge.",
    "Publicação e recuperação",
    "Vincule a versão ao commit testado e a uma nova tag quando apropriado. Documente mudanças, incompatibilidades, migrações e reversão. Confira o artefato publicado. Evite reescrever o histórico compartilhado. Verifique separadamente a recuperação dos dados. Se um segredo vazar, interrompa a divulgação, avise o responsável sem revelar o valor e coordene a revogação ou rotação imediata. Confira acessos e serviços afetados mesmo após removê-lo do código."
  ],
  fr: [
    "Git et collaboration",
    "Pour configurer Git, partager le travail ou publier, suis la section pertinente.",
    "Premier projet",
    "Si Git a été choisi, vérifie les dossiers parents et initialise-le à la racine du projet uniquement si nécessaire. Le premier commit doit permettre un démarrage à neuf. Documente dans le README les prérequis, la configuration fictive, la préparation des données, le démarrage et les tests. Vérifie les exclusions avant d’ajouter des fichiers. Exclus identifiants, bases locales et notes personnelles du kit. Si un service distant est utile, propose un dépôt privé et vérifie propriétaire, accès et authentification à deux facteurs.",
    "Relecture et contrôles",
    "Compare avec la branche cible à jour. En cas de conflit, comprends les deux changements, préserve les intentions compatibles et refais les tests. Clarifie les décisions produit contradictoires. Décris objectif, risques, test reproductible et retour en arrière dans la demande de relecture. Traite les remarques et vérifie la dernière révision après chaque modification.",
    "Examine les règles effectives et les possibilités de la formule avant de proposer des changements. Si une relecture est requise, protège la branche de publication des modifications directes et forcées. Automatise les contrôles avec isolation et droits minimaux. Ne donne ni secrets ni droits de publication aux contributions externes.",
    "Utilise des pull requests et vérifie protections ou règles, relectures et contrôles requis. Dans GitHub Actions limite GITHUB_TOKEN par tâche et fixe chaque action externe au SHA complet vérifié. Sur une modification isolée, vérifie qu’un contrôle obligatoire en échec empêche la fusion. Indique si ce test reste à faire.",
    "Vérifie les règles de branche et distingue le droit de push direct de celui de fusionner la merge request. Vérifie le pipeline de la révision proposée.",
    "Vérifie séparément les droits d’écriture et de fusion par pull request. Contrôle le résultat de Pipelines et les règles qui empêchent réellement la fusion.",
    "Livraison et récupération",
    "Associe la version au commit testé et à une nouvelle étiquette si nécessaire. Documente nouveautés, incompatibilités, migrations et retour arrière. Vérifie le livrable publié. Évite de réécrire l’historique partagé. Vérifie séparément la restauration des données. Si un secret est exposé, arrête la diffusion, préviens le responsable sans divulguer sa valeur et coordonne sa révocation ou rotation immédiate. Vérifie les accès et les services touchés même après son retrait du code."
  ]
};

export function collaborationLink(locale, prefix) {
  const [title, hint] = copy[locale];
  return hint + " [" + title + " · GitHub, GitLab, Bitbucket](" + prefix + "collaboration.md)";
}

export function collaborationGuide(locale) {
  const [title,,first,setup,review,feedback,checks,github,gitlab,bitbucket,release,recovery] = copy[locale];
  return [
    "# " + title, "## " + first, setup, "## " + review, feedback, checks,
    "### GitHub", github,
    "[GitHub flow](https://docs.github.com/en/get-started/using-github/github-flow) · [GitHub Actions](https://docs.github.com/en/actions/reference/security/secure-use) · [GitHub Branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)",
    "### GitLab", gitlab, "[GitLab](https://docs.gitlab.com/user/project/repository/branches/protected/)",
    "### Bitbucket Cloud", bitbucket, "[Bitbucket Cloud](https://support.atlassian.com/bitbucket-cloud/docs/use-branch-permissions/)",
    "## " + release, recovery, "[Git](https://git-scm.com/docs/git-revert) · [GitHub](https://docs.github.com/en/code-security/tutorials/remediate-leaked-secrets/remediating-a-leaked-secret)"
  ].join("\n\n") + "\n";
}
