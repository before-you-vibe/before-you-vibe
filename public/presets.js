import { deviceStore } from "./decisions.js";
import { courseStartingAnswers } from "./multiple.js";
import { samples } from "./catalog.js";

import { dashboardBase, dashboardTitle } from "./dashboard.js";
import { agentChoices, editorChoices } from "./build-profile.js";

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
  [
    "inventory",
    "Inventory manager",
    "Track stock received and issued at a shared workshop.",
    "A stockroom supervisor and workshop staff.",
    "Issue two units of a part against a work order.",
    "The balance drops by two and the ledger links one issue to the work order.",
    "Parts, storage bins, stock movements and work-order references.",
    "Two staff members try to issue the last unit.",
    "Record only one issue, keep the balance at zero and show the remaining staff member the current stock.",
    "Supplier purchasing and demand forecasting.",
  ],
  [
    "helpdesk",
    "Support desk",
    "Receive support requests and follow each ticket through resolution.",
    "Customers submitting requests and the support agents assigned to help them.",
    "Submit a support ticket, assign an agent and publish a reply.",
    "The requester sees the reply on their ticket and the agent sees its updated status.",
    "Ticket IDs, requester identities, assignments, replies, internal notes and status history.",
    "A requester reopens a ticket after an agent marked it resolved.",
    "Preserve the conversation, return the ticket to the queue once and keep internal notes visible only to staff.",
    "Service-level automation and inbound email parsing.",
  ],
];
export const presets = {
  dashboard: { title: dashboardTitle, summary: dashboardBase.idea, answers: { ...dashboardBase, agentPlan: agentChoices[0], editor: editorChoices[0] } },
  portal: {
    title: "Client portal",
    summary: "Share private documents across client workspaces.",
    answers: samples.portal,
  },
  tracker: {
    title: "Personal reading log",
    summary: "Record books and dates in a private reading history.",
    answers: {
      ...samples.tracker,
      relational: "No",
      storage: deviceStore,
      lifecycle:
        "Export a versioned reading log. Delete records from this browser when requested.",
      recovery:
        "Export to a private file and restore into a fresh browser profile. Reimporting keeps one copy per stable book ID.",
      budget:
        "Zero hosting spend for personal records. Keep a backup after each reading session.",
    },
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
    editor: editorChoices[0], agentPlan: agentChoices[0],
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
  if (key === "courses") Object.assign(answers, courseStartingAnswers());
  if (key === "community")
    answers.roles =
      "Administrators invite moderators. Moderators may hide threads. Members may edit their own posts.";
  if (key === "inventory")
    answers.roles =
      "Supervisors can adjust stock. Staff can issue available items and read the movement ledger.";
  if (key === "helpdesk")
    Object.assign(answers, {
      distribution: "Public free service",
      roles:
        "Verified requesters can access their own tickets and public replies. Support agents can also see internal notes and reassign tickets.",
    });
  presets[key] = { title, summary, answers };
}
// Familiar products illustrate each workflow while the kit stays vendor-independent.
export const appExamples = {
  dashboard: "Like an Excel PivotTable or a Power BI report, this dashboard filters invoices by month and shows the total behind each number.",
  portal: "In a client portal like SuiteDash or Moxo, a customer signs in to see the files and messages their service provider has shared with them.",
  tracker: "Readers use Goodreads and The StoryGraph to keep a list of books, mark what they have finished and look back at their reading history.",
  crm: "A sales team uses Salesforce or HubSpot to remember who it spoke to, when to follow up and which deals it has won.",
  booking: "With Calendly or Acuity Scheduling, a customer picks a free time and receives a booking confirmation.",
  shop: "In a store built with Shopify or BigCommerce, a shopper chooses a product, pays at checkout and receives an order confirmation.",
  projects: "On a Trello or Asana board, teammates assign a task and move it from To do to Done so everyone can see its progress.",
  courses: "In a school built with Teachable or Thinkific, a learner opens a course, finishes a lesson and comes back where they left off.",
  community: "On Circle or Mighty Networks, members start discussions, reply to one another and ask moderators for help.",
  inventory: "A stockroom uses Sortly or Zoho Inventory to record deliveries, count items on hand and see when supplies are running low.",
  helpdesk: "With Zendesk or Freshdesk, a customer’s question becomes a ticket that a support agent can claim, answer and close.",
};
export const startingPoints = {
  ...samples,
  ...Object.fromEntries(
    Object.entries(presets).map(([id, p]) => [id, p.answers]),
  ),
};
