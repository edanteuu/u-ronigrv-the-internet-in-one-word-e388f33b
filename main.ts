// The Internet in One Word — entry program.
//
// The whole internet, summed up in a single word: "nursery".
// Everyone online is a toddler in a giant nursery — crying for attention,
// throwing tantrums over toys, napping mid-argument, and absolutely no
// adult is in charge. One word, funny on its own, true of the whole
// internet rather than one app, and not the first word anyone reaches for.
//
// Writes the word to /output/entry.txt (UTF-8, 7 characters, one word).
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "nursery";
const OUT_DIR = process.argv[2] ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Defensive self-check: the gate accepts 1–30 UTF-8 characters, one word.
if (!/^[A-Za-z]+$/.test(WORD) || WORD.length > 30) {
  throw new Error(`invalid entry word: ${JSON.stringify(WORD)}`);
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(`${OUT_DIR}/entry.txt`, WORD, "utf8");
console.log(`wrote ${WORD} to ${OUT_DIR}/entry.txt`);
