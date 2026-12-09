import { mkdirSync, writeFileSync } from "node:fs";

// One fixed line, written byte-for-byte on every run: no input, no
// network, no randomness, no clock. Deterministic by construction.
const ENTRY =
  "Standup, twelve of us, the demo frozen on the big screen. \u201cWait \u2014 that one\u2019s not supposed to be live, I only pushed it to\u2014 oh no.\u201d";

// The gate allows 1-140 characters; fail loudly instead of writing an
// invalid entry if the text ever drifts out of range.
if ([...ENTRY].length < 1 || [...ENTRY].length > 140) {
  throw new Error(`entry is ${[...ENTRY].length} chars, outside the 1-140 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
