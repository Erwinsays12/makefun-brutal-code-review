// The Brutal Code Review One-Liner — entry program.
//
// Writes a single line of code-review feedback to /output/entry.txt.
// The line is fixed and deterministic: one concrete scene (a "temporary fix"
// whose git blame says 2019) plus one twist (it is not a fix, it is a tenant).
// It pins a real code smell — a stale temporary fix that became permanent —
// aims the blow at the code and the decision, never at a person, and lands
// in one breath at 98 characters, inside the 1-240 character gate.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The comment says 'temporary fix' and the git blame says 2019 — this is not a fix, it is a tenant.";

// The gate allows 1 to 240 characters: fail loudly instead of writing an
// entry the sealed scorer would refuse.
if ([...LINE].length < 1 || [...LINE].length > 240) {
  throw new Error("entry line outside the 1-240 character gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
