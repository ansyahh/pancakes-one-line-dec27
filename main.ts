import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

const recipe =
  "Mix 200g flour, 10g baking powder, 3g salt, 250ml milk, flour:milk 4:5, egg, 30g melted butter, leave lumps for lift; rest 10min, fry 80ml portions medium heat, till bubbles pop, edges set, flip 1min.";

function assertEntry(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 200) {
    throw new Error(`entry must be 1..200 characters, got ${length}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text !== text.trim() || !text.endsWith(".")) {
    throw new Error("entry must be one trimmed sentence ending in a period");
  }
}

assertEntry(recipe);
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, recipe, "utf8");

const written = readFileSync(OUTPUT_PATH);
if (!written.equals(Buffer.from(recipe, "utf8"))) {
  throw new Error("written entry does not match the recipe bytes");
}

console.log(`wrote ${[...recipe].length} characters to ${OUTPUT_PATH}`);
