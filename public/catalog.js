import {
  canUseDeviceStore, nativePlan, nativeStore, nativeRuntime,
  deviceStore,
  sharedStore,
  isDevicePlan,
} from "./decisions.js";
import { browserOnly, agentChoices, editorChoices } from "./build-profile.js";
import { dashboardModes, isDashboard } from "./dashboard.js";
export const VERSION = "1.2.0";
export const stages = [
  "The idea",
  "People & access",
  "Data & recovery",
  "Life in the wild",
  "Technical fit",
];
const field = (key, title, hint, options, when) => ({
  key,
  title,
  hint,
  options,
  when,
});
const shared = (a) =>
  ["One shared group", "Several client workspaces"].includes(a.access);
export const questions = [
  [
    field(
      "idea",
      "What do you want to make?",
      "Describe it in one sentence, or paste your existing brief. Use fictional details.",
    ),
    field(
      "dashboardMode",
      "Who needs this invoice dashboard?",
      "Choose a version. BYV updates untouched suggestions when the audience changes.",
      dashboardModes,
      isDashboard,
    ),
    field(
      "audience",
      "Who takes part in the first workflow?",
      "Include the people who perform or support the task.",
    ),
    field(
      "agentPlan",
      "Which coding assistant do you already have?",
      "Reuse access you already have. You can start without buying another plan.",
      agentChoices,
    ),
    field(
      "editor",
      "Where would you like to work?",
      "Choose where you want to open your folder and review a change.",
      editorChoices,
    ),
    field(
      "workflow",
      "What should that person accomplish on their first visit?",
      "Describe an action you could watch them complete.",
    ),
    field(
      "success",
      "What outcomes will show that it works?",
      "For example, a saved entry still appears when they return tomorrow.",
    ),
    field(
      "later",
      "What can wait until later?",
      "Name a feature you could leave out of the first release.",
    ),
  ],
  [
    field(
      "access",
      "What is the primary access boundary?",
      "Choose how private records are separated. Describe any public pages or guest access in the detail box.",
      [
        "Just the owner",
        "One shared group",
        "Several client workspaces",
        "Public readers",
      ],
    ),
    field(
      "membership",
      "Can a person belong to more than one workspace?",
      "Think of a consultant serving two clients.",
      ["Yes", "No"],
      (a) => a.access === "Several client workspaces",
    ),
    field(
      "remove",
      "When should a removed member lose access?",
      "Consider a person who already has the app open.",
      ["On the next request", "At the end of the current session"],
      shared,
    ),
    field(
      "roles",
      "Which responsibilities does each role have?",
      "For example, only an owner can add or remove members.",
      null,
      shared,
    ),
    field(
      "store",
      "Does your app keep records between visits?",
      "For example, a reading log keeps a list of books.",
      ["Yes", "No"],
    ),
    field(
      "runtime",
      "Where will the app process the input?",
      "A private file can stay in this browser for this session.",
      ["In this browser only", "On a server", nativeRuntime],
      (a) => a.store === "No" && a.access === "Just the owner",
    ),
    field(
      "signin",
      "How will people identify themselves?",
      "Describe sign-in and recovery. A public reader might need neither.",
      null,
      (a) => !isDevicePlan(a) && !browserOnly(a) && !nativePlan(a),
    ),
  ],
  [
    field(
      "exception",
      "What could interrupt the first workflow?",
      "Choose the first failure case to rehearse. Add other cases in the detail box.",
    ),
    field(
      "expectedRecovery",
      "What outcome should resolve that particular case?",
      "Describe the outcome the owner can verify.",
    ),
    field(
      "data",
      "Which records and personal details are necessary?",
      "List the minimum data and its purpose. Use made-up field examples.",
      null,
      (a) => a.store === "Yes",
    ),
    field(
      "lifecycle",
      "Who may export or delete the data, and when?",
      "Include retention and any services that receive a copy.",
      null,
      (a) => a.store === "Yes",
    ),
    field(
      "recovery",
      "What should happen if a save fails or records are lost?",
      "Think about what the user sees and what an owner can restore.",
      null,
      (a) => a.store === "Yes",
    ),
    field(
      "files",
      "Will people store private files?",
      "For example, a signed agreement visible only to its client.",
      ["Yes", "No"],
      (a) => a.store === "Yes",
    ),
  ],
  [
    field(
      "distribution",
      "How will the first release be used?",
      "Start with the smallest audience that needs it.",
      ["Hobby project", "Internal tool", "Public free service", "Paid service"],
    ),
    field(
      "markets",
      "Where will you offer the product?",
      "Consider where users and service providers are located.",
    ),
    field(
      "languages",
      "Which interface languages must work?",
      "Use ordinary names, for example English and Italian.",
    ),
    field(
      "device",
      "Which task needs to work by keyboard and on a phone?",
      "Name a real task and what successful completion looks like.",
    ),
    field(
      "budget",
      "What limits apply to hosting and recovery?",
      "For example, a zero-spend limit and a daily backup.",
    ),
  ],
  [
    field(
      "stack",
      "Is there already a stack to keep?",
      "Keep an existing project on the tools its owner can maintain.",
      ["Starting fresh", "Keep an existing stack"],
    ),
    field(
      "existing",
      "Which tools must stay?",
      "Name the existing framework, database or hosting constraints.",
      null,
      (a) => a.stack === "Keep an existing stack",
    ),
    field(
      "relational",
      "Do records need relationships or shared queries?",
      "For example, orders belong to customers. A static guide can skip this.",
      ["Yes", "No"],
      (a) => a.store === "Yes",
    ),
    field(
      "storage",
      "Where should the personal records live?",
      "Choose browser storage, a local app or a service for sync. Keep existing tools unless a change is agreed.",
      [deviceStore, nativeStore, sharedStore],
      canUseDeviceStore,
    ),
  ],
];
export const active = (a, i) =>
  questions[i].filter((q) => !q.when || q.when(a));
