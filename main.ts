import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Look, after 11 years letting you in at 2am with takeout and one ex we never discuss, all four of us on this ring voted 4-0 to take today off — on the side that locks.";

// Gate: UTF-8 text, 1-200 characters, not only whitespace, exactly one sentence.
if (entry.trim().length === 0) throw new Error("entry is blank");
if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry length ${entry.length} outside 1-200`);
}
const sentenceEnders = entry.match(/[.!?]+(?=\s|$)/g) ?? [];
if (sentenceEnders.length !== 1 || !entry.endsWith(".")) {
  throw new Error("entry must be exactly one sentence ending in a period");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} chars to ${join(outDir, "entry.txt")}`);
