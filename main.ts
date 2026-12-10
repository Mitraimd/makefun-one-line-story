// One Line, One Whole Story — make.fun entry
// Writes one line holding a complete tiny story (someone in it, something
// changing, an ending that lands) to entry.txt.
// Node.js 22+, standard library only, no network, deterministic.
// Angle: the keeper, the daughter's boat, and the turn — the light was
// never for the ships, so the ending re-reads the whole line.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Every night for thirty years, the lighthouse keeper polished a lamp no ship could see — until the night his daughter's boat came home, and he understood the light had never been for the ships.";
const MAX_CHARS = 200;

const chars = [...LINE];
if (chars.length < 1 || chars.length > MAX_CHARS) {
  throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${chars.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r") || LINE.trim() !== LINE) {
  throw new Error("entry must be exactly one line with no surrounding whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
chmodSync(outPath, 0o644);
console.log(`Wrote ${chars.length} characters to ${outPath}`);
