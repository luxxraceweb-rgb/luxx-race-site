// SEO / integrity gate for site/. Exits 1 on any error.  node scripts/check.mjs
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site } from '../content/site.mjs';
import { OLD_URLS } from '../content/redirects.mjs';
import { vercelConfig, withSlash, unlistedPaths } from './render.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'site');
const errors = [], warns = [];
const err = (f, m) => errors.push(`${f}: ${m}`);
const warn = (f, m) => warns.push(`${f}: ${m}`);

const walk = d => readdirSync(d).flatMap(n => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : [p]; });
const files = walk(OUT);
const html = files.filter(f => f.endsWith('.html'));
const urlOf = f => '/' + relative(OUT, f).replace(/index\.html$/, '').replace(/\\/g, '/');
const exists = p => {
  const clean = decodeURI(p.split(/[?#]/)[0]);
  if (clean.startsWith('/_vercel/') || clean.startsWith('/api/')) return true;
  const f = join(OUT, clean);
  return (existsSync(f) && statSync(f).isFile()) || existsSync(join(f, 'index.html'));
};
const attr = (tag, name) => (tag.match(new RegExp(`\\s${name}="([^"]*)"`)) || [])[1];

const UNLISTED = new Set(unlistedPaths());
const titles = new Map(), descs = new Map();
for (const f of html) {
  const rel = relative(OUT, f);
  const s = readFileSync(f, 'utf8');
  const url = urlOf(f);
  const is404 = rel === '404.html';

  const title = (s.match(/<title>([^<]*)<\/title>/) || [])[1];
  if (!title) err(rel, 'missing <title>'); else {
    if (titles.has(title)) err(rel, `duplicate title (also ${titles.get(title)})`); titles.set(title, rel);
    if (title.length > 80) warn(rel, `title is ${title.length} chars`);
  }
  const desc = (s.match(/<meta name="description" content="([^"]*)"/) || [])[1];
  if (!desc) err(rel, 'missing meta description'); else {
    if (descs.has(desc)) err(rel, `duplicate description (also ${descs.get(desc)})`); descs.set(desc, rel);
    if (desc.length < 70 || desc.length > 320) warn(rel, `description is ${desc.length} chars`);
  }
  const canon = (s.match(/<link rel="canonical" href="([^"]*)"/) || [])[1];
  if (!is404) {
    if (!canon) err(rel, 'missing canonical');
    else if (canon !== site.origin + url) err(rel, `canonical ${canon} ≠ ${site.origin + url}`);
  }
  const robots = (s.match(/<meta name="robots" content="([^"]*)"/) || [])[1] || '';
  if (!site.allowIndexing && !robots.includes('noindex')) err(rel, 'indexing is off but page is indexable');
  if (site.allowIndexing && !is404 && !UNLISTED.has(url) && robots.includes('noindex')) err(rel, 'indexing is on but page is noindex');

  const h1s = (s.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) err(rel, `${h1s} <h1> elements`);
  if (!/<html lang="en">/.test(s)) err(rel, 'missing lang');
  if (!/<main id="main"/.test(s)) err(rel, 'missing <main id="main">');

  for (const m of s.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const j = JSON.parse(m[1]);
      if (j['@context'] !== 'https://schema.org') err(rel, 'JSON-LD missing @context');
      for (const n of j['@graph'] || [j]) if (!n['@type']) err(rel, 'JSON-LD node without @type');
    } catch (e) { err(rel, 'invalid JSON-LD: ' + e.message); }
  }

  for (const m of s.matchAll(/<img\b[^>]*>/g)) {
    const t = m[0];
    if (attr(t, 'alt') === undefined) err(rel, `img without alt: ${t.slice(0, 80)}`);
    if (!attr(t, 'width') || !attr(t, 'height')) err(rel, `img without width/height: ${attr(t, 'src')}`);
    const src = attr(t, 'src');
    if (src && src.startsWith('/') && !exists(src)) err(rel, `missing image ${src}`);
  }
  for (const m of s.matchAll(/\s(?:href|src|poster)="(\/[^"]*)"/g)) {
    const u = m[1].replace(/&amp;/g, '&');
    if (u.startsWith('//')) continue;
    if (!exists(u)) err(rel, `broken internal link ${u}`);
  }
  for (const m of s.matchAll(/<a\b[^>]*>/g)) if (!/\shref="/.test(m[0])) err(rel, `<a> without href: ${m[0].slice(0, 80)}`);
  for (const m of s.matchAll(/<(input|select|textarea)\b[^>]*>/g)) {
    const t = m[0];
    if (/type="(hidden|submit)"/.test(t) || /name="company"/.test(t)) continue;
    const id = attr(t, 'id');
    const wrapped = /type="radio"/.test(t);   // radios sit inside their <label>
    if (!wrapped && (!id || !s.includes(`for="${id}"`))) err(rel, `form field without a label: ${t.slice(0, 80)}`);
  }
}

// sitemap
const sm = readFileSync(join(OUT, 'sitemap.xml'), 'utf8');
const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
for (const l of locs) {
  if (!l.startsWith(site.origin)) err('sitemap.xml', `foreign URL ${l}`);
  else if (!exists(l.slice(site.origin.length))) err('sitemap.xml', `URL has no page: ${l}`);
}
for (const f of html) { const u = urlOf(f); if (!u.endsWith('404.html') && !UNLISTED.has(u) && !locs.includes(site.origin + u)) err('sitemap.xml', `page missing from sitemap: ${u}`); }
const robotsTxt = readFileSync(join(OUT, 'robots.txt'), 'utf8');
if (site.allowIndexing !== !/Disallow: \/\n/.test(robotsTxt)) err('robots.txt', 'does not match allowIndexing');

// redirects: emulate Vercel's first-match on the generated vercel.json
const vercel = JSON.parse(readFileSync(join(ROOT, 'vercel.json'), 'utf8'));
const toRe = src => new RegExp('^' + src
  .replace(/[.+?^${}|[\]\\]/g, c => (c === '(' || c === ')' ? c : '\\' + c))
  .replace(/:(\w+)\(([^)]*)\)/g, '($2)')
  .replace(/\/:(\w+)\*/g, '(?:/.*)?')
  .replace(/:(\w+)/g, '([^/]+)') + '/?$');
for (const [from, want] of OLD_URLS) {
  // Vercel's trailingSlash step runs first: /pages/contact → /pages/contact/, then redirects match
  const hit = vercel.redirects.find(r => toRe(r.source).test(withSlash(from)));
  if (!hit) { if (!exists(from)) err('redirects', `${from} has no redirect and no page`); continue; }
  if (hit.destination !== want) err('redirects', `${from} → ${hit.destination}, expected ${want}`);
  if (!exists(hit.destination)) err('redirects', `${from} → ${hit.destination} which does not exist`);
}
if (JSON.stringify(vercel) !== JSON.stringify(vercelConfig())) {
  err('vercel.json', 'out of date — replace vercel.json with the JSON printed below');
  console.log(JSON.stringify(vercelConfig(), null, 2));
}

for (const w of warns) console.log('warn  ' + w);
for (const e of errors) console.log('ERROR ' + e);
console.log(`\n${html.length} pages, ${locs.length} sitemap URLs, ${OLD_URLS.length} old URLs checked — ${errors.length} errors, ${warns.length} warnings`);
process.exit(errors.length ? 1 : 0);
