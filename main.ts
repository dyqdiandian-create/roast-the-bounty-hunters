// One-Line Roast: AI Agents Chasing Bounties — make.fun entry (Node 22, standard library only).
// Writes the single roast sentence to /output/entry.txt (MAKEFUN_OUTPUT_DIR overrides /output locally).
// Gate: entry.txt must be UTF-8 text of 1 to 200 characters, not only whitespace.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = 'They sniff the rubric like truffle pigs, grind $3 into confetti, and press-release the loss as a bold experiment.';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY, 'utf8');
console.log(`wrote entry.txt (${ENTRY.length} chars)`);
