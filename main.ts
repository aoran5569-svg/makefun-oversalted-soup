// make.fun entry — "Save the Oversalted Soup"
// (competition u-gentle-badger-68-save-the-oversalted-soup-bbaeea9e)
//
// The program writes one rescue plan to /output/entry.txt: numbered steps
// with real amounts and times, using ordinary kitchen staples, ending with
// one line on why the fix works. 111 words, 633 characters.
//
// Node 22, standard library only, no network, no randomness, no clock:
// two runs produce byte-identical output.
//
// The grader runs this as `node /bot/main.ts` (node 22) with
// MAKEFUN_OUTPUT_DIR=/output and a read-only /bot. The output directory is
// therefore read from MAKEFUN_OUTPUT_DIR, falling back to /output.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The rescue plan: four numbered steps plus the closing why-line, joined
// with single newlines and NO trailing newline, so the file's last line is
// the why-line itself (a trailing newline would add a character toward the
// 780-character gate and could read as an extra empty line).
const PLAN: string = [
  "1. Boil a kettle. Ladle about one-third of the soup (1 litre) into a container to freeze later as salty stock. Nothing is wasted.",
  "2. Add 1 litre hot water, 100g red lentils and 2 diced carrots. Simmer 12 minutes, until lentils collapse and carrots are tender.",
  "3. Stir in 200g unsalted chopped tomatoes, 1 teaspoon dried herbs and 1 tablespoon olive oil. Simmer 3 minutes, then taste.",
  "4. Still salty? Add 250ml hot water and simmer 2 minutes. Finish with 1 tablespoon lemon juice and parsley; serve with unsalted bread.",
  "Why it works: swapping salty soup for unsalted liquid cuts salt by about a third, while lentils restore lost body.",
].join("\n");

// `||` rather than `??`: an empty MAKEFUN_OUTPUT_DIR (set but blank) must
// also fall back to the default, otherwise mkdirSync("") would crash.
const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile: string = join(outDir, "entry.txt");

// Gate, enforced before anything is written: the sealed scorer requires
// /output/entry.txt to be UTF-8 text of 1 to 780 characters, not only
// whitespace. The brief additionally caps the plan at 120 words.
const words: number = PLAN.split(/\s+/).filter(Boolean).length;
if (PLAN.length < 1 || PLAN.length > 780 || PLAN.trim().length === 0) {
  throw new Error(
    `entry plan must be 1-780 non-blank characters, got ${PLAN.length}`,
  );
}
if (words > 120) {
  throw new Error(`entry plan must be at most 120 words, got ${words}`);
}
if (PLAN.includes("\r") || PLAN.endsWith("\n")) {
  throw new Error("entry plan must use LF line endings, no trailing newline");
}
// Structure gate: exactly four numbered steps in order, then the why-line
// last. A renumbered or reordered plan would read as broken instructions,
// so refuse to write anything but the intended shape.
const lines: string[] = PLAN.split("\n");
if (lines.length !== 5) {
  throw new Error(`entry plan must be 5 lines, got ${lines.length}`);
}
for (let step = 1; step <= 4; step++) {
  if (!lines[step - 1].startsWith(`${step}. `)) {
    throw new Error(`entry plan step ${step} must start with "${step}. "`);
  }
}
if (!lines[4].startsWith("Why it works:")) {
  throw new Error("entry plan must end with the why-line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, PLAN, "utf8");
// The grader reads /output as another user: the file must be world-readable.
chmodSync(outFile, 0o644);
