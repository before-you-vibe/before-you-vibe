// This content is rendered in the website and the offline Markdown guide.
import { normalizeLocale } from "./i18n.js";
import { accountCopy } from "./locales/accounts.js";
import { codingIntro, codingPlans } from "./coding-plans.js";
import { paymentAlternatives, storageAlternatives } from "./optional-accounts.js";

export const accountIntro =
  "Start with fictional data on your own device. You can use the planner and download the kit without an account. A browser can keep a personal collection in IndexedDB. Consider a hosted database when people need to share records or recover them across devices. Use an existing repository, host or coding account where it fits. The guides below describe optional services.";
export const checked = "2 December 2026";
export const accounts = [
  {
    id: "github",
    category: "source",
    name: "GitHub · store your project",
    offer:
      "GitHub Free includes public and private repositories and 2,000 monthly minutes on standard hosted Actions runners for private repositories.",
    pro: "A private repository backs up your code and its history. You can connect it directly to most app hosts.",
    con: "Extra Actions usage and some add-ons can incur charges. Public repositories expose their contents to everyone.",
    steps: [
      "Open GitHub signup, create a personal account and verify your email.",
      "Set up two-factor authentication and keep the recovery codes in your password manager. Create a private repository for the first project.",
      "Commit a README and an example environment file with placeholder names. Keep real credentials outside Git. Open the repository to confirm the files are there.",
    ],
    limit:
      "Check Billing and licensing before enabling metered products.",
    links: [
      ["Create account", "https://github.com/signup"],
      [
        "Account setup",
        "https://docs.github.com/en/get-started/onboarding/getting-started-with-your-github-account",
      ],
      ["Free plan", "https://github.com/pricing"],
    ],
  },
  {
    id: "neon",
    category: "database",
    name: "Neon · save related records",
    offer:
      "The ongoing Free plan requires no payment card. It includes up to 100 projects, each with 1 GB of database storage, 100 compute-unit hours and 5 GB of network transfer per month. Compute-unit hours measure the size of your database server multiplied by its running time.",
    pro: "Postgres automatically goes idle after five minutes and wakes on the next query. Database branches give you separate copies for testing.",
    con: "Compute stops if a project uses its monthly compute or transfer allowance. Database storage also has a 20 GB cap across projects.",
    steps: [
      "Sign up with Neon. In the console choose Free and create a project. Give it a name and pick a region near your app host.",
      "In Connect, select the database and role. Keep the migration credential separate from the restricted runtime login described in the Neon skill. Put the pooled runtime URL in your server environment.",
      "Save a fictional lesson completion through the app, restart it and reopen the record. In the console check usage and the restore window for this project.",
    ],
    limit:
      "Check the included restore history before keeping records you need to recover.",
    links: [
      ["Create account", "https://console.neon.tech/signup"],
      ["Connect", "https://neon.com/docs/connect/connect-from-any-app"],
      ["Free plan", "https://neon.com/pricing"],
    ],
  },
  {
    id: "supabase",
    category: "database",
    name: "Supabase · database with built-in tools",
    offer:
      "Free allows two active projects across organizations where you are an owner or administrator. Each database has a 500 MB size limit. The organization shares the 1 GB file storage and 50,000 monthly active user allowances across its projects.",
    pro: "You can inspect rows in a visual table editor and add hosted sign-in or file storage as the app grows.",
    con: "A project can pause after a week of low database activity. Free users export their own backups.",
    steps: [
      "Create an account with a supported sign-in provider or email. In the dashboard choose New project, select a Free organization, pick a region and save the database password privately.",
      "Open Connect for the database address. For a server that only has IPv4, select the session pooler. Store the connection URL on the server and use a restricted database role for the app.",
      "Save a fictional record through the app and find it in the Supabase Table Editor. Review the usage page after testing.",
    ],
    limit: "Check the restore deadline in Studio when a Free project is paused. Export the database backup and Storage objects separately before losing access. For the Data API, enable row-level security and test the allowed operations with real application roles.",
    links: [
      ["Create account", "https://supabase.com/dashboard/sign-up"],
      ["Connect to Postgres", "https://supabase.com/docs/guides/database/connecting-to-postgres"],
      ["Free plan", "https://supabase.com/pricing"],
      ["Quota by organization", "https://supabase.com/docs/guides/platform/billing-on-supabase"],
      ["Paused project recovery", "https://supabase.com/docs/guides/platform/free-project-pausing"],
    ],
  },
  {
    id: "aiven",
    category: "database",
    name: "Aiven for PostgreSQL · managed Postgres",
    offer:
      "The ongoing Free tier requires no payment card and provides one PostgreSQL service per organization with 1 GB of storage.",
    pro: "Aiven runs a regular Postgres instance you can connect to with standard tools such as psql and Drizzle.",
    con: "The Free service can power off after inactivity. It allows up to 20 database connections and lacks built-in connection pooling.",
    steps: [
      "Create an Aiven account. In the console, create a PostgreSQL service and select the Free plan before confirming.",
      "Open the service overview for the connection details. Use TLS and keep the credentials in the server environment. Create a restricted role for the app before sharing it.",
      "Write and read a fictional record through your app. Learn where to check service status and power it back on if the console reports it as off.",
    ],
    limit: "Check the available region and single-instance limits before keeping records other people rely on.",
    links: [
      ["Create account", "https://console.aiven.io/signup"],
      ["PostgreSQL setup", "https://aiven.io/docs/products/postgresql/get-started"],
      ["Free plan", "https://aiven.io/docs/products/postgresql/concepts/pg-free-tier"],
    ],
  },
  {
    id: "railway",
    category: "hosting",
    name: "Railway · publish the app",
    offer:
      "New accounts get a one-time $5 trial for up to 30 days. The ongoing Free plan gives you $1 of usage each month across one project with up to three services. Neither requires a payment card.",
    pro: "Railway runs a full Node server, can deploy directly from GitHub and gives you a public Railway URL.",
    con: "Free services sleep when idle and stop when their monthly usage runs out. Free does not include region selection. If your app must run in a specific region, confirm that the selected plan lets you choose it.",
    steps: [
      "Sign in to Railway. Connect your GitHub account to start trial verification and check whether your workspace shows the Full or Limited Trial.",
      "Create a project and deploy your GitHub repository. Set server secrets under Variables, configure the health check path and let the app listen on the assigned PORT.",
      "Generate a Railway domain under Networking. Open it in a private browser window and complete one test lesson. Check the deployed commit and current usage.",
    ],
    limit:
      "Trial services stop when the $5 runs out or 30 days pass. Select Free or a paid plan under Plans, then redeploy to continue.",
    links: [
      ["Create account", "https://railway.com/login"],
      ["Free and trial", "https://docs.railway.com/pricing/free-plan"],
      [
        "Public networking",
        "https://docs.railway.com/networking/public-networking",
      ],
    ],
  },
  {
    id: "vercel",
    category: "hosting",
    name: "Vercel · personal Next.js projects",
    offer:
      "Hobby is an ongoing free plan for personal, non-commercial projects. The paid Pro plan has its own trial.",
    pro: "Vercel detects Next.js automatically, gives you a public URL and creates preview deployments for branch changes.",
    con: "Hobby excludes commercial use, including accepting payments or running ads. When you reach a usage cap, the affected feature can stop until its allowance resets.",
    steps: [
      "Sign up with GitHub or another supported method. Select the Hobby plan for a personal project.",
      "Choose Add New → Project, connect a repository from your personal GitHub account and confirm the Next.js preset. Enter your server secrets under Environment Variables and choose Deploy.",
      "Open the assigned URL in a private window and try one test action. Check Deployment and Usage in the dashboard.",
    ],
    limit: "For a commercial project, choose a plan or provider whose terms allow that use. A Pro trial expires.",
    links: [
      ["Create account", "https://vercel.com/signup"],
      ["Deploy from GitHub", "https://vercel.com/docs/git/vercel-for-github"],
      ["Hobby limits", "https://vercel.com/docs/plans/hobby"],
      ["Commercial-use rules", "https://vercel.com/docs/limits/fair-use-guidelines#commercial-usage"],
    ],
  },
  {
    id: "render",
    category: "hosting",
    name: "Render · deploy a web service",
    offer:
      "Free web services can run within a shared allowance of 750 instance hours per workspace each calendar month. Static sites also have a free option.",
    pro: "Render can run a standard Node server and automatically deploy updates from your GitHub repository.",
    con: "Free web services sleep after 15 minutes without requests, and the next visitor can wait about a minute. Files saved on the server can disappear after a restart or deploy.",
    steps: [
      "Create a Render account. In the dashboard choose New → Web Service and connect your GitHub repository.",
      "Select the Free instance. Set your app's build and start commands and add server secrets in Environment Variables.",
      "Deploy and open the assigned onrender.com URL. Write and read a fictional record backed by your external database.",
    ],
    limit: "Render recommends Free for demos and experiments. Free Render Postgres expires after 30 days. If you add a payment method, check spending controls for extra bandwidth or builds.",
    links: [
      ["Create account", "https://dashboard.render.com/register"],
      ["Deploy Next.js", "https://render.com/docs/deploy-nextjs-app"],
      ["Free limits", "https://render.com/docs/free"],
    ],
  },
  {
    id: "stripe",
    category: "payments",
    name: "Stripe · test paid enrollment",
    offer:
      "Creating an account gives access to a sandbox with simulated transactions. Live payments incur the fees for your country, payment method and products.",
    pro: "Test payment success, declines and refunds without touching real money.",
    con: "Live payments need business verification and may incur processing and product fees.",
    steps: [
      "Create an account and verify your email. Select a sandbox in the dashboard and turn on two-factor authentication.",
      "Make one test product and price. Give the server the sandbox key and its own webhook signing secret through environment variables.",
      "Pay using a documented test card. Check the app grants access once and only after payment confirmation. Keep simulations separate from live credentials.",
    ],
    limit:
      "Check local fees, refund treatment and tax obligations before accepting money.",
    links: [
      ["Create account", "https://dashboard.stripe.com/register"],
      ["Sandbox instructions", "https://docs.stripe.com/testing"],
      ["Local fees", "https://stripe.com/pricing"],
      ["Supported seller countries", "https://stripe.com/global"],
    ],
  },
  ...paymentAlternatives,
  {
    id: "s3",
    category: "storage",
    name: "Amazon S3 · optional private file storage",
    offer:
      "For eligible new customers, the AWS Free account plan provides $100 in initial credits and opportunities to earn another $100. It lasts up to six months or until credits run out. S3 eligibility and regional pricing must be checked in the account.",
    pro: "S3 supports private buckets and temporary download links, with tooling for many server frameworks.",
    con: "The Free plan is temporary. Most new customers can sign up without a payment method. AWS may request one to verify identity. Paid plans can incur charges beyond available credits.",
    steps: [
      "Start from AWS Free Tier. Check your eligibility and the plan shown for your new account. Complete the verification requested during signup and enable MFA for the root identity.",
      "In S3 create a development bucket in the approved region, keep Block Public Access on, and grant the app a scoped role. Use a fictional file.",
      "Download through your app as the intended reader. Check an unrelated account cannot read it. Review storage, requests, transfer and the credit expiry in Billing.",
    ],
    limit:
      "Plan for export or deletion before the free period ends. BYV's storage skill also works with a compatible private bucket you already operate.",
    links: [
      ["Create account and compare plans", "https://aws.amazon.com/free/"],
      ["Registration", "https://aws.amazon.com/free/free-tier-faqs/"],
      ["S3 pricing", "https://aws.amazon.com/s3/pricing/"],
    ],
  },
  ...storageAlternatives,
  ...codingPlans,
  {
    id: "cursor",
    category: "coding",
    name: "Grok Build (formerly Cursor) · AI editor",
    offer: "The Free plan includes limited use of the editor's Agent, Chat and Tab completions with Grok and Composer models.",
    pro: "You can review proposed edits beside the project's source files in the same desktop editor.",
    con: "Free agent usage is limited. The available models and features depend on the plan.",
    steps: [
      "Download the desktop app from the Grok Build (formerly Cursor) download page. Open it, create or sign in to your account and select Free if offered during signup.",
      "Open the app’s project folder in your editor. Give the agent the path to START_HERE.md inside the extracted kit.",
      "Review any proposed changes before applying them. Check your plan's included usage in the billing dashboard.",
    ],
    limit: "Existing Grok Build (formerly Cursor) Hobby accounts use their legacy plan. The BYV connection guide has the optional remote connector setup.",
    links: [
      ["Download desktop app", "https://cursor.com/download"],
      ["Install and sign in", "https://docs.grok.com/build/agents-window/help/getting-started/install"],
      ["Free and legacy plans", "https://docs.grok.com/build/agents-window/help/account-and-billing/pricing"],
    ],
  },
];
export const localTools =
  "Git, Node.js, TypeScript, Next.js, PostgreSQL, node-postgres, Drizzle ORM and Kit, self-hosted Better Auth, and next-intl run locally without a vendor account. For email verification, start with a local test mailbox. Before emailing real users, choose a delivery provider and check its domain setup, fees and data handling.";

