// Post-build step (WP3): internal links to pages are written with their trailing slash, as in the
// canonical URLs. Netlify answers /about with a 301 to /about/ (checked live on 7 Dec 2026), so a
// slashless link costs every visitor and crawler an extra redirect. Only hrefs that point to an
// existing directory page in dist are changed; anchors, files and external links are left alone.
// The same is done for absolute https://mulfinger.com/... page links in the llms files.
import { readdirSync, readFileSync, writeFileSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;
const isPage = (p) => existsSync(join(DIST, p, 'index.html'));
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
let changed = 0;
for (const f of walk(DIST).filter((f) => f.endsWith('.html'))) {
  const src = readFileSync(f, 'utf8');
  const out = src.replace(/href="\/([a-z0-9-]+)(#[^"]*)?"/g, (m, p, hash = '') => (isPage(p) ? (changed++, `href="/${p}/${hash}"`) : m));
  if (out !== src) writeFileSync(f, out);
}
for (const f of ['llms.txt', 'llms-full.txt'].map((x) => join(DIST, x)).filter(existsSync)) {
  const src = readFileSync(f, 'utf8');
  const out = src.replace(/https:\/\/mulfinger\.com\/([a-z0-9-]+)(?=[#)\s,.;:]|$)/gm, (m, p) => (isPage(p) ? (changed++, `https://mulfinger.com/${p}/`) : m));
  if (out !== src) writeFileSync(f, out);
}
console.log(`trailing-slash: ${changed} internal page links now point to their canonical address`);
