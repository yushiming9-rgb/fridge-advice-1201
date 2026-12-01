import { writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';

// Your Fridge's Worst Advice — one line, at most 280 characters.
const ENTRY =
  "Your yogurt expired in March. My professional advice: eat it anyway — at this point it's the only culture you've got left.";

const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(dirname(out), { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY, 'utf8');
console.log('entry.txt written:', ENTRY.length, 'chars');
