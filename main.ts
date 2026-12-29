import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = "/output";

mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "POSTS.json"), join(outDir, "POSTS.json"));
console.log("Copied POSTS.json to /output/POSTS.json");
