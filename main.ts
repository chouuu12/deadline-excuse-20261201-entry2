// The Funniest Deadline Excuse — entry 2
// Writes one line, the funniest excuse a human gives for missing a deadline,
// to entry.txt inside the output directory the grader provides.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "My alarm didn't go off because I set it for 7 PM. I woke up rested, confident, and four hours late.";

// The grader may run under a restrictive umask, so the mode passed to
// writeFileSync alone does not guarantee a world-readable file. Set the
// permissions explicitly after writing.
function writeEntry(dir: string, text: string): string {
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, text, { encoding: "utf8" });
  chmodSync(target, 0o644);
  return target;
}

function main(): void {
  const dir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
  writeEntry(dir, EXCUSE);
}

main();
