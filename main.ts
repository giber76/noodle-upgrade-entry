// One Packet, One Genius Upgrade entry (Node 22, standard library only):
// the entry is the entry.txt beside this file, and this program writes
// it verbatim to /output/entry.txt. The gate takes UTF-8 text of 1 to
// 180 characters; this entry is exactly one line, one sentence,
// 159 characters.
//
// Why this line: the upgrade is a technique, not another topping. Toasting
// the dry noodle block in sesame oil is the fideo move — Maillard on the
// noodles themselves before any water touches them — so the bowl gains a
// nutty, toasted base note and crisped edges that no sachet can give.
// Simmering in half the water keeps the broth concentrated instead of
// diluted, which is what makes the bowl eat like a restaurant's rather
// than a packet's. It needs nothing a home cook doesn't already own
// (a pan, oil, the packet), it takes two minutes, and it goes past the
// obvious egg, cheese or chilli-oil additions the judge has already
// seen a thousand times. The sentence is written to be cooked from:
// bronze edges, sesame oil, half the water, crisp-edged and nutty.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const entryPath = new URL('./entry.txt', import.meta.url);
const entry = readFileSync(entryPath, 'utf8');
// The gate takes UTF-8 text of 1 to 180 characters: fail loudly here
// rather than shipping an entry the gate would refuse.
if (entry.length < 1 || entry.length > 180) {
  throw new Error(`entry is ${entry.length} characters, outside the 1-180 gate`);
}
// The brief asks for exactly one line, one sentence, no trailing
// newline: refuse anything else rather than shipping a malformed entry.
if (entry.endsWith('\n') || entry.split('\n').length !== 1) {
  throw new Error('entry must be exactly one line with no trailing newline');
}
if ((entry.match(/\./g) ?? []).length !== 1) {
  throw new Error('entry must be exactly one sentence (one period)');
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry);

// Read the entry back and validate it: a silent write failure or a
// future edit that breaks the gate must fail loudly here instead of
// submitting an invalid entry.
const back = readFileSync(join(outDir, 'entry.txt'), 'utf8');
if (back !== entry) {
  throw new Error('entry.txt does not match the entry just written');
}
console.log(`wrote ${join(outDir, 'entry.txt')} (${entry.length} characters)`);
