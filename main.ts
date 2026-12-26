import * as fs from "node:fs";
import * as path from "node:path";

const LIMIT_MAX_CHARS = 200;

const PANCAKES_RECIPE =
  "Mix 200g flour, 2tsp baking powder, 1tsp baking soda and 240ml buttermilk, rest 10 min in the fridge, then fry in an oiled cast-iron pan over medium-low heat until bubbles cover the top, flip once.";

function assertValidEntry(line: string): void {
  const codepoints = Array.from(line).length;
  if (codepoints < 1 || codepoints > LIMIT_MAX_CHARS) {
    throw new RangeError(`Expected 1..${LIMIT_MAX_CHARS} characters, got ${codepoints}`);
  }
  if (!line.trim()) {
    throw new Error("Recipe line cannot be blank or whitespace-only");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Recipe must stay on a single line");
  }
}

assertValidEntry(PANCAKES_RECIPE);

const targetDir = process.env.ENTRY_OUTPUT_DIR ?? "/output";
fs.mkdirSync(targetDir, { recursive: true });
fs.writeFileSync(path.join(targetDir, "entry.txt"), PANCAKES_RECIPE, "utf8");
