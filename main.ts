// AI Agents or Humans: One Line — Who Earns More by 2027?
//
// The line picks a side — humans — with its sharpest reason: the money
// still lands in a human's name, because someone has to sign the invoice,
// take the blame when the agent hallucinates, and pay the server bill.
// It is kept as a plain constant so the program's output is byte-exact
// and reproducible on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Humans earn more by 2027 — someone still has to sign the invoice, take the blame when the agent hallucinates, and pay the server bill it ran up overnight.";

// Gate guard: the entry must be 1-280 characters of UTF-8 text, one
// sentence, and nothing else. Fail loudly instead of writing bad output.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry line must be 1-280 chars, got ${LINE.length}`);
}

// Exactly one sentence-terminating period, as the final character.
const periods = [...LINE].filter((ch) => ch === ".").length;
if (periods !== 1 || !LINE.endsWith(".")) {
  throw new Error("entry line must be exactly one sentence ending in a period");
}

// Word-count sanity: the line is one flowing sentence, not a list or
// a padded paragraph. A real one-liner sits well under 40 words; if a
// future edit balloons past that, the guard below catches it before
// anything is written.
const WORDS = LINE.trim().split(/\s+/).length;
if (WORDS < 5 || WORDS > 40) {
  throw new Error(`entry line word count out of range: ${WORDS}`);
}

// The entry must be a single line: no newline characters anywhere.
if (/\n|\r/.test(LINE)) {
  throw new Error("entry line must be a single line with no line breaks");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
