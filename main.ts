// The Alarm Clock's Funniest Excuse — make.fun entry
// main.ts (Node 22, no dependencies) writes the one-line excuse to
// /output/entry.txt after a self-check gate mirroring the sealed gate
// in RULES.txt: UTF-8 text, 1-100 characters, not only whitespace,
// single line — then verifies the file on disk by reading it back.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "I rang. You snoozed me nine times, so I took the hint and went back to sleep too.";

function main(): void {
  if (ENTRY.length < 1 || ENTRY.length > 100) {
    throw new Error(`entry is ${ENTRY.length} characters, must be 1-100`);
  }
  if (!ENTRY.trim()) {
    throw new Error("entry is only whitespace");
  }
  if (ENTRY.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  // Reject control characters (other than none allowed here) so the
  // file stays plain printable UTF-8 text the judge reads as one line.
  if (/[\u0000-\u001f\u007f]/.test(ENTRY)) {
    throw new Error("entry contains control characters");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY, "utf8");
  const back = readFileSync("/output/entry.txt", "utf8");
  if (back !== ENTRY) {
    throw new Error("verification failed: file content differs from entry");
  }
  console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
}

main();
