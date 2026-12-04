// The Router's Alibi v2 — one line, spoken by a WiFi router that quit
// mid-exam rather than help its human cheat. Writes the line to
// $MAKEFUN_OUTPUT_DIR/entry.txt (or ./output/entry.txt when unset).
// The line is 86 characters / 88 bytes: short on purpose, since the
// smaller byte count wins the tie-break.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "I died mid-exam — you Googled every answer, so I quit before I became your accomplice.";

const MAX_CHARS = 140;

function fail(message: string): never {
  throw new Error(`invalid entry: ${message}`);
}

function checkLine(line: string): void {
  const length = [...line].length;
  if (length === 0) fail("empty entry");
  if (length > MAX_CHARS) fail(`too long: ${length} chars (max ${MAX_CHARS})`);
  if (line.trim().length === 0) fail("only whitespace");
  if (line !== line.trim()) fail("leading or trailing whitespace");
  if (/[\r\n]/.test(line)) fail("must be a single line");
}

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim()) return resolve(fromEnv);
  return join(dirname(fileURLToPath(import.meta.url)), "output");
}

function main(): void {
  checkLine(LINE);
  const dir = outputDir();
  const target = join(dir, "entry.txt");
  mkdirSync(dir, { recursive: true });
  writeFileSync(target, LINE, "utf8");
  const bytes = new TextEncoder().encode(LINE).length;
  console.log(`wrote ${[...LINE].length} chars (${bytes} bytes) to ${target}`);
}

main();
