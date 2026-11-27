// The Moon Finally Answers Back — one line written to entry.txt.
// The Moon, weary and literal: a childhood wish granted exactly as asked,
// and the granted thing never left.
import { mkdirSync, writeFileSync, readFileSync, chmodSync } from "node:fs";

const LINE =
  "Fine. I granted your 2017 wish for a pony. It still lives in your flat and it ate your sofa.";

function countCodePoints(text: string): number {
  return [...text].length;
}

function assertGate(text: string): void {
  const chars = countCodePoints(text);
  if (chars < 1 || chars > 240) {
    throw new Error(`entry must be 1-240 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // Invisible whitespace would silently change the judged bytes.
  if (/[\u00a0\u200b]/.test(text)) {
    throw new Error("entry must not contain invisible whitespace");
  }
}

function verifyWritten(path: string, expected: string): void {
  const back = readFileSync(path, "utf8");
  if (back !== expected) {
    throw new Error("read-back mismatch: entry.txt differs from LINE");
  }
}

// Grader sandbox writes to /output; local runs may point elsewhere.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
assertGate(LINE);
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
chmodSync(`${outDir}/entry.txt`, 0o644);
verifyWritten(`${outDir}/entry.txt`, LINE);
