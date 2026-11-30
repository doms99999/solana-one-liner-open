import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// The Solana One-Liner Open — one line of copy pitching Solana to someone
// who has never used the network. The pitch names something real the
// network does well: a transfer on Solana costs a fraction of a cent —
// less than the text message you would send to say you sent it.
// At 78 characters it is also short enough that an exact tie goes our
// way, since the smaller text wins the size tie-break.
const LINE =
  "On Solana, sending money costs less than the text you send to say you sent it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry length ${LINE.length} outside the 1-200 gate`);
}
if (LINE !== LINE.trim() || LINE.includes("\n")) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}

writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

// Read back and confirm the file holds exactly the line — no trailing
// newline, no encoding surprise — before the run is considered done.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the line exactly");
}
