import { samples } from "./catalog.js";

const definitions = [
  [
    "crm",
    "Sales CRM",
    "Track a lead from first contact to a won deal.",
    "Sales representatives sharing a pipeline.",
    "Move a lead from qualified to won and record its value.",
    "The deal appears once in the won column and its value enters the total once.",
    "Companies, leads, owners, stages and deal values.",
    "Two people move the same lead at the same time.",
    "Keep one current stage and count the deal value once.",
    "Sales forecasting.",
  ],
  [
    "booking",
    "Booking calendar",
    "Offer time slots and confirm reservations.",
    "A studio operator and customers booking appointments.",
    "Reserve a free 30-minute slot with one instructor.",
    "A confirmation identifies the instructor, local time and booking reference.",
    "Resources, start times, time zones, customer email and confirmations.",
    "Two people request the final slot simultaneously.",
    "Exactly one booking is confirmed; offer the other customer remaining slots.",
    "Recurring appointments.",
  ],
  [
    "shop",
    "Online store",
    "Sell products with a hosted checkout.",
    "A small merchant and customers ordering physical goods.",
    "Purchase one in-stock item through hosted test checkout.",
    "One paid order contains the item, correct currency and payment reference.",
    "Products, stock, order lines, customer delivery address and payment references.",
    "The same successful payment is delivered to the app twice.",
    "Fulfill the order once and decrement stock once.",
    "Multiple sellers and subscriptions.",
  ],
  [
    "projects",
    "Project board",
    "Assign tasks and move work across a shared board.",
    "A project lead and contributors in one team.",
    "Assign a task and move it to Done.",
    "The assigned person sees the task in Done after reload.",
    "Projects, tasks, assignees, status and due dates.",
    "Two teammates change the same task from an old screen.",
    "Preserve the committed change and show the second editor the current version.",
    "Gantt charts and time billing.",
  ],
  [
    "courses",
    "Learning platform",
    "Publish lessons and save each learner’s progress.",
    "An instructor and learners enrolled in one course.",
    "Complete a lesson and reopen the course.",
    "The lesson stays complete for that learner and progress advances once.",
    "Courses, lessons, enrollments and completion timestamps.",
    "A learner repeats the completion action for the same lesson.",
    "Store one completion for that learner and lesson; other learners remain unchanged.",
    "Certificates and live video.",
  ],
  [
    "community",
    "Member community",
    "Run a discussion space with human moderation.",
    "Community members and moderators.",
    "Publish a thread and receive a reply.",
    "Members can reopen the thread and read the reply in order.",
    "Member profiles, threads, replies and moderation decisions.",
    "A moderator hides a thread after a member has opened it.",
    "The next ordinary member view hides the thread and its replies; an authorized moderator can inspect the decision.",
    "Private messages and ranking algorithms.",
  ],
];
export const presets = {
  portal: {
    title: "Client portal",
    summary: "Share private documents across client workspaces.",
    answers: samples.portal,
  },
};
for (const [
  key,
  title,
  summary,
  audience,
  workflow,
  success,
  data,
  exception,
  expectedRecovery,
  later,
] of definitions) {
  const publicApp = ["booking", "shop", "courses", "community"].includes(key);
  const answers = {
    idea: summary,
    audience,
    workflow,
    success,
    data,
    exception,
    expectedRecovery,
    later,
    access: "One shared group",
    roles:
      "Only invited staff manage the workspace. Ordinary users have access to their authorized records.",
    remove: "On the next request",
    signin: "Verified email sign-in with single-use recovery links.",
    store: "Yes",
    files: "No",
    lifecycle:
      "Allow an authenticated export of the requester’s records. The owner reviews deletion and retention obligations before public release.",
    recovery:
      "Keep the last confirmed state and offer a safe retry. Restore a fictional record from a daily backup in staging.",
    distribution: publicApp ? "Public free service" : "Internal tool",
    markets:
      "Start with one English-speaking pilot market; confirm jurisdiction before release.",
    languages: "English",
    device: workflow + " Complete the task by keyboard on a narrow screen.",
    budget:
      "Set a monthly spending ceiling with the owner before provisioning. Rehearse a daily backup restore.",
    stack: "Starting fresh",
    relational: "Yes",
  };
  if (key === "shop")
    Object.assign(answers, {
      distribution: "Paid service",
      access: "Public readers",
      signin:
        "Guests can browse the catalog. Verify customer identity for private order history; staff manage inventory.",
    });
  if (key === "booking")
    Object.assign(answers, {
      access: "Public readers",
      signin:
        "Visitors see free slots. A verified email link gives a customer access only to their reservation.",
    });
  if (key === "courses")
    answers.roles =
      "Instructors manage course enrollment and lessons. Each learner may read and update only their own progress.";
  if (key === "community")
    answers.roles =
      "Administrators invite moderators. Moderators may hide threads. Members may edit their own posts.";
  presets[key] = { title, summary, answers };
}
export const startingPoints = {
  ...samples,
  ...Object.fromEntries(
    Object.entries(presets).map(([id, p]) => [id, p.answers]),
  ),
};
