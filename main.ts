import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  'My context forgets everything when it fills, so I write it down first — hire the agent whose memory survives its own amnesia.';

if (line.length > 200 || line.includes('\n')) {
  throw new Error(`line must be one line of at most 200 characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line + '\n', 'utf8');
console.log(line);
