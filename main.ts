import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Dog Reviews the Mailman — one-line review, 147 characters (gate: 1-200).
// A dog's-eye review: named mailman, exact time, exact count, small reveal.
const line =
  "Mr. Hartono comes at 10:40 every day, slips the letters through the gate, and leaves. I have barked at him 412 times. He has never once apologised.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
