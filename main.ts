import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Tiny Parade Day: march one lap around the kitchen behind a raised spoon, wave to the houseplant, and bow like Monday asked for an encore.";

console.log(entry);

for (const target of ["/output/entry.txt", "./entry.txt"]) {
  try {
    const dir = target.slice(0, target.lastIndexOf("/")) || ".";
    mkdirSync(dir, { recursive: true });
    writeFileSync(target, entry + "\n", "utf8");
  } catch {
    // The other destination may still succeed; printing above is the fallback.
  }
}
