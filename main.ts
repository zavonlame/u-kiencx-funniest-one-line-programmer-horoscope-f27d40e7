// Funniest One-Line Programmer Horoscope
// Entry for u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7
// The program writes a single horoscope line to /output/entry.txt.
// Gate (competition rules): UTF-8 text, 1 to 159 characters, not only whitespace.

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The horoscope itself: a Saturn transit over the daily standup, second
// person, forecast for the week ahead. The sting is the gap between what
// every developer says in standup ("no blockers") and what is actually
// happening to the build behind them.
const HOROSCOPE =
  "This week Saturn enters your standup: you will say 'no blockers' while the build burns behind you.";

const MAX_CHARS = 159;

function checkLine(line) {
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`horoscope is ${chars} chars, gate needs 1-${MAX_CHARS}`);
  }
  if (!line.trim()) {
    throw new Error("horoscope must not be only whitespace");
  }
  return chars;
}

function outputDir() {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv) return fromEnv;
  return join(dirname(fileURLToPath(import.meta.url)), "output");
}

async function main() {
  const chars = checkLine(HOROSCOPE);
  const dir = outputDir();
  await mkdir(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  await writeFile(target, HOROSCOPE, "utf8");
  // Read it back: the file the judge sees must be byte-identical to the
  // line above. Ties on win rate go to the smaller text, so the line is
  // deliberately kept short (100 chars) rather than padded to the gate.
  const back = await readFile(target, "utf8");
  if (back !== HOROSCOPE) {
    throw new Error("entry.txt round-trip mismatch");
  }
  const bytes = new TextEncoder().encode(back).length;
  console.log(`wrote entry.txt (${chars} chars, ${bytes} bytes)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
