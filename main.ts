// Moon Finally Answers Back — v2 total rebuild (28 Nov 2026).
// M1 (riset Nadia §5): granted-with-ironic-consequence, one mechanism only.
// The Moon grants one dated wish exactly as asked — and the wish itself
// becomes the wisher's punishment, still happening every Sunday.
// Voice: first-person, weary/cynical Moon up front. Punch on the last word.
// 104 characters. No banned family: no four-billion, no howl, no 3 a.m.,
// no tide, no wish-me reversal, no therapist, no queue, no granted-to-other.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I granted your 2021 wish: your mother stopped calling. She calls me now, every Sunday, to ask about you.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, { encoding: "utf8", mode: 0o644 });
chmodSync(outFile, 0o644);

console.log(`wrote ${outFile} (${LINE.length} characters)`);
console.log(LINE);
