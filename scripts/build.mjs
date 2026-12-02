// Vercel build step (npm run build): render every page into site/.
// All page logic is in scripts/render.mjs; this file only does the file-system work.
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { render } from './render.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'site');
const hash = f => createHash('sha1').update(readFileSync(join(ROOT, f))).digest('hex').slice(0, 10);

const { files, pages } = render({ cssV: hash('src/site.css'), jsV: hash('src/site.js') });

rmSync(OUT, { recursive: true, force: true });
cpSync(join(ROOT, 'static'), OUT, { recursive: true });
mkdirSync(join(OUT, 'css'), { recursive: true });
mkdirSync(join(OUT, 'js'), { recursive: true });
cpSync(join(ROOT, 'src/site.css'), join(OUT, 'css/site.css'));
cpSync(join(ROOT, 'src/site.js'), join(OUT, 'js/site.js'));
for (const [rel, body] of Object.entries(files)) {
  mkdirSync(dirname(join(OUT, rel)), { recursive: true });
  writeFileSync(join(OUT, rel), body);
}
console.log(`built ${pages.length} pages → site/`);
