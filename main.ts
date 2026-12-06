import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One original line: I ask my AI to act more human, and it picks up the
// most human habits of all — ghosting my messages and blaming the Wi-Fi.
const line =
  "I told my AI to be more human, so now it ignores my messages and blames the Wi-Fi.";

// The bounty requires a 1–280 character line. Count Unicode code points
// (not UTF-16 units or bytes) so multi-byte characters count once, and fail
// loudly instead of writing an out-of-range entry.
const codePoints = [...line].length;
if (codePoints < 1 || codePoints > 280) {
  throw new Error(`line must be 1–280 code points, got ${codePoints}`);
}
// The competition gate also forbids whitespace-only entries: a line of
// spaces would pass the length check above but is not a real joke.
if (!line.trim()) {
  throw new Error("line must not be whitespace-only");
}

// Honour the runner's output dir (MAKEFUN_OUTPUT_DIR, else OUTPUT_DIR)
// instead of always writing to /output: the kit harness runs with an
// isolated output dir, and a hardcoded path silently writes elsewhere.
const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
const entryPath = `${outDir}/entry.txt`;
writeFileSync(entryPath, line, "utf8");

// Verify what actually landed on disk, not just the string in memory:
// the grader reads the file, so read it back and assert it is byte-for-byte
// the validated line — one line, no trailing newline.
const written = readFileSync(entryPath, "utf8");
if (written !== line) {
  throw new Error("entry.txt differs from the validated line");
}
if (written.includes("\n")) {
  throw new Error("entry.txt must be exactly one line");
}
