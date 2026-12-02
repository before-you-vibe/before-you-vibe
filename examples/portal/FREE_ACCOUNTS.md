# Free account setup

Provider terms checked on 2 December 2026. Recheck the linked plan before provisioning.

Start with fictional data on your own device. You can use the planner and download the kit without an account. A browser can keep a personal collection in IndexedDB. Consider a hosted database when people need to share records or recover them across devices. Use an existing repository, host or coding account where it fits. The guides below describe optional services.

## Source control

### GitHub · store your project

GitHub Free includes public and private repositories and 2,000 monthly minutes on standard hosted Actions runners for private repositories.

- **Pros** — A private repository backs up your code and its history. You can connect it directly to most app hosts.
- **Cons** — Extra Actions usage and some add-ons can incur charges. Public repositories expose their contents to everyone.

1. Open GitHub signup, create a personal account and verify your email.
2. Set up two-factor authentication and keep the recovery codes in your password manager. Create a private repository for the first project.
3. Commit a README and an example environment file with placeholder names. Keep real credentials outside Git. Open the repository to confirm the files are there.

Check Billing and licensing before enabling metered products.

[Create account](https://github.com/signup) · [Account setup](https://docs.github.com/en/get-started/onboarding/getting-started-with-your-github-account) · [Free plan](https://github.com/pricing)

## Database

### Neon · save related records

The ongoing Free plan requires no payment card. It includes up to 100 projects, each with 1 GB of database storage, 100 compute-unit hours and 5 GB of network transfer per month. Compute-unit hours measure the size of your database server multiplied by its running time.

- **Pros** — Postgres automatically goes idle after five minutes and wakes on the next query. Database branches give you separate copies for testing.
- **Cons** — Compute stops if a project uses its monthly compute or transfer allowance. Database storage also has a 20 GB cap across projects.

1. Sign up with Neon. In the console choose Free and create a project. Give it a name and pick a region near your app host.
2. In Connect, select the database and role. Keep the migration credential separate from the restricted runtime login described in the Neon skill. Put the pooled runtime URL in your server environment.
3. Save a fictional lesson completion through the app, restart it and reopen the record. In the console check usage and the restore window for this project.

Check the included restore history before keeping records you need to recover.

[Create account](https://console.neon.tech/signup) · [Connect](https://neon.com/docs/connect/connect-from-any-app) · [Free plan](https://neon.com/pricing)

### Supabase · database with built-in tools

Free allows two active projects across organizations where you are an owner or administrator. Each database has a 500 MB size limit. The organization shares the 1 GB file storage and 50,000 monthly active user allowances across its projects.

- **Pros** — You can inspect rows in a visual table editor and add hosted sign-in or file storage as the app grows.
- **Cons** — A project can pause after a week of low database activity. Free users export their own backups.

1. Create an account with a supported sign-in provider or email. In the dashboard choose New project, select a Free organization, pick a region and save the database password privately.
2. Open Connect for the database address. For a server that only has IPv4, select the session pooler. Store the connection URL on the server and use a restricted database role for the app.
3. Save a fictional record through the app and find it in the Supabase Table Editor. Review the usage page after testing.

Check the restore deadline in Studio when a Free project is paused. Export the database backup and Storage objects separately before losing access. For the Data API, enable row-level security and test the allowed operations with real application roles.

[Create account](https://supabase.com/dashboard/sign-up) · [Connect to Postgres](https://supabase.com/docs/guides/database/connecting-to-postgres) · [Free plan](https://supabase.com/pricing) · [Quota by organization](https://supabase.com/docs/guides/platform/billing-on-supabase) · [Paused project recovery](https://supabase.com/docs/guides/platform/free-project-pausing)

### Aiven for PostgreSQL · managed Postgres

The ongoing Free tier requires no payment card and provides one PostgreSQL service per organization with 1 GB of storage.

- **Pros** — Aiven runs a regular Postgres instance you can connect to with standard tools such as psql and Drizzle.
- **Cons** — The Free service can power off after inactivity. It allows up to 20 database connections and lacks built-in connection pooling.

1. Create an Aiven account. In the console, create a PostgreSQL service and select the Free plan before confirming.
2. Open the service overview for the connection details. Use TLS and keep the credentials in the server environment. Create a restricted role for the app before sharing it.
3. Write and read a fictional record through your app. Learn where to check service status and power it back on if the console reports it as off.

Check the available region and single-instance limits before keeping records other people rely on.

[Create account](https://console.aiven.io/signup) · [PostgreSQL setup](https://aiven.io/docs/products/postgresql/get-started) · [Free plan](https://aiven.io/docs/products/postgresql/concepts/pg-free-tier)

## Hosting

### Railway · publish the app

New accounts get a one-time $5 trial for up to 30 days. The ongoing Free plan gives you $1 of usage each month across one project with up to three services. Neither requires a payment card.

- **Pros** — Railway runs a full Node server, can deploy directly from GitHub and gives you a public Railway URL.
- **Cons** — Free services sleep when idle and stop when their monthly usage runs out. Free does not include region selection. If your app must run in a specific region, confirm that the selected plan lets you choose it.

1. Sign in to Railway. Connect your GitHub account to start trial verification and check whether your workspace shows the Full or Limited Trial.
2. Create a project and deploy your GitHub repository. Set server secrets under Variables, configure the health check path and let the app listen on the assigned PORT.
3. Generate a Railway domain under Networking. Open it in a private browser window and complete one test lesson. Check the deployed commit and current usage.

Trial services stop when the $5 runs out or 30 days pass. Select Free or a paid plan under Plans, then redeploy to continue.

[Create account](https://railway.com/login) · [Free and trial](https://docs.railway.com/pricing/free-plan) · [Public networking](https://docs.railway.com/networking/public-networking)

### Vercel · personal Next.js projects

Hobby is an ongoing free plan for personal, non-commercial projects. The paid Pro plan has its own trial.

- **Pros** — Vercel detects Next.js automatically, gives you a public URL and creates preview deployments for branch changes.
- **Cons** — Hobby excludes commercial use, including accepting payments or running ads. When you reach a usage cap, the affected feature can stop until its allowance resets.

1. Sign up with GitHub or another supported method. Select the Hobby plan for a personal project.
2. Choose Add New → Project, connect a repository from your personal GitHub account and confirm the Next.js preset. Enter your server secrets under Environment Variables and choose Deploy.
3. Open the assigned URL in a private window and try one test action. Check Deployment and Usage in the dashboard.

For a commercial project, choose a plan or provider whose terms allow that use. A Pro trial expires.

[Create account](https://vercel.com/signup) · [Deploy from GitHub](https://vercel.com/docs/git/vercel-for-github) · [Hobby limits](https://vercel.com/docs/plans/hobby) · [Commercial-use rules](https://vercel.com/docs/limits/fair-use-guidelines#commercial-usage)

### Render · deploy a web service

Free web services can run within a shared allowance of 750 instance hours per workspace each calendar month. Static sites also have a free option.

- **Pros** — Render can run a standard Node server and automatically deploy updates from your GitHub repository.
- **Cons** — Free web services sleep after 15 minutes without requests, and the next visitor can wait about a minute. Files saved on the server can disappear after a restart or deploy.

1. Create a Render account. In the dashboard choose New → Web Service and connect your GitHub repository.
2. Select the Free instance. Set your app's build and start commands and add server secrets in Environment Variables.
3. Deploy and open the assigned onrender.com URL. Write and read a fictional record backed by your external database.

Render recommends Free for demos and experiments. Free Render Postgres expires after 30 days. If you add a payment method, check spending controls for extra bandwidth or builds.

[Create account](https://dashboard.render.com/register) · [Deploy Next.js](https://render.com/docs/deploy-nextjs-app) · [Free limits](https://render.com/docs/free)

## Payments

### Stripe · test paid enrollment

Creating an account gives access to a sandbox with simulated transactions. Live payments incur the fees for your country, payment method and products.

- **Pros** — Test payment success, declines and refunds without touching real money.
- **Cons** — Live payments need business verification and may incur processing and product fees.

1. Create an account and verify your email. Select a sandbox in the dashboard and turn on two-factor authentication.
2. Make one test product and price. Give the server the sandbox key and its own webhook signing secret through environment variables.
3. Pay using a documented test card. Check the app grants access once and only after payment confirmation. Keep simulations separate from live credentials.

Check local fees, refund treatment and tax obligations before accepting money.

[Create account](https://dashboard.stripe.com/register) · [Sandbox instructions](https://docs.stripe.com/testing) · [Local fees](https://stripe.com/pricing) · [Supported seller countries](https://stripe.com/global)

### PayPal · test buyer and seller checkout

PayPal Sandbox gives you a simulated buyer account and a simulated business account. You can run a checkout without moving money.

- **Pros** — Sign in as the buyer, then open the seller’s sandbox dashboard to see the same order from both sides.
- **Cons** — A successful simulation cannot tell you what live fees, currency conversion or payout timing your business will face.

1. Sign in to the PayPal Developer Dashboard. In Testing Tools, open Sandbox Accounts and identify the personal buyer and business seller.
2. Create a sandbox app for the business account. Keep its secret on the server and point your development integration at the sandbox.
3. Approve a fictional order with the sandbox buyer. Mark it paid only after your server verifies a completed capture for the expected seller, order, amount and currency. Leave pending captures pending.

Before going live, check merchant eligibility and the fee schedule for your country.

[Developer dashboard](https://developer.paypal.com/dashboard/) · [Sandbox accounts](https://developer.paypal.com/sandbox-testing/accounts) · [Local PayPal offerings](https://developer.paypal.com/api/codes/country-region) · [Payment capture status](https://developer.paypal.com/api/rest/webhooks/event-names/) · [US merchant fees](https://www.paypal.com/us/business/paypal-business-fees)

### Square · test a seller checkout

Square Sandbox is a free environment where a test seller can accept simulated payments and inspect transactions.

- **Pros** — Each test seller gets a dashboard, so you can match your app’s order to the payment the merchant would see.
- **Cons** — Sandbox credentials and test payments work only in the sandbox. Live processing requires an eligible seller account and carries local fees.

1. Sign in to the Developer Console, create an application and open its Sandbox settings.
2. Choose a sandbox test seller and keep its sandbox access token in your development server’s environment.
3. Run a test checkout using a documented test payment method. Open the seller’s Sandbox Dashboard and match the amount to your app’s order.

Check Square availability for the seller’s location and currency. Test a sandbox seller in each supported launch country and check that country’s processing fees before going live.

[Developer console](https://developer.squareup.com/apps) · [Sandbox guide](https://developer.squareup.com/docs/devtools/sandbox/overview) · [Supported seller countries](https://developer.squareup.com/docs/international-development) · [US processing fees](https://squareup.com/us/en/payments/our-fees)

## Private file storage

### Amazon S3 · optional private file storage

For eligible new customers, the AWS Free account plan provides $100 in initial credits and opportunities to earn another $100. It lasts up to six months or until credits run out. S3 eligibility and regional pricing must be checked in the account.

- **Pros** — S3 supports private buckets and temporary download links, with tooling for many server frameworks.
- **Cons** — The Free plan is temporary. Most new customers can sign up without a payment method. AWS may request one to verify identity. Paid plans can incur charges beyond available credits.

1. Start from AWS Free Tier. Check your eligibility and the plan shown for your new account. Complete the verification requested during signup and enable MFA for the root identity.
2. In S3 create a development bucket in the approved region, keep Block Public Access on, and grant the app a scoped role. Use a fictional file.
3. Download through your app as the intended reader. Check an unrelated account cannot read it. Review storage, requests, transfer and the credit expiry in Billing.

Plan for export or deletion before the free period ends. BYV's storage skill also works with a compatible private bucket you already operate.

[Create account and compare plans](https://aws.amazon.com/free/) · [Registration](https://aws.amazon.com/free/free-tier-faqs/) · [S3 pricing](https://aws.amazon.com/s3/pricing/)

### Cloudflare R2 · serve stored files

Standard storage includes 10 GB-months, one million Class A operations (such as writes) and ten million Class B operations (such as reads) per month.

- **Pros** — Direct downloads from R2 have no internet egress fee. That helps when the same file is downloaded many times.
- **Cons** — Storage and requests above the allowances are billable. The Infrequent Access class has separate pricing without these free quotas.

1. Create a Cloudflare account and open R2 Object Storage. Review the R2 subscription and billing details before enabling it.
2. Create a Standard bucket, keep public access off and issue a server-side token scoped to this bucket. Upload a fictional file.
3. Download the file through your signed-in app, then verify a signed-out visitor cannot open it. Check storage and operations in the dashboard.

Check both your file sizes and your request volume. A small set of popular files can still exceed the monthly read allowance.

[Create account](https://dash.cloudflare.com/sign-up) · [R2 setup](https://developers.cloudflare.com/r2/get-started/) · [R2 pricing](https://developers.cloudflare.com/r2/pricing/)

### Backblaze B2 · keep private files

The first 10 GB of B2 storage are free. Monthly downloads to the internet are free up to three times the average volume stored, with additional free routes through eligible partners.

- **Pros** — A private bucket works well for a small collection of files or backups. You can give your app a key for just that bucket.
- **Cons** — Frequently downloading the same large file can exceed the included transfer even when the files fit within the storage allowance.

1. Create a Backblaze account, enable B2 Cloud Storage and select a region suitable for your application.
2. Create a private bucket. Under Application Keys, issue a key with only the access your server needs for that bucket.
3. Upload a fictional file and restore it to a fresh folder. Check that an unauthenticated download fails and review the account’s usage caps.

Storage above 10 GB and ordinary transfer above the monthly allowance can incur charges. Review the current limits in your account.

[Start with B2](https://www.backblaze.com/cloud-storage/pricing) · [Create a bucket](https://help.backblaze.com/hc/en-us/articles/1260803542610-Creating-a-B2-Bucket-using-the-Web-UI) · [Scope a key](https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys)

## Coding agents

Start with one coding tool you can already access. Open the app’s project folder in your editor. Give the agent the path to START_HERE.md inside the extracted kit. A coding agent is the only subscription we recommend budgeting for if its included usage becomes insufficient. The prices below are US examples. Check local currency, taxes, eligibility and renewal terms before subscribing. Using a model API in the app has separate billing.

### Claude Code · Anthropic

Claude Pro includes Claude Code for US$20/month or US$200 billed annually. Max (US$100/month) and Ultra (US$200/month) raise usage limits.

- **Pros** — A good fit if you want the agent to work in your project folder and explain its plan before editing. Use the terminal, VS Code, JetBrains or the Claude desktop app.
- **Cons** — Claude chat and Claude Code draw from the same allowance. Long sessions and large files can use up Pro sooner.

1. Check whether your existing individual or work account includes Claude Code. For an individual subscription, compare Pro with the coding tools you already have before choosing a plan.
2. Install Claude Code from the quickstart. Open your project folder and sign in with the account that provides access.
3. Ask the agent to read START_HERE.md and explain the first task before editing. Check your remaining allowance in Claude Settings under Usage.

Pro and Max have five-hour and weekly limits. Verified Ultra accounts have a weekly limit and can keep working past five hours. Leave optional usage credits off to stick to your subscription price. Claude Code can use an ANTHROPIC_API_KEY for separately metered API usage. Max and Ultra can claim monthly Claude API credits for eligible API calls through a linked Console organization.

[Open Claude](https://claude.ai/) · [Claude plans](https://claude.com/pricing) · [Claude Code quickstart](https://code.claude.com/docs/en/quickstart) · [Sign-in and usage limits](https://support.claude.com/en/articles/11145838-use-claude-code-with-your-pro-max-or-ultra-plan) · [Monthly API credits](https://support.claude.com/en/articles/17154008-monthly-api-credits-for-max-ultra-and-team-plans)

### Codex · OpenAI

ChatGPT Plus (US$20/month) includes Codex in the desktop app, terminal and editor extension, with Codex Cloud for eligible accounts. Free and Go (US$8/month) offer limited Codex access. ChatGPT Pro (US$100, US$200 or US$500/month) increases usage.

- **Pros** — A good fit if you already use ChatGPT and want to open a local project in its desktop app. Eligible cloud access lets you send longer coding tasks to run in the background.
- **Cons** — Local and cloud tasks share the allowance, and cloud tasks can use it faster. ChatGPT Work and other included agent features can draw from the same pool.

1. Sign in with your existing ChatGPT account or create a Free account where available. Try a small local task first. Check cloud access and local pricing if your work needs more.
2. Open Codex in the ChatGPT desktop app, or install the Codex terminal client or editor extension. Sign in with your ChatGPT account and select your project folder.
3. Ask Codex to read START_HERE.md and suggest a small change. Use Settings › Usage to check your allowance and reset time.

Plus has a five-hour usage window and weekly limits can also apply. Model choice and task size affect how quickly you hit them. Eligible users can buy extra ChatGPT credits. Keep automatic top-ups off for a fixed subscription budget. API-key sessions use separate API billing. Eligible Pro accounts can claim monthly API credits for a linked API organization.

[Create a ChatGPT account](https://chatgpt.com/auth/login) · [Plus plan details](https://help.openai.com/en/articles/6950777-what-is-chatgpt-plus) · [Codex plans and limits](https://learn.chatgpt.com/docs/pricing) · [Get started with Codex](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan) · [Codex sign-in and API keys](https://learn.chatgpt.com/docs/auth) · [Monthly API credits](https://help.openai.com/en/articles/20001626-api-credits-benefit-for-eligible-chatgpt-subscriptions)

### Antigravity · Google

Google AI Pro (US$19.99/month through Google One) expands the Antigravity agent allowance. Free and Google AI Plus both have a basic weekly allowance. Google AI Ultra raises it further. Google retired consumer sign-in for Gemini Code Assist and Gemini CLI on June 18, 2026.

- **Pros** — A good fit for web apps if you want the agent to open your running app in a browser and check the interface. Work in the Antigravity app, a supported editor or the terminal.
- **Cons** — Standard promotional trials can offer fewer models and lower agent limits than paid Pro. Confirm the allowance on the account you plan to use.

1. Sign in with an eligible personal Google Account. Try Antigravity with the included weekly allowance. Check Google One pricing for your country if you need a higher quota.
2. Install the Antigravity app or a supported editor extension from the getting-started guide. Sign in using the same personal Google Account and open the project folder.
3. Ask Antigravity to read START_HERE.md and propose one small change. Review the quota in Settings. On an eligible paid plan, set AI Credit Overages to Never if you want to stay within the included usage.

Paid Pro quota refreshes every five hours until the weekly limit. Complex tasks can consume more of it. Eligible accounts can claim US$10/month in separate GenAI and Cloud developer credits. Gemini API calls use a separate project and billing, where eligible credits can offset some usage.

[Compare Google AI plans](https://one.google.com/about/google-ai-plans/) · [Install and sign in](https://antigravity.google/docs/getting-started) · [Antigravity quota and overages](https://antigravity.google/docs/plans/) · [Gemini Code Assist and CLI retirement](https://developers.google.com/gemini-code-assist/docs/deprecations/code-assist-individuals) · [Developer credits](https://developers.google.com/profile/help/benefits) · [Gemini API billing](https://ai.google.dev/gemini-api/docs/billing)

### Grok Build (formerly Cursor) · AI editor

The Free plan includes limited use of the editor's Agent, Chat and Tab completions with Grok and Composer models.

- **Pros** — You can review proposed edits beside the project's source files in the same desktop editor.
- **Cons** — Free agent usage is limited. The available models and features depend on the plan.

1. Download the desktop app from the Grok Build (formerly Cursor) download page. Open it, create or sign in to your account and select Free if offered during signup.
2. Open the app’s project folder in your editor. Give the agent the path to START_HERE.md inside the extracted kit.
3. Review any proposed changes before applying them. Check your plan's included usage in the billing dashboard.

Existing Grok Build (formerly Cursor) Hobby accounts use their legacy plan. The BYV connection guide has the optional remote connector setup.

[Download desktop app](https://cursor.com/download) · [Install and sign in](https://docs.grok.com/build/agents-window/help/getting-started/install) · [Free and legacy plans](https://docs.grok.com/build/agents-window/help/account-and-billing/pricing)

## Tools that run locally

Git, Node.js, TypeScript, Next.js, PostgreSQL, node-postgres, Drizzle ORM and Kit, self-hosted Better Auth, and next-intl run locally without a vendor account. For email verification, start with a local test mailbox. Before emailing real users, choose a delivery provider and check its domain setup, fees and data handling.
