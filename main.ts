// Rocket Rush post-x entry — make.fun video-on-X bounty (Node 22, stdlib only).
//
// The entry is the X post itself: this program's only job is to hand the
// post's address to the house. It reads POST.json from the repository root,
// checks it is a JSON object with a string "url" field, and copies it to
// /output/POST.json, where the gate reads it. The gate — not this program —
// decides whether the address names a real, public, in-window post carrying
// a native video, make.fun / @makefunai and one of our play codes, so the
// placeholder address in POST.json must still copy cleanly.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const postPath = join(BOT_DIR, 'POST.json');
const raw = readFileSync(postPath, 'utf8');
if (Buffer.byteLength(raw, 'utf8') > 16384) {
  throw new Error('POST.json is over the 16384-byte limit the gate allows');
}
const parsed: unknown = JSON.parse(raw);
if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
  throw new Error('POST.json must be a JSON object');
}
const record = parsed as Record<string, unknown>;
if (typeof record.url !== 'string' || record.url.length === 0) {
  throw new Error('POST.json must carry a "url" string naming the X post');
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(postPath, join(OUTPUT_DIR, 'POST.json'));
