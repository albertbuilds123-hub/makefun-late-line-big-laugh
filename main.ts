// Entry for make.fun's "Late Line, Big Laugh" bounty
// (u-adzinsyariif-late-line-big-laugh-5cda898d), Node 22, stdlib only.
//
// The task: one short line, the funniest excuse for being late to work.
// The judge reads entries two at a time and picks the wittier one, weighing
// first whether the line is really a late-for-work excuse, then the sharpness
// of the twist, then freshness, punch and believability.
//
// The line below is built for that brief. It stays in character as an excuse
// a boss might actually hear — no setup, no wink, no "dear judge" pleading —
// and the joke is the twist itself: the GPS, the one device whose whole job
// is knowing where you are, got lost on the way to the one place you go
// every day. It is short enough to land in one read and specific enough
// that it cannot be swapped into any other excuse contest.
//
// The program writes the line to /output/entry.txt and, before it does,
// checks it against the gate so a bad line fails loudly here instead of
// silently at the gate: UTF-8 text, 1 to 140 characters, not only
// whitespace. Outside the grader's container, MAKEFUN_OUTPUT_DIR stands
// in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The excuse itself. Kept as one plain string so the file the judge reads
// is exactly these words, byte for byte — the trailing newline the program
// adds is the file's line ending, not part of the joke.
const LINE =
  "Sorry I'm late — my GPS rerouted me past my own office three times before admitting it was lost.";

const MAX_CHARS = 140;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const problems = checkLine(LINE, MAX_CHARS);
if (problems.length > 0) {
  for (const p of problems) console.error(p);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
console.log(`wrote ${join(outDir, 'entry.txt')} (${LINE.length} chars)`);

/** Every gate limit the line breaks, one message each. */
function checkLine(line: string, maxChars: number): string[] {
  const found: string[] = [];
  if (line.trim().length === 0) {
    found.push('empty: the line is only whitespace');
  }
  if (line.length > maxChars) {
    found.push(`too long: the line is ${line.length} chars (max ${maxChars})`);
  }
  if (line.includes('\n')) {
    found.push('not one line: the line contains a newline');
  }
  return found;
}
