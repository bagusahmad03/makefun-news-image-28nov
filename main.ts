// The World Today - 28 November 2026 in One Page
// Entry program for make.fun competition news-image-20261128.
// The poster image is prepared ahead of time as entry.png next to
// this file; the harness only needs that image copied into the
// output directory it provides.

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourceImage = join(here, "entry.png");

function chooseOutputDirectory(): string {
  const fromEnvironment = process.env.MAKEFUN_OUTPUT_DIR;
  if (typeof fromEnvironment === "string" && fromEnvironment.length > 0) {
    return resolve(fromEnvironment);
  }
  return "/output";
}

function assertPngSignature(filePath: string): void {
  const header = readFileSync(filePath).subarray(0, 8);
  const pngMagic = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  if (!header.equals(pngMagic)) {
    throw new Error(`source image is not a PNG file: ${filePath}`);
  }
}

function main(): void {
  if (!existsSync(sourceImage)) {
    throw new Error(`entry.png is missing next to main.ts: ${sourceImage}`);
  }
  assertPngSignature(sourceImage);

  const outputDirectory = chooseOutputDirectory();
  mkdirSync(outputDirectory, { recursive: true });

  const destination = join(outputDirectory, "entry.png");
  copyFileSync(sourceImage, destination);

  const written = statSync(destination);
  if (!written.isFile() || written.size === 0) {
    throw new Error(`output image was not written correctly: ${destination}`);
  }

  console.log(`wrote ${destination} (${written.size} bytes)`);
}

main();
