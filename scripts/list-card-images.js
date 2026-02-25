#!/usr/bin/env node
/**
 * Utility: prints all expected card image filenames.
 * Run with: node scripts/list-card-images.js
 *
 * Also checks which files exist in public/cards/ and reports missing ones.
 */
import { readFileSync, existsSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const cards = JSON.parse(
  readFileSync(join(__dirname, "../src/data/cards.json"), "utf-8")
);

const cardsDir = join(__dirname, "../public/cards");
let missing = 0;

console.log("Expected card images:\n");
for (const card of cards) {
  const filename = card.imagePath.replace("/cards/", "");
  const fullPath = join(cardsDir, filename);
  const exists = existsSync(fullPath);
  if (!exists) missing++;
  console.log(`  ${exists ? "✓" : "✗"}  ${filename}  —  ${card.name}`);
}

console.log(`\n${cards.length} cards total, ${missing} images missing.`);
if (missing > 0) {
  console.log(
    `\nPlace your .jpg files in public/cards/ with the names above.`
  );
  console.log(
    `The app still works without them — styled placeholders are shown instead.`
  );
}
