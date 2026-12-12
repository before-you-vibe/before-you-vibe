export const rooms = [
  [
    "Map room",
    "Mira",
    "Cartographer",
    "Pick the first thing someone should be able to do. A small, visible win is easier to build and test.",
    "For a booking app, try “Reserve a free slot.” You can leave reminders and recurring appointments for later.",
  ],
  [
    "Gatehouse",
    "Ivo",
    "Keeper of keys",
    "Imagine two customers at this door. Which rooms can each one enter?",
    "If Alex serves two companies, removing one membership should leave the other one working.",
  ],
  [
    "Archive",
    "Noor",
    "Archivist",
    "Choose the records worth keeping, then decide what happens if a save fails.",
    "For a repeated booking request, a useful check is that the customer ends up with exactly one reservation.",
  ],
  [
    "Radio room",
    "Fen",
    "Radio operator",
    "Who will receive your signal? Choose the audience, language and conditions for launch.",
    "Try your main task at phone width with a keyboard. Switch the language and reopen the same record.",
  ],
  [
    "Workshop",
    "Sol",
    "Mechanic",
    "Tell me which tools you already have. A working stack is a good starting point.",
    "List the tools and versions you can actually maintain. Confirm compatibility with a small rehearsal before changing a database or identity provider.",
  ],
  [
    "Packing bay",
    "Alba",
    "Quartermaster",
    "Check the decisions and open a file below. Your kit travels as ordinary files your agent can read.",
    "Unzip the kit, open START_HERE.md and give your agent one workflow to build and prove.",
  ],
];
export const suggestions = {
  idea: [
    "A private client portal",
    "A booking calendar",
    "A project board",
    "An online store",
  ],
  audience: [
    "One person tracking their own work",
    "A small internal team",
    "Customers and support staff",
  ],
  workflow: [
    "Save a new record",
    "Reserve an available time slot",
    "Open a shared document",
  ],
  success: [
    "The saved record appears after reload",
    "A confirmation shows the reserved time",
    "Only the intended recipient can open the file",
  ],
  later: [
    "Payments and subscriptions",
    "Notifications and reminders",
    "Reports and analytics",
  ],
  roles: [
    "Only the workspace owner may invite or remove members",
    "Owners invite people; editors change records; viewers can read",
  ],
  signin: [
    "Verified email and password with email recovery",
    "Email sign-in link",
    "Public browsing with staff-only sign-in",
  ],
  exception: [
    "Two people request the same slot",
    "The device goes offline during a save",
    "A member leaves a workspace",
  ],
  expectedRecovery: [
    "Keep the entry and allow one safe retry",
    "Confirm only the first reservation",
    "Remove access only to the affected workspace",
  ],
  data: [
    "Account email and private entries",
    "Company memberships and document references",
    "Availability, bookings and customer email",
  ],
  lifecycle: [
    "Owners can export and delete their own records",
    "Workspace owners request an export or deletion for their team",
  ],
  recovery: [
    "Keep the last saved value and allow retry",
    "Restore the latest daily backup in staging",
  ],
  markets: ["United States", "European Union", "Internal use in one country"],
  languages: ["English", "English and Italian", "English and Spanish"],
  device: [
    "Complete the first workflow by keyboard on a phone-sized screen",
    "Find and reopen a saved record using only the keyboard",
  ],
  budget: [
    "Zero monthly spend for the prototype",
    "Set a spending limit and a daily backup target",
  ],
  existing: [
    "Next.js with PostgreSQL",
    "Django with PostgreSQL",
    "Node.js with an existing database",
  ],
};
