// Multi-answer fields use one line per choice in the portable brief.
// Existing prose stays editable. Branch-driving fields keep their original scalar values.
export const multiple = {
  audience: ["Customers", "Staff", "Administrators"],
  success: [
    "The result is visible immediately",
    "The result survives reload",
    "Repeating the action keeps one result",
  ],
  later: ["Notifications", "Reporting", "Paid subscriptions"],
  roles: [
    "Owners manage invitations and removals",
    "Record role changes in an access log",
  ],
  signin: [
    "Verified email sign-in link",
    "Password with email recovery",
    "Organization single sign-on",
  ],
  data: [],
  lifecycle: [
    "Handle access and export requests",
    "Schedule deletion after the agreed retention period",
    "Track deletion across providers and backups",
  ],
  recovery: [
    "Keep the last confirmed value",
    "Allow a safe retry",
    "Rehearse a restore in staging",
  ],
  markets: ["European Union", "United Kingdom", "United States"],
  languages: ["English", "Italian", "Spanish", "French", "Brazilian Portuguese"],
  device: [
    "Complete the workflow by keyboard",
    "Complete the workflow on a phone",
    "Read errors using a screen reader",
  ],
  budget: [
    "Set a spending ceiling",
    "Alert the owner before the limit",
    "Agree a backup schedule",
  ],
  existing: ["Laravel", "PHP", "MySQL", "Next.js", "Django", "PostgreSQL", "Railway"],
};

const courseDefaults = {
  audience: ["Learners", "Instructors"],
  roles: [
    "Instructors manage lesson content and enrollment",
    "Learners can update only their own progress",
  ],
  success: ["The lesson stays complete after reload", "Progress advances once"],
  later: ["Certificates", "Live video"],
  data: [
    "Courses and lessons",
    "Learner enrollments",
    "Lesson completion timestamps",
  ],
  device: multiple.device.slice(0, 2),
};
const courseExtras = {
  audience: ["Course administrators"],
  data: ["Assignment submissions"],
  success: ["The instructor can review class progress"],
};

// A named preset can describe more than one actor or record in its original prose.
const participants = {
  "Client portal": ["Consultants", "Client workspace members"],
  "Personal reading log": ["The reader"],
  "Sales CRM": ["Sales representatives"],
  "Booking calendar": ["Studio operators", "Customers booking appointments"],
  "Online store": ["Merchants", "Customers"],
  "Project board": ["Project leads", "Contributors"],
  "Member community": ["Community members", "Moderators"],
  "Inventory manager": ["Stockroom supervisors", "Workshop staff"],
  "Support desk": ["Requesters", "Support agents"],
};
const records = {
  "Client portal": ["Company memberships", "Work email", "Document references"],
  "Personal reading log": ["Book titles", "Reading dates"],
  "Sales CRM": [
    "Companies",
    "Leads",
    "Owners",
    "Pipeline stages",
    "Deal values",
  ],
  "Booking calendar": [
    "Resources",
    "Slot times and time zones",
    "Customer email",
    "Confirmation references",
  ],
  "Online store": [
    "Products and stock",
    "Order lines",
    "Delivery addresses",
    "Payment references",
  ],
  "Project board": ["Projects", "Tasks", "Assignees", "Status", "Due dates"],
  "Member community": [
    "Member profiles",
    "Threads and replies",
    "Moderation decisions",
  ],
  "Inventory manager": [
    "Parts",
    "Storage bins",
    "Stock movements",
    "Work-order references",
  ],
  "Support desk": [
    "Tickets and requester identities",
    "Assignments",
    "Replies",
    "Internal notes",
    "Status history",
  ],
};

const defaults = {
  lifecycle: multiple.lifecycle,
  recovery: multiple.recovery,
  languages: ["English"],
  device: multiple.device.slice(0, 2),
  budget: multiple.budget,
};

export function multiGuidance(key, preset) {
  const courses = preset?.title === "Learning platform";
  const template = preset?.answers[key];
  const named =
    key === "audience"
      ? participants[preset?.title]
      : key === "data"
        ? records[preset?.title]
        : undefined;
  const knownLanguages =
    key === "languages" &&
    template?.split(" and ").every((s) => multiple.languages.includes(s))
      ? template.split(" and ")
      : undefined;
  const baseline =
    (courses && courseDefaults[key]) ||
    named ||
    (preset?.title === "Excel invoice dashboard" && template && !["markets", "existing"].includes(key) ? template.split("\n") : null) ||
    knownLanguages ||
    defaults[key];
  const legacy = {};
  if (key === "languages") {
    legacy["English and Italian"] = ["English", "Italian"];
    legacy["English and Spanish"] = ["English", "Spanish"];
  }
  if (named && template) legacy[template] = named;
  if (courses && key === "audience")
    legacy["An instructor and learners enrolled in one course."] =
      courseDefaults.audience;
  // Geography, identity methods, data collection and installed tools need owner context.
  const recommended =
    baseline ||
    (template && !["markets", "existing"].includes(key)
      ? template.split("\n")
      : []);
  const choices = [
    ...new Set([
      ...recommended,
      ...(courseExtras[key] && courses ? courseExtras[key] : []),
      ...(key === "data" && !template
        ? [
            "Content entered by the user",
            "Record identifiers",
            "Account contact details",
          ]
        : []),
      ...(courses && ["audience", "success"].includes(key)
        ? []
        : multiple[key]),
    ]),
  ];
  return {
    mode: "multiple",
    legacy,
    choices,
    recommended,
    selectAll: [
      "audience",
      "success",
      "later",
      "lifecycle",
      "recovery",
      "device",
      "languages",
      "budget",
    ].includes(key),
    tip: {
      audience: "Include everyone who takes part in the first workflow.",
      data: "Choose only the records needed to deliver that workflow. Add the purpose in your own words.",
      markets:
        "Choose where you actually intend to launch. Each location can change your obligations.",
      languages: "Choose the interface languages you can support and test.",
      existing:
        "Choose each tool the team already runs and add any others below.",
      roles:
        "Select permitted responsibilities. Add who grants each role and how it is revoked.",
      signin:
        "Choose the sign-in methods you can support. Each additional method needs a recovery plan.",
      later: "Select the features you are deliberately postponing.",
      success:
        "Select every observable result the first workflow must deliver.",
      recovery:
        "A failed save and a lost database need different checks. You can plan for both.",
      lifecycle:
        "Choose the procedures your team needs, then add who handles requests and when.",
      device:
        "Choose the ways people must be able to complete your first workflow.",
      budget:
        "Choose the limits you will monitor. Add your actual budget and recovery targets below.",
    }[key],
    reason:
      courses && courseDefaults[key]
        ? "Suggested for a first release of a learning platform."
        : baseline
          ? "Suggested starting checks for this part of the plan."
          : recommended.length
            ? "Suggested by your selected app kit."
            : "",
  };
}

export function multiState(saved, detail, advice) {
  if (saved === undefined)
    return { picked: advice.recommended, custom: detail || "" };
  const lines = Object.hasOwn(advice.legacy, saved)
    ? advice.legacy[saved]
    : saved.split("\n");
  return {
    picked: advice.choices.filter((s) => lines.includes(s)),
    custom: [
      lines.filter((s) => !advice.choices.includes(s)).join("\n"),
      detail,
    ]
      .filter(Boolean)
      .join("\n"),
  };
}

// The ready-made course kit uses the same individual recommendations as a fresh interview.
export function courseStartingAnswers() {
  return Object.fromEntries(
    Object.entries({ ...defaults, ...courseDefaults }).map(([key, list]) => [
      key,
      list.join("\n"),
    ]),
  );
}
