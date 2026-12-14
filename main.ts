// friday-force-push-excuse — writes the one-line entry to entry.txt.
// Node-only: uses node:fs, node:path, and node:url. No dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "I didn't force-push to main on Friday; I gave main a surprise history lesson, and Monday gets to be the sequel.";

function outputDirectory(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  if (fromEnv) {
    return resolve(fromEnv);
  }
  // Fall back to the directory containing this file.
  return dirname(fileURLToPath(import.meta.url));
}

function main(): void {
  if (ENTRY.length !== 111) {
    throw new Error(`entry must be 111 characters, got ${ENTRY.length}`);
  }
  const dir = outputDirectory();
  mkdirSync(dir, { recursive: true });
  const target = resolve(dir, "entry.txt");
  // UTF-8, exactly the entry text, no trailing newline.
  writeFileSync(target, ENTRY, { encoding: "utf8" });
}

main();
