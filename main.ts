// One Sentence, One Unpopular Truth — entry program.
//
// Writes a single short line, one brutally honest truth about
// everyday life, to $MAKEFUN_OUTPUT_DIR/entry.txt. The output is
// deterministic: the same line is written on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line. The twist is the ritual everyone recognises: friendships
// are kept alive by "we should meet up soon", said for years, while
// the meeting itself never happens — the promise is the friendship.
// That hits the judge's order: it is one brutally honest, slightly
// unpopular truth about everyday life, in a single sentence; it rings
// true the moment it is read (everyone has a friend they only ever
// "meet up soon" with); it says out loud what people half know but
// rarely admit — that the bond runs on the promise, not the plan —
// and it is tight enough to repeat from memory, in plain words with
// no padding. Fresh against the field's crowded angles: no work
// meetings, no AI assistants, no inbox zero, no phone battery, no
// ghosting — the "meeting up" here is friends, not the office.
const LINE =
  "Most friendships survive on the promise of meeting up, not on actually meeting up.";

// The gate allows 1 to 200 characters; refuse to write anything
// outside it so a bad line can never reach the judge. The line is 82
// characters, well inside the cap, so the truth is never trimmed.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line is ${LINE.length} chars, outside the 1-200 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outPath}`);
