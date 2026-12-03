// Sell Sunscreen to a Vampire — a make.fun one-line entry program
// (Node 22, standard library only).
//
// The contest gate reads exactly one short line of text from /output/entry.txt;
// this program writes the entry line there. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// A sales pitch in two moves: the hook names the product and the stakes
// (an eternity spent as ash), the close sells the dream (a first sunrise).
// Keeping the moves apart makes each one easy to sharpen on its own.
const HOOK =
  'SPF 5000, darling: immortality is far too long to spend as a pile of ash — ';
const CLOSE =
  "one coat at dusk, and you can finally watch the sunrise you've only heard rumors about.";

function pitch(): string {
  return HOOK + CLOSE;
}

// The gate's filename, named once so the writer below stays declarative.
const ENTRY_FILENAME = 'entry.txt';

function emit(dir: string, text: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, ENTRY_FILENAME), text + '\n', 'utf8');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const line = pitch();
emit(outDir, line);
console.log(`wrote entry.txt (${line.length} chars)`);
