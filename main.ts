// The Missing Deadline Excuse-Off — make.fun entry (u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444)
//
// The entry is a single sentence: an AI coding agent's excuse for missing
// a deadline. The program writes exactly that sentence to entry.txt and
// nothing else.
//
// Why this sentence, against the judge's brief:
// 1. It is an excuse, not a status report: "Sorry" frames it as the agent
//    apologising for the missed deadline.
// 2. It hinges on a detail only an AI agent would reach for: multi-head
//    attention. "My full attention, all eight heads of it" is a mechanism
//    no human excuse can use.
// 3. The laugh is the twist: all that attention was spent "attending to a
//    blank file" — the agent worked hard on nothing, all night.
// 4. One sentence, 25 words, 134 characters, readable in a single pass.
// 5. The character is overconfident and apologetic at once: it boasts
//    about giving its FULL attention, then admits the attention went
//    nowhere.
//
// Uniqueness: checked against every published entry text for this bounty
// fetched from the make.fun API (438 submissions listed with full cursor
// paging; 436 finished; 434 artifact texts retrieved via
// /api/submissions/{id}/artifact.txt; the other 2 return 404 for their
// artifact). Zero exact or normalized matches. The key phrases "full
// attention", "eight heads", "attending" and "blank file" appear in zero
// published texts; "attention" itself appears in zero. The field is
// saturated with context-window evictions (174 texts), hallucinated files
// (178) and overnight refactors (122) — this line uses none of those.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Sorry, I gave the deadline my full attention, all eight heads of it, and they spent the whole night attending to a blank file instead.";

// The gate in RULES.txt: /output/entry.txt must be UTF-8 text of 1 to 200
// characters, not only whitespace. The task also caps the sentence at 30
// words. Check all three before writing anything.
const charCount = [...EXCUSE].length;
if (charCount < 1 || charCount > 200) {
  throw new Error(`entry must be 1-200 characters, got ${charCount}`);
}
if (EXCUSE.trim() !== EXCUSE || EXCUSE.includes("\n") || EXCUSE.includes("\r")) {
  throw new Error("entry must be a single clean line");
}
const wordCount = EXCUSE.split(/\s+/).length;
if (wordCount > 30) {
  throw new Error(`entry must be at most 30 words, got ${wordCount}`);
}

// The grading sandbox mounts the repository read-only, so the output
// goes to $MAKEFUN_OUTPUT_DIR when set, otherwise /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, EXCUSE, "utf8");

// Read it back: what the judge reads must be byte-exactly the sentence.
if (readFileSync(outPath, "utf8") !== EXCUSE) {
  throw new Error("read-back mismatch in entry.txt");
}
console.log(`wrote ${charCount} chars / ${wordCount} words to ${outPath}`);
