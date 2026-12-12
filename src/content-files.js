export const templates = ["home", "worlds", "portal", "start", "guide", "connect", "accounts", "partners", "trust"];
export const articles = ["excel-dashboard-from-pc-to-team", "free-coding-stack-december-2026"];
export const labFiles = ["README.md", "lab.mjs", "lab.css", "run.mjs", "lab-copy.mjs", "lab-database.mjs"];
export const contentFiles = [
  ...templates.map((name) => "views/" + name + ".html"),
  ...articles.map((name) => "blog/" + name + ".html"),
  ...labFiles.map((name) => "learning-lab/" + name),
];
