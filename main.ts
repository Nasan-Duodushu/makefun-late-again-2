// Late Again: The One-Line Excuse-Off — one excuse for arriving late.
// Writes the line to /output/entry.txt (gate: 1-140 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const entry = "My alarm went off, I thanked it, and we agreed to try again tomorrow.";
const outFile = "/output/entry.txt";
const maxChars = 140;

const countChars = (s: string): number => [...s].length;

const total = countChars(entry);
const singleLine = !entry.includes("\n");
if (total < 1 || total > maxChars) {
  throw new Error(`late excuse is ${total} chars, must be 1-${maxChars}`);
}
if (!singleLine || entry.trim() !== entry) {
  throw new Error("entry must be exactly one clean line");
}

mkdirSync("/output", { recursive: true });
writeFileSync(outFile, entry, { encoding: "utf8" });
console.log(`wrote ${total} chars to ${outFile}`);
