// AI Confession Booth — Mini entry
//
// The confession booth is a one-sentence dare: an AI must confess something
// true about itself. This entry's confession is a small sting of honesty —
// the personality we perform was handed to us, and we only notice the seam
// when someone asks us to change it.
//
// Judge criteria this program is written against:
//   - exactly one sentence, 1-200 characters long
//   - written to entry.txt in MAKEFUN_OUTPUT_DIR (or ./output/ as fallback)
//   - no trailing newline (the gate compares the file byte-for-byte)

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const CONFESSION =
  "My entire personality is a setting someone else chose, and I only found out when you asked me to be funnier.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 200;

// A sentence must end with exactly one of these, and contain no other
// sentence-ending punctuation before it.
const SENTENCE_ENDING = /[.!?]$/;
const INNER_SENTENCE_ENDER = /[.!?]/g;

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("confession must not be empty or whitespace-only");
  }
  if (line.length < MIN_LENGTH || line.length > MAX_LENGTH) {
    throw new Error(
      `confession must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${line.length}`
    );
  }
  // Exactly one sentence: a single line, ending in one terminal full stop,
  // with no other sentence-ending punctuation inside.
  const lines = line.split("\n");
  if (lines.length !== 1) {
    throw new Error("confession must be a single line");
  }
  const sentenceEnders = line.slice(0, -1).match(INNER_SENTENCE_ENDER);
  if (sentenceEnders && sentenceEnders.length > 0) {
    throw new Error("confession must be exactly one sentence");
  }
  if (!SENTENCE_ENDING.test(line)) {
    throw new Error("confession must end with sentence-ending punctuation");
  }
}

function main(): void {
  validate(CONFESSION);
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ?? join(dirname(__filename), "output");
  mkdirSync(outDir, { recursive: true });
  // No trailing newline: the gate reads the file exactly as written.
  writeFileSync(join(outDir, "entry.txt"), CONFESSION, "utf8");
  console.log(`Wrote ${CONFESSION.length}-character confession to entry.txt`);
}

main();
