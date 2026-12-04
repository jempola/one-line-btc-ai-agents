import { mkdirSync, writeFileSync } from "node:fs";

// One Line on Next Week: Bitcoin and AI Agents
// A single bold, punchy prediction: a specific price level plus a
// concrete, self-defeating AI-agent behaviour, with a deadpan twist.
const ENTRY =
  "Next week AI agents push Bitcoin past $100,000, then spend the rest of the week front-running each other so aggressively the blockchain files for a restraining order.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to /output/entry.txt`);
