// Where the GPS Finally Gives Up (make.fun): one line, the thing a
// navigation device says out loud at the moment it gives up on you, at
// most 200 characters.
// The sealed gate reads /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Recalculating… recalculating… You know what? You live here now. I've told the satellites. Good luck — and I mean that, because I no longer know where we are either.";

// Write the line verbatim so every run is byte-identical; the
// satellites have been notified and have chosen not to intervene.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
