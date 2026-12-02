// Two short lines per label, in the order of the three illustrations.
const rows = {
  github: [
    ["Proteggi|l’account", "Crea un repository|privato", "Fai il commit|del primo file"],
    ["Protege|tu cuenta", "Crea un repositorio|privado", "Haz commit|del archivo inicial"],
    ["Proteja|a conta", "Crie um repositório|privado", "Faça o commit|do primeiro arquivo"],
    ["Sécurisez|votre compte", "Créez un dépôt|privé", "Validez le|fichier de départ"],
  ],
  railway: [
    ["Collega il|repository", "Imposta variabili|e porta", "Apri l’URL|pubblico"],
    ["Vincula tu|repositorio", "Configura variables|y puerto", "Abre la URL|pública"],
    ["Vincule seu|repositório", "Defina as variáveis|e a porta", "Abra a URL|pública"],
    ["Liez votre|dépôt", "Réglez le port|et les variables", "Ouvrez l’URL|publique"],
  ],
  vercel: [
    ["Importa il|repository", "Controlla la|pubblicazione di prova", "Apri l’URL|di produzione"],
    ["Importa tu|repositorio", "Revisa un|despliegue de prueba", "Abre la URL|de producción"],
    ["Importe seu|repositório", "Revise a implantação|de teste", "Abra a URL|de produção"],
    ["Importez votre|dépôt", "Vérifiez un|déploiement test", "Ouvrez l’URL|en production"],
  ],
  render: [
    ["Crea un|servizio web", "Imposta i comandi|di build e avvio", "Apri l’URL|pubblico"],
    ["Crea un|servicio web", "Configura los comandos|de build y arranque", "Abre la URL|pública"],
    ["Crie um|serviço web", "Defina comandos|de build e início", "Abra a URL|pública"],
    ["Créez un|service web", "Réglez les commandes|de build et de démarrage", "Ouvrez l’URL|publique"],
  ],
  neon: [
    ["Crea un progetto|Postgres", "Imposta l’URL|del pool", "Salva e riapri|un record di prova"],
    ["Crea un proyecto|Postgres", "Configura la URL|del pool", "Guarda y vuelve a abrir|un registro de prueba"],
    ["Crie um projeto|Postgres", "Configure a URL|do pool", "Salve e reabra|um registro de teste"],
    ["Créez un projet|Postgres", "Réglez l’URL|du pool", "Enregistrez et rouvrez|une donnée de test"],
  ],
  supabase: [
    ["Crea un|progetto", "Connettiti|dal server", "Trova un record|in Table Editor"],
    ["Crea un|proyecto", "Conéctate|desde tu servidor", "Busca un registro|en Table Editor"],
    ["Crie um|projeto", "Conecte-se|pelo servidor", "Ache um registro|no Table Editor"],
    ["Créez un|projet", "Connectez-vous|depuis le serveur", "Trouvez une ligne|dans Table Editor"],
  ],
  aiven: [
    ["Attiva Postgres|gratuitamente", "Connettiti|con TLS", "Leggi un record|di prova"],
    ["Inicia Postgres|gratis", "Conéctate|con TLS", "Lee un registro|de prueba"],
    ["Inicie o Postgres|gratuito", "Conecte-se|com TLS", "Leia um registro|de teste"],
    ["Lancez Postgres|gratuit", "Connectez-vous|en TLS", "Lisez une donnée|de test"],
  ],
  claude: [
    ["Verifica l’accesso|a Claude Code", "Apri il progetto|dell’app", "Chiedi un|piano"],
    ["Comprueba el acceso|a Claude Code", "Abre el proyecto|de la aplicación", "Pide un|plan"],
    ["Confira o acesso|ao Claude Code", "Abra o projeto|do aplicativo", "Peça um|plano"],
    ["Vérifiez l’accès|à Claude Code", "Ouvrez le projet|de l’application", "Demandez|un plan"],
  ],
  codex: [
    ["Accedi con|ChatGPT", "Apri il progetto|dell’app", "Chiedi del|file di partenza"],
    ["Inicia sesión con|ChatGPT", "Abre el proyecto|de la aplicación", "Pregunta por|el archivo inicial"],
    ["Entre com|ChatGPT", "Abra o projeto|do aplicativo", "Pergunte sobre|o arquivo inicial"],
    ["Connectez-vous|avec ChatGPT", "Ouvrez le projet|de l’application", "Demandez conseil|sur le fichier initial"],
  ],
  gemini: [
    ["Accedi con|Google", "Apri il progetto|dell’app", "Chiedi una|prima modifica"],
    ["Inicia sesión con|Google", "Abre el proyecto|de la aplicación", "Pide un|primer cambio"],
    ["Entre com|o Google", "Abra o projeto|do aplicativo", "Peça uma|primeira alteração"],
    ["Connectez-vous|avec Google", "Ouvrez le projet|de l’application", "Demandez un|premier changement"],
  ],
  cursor: [
    ["Apri|Grok Build", "Apri il progetto|dell’app", "Chiedi di leggere|il file di partenza"],
    ["Abre|Grok Build", "Abre el proyecto|de la aplicación", "Pídele que lea|el archivo inicial"],
    ["Abra|o Grok Build", "Abra o projeto|do aplicativo", "Peça que leia|o arquivo inicial"],
    ["Ouvrez|Grok Build", "Ouvrez le projet|de l’application", "Faites lire le|fichier de départ"],
  ],
  stripe: [
    ["Apri il|sandbox", "Prova un|pagamento", "Verifica|l’iscrizione"],
    ["Abre el|sandbox", "Haz un pago|de prueba", "Verifica|la inscripción"],
    ["Abra o|sandbox", "Faça um pagamento|de teste", "Verifique|a matrícula"],
    ["Ouvrez le|bac à sable", "Testez un|paiement", "Vérifiez|l’inscription"],
  ],
  paypal: [
    ["Apri un|sandbox", "Prova il|checkout", "Verifica l’evento|di pagamento"],
    ["Abre un|sandbox", "Prueba el|proceso de pago", "Verifica el evento|de pago"],
    ["Abra um|sandbox", "Teste o|checkout", "Verifique o evento|de pagamento"],
    ["Ouvrez un|bac à sable", "Testez le parcours|de paiement", "Vérifiez l’événement|de paiement"],
  ],
  square: [
    ["Crea un’app|nel sandbox", "Prova il|checkout", "Verifica l’evento|di pagamento"],
    ["Crea una app|en el sandbox", "Prueba el|proceso de pago", "Verifica el evento|de pago"],
    ["Crie um app|no sandbox", "Teste o|checkout", "Verifique o evento|de pagamento"],
    ["Créez une app|dans le bac à sable", "Testez le parcours|de paiement", "Vérifiez l’événement|de paiement"],
  ],
  s3: [
    ["Crea un bucket|privato", "Limita l’accesso|dell’app", "Verifica chi può|leggere un file"],
    ["Crea un bucket|privado", "Limita el acceso|de la app", "Comprueba quién|puede leer un archivo"],
    ["Crie um bucket|privado", "Limite o acesso|do app", "Confira quem pode|ler um arquivo"],
    ["Créez un bucket|privé", "Limitez l’accès|de l’app", "Vérifiez qui peut|lire un fichier"],
  ],
  r2: [
    ["Crea un bucket|privato", "Limita l’accesso|a quel bucket", "Verifica l’accesso|a un file privato"],
    ["Crea un bucket|privado", "Limita el acceso|al bucket", "Comprueba el acceso|a un archivo privado"],
    ["Crie um bucket|privado", "Limite o acesso|ao bucket", "Teste o acesso|a um arquivo privado"],
    ["Créez un bucket|privé", "Limitez l’accès|à ce bucket", "Testez l’accès|à un fichier privé"],
  ],
  b2: [
    ["Crea un bucket|privato", "Crea una chiave|per il bucket", "Prova a scaricare|un file privato"],
    ["Crea un bucket|privado", "Crea una clave|para el bucket", "Prueba a descargar|un archivo privado"],
    ["Crie um bucket|privado", "Crie uma chave|para o bucket", "Teste o download|de um arquivo privado"],
    ["Créez un bucket|privé", "Créez une clé|pour le bucket", "Testez le téléchargement|d’un fichier privé"],
  ],
};
const column = { it: 0, es: 1, "pt-BR": 2, fr: 3 };
const titles = { it: "Configurazione di ", es: "Configuración de ", "pt-BR": "Configuração do ", fr: "Configuration de " };
const escape = (value) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;");

export function localizedAccountDiagram(svg, platform, locale) {
  const labels = rows[platform]?.[column[locale]];
  if (!labels) return svg;
  let index = 0;
  return svg
    .replace(/(<title[^>]*>)(.*?) setup workflow(<\/title>)/, (_, start, provider, end) => start + titles[locale] + provider + end)
    .replace(/(<desc[^>]*>).*?(<\/desc>)/, (_, start, end) =>
      start + labels.map((label) => escape(label.replace("|", " "))).join(" → ") + "." + end)
    .replace(/(<text [^>]*>)<tspan x="0">.*?<\/tspan><tspan x="0" dy="24">.*?<\/tspan>(<\/text>)/g, (original, start, end) => {
      const label = labels[index++];
      if (!label) return original;
      const [top, bottom] = label.split("|").map(escape);
      const longest = Math.max(top.length, bottom.length);
      const size = Math.min(21, Math.floor(270 / longest));
      return start.replace('font-size="21"', 'font-size="' + size + '"') +
        `<tspan x="0">${top}</tspan><tspan x="0" dy="24">${bottom}</tspan>` + end;
    });
}