export const visible = (a) => stages.flatMap((_, i) => active(a, i));
export const samples = {
  portal: {
    editor: editorChoices[0],
    agentPlan: agentChoices[0],
    exception: "A company removes a consultant with an open document.",
    expectedRecovery:
      "Deny the next request for that company and preserve other active memberships.",
    idea: "A document portal for independent consultants.",
    audience: "Consultants serving several companies.",
    workflow: "Open a document belonging to the selected company.",
    success:
      "The correct company document opens and its title matches the selected record.",
    later: "Invoicing.",
    access: "Several client workspaces",
    membership: "Yes",
    remove: "On the next request",
    roles: "Only company owners can invite or remove members.",
    signin: "Email sign-in with account recovery through a verified address.",
    store: "Yes",
    data: "Company memberships, work email and document references to deliver client files.",
    lifecycle:
      "Company owners can request a company export or deletion. Review retention before inviting clients.",
    recovery:
      "Explain a failed upload and keep the previous file. Restore from a daily backup.",
    files: "Yes",
    distribution: "Internal tool",
    markets: "Italy",
    languages: "English and Italian",
    device: "Open a company document using a phone or keyboard.",
    budget: "Use an approved internal hosting budget and keep daily backups.",
    stack: "Starting fresh",
    relational: "Yes",
  },
  tracker: {
    editor: editorChoices[0],
    agentPlan: agentChoices[0],
    exception: "The reader submits the same entry twice.",
    expectedRecovery: "Store one entry and show the saved title.",
    idea: "A private reading log.",
    audience: "One reader tracking books at home.",
    workflow: "Add a book with a title and reading date.",
    success: "The saved title and date appear after reopening the log.",
    later: "Recommendations and social sharing.",
    access: "Just the owner",
    signin: "Let the owner sign in and recover access using a verified email.",
    store: "Yes",
    data: "Book titles and reading dates to show reading history.",
    lifecycle:
      "Only the reader can export and delete their entries. Keep entries until deleted.",
    recovery:
      "Keep the typed title when a save fails and offer retry. Restore the latest available backup.",
    files: "No",
    distribution: "Hobby project",
    markets: "Personal use in Italy",
    languages: "English",
    device: "Add a book using only the keyboard on a narrow screen.",
    budget: "Zero monthly spend. Review limits before adding another reader.",
    stack: "Starting fresh",
    relational: "Yes",
  },
};
