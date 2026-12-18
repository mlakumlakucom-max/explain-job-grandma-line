import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Name the job, then translate it into kitchen-cupboard terms Grandma
// already knows; the lost-key twist is the laugh.
const line =
  "I'm a cloud architect: I rent invisible cupboards in the sky for people's photos, then charge them extra when they lose the key.";

function validate(text) {
  if (!text.trim()) throw new Error("line must not be empty");
  if (text !== text.trim()) throw new Error("line must not have leading or trailing whitespace");
  if (/[\r\n\t]/.test(text)) throw new Error("line must be exactly one line");
  if (/https?:|www\.|\b[\w-]+\.(com|net|org|io|co)\b/i.test(text)) {
    throw new Error("line must not contain a link");
  }
  // One sentence: a single sentence-ending mark, and it must come last.
  if (!/^[^\.!?]+[\.!?]$/.test(text)) {
    throw new Error("line must be exactly one sentence ending in . ! or ?");
  }
  if (text.length + 1 > 200) throw new Error("line plus newline must be at most 200 characters");
  const words = text.split(/\s+/).length;
  if (words > 25) throw new Error("line must be at most 25 words");
  return words;
}

const words = validate(line);
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "out");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
console.log(`words: ${words}, characters including newline: ${line.length + 1}`);
