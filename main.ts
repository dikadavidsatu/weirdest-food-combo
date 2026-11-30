// SPDX-License-Identifier: MIT
// Defend Your Weirdest Food Combo in One Line — one line, 199 chars max.
// Fries dipped in a milkshake: the salt wakes up the sugar, the cold meets
// the hot, and it has never once let me down. Written to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Fries dipped in a milkshake aren't a mistake \u2014 the salt wakes up " +
  "the sugar, the cold meets the hot, and it has never once let me down.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (LINE.length > 199 || LINE.trim().length === 0 || /\n/.test(LINE)) {
  throw new Error(`entry must be one line of 1-199 characters, got ${LINE.length}`);
}
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file is exactly one line of at most 199 chars.
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${join(outDir, "entry.txt")}`);
console.log(LINE);
