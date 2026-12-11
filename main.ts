// The Moon has watched Earth for a very long time.
// This program files its one-line review exactly as written,
// then reads it back to confirm nothing drifted in transit.
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "Four billion years of pulling your tides and lighting your nights, and all I get is a species that looks up and calls me romantic.";

function fail(reason: string): never {
  console.error(`main: ${reason}`);
  process.exit(1);
}

// Guard the entry's shape before anything touches disk: one line
// of 1-199 characters, real content, clean edges, no controls.
function checkReview(text: string): void {
  if (text.length < 1 || text.length > 199) {
    fail(`review length ${text.length} is outside 1-199 characters`);
  }
  if (text.trim().length === 0) fail("review is only whitespace");
  if (text !== text.trim()) fail("review has whitespace at an edge");
  for (const character of text) {
    const code = character.codePointAt(0) ?? 0;
    if (code < 0x20 || code === 0x7f) {
      fail("review contains a newline or control character");
    }
  }
}

// The runner names the output folder via the environment;
// without that hint, /output is where the entry belongs.
function outputFolder(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv ? fromEnv : "/output";
}

function run(): void {
  checkReview(review);
  const folder = outputFolder();
  const file = join(folder, "entry.txt");
  mkdirSync(folder, { recursive: true });
  writeFileSync(file, review, "utf8");
  chmodSync(file, 0o644);
  // Round-trip: bytes on disk must equal the review exactly,
  // which also proves no trailing newline crept in.
  const expected = Buffer.from(review, "utf8");
  const saved = readFileSync(file);
  if (!saved.equals(expected)) {
    fail(`round-trip mismatch: ${file} holds ${saved.length} bytes`);
  }
  console.log(review);
  console.log(`verified ${saved.length} bytes in ${file}`);
}
run();
