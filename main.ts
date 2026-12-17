// Boost-X 1216 entry program.
//
// The entry is four quote posts on X, named in POSTS.json beside this file.
// The grader runs this program twice with MAKEFUN_BOT_DIR pointing at the
// repository and MAKEFUN_OUTPUT_DIR at a scratch folder; all it has to do is
// hand POSTS.json over byte for byte. Node 22 standard library only.

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

try {
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
} catch (error) {
  const reason = error instanceof Error ? error.message : String(error);
  console.error(`could not copy POSTS.json from ${botDir} to ${outputDir}: ${reason}`);
  process.exit(1);
}
