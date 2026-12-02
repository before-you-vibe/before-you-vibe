export const paymentAlternatives = [
  {
    id: "paypal", category: "payments", name: "PayPal · test buyer and seller checkout",
    offer: "PayPal Sandbox gives you a simulated buyer account and a simulated business account. You can run a checkout without moving money.",
    pro: "Sign in as the buyer, then open the seller’s sandbox dashboard to see the same order from both sides.",
    con: "A successful simulation cannot tell you what live fees, currency conversion or payout timing your business will face.",
    steps: [
      "Sign in to the PayPal Developer Dashboard. In Testing Tools, open Sandbox Accounts and identify the personal buyer and business seller.",
      "Create a sandbox app for the business account. Keep its secret on the server and point your development integration at the sandbox.",
      "Approve a fictional order with the sandbox buyer. Mark it paid only after your server verifies a completed capture for the expected seller, order, amount and currency. Leave pending captures pending.",
    ],
    limit: "Before going live, check merchant eligibility and the fee schedule for your country.",
    links: [["Developer dashboard", "https://developer.paypal.com/dashboard/"], ["Sandbox accounts", "https://developer.paypal.com/sandbox-testing/accounts"], ["Local PayPal offerings", "https://developer.paypal.com/api/codes/country-region"], ["Payment capture status", "https://developer.paypal.com/api/rest/webhooks/event-names/"], ["US merchant fees", "https://www.paypal.com/us/business/paypal-business-fees"]],
  },
  {
    id: "square", category: "payments", name: "Square · test a seller checkout",
    offer: "Square Sandbox is a free environment where a test seller can accept simulated payments and inspect transactions.",
    pro: "Each test seller gets a dashboard, so you can match your app’s order to the payment the merchant would see.",
    con: "Sandbox credentials and test payments work only in the sandbox. Live processing requires an eligible seller account and carries local fees.",
    steps: [
      "Sign in to the Developer Console, create an application and open its Sandbox settings.",
      "Choose a sandbox test seller and keep its sandbox access token in your development server’s environment.",
      "Run a test checkout using a documented test payment method. Open the seller’s Sandbox Dashboard and match the amount to your app’s order.",
    ],
    limit: "Check Square availability for the seller’s location and currency. Test a sandbox seller in each supported launch country and check that country’s processing fees before going live.",
    links: [["Developer console", "https://developer.squareup.com/apps"], ["Sandbox guide", "https://developer.squareup.com/docs/devtools/sandbox/overview"], ["Supported seller countries", "https://developer.squareup.com/docs/international-development"], ["US processing fees", "https://squareup.com/us/en/payments/our-fees"]],
  },
];

export const storageAlternatives = [
  {
    id: "r2", category: "storage", name: "Cloudflare R2 · serve stored files",
    offer: "Standard storage includes 10 GB-months, one million Class A operations (such as writes) and ten million Class B operations (such as reads) per month.",
    pro: "Direct downloads from R2 have no internet egress fee. That helps when the same file is downloaded many times.",
    con: "Storage and requests above the allowances are billable. The Infrequent Access class has separate pricing without these free quotas.",
    steps: [
      "Create a Cloudflare account and open R2 Object Storage. Review the R2 subscription and billing details before enabling it.",
      "Create a Standard bucket, keep public access off and issue a server-side token scoped to this bucket. Upload a fictional file.",
      "Download the file through your signed-in app, then verify a signed-out visitor cannot open it. Check storage and operations in the dashboard.",
    ],
    limit: "Check both your file sizes and your request volume. A small set of popular files can still exceed the monthly read allowance.",
    links: [["Create account", "https://dash.cloudflare.com/sign-up"], ["R2 setup", "https://developers.cloudflare.com/r2/get-started/"], ["R2 pricing", "https://developers.cloudflare.com/r2/pricing/"]],
  },
  {
    id: "b2", category: "storage", name: "Backblaze B2 · keep private files",
    offer: "The first 10 GB of B2 storage are free. Monthly downloads to the internet are free up to three times the average volume stored, with additional free routes through eligible partners.",
    pro: "A private bucket works well for a small collection of files or backups. You can give your app a key for just that bucket.",
    con: "Frequently downloading the same large file can exceed the included transfer even when the files fit within the storage allowance.",
    steps: [
      "Create a Backblaze account, enable B2 Cloud Storage and select a region suitable for your application.",
      "Create a private bucket. Under Application Keys, issue a key with only the access your server needs for that bucket.",
      "Upload a fictional file and restore it to a fresh folder. Check that an unauthenticated download fails and review the account’s usage caps.",
    ],
    limit: "Storage above 10 GB and ordinary transfer above the monthly allowance can incur charges. Review the current limits in your account.",
    links: [["Start with B2", "https://www.backblaze.com/cloud-storage/pricing"], ["Create a bucket", "https://help.backblaze.com/hc/en-us/articles/1260803542610-Creating-a-B2-Bucket-using-the-Web-UI"], ["Scope a key", "https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys"]],
  },
];
