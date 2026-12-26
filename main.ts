import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "Mix 200g flour, 2tsp baking powder, 1tsp baking soda and 240ml buttermilk, rest 10 min in the fridge, then fry in an oiled cast-iron pan over medium-low heat until bubbles cover the top, flip once.";

const CP = [...TEXT].length;
if (CP < 1 || CP > 200 || /\s$/.test(TEXT) || /^\s/.test(TEXT) || TEXT.includes("\n") || TEXT.includes("\r")) {
  throw new Error(`bad entry line: ${CP} codepoints`);
}

const OUT = process.env.ENTRY_OUTPUT_DIR ?? "/output";
mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, "entry.txt"), TEXT, "utf8");
