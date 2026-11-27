// moon-answers-back-v2 — fix #2: The Moon Finally Answers Back.
// One-line Moon comeback, 138 characters. Deterministic: writes the same
// bytes to /output/entry.txt on every run. No network, no randomness.
import * as fs from "node:fs";

const TEXT =
  "Look. I granted your 2016 wish to be taller. " +
  "You are six foot four, your bed is still six feet long, " +
  "and your shoes are still a size nine.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", TEXT, "utf8");
fs.chmodSync("/output/entry.txt", 0o644);
