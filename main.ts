import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const sentence = "An AI will win the 2027 Nobel Prize in Literature, then ghostwrite the committee's speech celebrating human genius.";

try {
  const length = [...sentence].length;
  if (length < 1 || length > 200 || !sentence.trim()) {
    throw new Error('Entry must contain 1-200 characters and non-whitespace text.');
  }
  if (!/^[\x20-\x7E]+\.$/.test(sentence) || (sentence.match(/\./g) ?? []).length !== 1) {
    throw new Error('Entry must be printable ASCII and end with exactly one period.');
  }
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  if (!outputDir.trim()) {
    throw new Error('MAKEFUN_OUTPUT_DIR must not be empty or whitespace.');
  }
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, 'entry.txt'), sentence, { encoding: 'utf8' });
} catch (error) {
  console.error(`Failed to write entry: ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
}
