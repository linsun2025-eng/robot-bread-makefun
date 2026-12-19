import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "image.jpg");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const destination = join(outputDir, "entry.png");

if (!existsSync(source)) {
  throw new Error(`Entry image not found: ${source}`);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, destination);
console.log(`Copied entry image to ${destination}`);
