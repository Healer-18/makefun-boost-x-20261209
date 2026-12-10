// Boost X entry: copies POSTS.json from the repository root to the output dir.
// Node 22, standard library only. No network, no wall clock, no files outside
// the repository. Exits 1 if the copy fails.

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Copy the entry's post list from the repository into the output directory,
// creating the output directory first if needed.
function copyPosts(botDir: string, outputDir: string): void {
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
}

try {
  copyPosts(botDir, outputDir);
} catch (error) {
  console.error(error);
  process.exit(1);
}