const markdownLabels = {
  en: {
    title: "Free account setup", checked: "Provider terms checked on {date}. Recheck the linked plan before provisioning.",
    source: "Source control", database: "Database", hosting: "Hosting", payments: "Payments",
    storage: "Private file storage", coding: "Coding agents", local: "Tools that run locally", pro: "Pros", con: "Cons",
  },
  it: {
    title: "Configurare gli account gratuiti", checked: "Condizioni dei fornitori verificate il {date}. Ricontrolla le condizioni del piano prima di attivarlo.",
    source: "Controllo di versione", database: "Database", hosting: "Hosting", payments: "Pagamenti",
    storage: "Archiviazione di file privati", coding: "Agenti di programmazione", local: "Strumenti che funzionano in locale", pro: "Vantaggi", con: "Limiti",
  },
  es: {
    title: "Configurar cuentas gratuitas", checked: "Condiciones de los proveedores verificadas el {date}. Consulta el plan enlazado antes de activarlo.",
    source: "Control de versiones", database: "Base de datos", hosting: "Alojamiento", payments: "Pagos",
    storage: "Almacenamiento de archivos privados", coding: "Agentes de programación", local: "Herramientas que funcionan en local", pro: "Ventajas", con: "Límites",
  },
  "pt-BR": {
    title: "Como configurar contas gratuitas", checked: "Condições dos provedores verificadas em {date}. Consulte o plano no link antes de ativá-lo.",
    source: "Controle de versão", database: "Banco de dados", hosting: "Hospedagem", payments: "Pagamentos",
    storage: "Armazenamento de arquivos privados", coding: "Agentes de programação", local: "Ferramentas que funcionam localmente", pro: "Vantagens", con: "Limites",
  },
  fr: {
    title: "Configurer des comptes gratuits", checked: "Conditions des fournisseurs vérifiées le {date}. Consultez de nouveau l’offre associée avant de l’activer.",
    source: "Gestion de versions", database: "Base de données", hosting: "Hébergement", payments: "Paiements",
    storage: "Stockage de fichiers privés", coding: "Agents de développement", local: "Outils qui fonctionnent en local", pro: "Avantages", con: "Limites",
  },
};
const categories = ["source", "database", "hosting", "payments", "storage", "coding"];

export function accountMarkdown(locale = "en") {
  const labels = markdownLabels[normalizeLocale(locale)];
  const t = (text) => accountCopy(locale, text);
  return [
    "# " + labels.title,
    labels.checked.replace("{date}", t(checked)),
    t(accountIntro),
    ...categories.flatMap((category) => [
      "## " + labels[category],
      ...(category === "coding" ? [t(codingIntro)] : []),
      ...accounts.filter((account) => account.category === category).flatMap((account) => [
        "### " + t(account.name),
        t(account.offer),
        "- **" + labels.pro + "** — " + t(account.pro) + "\n- **" + labels.con + "** — " + t(account.con),
        account.steps.map((step, index) => index + 1 + ". " + t(step)).join("\n"),
        t(account.limit),
        account.links.map(([label, url]) => "[" + t(label) + "](" + url + ")").join(" · "),
      ]),
    ]),
    "## " + labels.local,
    t(localTools),
  ].join("\n\n") + "\n";
}
