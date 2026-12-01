// Entry program for the make.fun bounty "Boost make.fun's newest posts on X"
// (boost-x-daily-20261201-0600). Node 22, standard library only, no network.
//
// What it does: reads POSTS.json from the repository root, checks it is an
// object with a "posts" array of at most 4 X post addresses of the form
// https://x.com/<handle>/status/<id>, prints every listed post, and copies
// the file to the output directory so the grader can read it back. The posts
// themselves are the entry; this program only validates and hands them over.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const MAX_POSTS = 4;
const POST_URL = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/[0-9]+$/;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

const postsPath = join(BOT_DIR, 'POSTS.json');
let raw: string;
try {
  raw = readFileSync(postsPath, 'utf8');
} catch (err) {
  fail(`could not read ${postsPath}: ${(err as Error).message}`);
}

let data: unknown;
try {
  data = JSON.parse(raw!);
} catch (err) {
  fail(`POSTS.json is not valid JSON: ${(err as Error).message}`);
}

if (typeof data !== 'object' || data === null || !('posts' in data)) {
  fail('POSTS.json must be an object with a "posts" array');
}
const posts = (data as { posts: unknown }).posts;
if (!Array.isArray(posts)) {
  fail('"posts" must be an array');
}
if (posts.length > MAX_POSTS) {
  fail(`at most ${MAX_POSTS} posts are allowed, got ${posts.length}`);
}
for (const post of posts) {
  if (typeof post !== 'string' || !POST_URL.test(post)) {
    fail(`not a valid X post address: ${String(post)}`);
  }
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(postsPath, join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  fail(`could not copy POSTS.json to ${OUTPUT_DIR}: ${(err as Error).message}`);
}

console.log(`POSTS.json valid: ${posts.length} post(s)`);
for (const post of posts as string[]) {
  console.log(`- ${post}`);
}
