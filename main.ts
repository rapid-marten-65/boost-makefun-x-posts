// Entry program for make.fun's "Boost make.fun's newest posts on X" bounty.
// The real entry is the four quote posts listed in POSTS.json; this program's
// only job is to hand that list to the grader unchanged: copy POSTS.json from
// the repository root into the output directory and exit 0. It reads no clock,
// no network and nothing outside the repository, so two runs write identical
// bytes.
//
// Local check (Node 22.18+):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// Sanity-check the hand-in list before copying it: 1 to 4 post addresses,
// each an https x.com status link. A malformed list fails loudly here
// instead of being refused silently at grading time.
function validatePosts(path: string): void {
  const data = JSON.parse(readFileSync(path, 'utf8')) as { posts?: unknown };
  const posts = data.posts;
  if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
    throw new Error('POSTS.json must list between 1 and 4 posts');
  }
  for (const post of posts) {
    if (typeof post !== 'string' || !/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(post)) {
      throw new Error(`not an X post address: ${String(post)}`);
    }
  }
}

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
try {
  const source = join(botDir, 'POSTS.json');
  validatePosts(source);
  copyFileSync(source, join(outputDir, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json hand-in failed: ${(err as Error).message}`);
  process.exit(1);
}
