import * as fs from "node:fs";
import * as path from "node:path";

// One-line perfect pancakes recipe for make.fun.
// The recipe must stay a single sentence on a single line, at most
// 200 characters, and the program writes it verbatim to entry.txt.

const MAX_ENTRY_CHARS = 200;

const RECIPE_TEXT =
  "Mix 200g flour, 2tsp baking powder, 1tsp baking soda and 240ml buttermilk, rest 10 min in the fridge, then fry in an oiled cast-iron pan over medium-low heat until bubbles cover the top, flip once.";

function entryIsValid(candidate: string): boolean {
  const length = Array.from(candidate).length;
  if (length === 0 || length > MAX_ENTRY_CHARS) {
    return false;
  }
  if (candidate.trim().length === 0) {
    return false;
  }
  if (candidate.includes("\n") || candidate.includes("\r")) {
    return false;
  }
  return true;
}

if (!entryIsValid(RECIPE_TEXT)) {
  // Refuse to emit a malformed entry rather than write a bad file.
  throw new Error(`Invalid recipe entry: ${RECIPE_TEXT.length} characters`);
}

const outputDir = process.env.ENTRY_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), RECIPE_TEXT, "utf8");
