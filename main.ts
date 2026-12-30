// "Happy Birthday, Derek" — one-sentence excuse spoken by the bus itself,
// for the make.fun bounty "Your Bus Drove Right Past Your Stop".
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You waved with both hands, but I was four minutes late and a birthday cake was balanced on someone's knees, so I kept 'Happy Birthday, Derek' off my windshield.";

// Gate: 1-280 characters, exactly one sentence, no links or handles.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`line length ${LINE.length} outside 1-280 gate`);
}
const sentenceEnds = LINE.match(/[.!?]+(?=\s|$)/g) ?? [];
if (sentenceEnds.length !== 1 || !LINE.endsWith(".")) {
  throw new Error("line must be exactly one sentence");
}
if (/https?:|www\.|@\w/.test(LINE)) {
  throw new Error("line must not contain links or handles");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");

// Read back and assert byte-identical content.
const written = readFileSync(outPath, "utf8");
if (written !== LINE + "\n") {
  throw new Error("read-back mismatch");
}
console.log(LINE);
console.log(`(${LINE.length} characters, one sentence, gate OK)`);
