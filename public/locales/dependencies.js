import { normalizeLocale } from "../i18n.js";

const editions = {
  en: {
    title: "Check project dependencies",
    link: "Before installing or updating dependencies, read",
    steps: [
      "Check whether existing tools already meet the need. For each new package, verify its exact name, publisher, registry and source against the official project. Review install scripts and requested permissions before running anything. Grant only what the task requires.",
      "Review changes to direct and transitive dependencies. Check license obligations and security advisories against the versions and features in use. Record the decision, who will track updates and when to review any deferred fix.",
      "Keep the manifest and lockfile or equivalent together. Document tool versions and exact install, start and test commands in the README. In a clean, isolated environment without secrets, reproduce the locked versions and run the first check with fictional data. Restore the previous versions in a disposable copy and repeat its baseline check. Record both outcomes and any limits."
    ]
  },
  it: {
    title: "Verificare le dipendenze del progetto",
    link: "Prima di installare o aggiornare dipendenze, leggi",
    steps: [
      "Verifica se bastano gli strumenti già disponibili. Per ogni nuovo pacchetto confronta nome esatto, autore, registro e provenienza con il progetto ufficiale. Esamina gli script di installazione e i permessi richiesti prima di eseguirli. Concedi solo i privilegi necessari.",
      "Controlla le modifiche alle dipendenze dirette e transitive. Valuta gli obblighi di licenza e gli avvisi di sicurezza per le versioni e le funzioni usate. Annota la decisione, chi seguirà gli aggiornamenti e quando riesaminare le correzioni rinviate.",
      "Conserva insieme il manifesto e il lockfile o equivalente. Nel README indica le versioni degli strumenti e i comandi esatti per installare, avviare e verificare. In un ambiente pulito e isolato, senza segreti, riproduci le versioni fissate ed esegui la prima prova con dati fittizi. In una copia usa e getta ripristina le versioni precedenti e ripeti la prova iniziale. Registra entrambi gli esiti e i limiti."
    ]
  },
  es: {
    title: "Verificar las dependencias del proyecto",
    link: "Antes de instalar o actualizar dependencias, lee",
    steps: [
      "Comprueba si bastan las herramientas disponibles. Para cada paquete nuevo, contrasta el nombre exacto, autor, registro y procedencia con el proyecto oficial. Revisa los scripts de instalación y los permisos solicitados antes de ejecutarlos. Concede solo los privilegios necesarios.",
      "Revisa los cambios en las dependencias directas y transitivas. Evalúa las obligaciones de las licencias y los avisos de seguridad según las versiones y funciones utilizadas. Anota la decisión, quién supervisará las actualizaciones y cuándo revisar las correcciones aplazadas.",
      "Conserva juntos el manifiesto y el archivo de bloqueo o equivalente. Documenta en el README las versiones de las herramientas y los comandos de instalación, arranque y prueba. En un entorno limpio y aislado, sin secretos, reproduce las versiones fijadas y realiza la primera prueba con datos ficticios. En una copia desechable restaura las versiones anteriores y repite su prueba inicial. Registra ambos resultados y limitaciones."
    ]
  },
  "pt-BR": {
    title: "Verificar as dependências do projeto",
    link: "Antes de instalar ou atualizar dependências, leia",
    steps: [
      "Verifique se as ferramentas disponíveis bastam. Para cada pacote novo, confira o nome exato, o autor, o registro e a origem no projeto oficial. Examine os scripts de instalação e as permissões solicitadas antes de executá-los. Conceda apenas os privilégios necessários.",
      "Revise as alterações nas dependências diretas e transitivas. Avalie as obrigações das licenças e os avisos de segurança para as versões e funções utilizadas. Registre a decisão, quem acompanhará as atualizações e quando reavaliar as correções adiadas.",
      "Mantenha juntos o manifesto e o arquivo de bloqueio ou equivalente. Documente no README as versões das ferramentas e os comandos de instalação, inicialização e teste. Em um ambiente limpo e isolado, sem segredos, reproduza as versões fixadas e execute o primeiro teste com dados fictícios. Em uma cópia descartável, restaure as versões anteriores e repita o teste inicial. Registre ambos os resultados e limitações."
    ]
  },
  fr: {
    title: "Vérifier les dépendances du projet",
    link: "Avant d’installer ou de mettre à jour des dépendances, lis",
    steps: [
      "Vérifie si les outils existants suffisent. Pour chaque nouveau paquet, compare nom exact, éditeur, registre et provenance avec le projet officiel. Examine les scripts d’installation et les autorisations demandées avant toute exécution. Accorde uniquement les droits nécessaires.",
      "Examine les changements des dépendances directes et transitives. Évalue les obligations des licences et les avis de sécurité selon les versions et fonctions utilisées. Note la décision, la personne responsable des mises à jour et la date de réexamen des correctifs reportés.",
      "Conserve ensemble le manifeste et le fichier de verrouillage ou équivalent. Indique dans le README les versions des outils et les commandes d’installation, de démarrage et de test. Dans un environnement propre et isolé, sans secrets, reproduis les versions fixées et teste avec des données fictives. Sur une copie jetable, restaure les versions précédentes et répète leur test initial. Note les deux résultats et leurs limites."
    ]
  }
};

const source = "[OWASP · Software Supply Chain Security](https://cheatsheetseries.owasp.org/cheatsheets/Software_Supply_Chain_Security_Cheat_Sheet.html)";

export function dependencyGuide(locale) {
  const { title, steps } = editions[normalizeLocale(locale)];
  return ["# " + title, ...steps, source].join("\n\n") + "\n";
}

export function dependencyLink(locale, prefix = "reference/") {
  const { title, link } = editions[normalizeLocale(locale)];
  return link + " [" + title + "](" + prefix + "dependencies.md).";
}
