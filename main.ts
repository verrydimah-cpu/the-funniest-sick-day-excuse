// SPDX-License-Identifier: MIT
// The Funniest Sick-Day Excuse — make.fun entry.
// Builds one sick-day excuse from named fragments and writes it to
// entry.txt in the output directory; the grader reads that file, so
// the wording, punctuation, and encoding must stay exactly as composed.
// Output dir: MAKEFUN_OUTPUT_DIR when set, otherwise /output. The dir
// is created if missing; only its contents are cleared, never the dir
// itself. entry.txt is written as UTF-8 with no trailing newline.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Configuration for the entry file and its destination.
const ENTRY_FILENAME = "entry.txt";
const DEFAULT_OUTPUT_DIR = "/output";
const OUTPUT_DIR_ENV_VAR = "MAKEFUN_OUTPUT_DIR";

// Excuse fragments — each joke beat is a named piece: the opening
// absence notice, the sneeze injury, the flat-all-day consequence,
// and the closing workers' comp punchline.
const FRAGMENT_OPENING = "Can't come in today";
const FRAGMENT_DASH_SEPARATOR = " — ";
const FRAGMENT_INJURY = "I threw my back out sneezing";
const FRAGMENT_TRANSITION = ", so ";
const FRAGMENT_CONSEQUENCE = "I'll be lying flat all day";
const FRAGMENT_CONTINUATION = ", ";
const FRAGMENT_PUNCHLINE = "negotiating with a spine that's filed for workers' comp";
const FRAGMENT_ENDING = ".";

// Join the fragments in order; spacing and punctuation live inside
// the fragments themselves, so the composed result stays byte-exact.
function composeExcuse(): string {
  const fragments = [
    FRAGMENT_OPENING, FRAGMENT_DASH_SEPARATOR,
    FRAGMENT_INJURY, FRAGMENT_TRANSITION,
    FRAGMENT_CONSEQUENCE, FRAGMENT_CONTINUATION,
    FRAGMENT_PUNCHLINE, FRAGMENT_ENDING,
  ];
  return fragments.join("");
}

// Resolve where the entry file should be written.
function resolveOutputDir(): string {
  return process.env[OUTPUT_DIR_ENV_VAR] ?? DEFAULT_OUTPUT_DIR;
}

// Clear only the contents of the output dir; the dir itself stays.
function clearOutputDir(outputDir: string): void {
  for (const name of readdirSync(outputDir)) {
    rmSync(join(outputDir, name), { recursive: true, force: true });
  }
}

// Write the composed excuse to entry.txt as UTF-8 text. The string is
// written exactly as composed — no newline or padding is appended.
function writeEntryFile(outputDir: string, entryText: string): void {
  writeFileSync(join(outputDir, ENTRY_FILENAME), entryText, "utf8");
}

function main(): void {
  const outputDir = resolveOutputDir();
  mkdirSync(outputDir, { recursive: true });
  clearOutputDir(outputDir);
  writeEntryFile(outputDir, composeExcuse());
}

main();
