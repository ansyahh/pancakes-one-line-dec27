import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

const recipe =
  "Mix 200g flour, 2tsp baking powder, 1Tbsp sugar, ½tsp salt, 250ml milk (flour:milk 4:5), 1 egg, 30g melted butter; rest 10min, fry 80ml ladles medium-hot till bubbles pop, edges set—flip, keep lumps.";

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
