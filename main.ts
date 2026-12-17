// Entry program for make.fun's "Boost make.fun's newest posts on X" bounty.
// The real entry is the four quote posts listed in POSTS.json; this program's
// only job is to hand that list to the grader unchanged: copy POSTS.json from
// the repository root into the output directory and exit 0. It reads no clock,
// no network and nothing outside the repository, so two runs write identical
// bytes.
//
// Local check (Node 22.18+):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
try {
  copyFileSync(join(botDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
} catch (err) {
  console.error(`could not copy POSTS.json from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
