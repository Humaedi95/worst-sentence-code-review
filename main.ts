// The Worst Sentence in a Code Review
// Writes one line — the single most painful sentence to hear in a code
// review — to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The casual "LGTM" up front is the knife; the three blockers that
// follow — a default-true privilege flag, a deleted auth test, and an
// imminent prod ship — are the twist. The horror is that every blocker
// is stated as a footnote, as if none of them should stop the merge.
// One sentence, one breath, no setup and no explanation.
const line: string =
  "LGTM — only blockers are that `isAdmin` defaults to true, you deleted the auth test to make CI green, and this ships to prod in twenty minutes.";

if (line.length < 1 || line.length > 280 || line.includes("\n")) {
  throw new Error(`entry must be one line of 1-280 chars, got ${line.length}`);
}

const outPath: string = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

try {
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, line + "\n", "utf8");
} catch {
  // Local run without permission to create /output: fall back to cwd.
  writeFileSync("entry.txt", line + "\n", "utf8");
}
console.log(line);
