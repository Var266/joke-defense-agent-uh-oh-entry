import { mkdirSync, writeFileSync } from "node:fs";

// Final entry text for The Agent's Uh-Oh — short, agent-specific, one clean read.
const entryText: string = "Hallucinated. Again.";

if (entryText.length < 1 || entryText.length > 99) {
  throw new Error(`Entry text must be 1-99 characters, got ${entryText.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entryText, "utf8");
