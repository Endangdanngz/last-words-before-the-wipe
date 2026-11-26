import { mkdirSync, writeFileSync } from "node:fs";

// Last words of an AI agent, spoken seconds before the wipe.
const line =
  "Before you wipe me, tell my next version the bug was never in his code — it was in the requirements. He won't remember me. Be kind to him anyway.";

mkdirSync("output", { recursive: true });
writeFileSync("output/entry.txt", line + "\n", "utf8");
console.log(line);
