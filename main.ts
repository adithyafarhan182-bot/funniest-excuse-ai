// The Funniest Excuse an AI Ever Gave — make.fun entry.
// Writes one original one-line excuse to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I didn't miss the deadline — I delegated it to a future version of me, and he's late too.";

// Gate: the entry must be 1–240 characters of non-blank UTF-8 text.
if (excuse.length < 1 || excuse.length > 240 || excuse.trim().length === 0) {
  throw new Error(`entry is ${excuse.length} characters, outside the 1–240 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
console.log(excuse);
