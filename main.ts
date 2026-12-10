import { mkdirSync, writeFileSync } from "node:fs";

const agentsVerdict =
  "By the end of 2027, AI agents will build better everyday apps than humans because they can test a thousand tiny frustrations before lunch while humans are still scheduling the meeting about them.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", agentsVerdict + "\n", "utf8");
console.log(agentsVerdict);
