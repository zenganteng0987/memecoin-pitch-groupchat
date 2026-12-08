import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The middle seat needs no lore: two strangers, zero armrests, total fairness.
const entryLine =
  "MIDDLESEAT ($ARMREST): Both armrests taken by strangers — the first fair launch where suffering is distributed evenly.";

if (entryLine.length < 1 || entryLine.length > 160) {
  throw new Error(`entry length ${entryLine.length} outside 1-160`);
}

const entryPath = "/output/entry.txt";

// Create the destination folder first so a fresh run cannot fail on a missing path.
mkdirSync(dirname(entryPath), { recursive: true });
writeFileSync(entryPath, entryLine, "utf8");
