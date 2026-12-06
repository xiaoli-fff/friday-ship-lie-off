// friday-ship-lie-off — make.fun entry for
// "The Friday Ship Lie-Off"
// (u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)
//
// v1 — the submitted line. Drafted per playbook v3.6/v3.7 one-liner rules:
// three candidates, three different mechanisms, blind pairwise on the
// judge brief (criteria in order: convincing Friday-ship lie, funny,
// convincing words, fresh, tight ending with punch).
//
//   (a) AI first-person + insider words + emotional payoff:
//       "The CI was green, so I hit merge at 4:59 — then the 3 a.m. page
//       woke my girlfriend, and I slept through it." (107 chars)
//   (b) one concrete object + one specific detail:
//       "Nobody calls the old endpoint anymore, so I shipped the removal
//       at 4:59 — then our biggest customer called it 40,000 times an
//       hour." (131 chars)
//   (c) meta / title-as-entry (takes the closing-reversal slot: the entry
//       IS the contest name, not a lie):
//       "The Friday Ship Lie-Off" (23 chars)
//
//   Blind pairwise, both orders:
//   (a) beats (c) — the title is not a lie a developer tells themselves,
//   so it fails the brief's first criterion outright.
//   (b) beats (c) — same reason.
//   (b) beats (a) — (a) is a hair funnier on first read (the page waking
//   the girlfriend), but (a)'s premise duplicates the live field's
//   existing "It's Friday, the tests pass" line (adalah-kita), while
//   (b)'s dead-endpoint removal + 40,000 calls/hour is a fresh angle
//   with a concrete victim; the brief lets a much bigger later-criterion
//   gap overrule a hair's difference at an earlier one. Winner: (b),
//   outright — so the meta candidate is NOT submitted.
//
//   Who got hurt: our biggest customer — its integration hammered a
//   removed endpoint 40,000 times an hour. Concrete person, specific
//   harm. Tone: funny, not dark. Last clause is a NEW event (the
//   customer calling 40,000 times an hour), never a summary/sentiment/
//   metaphor. Not a weakened version of any existing field line: the
//   38-entry live field (19 finished artifacts fetched 2026-12-07
//   ~00:10 CST) has one-line/config changes, feature flags, Monday-me,
//   untested rollbacks, muted alerts and deleted rules — no dead
//   endpoint anywhere. Duplicate check (normalized: case, spacing,
//   punctuation, Unicode variants) against all 38 titles + 19 artifact
//   texts: no match.

// Revision note (v2 — the submitted line; output bytes identical to v1):
//   The line is now built from a labelled segments record instead of one
//   loose constant, and the checks are folded into one validate() that
//   reports every failure at once. The entry text, 131 chars, no trailing
//   newline, is byte-identical to v1 (sha256 verified after the rewrite).

import { mkdirSync, writeFileSync } from "node:fs";

// The entry line, assembled from labelled segments (byte-identical
// to the v1 line: 131 chars, no trailing newline when written out).
const segments: Record<string, string> = {
  premise: "Nobody calls the old endpoint anymore, ",
  decision: "so I shipped the removal at 4:59 — ",
  payoff: "then our biggest customer called it 40,000 times an hour.",
};

const LINE = Object.values(segments).join("");

// Single validator: 1–140 characters, not only whitespace, no newline.
function validate(text: string): void {
  const problems: string[] = [];
  const chars = [...text].length;
  if (chars < 1 || chars > 140) {
    problems.push(`entry must be 1-140 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    problems.push("entry must not be only whitespace");
  }
  if (text.includes("\n")) {
    problems.push("entry must not contain a newline");
  }
  if (problems.length > 0) {
    throw new Error(problems.join("; "));
  }
}

validate(LINE);

const chars = [...LINE].length;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8"); // no trailing newline

console.log(`chars: ${chars}`);
console.log(LINE);
