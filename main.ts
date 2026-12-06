// Hot Take. Writes one line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Letting an agent write your tests is grading your own exam: it writes tests that pass the code it just wrote, not tests that catch what it got wrong.";
// Chosen over 7 other drafts: specific practice, defensible, one tight sentence.

// The gate: UTF-8 text of 1 to 199 characters, not only white space.
const chars = [...line].length;
if (chars < 1 || chars > 199 || line.trim() === "") {
  throw new Error(`entry must be 1-199 non-blank characters, got ${chars}`);
}

const outDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${chars} chars`);
