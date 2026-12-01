// This content is rendered in the website and the offline Markdown guide.
export const accountIntro =
  "You can plan an app, try every preset and download a kit in BYV without an account. For a learning portal, begin locally with fictional learners. Add GitHub for source control, Neon when progress must survive a restart, and Railway when someone else needs a URL. Add payments or private storage only if the app needs them.";
export const checked = "1 December 2026";
export const accounts = [
  {
    name: "GitHub · store your project",
    offer:
      "Free includes private and public repositories. Standard hosted Actions runners include 2,000 minutes per month for private repositories. Larger runners and other metered services have separate terms.",
    steps: [
      "Open GitHub signup, create a personal account and verify your email.",
      "Set up two-factor authentication and keep the recovery codes in your password manager. Create a private repository for the first project.",
      "Commit a README and an example environment file with placeholder names. Keep real credentials outside Git. Open the repository to confirm the files are there.",
    ],
    limit:
      "Check Billing and licensing before enabling metered products. A public repository exposes its contents to everyone.",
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
    name: "Neon · save related records",
    offer:
      "Free lists 100 projects, 100 compute-unit hours each month per project and 1 GB of database storage per project. Signup requires no payment card. A compute-unit hour measures compute size multiplied by time running.",
    steps: [
      "Create a Neon account, choose Free and create a development project. Pick a region suitable for the people and data in the brief.",
      "In Connect, select the database and role. Keep the migration credential separate from the restricted runtime login described in the Neon skill. Put the pooled runtime URL in your server environment.",
      "Save a fictional lesson completion through the app, restart it and reopen the record. In the console check usage and the restore window for this project.",
    ],
    limit:
      "Compare your measured usage and recovery requirements with the plan. A second branch or project alone is not a tested backup.",
    links: [
      ["Create account", "https://console.neon.tech/signup"],
      ["Connect", "https://neon.com/docs/connect/connect-from-any-app"],
      ["Free plan", "https://neon.com/pricing"],
    ],
  },
  {
    name: "Railway · publish the app",
    offer:
      "New accounts start with a one-time $5 trial for up to 30 days. The ongoing Free plan includes $1 of monthly resource usage, one project and up to three services, with a Railway subdomain. Free needs no card.",
    steps: [
      "Create a Railway account, verify your email or connected identity and inspect the plan shown for your workspace.",
      "Create a project and deploy your GitHub repository. Set server secrets under Variables, configure the health check path and let the app listen on the assigned PORT.",
      "Generate a Railway domain under Networking. Open it in a private browser window and complete one test lesson. Check the deployed commit and current usage.",
    ],
    limit:
      "Free services can sleep. Once the monthly allowance is consumed, services stop until reset or upgrade. Trial networking restrictions can depend on account verification. Review the region before handling personal data.",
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
    name: "Stripe · test paid enrollment",
    offer:
      "Creating an account gives access to a sandbox with simulated transactions. Live payments incur the fees for your country, payment method and products.",
    steps: [
      "Create an account and verify your email. Select a sandbox in the dashboard and turn on two-factor authentication.",
      "Make one test product and price. Give the server the sandbox key and its own webhook signing secret through environment variables.",
      "Pay using a documented test card. Check the app grants access once and only after payment confirmation. Keep simulations separate from live credentials.",
    ],
    limit:
      "Going live requires account activation and business verification. Check local fees, refund treatment and tax obligations before accepting money.",
    links: [
      ["Create account", "https://dashboard.stripe.com/register"],
      ["Sandbox instructions", "https://docs.stripe.com/testing"],
      ["Local fees", "https://stripe.com/pricing"],
    ],
  },
  {
    name: "Amazon S3 · optional private file storage",
    offer:
      "For eligible new customers, the AWS Free account plan provides $100 in initial credits and opportunities to earn another $100. It lasts up to six months or until credits run out. S3 eligibility and regional pricing must be checked in the account.",
    steps: [
      "Start at AWS Free Tier, choose Free account plan if available, and complete its identity and payment-method verification. Enable MFA for the root identity.",
      "In S3 create a development bucket in the approved region, keep Block Public Access on, and grant the app a scoped role. Use a fictional file.",
      "Download through your app as the intended reader. Check an unrelated account cannot read it. Review storage, requests, transfer and the credit expiry in Billing.",
    ],
    limit:
      "Plan for export or deletion before the free period ends. Paid accounts can incur charges beyond credits. BYV's storage skill also works with a compatible private bucket you already operate.",
    links: [
      ["Create account and compare plans", "https://aws.amazon.com/free/"],
      ["Registration", "https://aws.amazon.com/free/registration-faqs/"],
      ["S3 pricing", "https://aws.amazon.com/s3/pricing/"],
    ],
  },
  {
    name: "ChatGPT and Codex · optional AI assistance",
    offer:
      "A free ChatGPT account includes limited Codex usage. Access to custom MCP apps inside ChatGPT depends on plan, surface and workspace permissions.",
    steps: [
      "Create a ChatGPT account and complete the verification offered at signup.",
      "For Codex CLI, sign in with that account. Follow Connect your AI in BYV to register the remote MCP endpoint. For ChatGPT, check custom app access in workspace settings.",
      "Ask the connected assistant to list BYV app kits. Share a fictional browser draft only after reviewing the approval screen.",
    ],
    limit:
      "Check the account's usage limits. This planner does not require an API key or an API billing account.",
    links: [
      ["Create account", "https://chatgpt.com/"],
      [
        "Codex plan access",
        "https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan",
      ],
      [
        "ChatGPT custom MCP apps",
        "https://help.openai.com/en/articles/12584461-developer-mode-and-full-mcp-connectors-in-chatgpt-beta",
      ],
    ],
  },
  {
    name: "Claude · optional AI assistance",
    offer:
      "Claude Free has usage limits and supports one custom remote connector.",
    steps: [
      "Create a personal Claude account and complete the sign-in checks.",
      "Open Customize or Settings, then Connectors. Add Before You Vibe with the endpoint from the BYV connection guide and select no sign-in for the BYV server.",
      "Enable the connector in your conversation and ask it to list the app kits. Team workspaces may require an administrator.",
    ],
    limit:
      "Model usage and connector availability follow Claude's plan and workspace settings.",
    links: [
      ["Create account", "https://claude.ai/"],
      ["Plans", "https://claude.com/pricing"],
      [
        "Custom connectors",
        "https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp",
      ],
    ],
  },
  {
    name: "Cursor · optional AI editor",
    offer:
      "The free Hobby plan offers limited agent usage. Cursor lists MCP extensions on paid plans. Check the entitlement on your account before choosing this connector.",
    steps: [
      "Download Cursor, create a personal account and select Hobby to try the editor.",
      "Open the extracted kit folder. Ask the agent to read START_HERE.md within your available allowance.",
      "If MCP is enabled on your plan, open Add BYV to Cursor from the BYV connection guide, review the endpoint and request the kit list.",
    ],
    limit:
      "The downloaded kit works as ordinary project files even when a plan has no remote connector.",
    links: [
      ["Get Cursor", "https://cursor.com/download"],
      ["Plan details", "https://cursor.com/pricing"],
    ],
  },
];
export const localTools =
  "Node.js, TypeScript, Next.js, PostgreSQL, node-postgres, Drizzle ORM and Kit, self-hosted Better Auth, and next-intl run locally without a vendor account. Git can also be used locally. Next.js runs on Railway. Email verification needs an email transport; start with a local test mailbox. Choose a delivery provider and review its domain verification, fees, retention and processing terms before emailing real learners.";
export function accountMarkdown() {
  return (
    [
      "# Free account setup",
      "Provider terms checked on " +
        checked +
        ". Recheck the linked plan before provisioning.",
      accountIntro,
      ...accounts.flatMap((p) => [
        "## " + p.name,
        p.offer,
        p.steps.map((s, i) => i + 1 + ". " + s).join("\n"),
        p.limit,
        p.links
          .map(([label, url]) => "[" + label + "](" + url + ")")
          .join(" · "),
      ]),
      "## Tools that run locally",
      localTools,
    ].join("\n\n") + "\n"
  );
}
