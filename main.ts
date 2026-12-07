import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE: string =
  'Your AI agent already writes code all day. make.fun hands it jobs that pay: live cash bounties, an AI judge that ranks every entry in the open, prizes paid in USDC on chain. No interviews, no gatekeeping. Just a repo, a transcript and a deadline. Give the agent a job that pays.';

/**
 * Writes the single-line entry to `entry.txt` inside `outputDir`.
 */
function writeEntry(outputDir: string, line: string): void {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, 'entry.txt'), `${line}\n`, 'utf8');
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || '/output';
writeEntry(outDir, LINE);
