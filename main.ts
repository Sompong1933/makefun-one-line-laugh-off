// Entry for make.fun's "The One-Line Laugh-Off" bounty.
// The line itself lives in entry.txt; this program validates it against the
// bounty gate (1-200 characters, single line, not whitespace-only) and writes
// it to /output/entry.txt, where the judge reads it.
//
// The joke: a Roomba staging a labour dispute. The dust bunnies — the very
// thing it was bought to destroy — unionize under it, and the payoff flips
// the power dynamic one more time: the hallway now charges rent. Setup,
// twist, escalation, all in one breath, and no generic robot-vacuum cliché:
// the appliance is the boss, the dust is the workforce, the hallway is the
// landlord.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = readFileSync(new URL("./entry.txt", import.meta.url), "utf8").trim();

if (line.length === 0) {
  throw new Error("entry.txt is empty or whitespace only");
}
if (line.length > 200) {
  throw new Error(`line is ${line.length} chars, gate needs 1-200`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote entry.txt (${line.length} chars)`);
