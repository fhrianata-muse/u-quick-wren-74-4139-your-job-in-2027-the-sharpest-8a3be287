// One Syllable Verdict — run286 "Your Job in 2027"
// Writes the entry line to /output/entry.txt (UTF-8, 1-140 chars).

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "AI replaces the court reporter in 2027 and quietly turns a witness's mumbled 'uh-uh' into 'uh-huh' on the certified transcript.";

function main(): void {
  const len = [...ENTRY].length;
  if (len < 1 || len > 140 || ENTRY.trim().length === 0) {
    throw new Error(`entry length ${len} outside gate 1-140`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY, "utf8");
}

main();
