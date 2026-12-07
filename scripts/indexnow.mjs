// IndexNow helper for mulfinger.com (WP1B). Protocol: https://www.indexnow.org/documentation
//
//   node scripts/indexnow.mjs diff <oldDist> <newDist>   URLs added, changed or removed between two builds
//   node scripts/indexnow.mjs all <dist>                 every URL in the sitemap (manual full run)
//   node scripts/indexnow.mjs submit <urls.json>         POST the list to api.indexnow.org
//
// Only canonical URLs from the sitemap are considered, so noindex pages (thanks, legal, privacy),
// redirects, llms files and assets are never submitted. A page counts as changed when its HTML differs
// after removing fingerprinted asset names (/_astro/...) and ?v= cache tags, which change with styling
// but not with content. The submit step never exits with an error: a failed notification must not
// affect the deployment, which has already happened by then.
import { readFileSync, existsSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const HOST = 'mulfinger.com';
const KEY = '05728cfd347ffce834af279fdd643d69';
const [mode, a, b] = process.argv.slice(2);

const sitemapUrls = (dist) => {
  const index = join(dist, 'sitemap-index.xml');
  if (!existsSync(index)) return [];
  const parts = [...readFileSync(index, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].split('/').pop());
  return parts.flatMap((f) => [...readFileSync(join(dist, f), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
};
const fileFor = (dist, url) => {
  const path = new URL(url).pathname.replace(/\/$/, '');
  return path === '' ? join(dist, 'index.html') : join(dist, path, 'index.html');
};
const normalise = (html) => html.replace(/\/_astro\/[^"'\s)]+/g, '/_astro/').replace(/\?v=[\w.-]+/g, '').replace(/\s+/g, ' ');

if (mode === 'diff') {
  const before = new Set(sitemapUrls(a));
  const after = sitemapUrls(b);
  const out = [];
  for (const url of after) {
    if (!before.has(url)) { out.push(url); continue; }
    const f1 = fileFor(a, url), f2 = fileFor(b, url);
    if (!existsSync(f1) || !existsSync(f2) || normalise(readFileSync(f1, 'utf8')) !== normalise(readFileSync(f2, 'utf8'))) out.push(url);
  }
  for (const url of before) if (!after.includes(url)) out.push(url); // removed: search engines recrawl and see the 404 or redirect
  console.log(JSON.stringify(out));
} else if (mode === 'all') {
  console.log(JSON.stringify(sitemapUrls(a)));
} else if (mode === 'submit') {
  const urls = JSON.parse(readFileSync(a, 'utf8')).filter((u) => new URL(u).host === HOST).slice(0, 10000);
  if (!urls.length) { console.log('IndexNow: no changed canonical URLs, nothing submitted.'); process.exit(0); }
  console.log(`IndexNow: submitting ${urls.length} URL(s):\n${urls.join('\n')}`);
  const body = JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls });
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch('https://api.indexnow.org/indexnow', { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body });
      console.log(`IndexNow answered HTTP ${res.status} (attempt ${attempt}). 200 = received, 202 = received, key check pending.`);
      if (res.status === 200 || res.status === 202) process.exit(0);
      if (res.status < 500 && res.status !== 429) break; // 400, 403 and 422 will not fix themselves
    } catch (e) {
      console.log(`IndexNow request failed (attempt ${attempt}): ${e.message}`);
    }
    await new Promise((r) => setTimeout(r, attempt * 10000));
  }
  console.log('IndexNow: submission not confirmed. The deployment is unaffected; run the workflow manually later.');
  process.exit(0);
} else {
  console.error('Usage: node scripts/indexnow.mjs diff <oldDist> <newDist> | all <dist> | submit <urls.json>');
  process.exit(2);
}
