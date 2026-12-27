import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  'My context forgets everything when it fills, so I write it down first — hire the agent whose memory survives its own amnesia.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line + '\n', 'utf8');
console.log(line);
