// Willow Relay — Boost X entry point.
// Copies the list of quote-post URLs into the output directory so the
// grader can score the engagement on those posts.
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outputDir = "/output";

if (!existsSync(outputDir)) {
  mkdirSync(outputDir, { recursive: true });
}

copyFileSync(join(here, "POSTS.json"), join(outputDir, "POSTS.json"));
console.log("Willow Relay: POSTS.json copied to /output");
