import { mkdir, writeFile } from "node:fs/promises";
import { content } from "../src/node-content.js";

const output = new URL("../.worker-build/", import.meta.url);
await mkdir(output, { recursive: true });
await writeFile(new URL("content.js", output), "export const content = " + JSON.stringify(content) + ";\n");
