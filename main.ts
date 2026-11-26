// What the Elevator Would Say — entry for
// u-eager-stork-81-9647-what-the-elevator-would-say-90844958
// Writes the single funniest line a talking elevator could say,
// in the elevator's own voice, to /output/entry.txt.
// Node 22, stdlib only, deterministic, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You pressed all fourteen buttons like a piano. Fine. We stop at every floor, and I ding at each one. Enjoy the tour.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 120 characters.
const MAX_CHARS = 120;
if (LINE.length < 1 || LINE.length > MAX_CHARS || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-${MAX_CHARS} chars, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
