// Used by the website and the offline account guide.
export const codingIntro =
  "Start with one coding tool you can already access. Open the app’s project folder in your editor. Give the agent the path to START_HERE.md inside the extracted kit. A coding agent is the only subscription we recommend budgeting for if its included usage becomes insufficient. The prices below are US examples. Check local currency, taxes, eligibility and renewal terms before subscribing. Using a model API in the app has separate billing.";

export const codingPlans = [
  {
    id: "claude",
    category: "coding",
    name: "Claude Code · Anthropic",
    offer:
      "Claude Pro includes Claude Code for US$20/month or US$200 billed annually. Max (US$100/month) and Ultra (US$200/month) raise usage limits.",
    pro: "A good fit if you want the agent to work in your project folder and explain its plan before editing. Use the terminal, VS Code, JetBrains or the Claude desktop app.",
    con: "Claude chat and Claude Code draw from the same allowance. Long sessions and large files can use up Pro sooner.",
    steps: [
      "Check whether your existing individual or work account includes Claude Code. For an individual subscription, compare Pro with the coding tools you already have before choosing a plan.",
      "Install Claude Code from the quickstart. Open your project folder and sign in with the account that provides access.",
      "Ask the agent to read START_HERE.md and explain the first task before editing. Check your remaining allowance in Claude Settings under Usage.",
    ],
    limit:
      "Pro and Max have five-hour and weekly limits. Verified Ultra accounts have a weekly limit and can keep working past five hours. Leave optional usage credits off to stick to your subscription price. Claude Code can use an ANTHROPIC_API_KEY for separately metered API usage. Max and Ultra can claim monthly Claude API credits for eligible API calls through a linked Console organization.",
    links: [
      ["Open Claude", "https://claude.ai/"],
      ["Claude plans", "https://claude.com/pricing"],
      ["Claude Code quickstart", "https://code.claude.com/docs/en/quickstart"],
      [
        "Sign-in and usage limits",
        "https://support.claude.com/en/articles/11145838-use-claude-code-with-your-pro-max-or-ultra-plan",
      ],
      [
        "Monthly API credits",
        "https://support.claude.com/en/articles/17154008-monthly-api-credits-for-max-ultra-and-team-plans",
      ],
    ],
  },
  {
    id: "codex",
    category: "coding",
    name: "Codex · OpenAI",
    offer:
      "ChatGPT Plus (US$20/month) includes Codex in the desktop app, terminal and editor extension, with Codex Cloud for eligible accounts. Free and Go (US$8/month) offer limited Codex access. ChatGPT Pro (US$100, US$200 or US$500/month) increases usage.",
    pro: "A good fit if you already use ChatGPT and want to open a local project in its desktop app. Eligible cloud access lets you send longer coding tasks to run in the background.",
    con: "Local and cloud tasks share the allowance, and cloud tasks can use it faster. ChatGPT Work and other included agent features can draw from the same pool.",
    steps: [
      "Sign in with your existing ChatGPT account or create a Free account where available. Try a small local task first. Check cloud access and local pricing if your work needs more.",
      "Open Codex in the ChatGPT desktop app, or install the Codex terminal client or editor extension. Sign in with your ChatGPT account and select your project folder.",
      "Ask Codex to read START_HERE.md and suggest a small change. Use Settings › Usage to check your allowance and reset time.",
    ],
    limit:
      "Plus has a five-hour usage window and weekly limits can also apply. Model choice and task size affect how quickly you hit them. Eligible users can buy extra ChatGPT credits. Keep automatic top-ups off for a fixed subscription budget. API-key sessions use separate API billing. Eligible Pro accounts can claim monthly API credits for a linked API organization.",
    links: [
      ["Create a ChatGPT account", "https://chatgpt.com/auth/login"],
      ["Plus plan details", "https://help.openai.com/en/articles/6950777-what-is-chatgpt-plus"],
      ["Codex plans and limits", "https://learn.chatgpt.com/docs/pricing"],
      [
        "Get started with Codex",
        "https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan",
      ],
      ["Codex sign-in and API keys", "https://learn.chatgpt.com/docs/auth"],
      [
        "Monthly API credits",
        "https://help.openai.com/en/articles/20001626-api-credits-benefit-for-eligible-chatgpt-subscriptions",
      ],
    ],
  },
  {
    id: "gemini",
    category: "coding",
    name: "Antigravity · Google",
    offer:
      "Google AI Pro (US$19.99/month through Google One) expands the Antigravity agent allowance. Free and Google AI Plus both have a basic weekly allowance. Google AI Ultra raises it further. Google retired consumer sign-in for Gemini Code Assist and Gemini CLI on June 18, 2026.",
    pro: "A good fit for web apps if you want the agent to open your running app in a browser and check the interface. Work in the Antigravity app, a supported editor or the terminal.",
    con: "Standard promotional trials can offer fewer models and lower agent limits than paid Pro. Confirm the allowance on the account you plan to use.",
    steps: [
      "Sign in with an eligible personal Google Account. Try Antigravity with the included weekly allowance. Check Google One pricing for your country if you need a higher quota.",
      "Install the Antigravity app or a supported editor extension from the getting-started guide. Sign in using the same personal Google Account and open the project folder.",
      "Ask Antigravity to read START_HERE.md and propose one small change. Review the quota in Settings. On an eligible paid plan, set AI Credit Overages to Never if you want to stay within the included usage.",
    ],
    limit:
      "Paid Pro quota refreshes every five hours until the weekly limit. Complex tasks can consume more of it. Eligible accounts can claim US$10/month in separate GenAI and Cloud developer credits. Gemini API calls use a separate project and billing, where eligible credits can offset some usage.",
    links: [
      ["Compare Google AI plans", "https://one.google.com/about/google-ai-plans/"],
      ["Install and sign in", "https://antigravity.google/docs/getting-started"],
      ["Antigravity quota and overages", "https://antigravity.google/docs/plans/"],
      [
        "Gemini Code Assist and CLI retirement",
        "https://developers.google.com/gemini-code-assist/docs/deprecations/code-assist-individuals",
      ],
      ["Developer credits", "https://developers.google.com/profile/help/benefits"],
      ["Gemini API billing", "https://ai.google.dev/gemini-api/docs/billing"],
    ],
  },
];
