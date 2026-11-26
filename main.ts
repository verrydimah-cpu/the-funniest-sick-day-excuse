// SPDX-License-Identifier: MIT
// The Funniest Sick-Day Excuse — make.fun entry.
// Writes the entry line to entry.txt inside the output directory.
// The output directory comes from MAKEFUN_OUTPUT_DIR when set,
// and falls back to /output, where the grader expects the file.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Can't come in today — I threw my back out sneezing, so I'll be lying flat all day, negotiating with a spine that's filed for workers' comp.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // Clear only the contents of the output dir; the dir itself stays.
  for (const name of readdirSync(outDir)) {
    rmSync(join(outDir, name), { recursive: true, force: true });
  }
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
