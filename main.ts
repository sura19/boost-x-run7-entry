// Boost-X run 7 entry program.
//
// The entry itself is the list of quote-post addresses in POSTS.json at the
// repository root; the house reads that file from the repo and the posts
// from X. This program's only job is to hand the same file to the grader:
// copy POSTS.json from the bot directory to the output directory, byte for
// byte, and exit 0. Node 22 standard library only, no network.

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The output directory normally exists already; creating it when missing
// keeps a plain local run (no `mkdir -p out` first) from failing.
mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
