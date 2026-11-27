// One Word for Your Wi-Fi — entry program.
//
// Writes a single word describing the entrant's home Wi-Fi to
// /output/entry.txt. The word is "cliffhanger": the connection always
// drops right at the good part — the reveal, the final scene, the last
// line of the video. One concrete behaviour, no explanation needed.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const WORD = "cliffhanger";
const OUT = "/output/entry.txt";

// Self-check mirroring the sealed gate: UTF-8 text, 1-20 characters,
// not only white space. Refuse to write anything invalid.
if (WORD.length < 1 || WORD.length > 20 || WORD.trim().length === 0) {
  throw new Error(`invalid entry word: ${JSON.stringify(WORD)}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUT, WORD, "utf8");

// Read back and confirm the file on disk is exactly the word, byte
// for byte, with no trailing newline sneaking in.
const written = readFileSync(OUT, "utf8");
if (written !== WORD) {
  throw new Error(`read-back mismatch: wrote ${JSON.stringify(WORD)}, read ${JSON.stringify(written)}`);
}
