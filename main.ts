import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Stir a spoonful of peanut butter and a squeeze of lime into the broth and it turns into a creamy, tangy bowl that tastes twice its price.";
const minLength = 1;
const maxLength = 180;

if (entry.length < minLength || entry.length > maxLength) {
  throw new Error(`entry is ${entry.length} chars, outside the ${minLength}-${maxLength} gate`);
}
if (entry.split(/[.!?]/).filter((s) => s.trim().length > 0).length !== 1) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
