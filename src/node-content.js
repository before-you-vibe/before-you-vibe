import { readFile } from "node:fs/promises";
import { contentFiles } from "./content-files.js";

export const content = Object.fromEntries(await Promise.all(
  contentFiles.map(async (name) => [name, await readFile(new URL(name, import.meta.url), "utf8")]),
));
