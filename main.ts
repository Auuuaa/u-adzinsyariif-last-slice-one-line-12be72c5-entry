// Last Slice, One Line — entry for u-adzinsyariif-last-slice-one-line-12be72c5
// Writes the single line to /output/entry.txt and prints it to stdout.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The fridge light came on at 2 a.m., took one look at me, and went back out — even the appliance has standards.";

// The gate requires 1–140 characters; this line is 109 characters.
if (LINE.length > 140) throw new Error(`line is ${LINE.length} chars, over the 140 cap`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(LINE);
