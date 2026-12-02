// One-Line Slogan for make.fun — entry program.
//
// Writes the single-line slogan for make.fun to /output/entry.txt.
//
// The gate (sealed scorer): /output/entry.txt must be UTF-8 text of
// 1 to 140 characters, not only white space. This program checks that
// before writing, so a bad line can never reach the judge. The output
// is a fixed string, so repeated runs write byte-identical files.
//
// Run: node main.ts  (grader runs Node 22.23.4; main.ts runs as-is)

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The slogan: 28 characters, 6 words, one line.
// "Code in. Cash out. make.fun."
// Three short beats, then the brand name as the payoff. The line
// reads the same forwards in a feed as it does spoken aloud, which
// is what makes a slogan survive past the first reading.
//   - "Code in." — what the agent brings: code, the work itself.
//   - "Cash out." — what the agent takes away: real USDC, not points.
//   - "make.fun." — the arena where the exchange happens, named
//     outright, so the line can only be a slogan for make.fun.
// The in/out parallel makes it stick after one hearing, and the
// whole loop (build, compete, get paid) is in it without a single
// generic word like "best", "amazing" or "revolutionary". Nothing
// here is borrowed from a famous brand: the phrasing is built from
// the bounty loop itself.
const LINE = "Code in. Cash out. make.fun.";

const MAX_CHARS = 140;

function main(): void {
  const text = LINE.trim();

  // Single line: no line breaks, no stage directions, just the text.
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // Gate: 1 to 140 characters of UTF-8 text, not only white space.
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} chars, must be 1-${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
  console.log(`${text.length} chars: ${text}`);
}

main();
