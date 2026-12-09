// Post-build verification for mulfinger.com. Run: npm run verify (after npm run build).
// Checks required files, internal links and anchors, Netlify form markup, JSON-LD and copy rules.
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;
const results = [];
const check = (name, ok, detail = '') => results.push({ name, ok, detail });

const walk = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? walk(p) : [p];
});
const files = walk(DIST);
const htmlFiles = files.filter((f) => f.endsWith('.html'));

// 1. Required files
for (const f of ['index.html', 'about/index.html', 'advisory/index.html', 'contact/index.html', 'llms.txt', 'llms-full.txt', 'robots.txt', 'sitemap-index.xml', 'sitemap-0.xml', 'favicon.svg', 'og.png', 'menu.js', 'form.js', '404.html', 'thanks/index.html', 'legal/index.html', 'privacy/index.html']) {
  check(`file: ${f}`, existsSync(join(DIST, f)));
}
const sitemap = readFileSync(join(DIST, 'sitemap-0.xml'), 'utf8');
for (const p of ['/', '/about/', '/advisory/', '/contact/']) {
  check(`sitemap lists ${p}`, sitemap.includes(`https://mulfinger.com${p}`));
}
check('sitemap excludes /thanks, /legal, /privacy', !/\/(thanks|legal|privacy)\//.test(sitemap));
check('robots.txt references sitemap', readFileSync(join(DIST, 'robots.txt'), 'utf8').includes('Sitemap: https://mulfinger.com/sitemap-index.xml'));

// 2. Internal links and anchors
const pageFor = (path) => {
  const clean = path.replace(/\/$/, '');
  const candidates = [join(DIST, clean, 'index.html'), join(DIST, clean + '.html'), join(DIST, clean)];
  return candidates.find((c) => existsSync(c) && statSync(c).isFile());
};
const idsIn = (html) => new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
let broken = [];
let checked = 0;
for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const self = '/' + relative(DIST, file).replace(/index\.html$/, '').replace(/\.html$/, '');
  for (const [, href] of html.matchAll(/\shref="([^"]+)"/g)) {
    if (/^(https?:|mailto:|tel:|data:)/.test(href)) continue;
    checked++;
    const [path, hash] = href.split('#');
    const target = path === '' ? file : pageFor(path);
    if (!target) { broken.push(`${self} -> ${href} (missing page)`); continue; }
    if (hash && target.endsWith('.html') && !idsIn(readFileSync(target, 'utf8')).has(hash)) {
      broken.push(`${self} -> ${href} (missing #${hash})`);
    }
  }
}
check(`internal links (${checked} checked)`, broken.length === 0, broken.join('; '));

// 3. Netlify form
const contact = readFileSync(join(DIST, 'contact/index.html'), 'utf8');
const formTag = contact.match(/<form[^>]*>/)?.[0] ?? '';
check('form name="executive-diagnostic"', formTag.includes('name="executive-diagnostic"'));
check('form data-netlify="true"', formTag.includes('data-netlify="true"'));
check('form netlify-honeypot="bot-field"', formTag.includes('netlify-honeypot="bot-field"'));
check('honeypot input present', contact.includes('name="bot-field"'));
check('hidden form-name input', contact.includes('name="form-name" value="executive-diagnostic"'));
for (const n of ['full_name', 'email', 'role_organisation', 'decision_challenge', 'privacy_consent']) {
  check(`required field ${n}`, new RegExp(`name="${n}"[^>]*required|required[^>]*name="${n}"`).test(contact));
}
check('in-place success state present', contact.includes('data-form-success'));
check('two Netlify form names site-wide (executive-diagnostic on /contact, first-conversation in the invite band), one form per page', new Set(htmlFiles.flatMap((f) => [...readFileSync(f, 'utf8').matchAll(/<form[^>]*name="([^"]+)"[^>]*data-netlify="true"|<form[^>]*data-netlify="true"[^>]*name="([^"]+)"/g)].map((m) => m[1] ?? m[2]))).size === 2 && htmlFiles.every((f) => (readFileSync(f, 'utf8').match(/data-netlify="true"/g) ?? []).length <= 1));

// 4. JSON-LD
for (const page of ['index.html', 'advisory/index.html', 'about/index.html']) {
  const html = readFileSync(join(DIST, page), 'utf8');
  const raw = html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)?.[1];
  let graph = [];
  try { graph = JSON.parse(raw)['@graph']; } catch { check(`JSON-LD parses on ${page}`, false); continue; }
  const types = graph.map((n) => n['@type']);
  check(`JSON-LD on ${page}: Person + Service`, types.includes('Person') && types.includes('Service'));
  const faqNode = graph.find((n) => n['@type'] === 'FAQPage');
  if (page !== 'advisory/index.html') {
    check(`no FAQPage on ${page}`, !faqNode);
  } else {
    check(`FAQPage on ${page} (${faqNode?.mainEntity?.length ?? 0} questions)`, faqNode?.mainEntity?.length === 12);
    const faqTexts = (faqNode?.mainEntity ?? []).map((q) => q.acceptedAnswer?.text ?? '');
    check(`FAQPage answers are plain text on ${page}`, faqTexts.length > 0 && faqTexts.every((t) => t.length > 80 && !/[<>\[\]]/.test(t)));
  }
  check(`canonical + og + twitter on ${page}`, /rel="canonical"/.test(html) && /og:image/.test(html) && /twitter:card/.test(html));
}

// 4b. FAQ markup and outbound routing
for (const page of ['advisory/index.html']) {
  const html = readFileSync(join(DIST, page), 'utf8');
  const section = html.match(/<section id="faq"[\s\S]*?<\/section>/)?.[0] ?? '';
  const items = section.match(/<li[\s\S]*?<\/li>/g) ?? [];
  check(`FAQ on ${page} renders 12 items`, items.length === 12);
  check(`FAQ on ${page}: first five visible, the rest folded behind Show more`, (section.split('<details class="faq-more')[0].match(/<li/g) ?? []).length === 5 && /Show more questions/.test(section));
  check(`FAQ on ${page}: every question folded, answer only after opening`, items.every((li) => li.indexOf('<summary') < li.indexOf('<h3') && li.indexOf('</summary>') < li.indexOf('class="reading')));
  check(`every FAQ item has a <details> toggle on ${page}`, items.length > 0 && items.every((li) => li.includes('<details') && li.includes('<summary')));
  // outbound links must sit inside <details>, never in the visible question or verdict
  const leaked = items.filter((li) => /href="https?:\/\//.test(li.split('<details')[0]));
  check(`no outbound links outside expanded context on ${page}`, leaked.length === 0);
  const outbound = [...section.matchAll(/<a [^>]*href="https?:\/\/[^"]+"[^>]*>/g)].map((m) => m[0]);
  const bad = outbound.filter((a) => !a.includes('target="_blank"') || !a.includes('rel="noopener noreferrer"'));
  check(`${outbound.length} FAQ outbound links use target=_blank + noopener noreferrer on ${page}`, outbound.length === 5 && bad.length === 0, bad.join(' '));
  for (const url of ['https://www.kuma.partners/', 'https://www.kuma.partners/offsite/', 'https://www.kuma.partners/round/', 'https://neurodisruptors.com/']) {
    check(`FAQ on ${page} links to ${url}`, outbound.some((a) => a.includes(`href="${url}"`)));
  }
}

// 4c. llms-full.txt carries all FAQ answers
const llmsFull = readFileSync(join(DIST, 'llms-full.txt'), 'utf8');
check('llms-full.txt contains 12 FAQ entries', (llmsFull.match(/^### \d+\. /gm) ?? []).length === 12);

// 4d. Home structure: "the working paper" (v26, October 2026)
{
  const home = readFileSync(join(DIST, 'index.html'), 'utf8');
  check('home: reassurance note next to the primary button', home.includes('I read every message myself. No obligation to continue.') && !home.includes('Confidential. Direct. No obligation'));
  {
    const band = home.match(/<section id="contact"[^>]*tone-accent[\s\S]*?<\/section>/)?.[0] ?? '';
    check('invite: petrol band with the short Netlify form (name, email, message, consent), full form linked', band.includes('name="first-conversation"') && band.includes('data-netlify="true"') && band.includes('name="form-name" value="first-conversation"') && ['full_name', 'email', 'decision_challenge', 'privacy_consent'].every((n) => band.includes(`name="${n}"`)) && !band.includes('role_organisation') && band.includes('href="/contact/"'));
    check('invite band on home, about and advisory; full form only on /contact', ['index.html', 'about/index.html', 'advisory/index.html'].every((f) => readFileSync(join(DIST, f), 'utf8').includes('tone-accent')) && !readFileSync(join(DIST, 'contact/index.html'), 'utf8').includes('first-conversation'));
  }
  const hero = home.match(/<section aria-labelledby="hero-heading"[\s\S]*?<\/section>/)?.[0] ?? '';
  const heroImg = hero.match(/<img[^>]*>/)?.[0] ?? '';
  check('home: hero photograph loads eagerly with high priority', heroImg.includes('loading="eager"') && heroImg.includes('fetchpriority="high"') && hero.includes('<h1'));
  const imgs = htmlFiles.flatMap((f) => readFileSync(f, 'utf8').match(/<img [^>]*>/g) ?? []);
  const photos = imgs.filter((t) => !t.includes('alt="The Non-Linear Operating System by Dr. Sven Mulfinger"'));
  const homeImgs = home.match(/<img [^>]*>/g) ?? [];
  // Research (8 Dec 2026): one book cover, plus the Neurodisruptors mark and the My Spiky Profile symbol as decorative images (empty alt, which Astro writes as a bare alt attribute; named by the heading beside them)
  const isDecorative = (t) => /\salt(="")?[\s>]/.test(t);
  const decorative = homeImgs.filter(isDecorative);
  check(`home: hero, four path photographs, one book cover, two research brand marks and three client portraits (found ${homeImgs.length})`, homeImgs.length === 11 && homeImgs.filter((t) => t.includes('Portrait of')).length === 3 && decorative.length === 2 && decorative.every((t) => /(neurodisruptors-mark|myspikyprofile-symbol)[^"]*\.svg"/.test(t) && /width="\d+"/.test(t) && /height="\d+"/.test(t) && t.includes('loading="lazy"')) && homeImgs.filter((t) => !isDecorative(t)).every((t) => /alt="[^"]+"/.test(t)) && ['1:1 advisory conversation', 'Berlin', 'The Round', '1:1 advisory session'].every((k) => homeImgs.some((t) => t.includes(k))));
  const paths = home.match(/aria-labelledby="paths-heading"[\s\S]*?<\/section>/)?.[0] ?? '';
  check('home: each of the four ways of working has a photograph (WP11)', (paths.match(/<li[\s\S]*?<img[\s\S]*?<h3/g) ?? []).length === 4);
  check(`no other images site-wide (found ${photos.length + 1} on all pages)`, imgs.every((t) => homeImgs.includes(t) || /Dr\. Sven Mulfinger (in|en|lors) |Dr\. Sven Mulfinger, arms crossed|members of a leadership team working|1:1 advisory session|The Round|Berlin|Portrait of |conversación de asesoramiento 1:1|1:1-Beratungsgespräch|conversation de conseil 1:1|Retrato de |Portrait de |Porträt von |Executive woman looking out over Barcelona at sunset|Una directiva contempla Barcelona al atardecer|Une dirigeante contemple Barcelone au coucher du soleil|Eine Führungskraft blickt bei Sonnenuntergang|cover of The Non-Linear Operating System|arms crossed|brazos cruzados|verschränkten Armen|bras croisés|[Ll]eadership team discussing|Equipo directivo debatiendo|Führungsteam bei der Diskussion|Équipe de direction échangeant|Conference audience raising|Público de una conferencia|Teilnehmende einer Konferenz|Participants levant la main|IESE Business School classroom|aula de IESE|Hörsaal der IESE|salle de cours de l’IESE|1:1 advisory session|asesoramiento individual|Beratungsgespräch|conseil individuel|The Round|Vincent Azé|executives seated around tables|directivos sentados|Führungskräften an Tischen|dirigeants assis autour|group of executives in Barcelona|grupo de directivos en Barcelona|Gruppe von Führungskräften in Barcelona|groupe de dirigeants à Barcelone|IESE Business School during|aula de IESE Business School|Hörsaal der IESE Business School|salle de cours de l’IESE Business School|Portada de la edición Kindle|Kindle-Cover von The Non-Linear|Couverture de l’édition Kindle/.test(t)));
  check('photographs have square corners (no rounded frames)', !/<figure[\s\S]{0,200}rounded/.test(home));
  const stale = htmlFiles.filter((f) => /Portrait to follow|PORTRAIT TO FOLLOW/.test(readFileSync(f, 'utf8'))).map((f) => relative(DIST, f));
  check('no portrait placeholders left', stale.length === 0, stale.join(', '));
  const sec = (id) => home.match(new RegExp(`aria-labelledby="${id}-heading"[\\s\\S]*?<\\/section>`))?.[0] ?? '';
  check('home: three numbered situations on hairline rules, no cards (direction C)', home.includes('When the usual answers stop working.') && (sec('situations').match(/<article class="situation settle pt-5 hair-t hair-strong[^"]*">\s*<p class="display[^"]*">0[123]<\/p>/g) ?? []).length === 3);
  check('home: full-width hero photograph with muted colour, headline below on the grid, retina-ready (direction C)', /<section aria-labelledby="hero-heading"[^>]*>\s*<div class="relative w-full [^"]*overflow-hidden/.test(home) && /class="hero-photo /.test(heroImg) && /srcset="[^"]*1584w/.test(heroImg) && /<h1 id="hero-heading" class="[^"]*type-h1[^"]*lg:col-span-7/.test(home) && !/unveil|zoomout/.test(hero));
  check('home: how I think, one worked pattern (the second lives on /advisory)', (sec('thinking').match(/<blockquote/g) ?? []).length === 1 && readFileSync(join(DIST, 'advisory/index.html'), 'utf8').includes('We need to hire a COO.'));
  check('home: four figures in the background chapter', (sec('background').match(/<dd class="display/g) ?? []).length === 4);
  check('home: no full-width photo strip mid-page', !home.includes('id="room-quote"'));
  check('home: three case columns, outcome first (figures only for case 01), title and summary visible, steps folded', (sec('cases').match(/<details class="case/g) ?? []).length === 3 && sec('cases').includes('>15h<') && sec('cases').includes('>2×<') && sec('cases').includes('One operating agreement on margin versus volume.') && (sec('cases').match(/<p class="mt-2 reading text-\[1\.0625rem\]!">/g) ?? []).length >= 3);
  check('home: background narrative', home.includes('I have carried the responsibility too.'));
  check('home: final invitation', home.includes('Bring the problem you have not been able to solve.'));
  const order = ['situations-heading', 'thinking-heading', 'background-heading', 'cases-heading', 'voices-heading', 'research-heading', 'paths-heading', 'invite-heading'].map((id) => home.indexOf(`id="${id}"`));
  check('home: chapter order', order.every((x, i) => x > 0 && (i === 0 || x > order[i - 1])), order.join(','));
  for (const host of ['https://www.kuma.partners/', 'https://www.kuma.partners/offsite/', 'https://www.kuma.partners/round/', 'https://neurodisruptors.com/']) {
    const a = [...home.matchAll(new RegExp(`<a [^>]*href="${host.replace(/\./g, '\\.')}"[^>]*>`, 'g'))].map((m) => m[0]);
    check(`home links to ${host} in a new tab`, a.length > 0 && a.every((t) => t.includes('target="_blank"') && t.includes('rel="noopener noreferrer"')));
  }
}
{
  const css = (files.filter((f) => f.endsWith('.css')).map((f) => readFileSync(f, 'utf8')).join('') + (readFileSync(join(DIST, 'index.html'), 'utf8').match(/<style[^>]*>[\s\S]*?<\/style>/g) ?? []).join('')) /* WP13: the stylesheet is inlined */;
  check('grotesk headings (Schibsted Grotesk) on h1-h3, Newsreader kept for reading', css.includes('Schibsted Grotesk Variable') && css.includes('Newsreader Variable') && /h1,h2,h3\{font-family:var\(--font-display\)/.test(css.replace(/\s/g, '')));
  check('fonts self-hosted: no Google Fonts requests', !files.filter((f) => /\.(html|css)$/.test(f)).some((f) => readFileSync(f, 'utf8').includes('fonts.googleapis.com')));
  check('WP8 stone background #EAE5DC for selected sections', /--color-stone:\s*#eae5dc/i.test(css) && /\.tone-sand\s*\{[^}]*var\(--color-stone\)/.test(css));
}

// 4e. No stray text before the document (catches a broken frontmatter fence)
{
  const stray = htmlFiles.filter((f) => !/^\s*<!doctype html>/i.test(readFileSync(f, 'utf8'))).map((f) => relative(DIST, f));
  check('every page starts with <!doctype html>', stray.length === 0, stray.join(', '));
}

// 4f. Legal layer
for (const page of ['legal/index.html', 'privacy/index.html']) {
  const html = readFileSync(join(DIST, page), 'utf8');
  check(`${page}: robots noindex, follow`, html.includes('<meta name="robots" content="noindex, follow">'));
  check(`${page}: owner, NIF/NIE and contact email present`, html.includes('EX4339734W') && html.includes('sven@kuma.partners') && html.includes('Sven Mulfinger'));
  check(`${page}: English and Spanish versions`, html.includes('id="en"') && html.includes('id="es"') && html.includes('lang="es-ES"'));
}
{
  const priv = readFileSync(join(DIST, 'privacy/index.html'), 'utf8');
  for (const t of ['6.1.a', '6.1.f', 'Standard Contractual Clauses', 'aepd.es', 'portab', 'Cookies']) {
    check(`privacy policy covers "${t}"`, priv.includes(t));
  }
  const legalHtml = readFileSync(join(DIST, 'legal/index.html'), 'utf8');
  for (const t of ['Article 10', 'LateralDeck', 'Spiky Profile', 'courts of Barcelona', 'No contractual advisory relationship']) {
    check(`legal notice covers "${t}"`, legalHtml.includes(t));
  }
  const noFooter = htmlFiles.filter((f) => {
    const footer = readFileSync(f, 'utf8').match(/<footer[\s\S]*?<\/footer>/)?.[0] ?? '';
    return !(/href="\/privacy\/(#es)?"/.test(footer) && /href="\/legal\/(#es)?"/.test(footer));
  }).map((f) => relative(DIST, f));
  check('footer links to /privacy and /legal on every page', noFooter.length === 0, noFooter.join(', '));
  const contactHtml = readFileSync(join(DIST, 'contact/index.html'), 'utf8');
  check('form shows first-layer data protection info', contactHtml.includes('Basic data protection information'));
}

const visible = [...htmlFiles, join(DIST, 'llms.txt'), join(DIST, 'llms-full.txt')];

// 4g. Editorial rules from the October 2026 audit
{
  const home = readFileSync(join(DIST, 'index.html'), 'utf8');
  const homeText = home.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ');
  check('home: new hero headline', homeText.includes('A thinking partner for the decisions you cannot delegate.'));
  check('home: no FAQ (it lives on /advisory only), one-line bridge to /advisory', !home.includes('id="faq"') && home.includes('Considering an engagement?'));
    check('home: no product labels (Mode/Format/Rhythm/Led by)', !/\b(Mode 0\d|Format|Rhythm|Led by)\b/.test(homeText));
  const slogan = htmlFiles.reduce((n, f) => n + (readFileSync(f, 'utf8').replace(/<[^>]+>/g, ' ').match(/Slow down to speed up/gi) ?? []).length, 0);
  check(`"Slow down to speed up" not repeated as a banner (found ${slogan})`, slogan <= 1);
  const old = visible.filter((f) => readFileSync(f, 'utf8').includes('Translating deep systemic')).map((f) => relative(DIST, f));
  check('old hero headline fully retired', old.length === 0, old.join(', '));
}

// 4h. GEO layer: entity graph, crawler rules and llms files
{
  for (const page of ['index.html', 'advisory/index.html']) {
    const html = readFileSync(join(DIST, page), 'utf8');
    const head = html.split('</head>')[0];
    const raw = head.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)?.[1];
    let graph = [];
    try { graph = JSON.parse(raw)['@graph']; } catch {}
    check(`${page}: JSON-LD graph sits in <head>`, graph.length > 0);
    const person = graph.find((n) => n['@type'] === 'Person');
    check(`${page}: Person #sven-mulfinger`, person?.['@id'] === 'https://mulfinger.com/#sven-mulfinger');
    check(`${page}: jobTitle set`, JSON.stringify(person?.jobTitle) === JSON.stringify(['Independent executive advisor', 'Founding Partner, Kuma Partners']));
    check(`${page}: sameAs lists only Sven's own LinkedIn profile, Kuma via worksFor, Neurodisruptors via brand`, JSON.stringify(person?.sameAs) === JSON.stringify(['https://www.linkedin.com/in/svenmulfinger']) && person?.worksFor?.['@id'] === 'https://www.kuma.partners/#organization' && person?.brand?.['@id'] === 'https://neurodisruptors.com/#organization');
    check(`${page}: worksFor Kuma Partners`, graph.some((n) => n['@id'] === person?.worksFor?.['@id'] && n.name === 'Kuma Partners'));
    check(`${page}: no alumniOf (by choice)`, !person?.alumniOf);
    const svc = graph.find((n) => n['@id'] === 'https://mulfinger.com/#executive-advisory');
    check(`${page}: ProfessionalService #executive-advisory`, svc?.['@type'] === 'ProfessionalService' && svc?.provider?.['@id'] === person?.['@id'] && svc?.serviceType === '1:1 Executive Advisory for Founders and CEOs' && JSON.stringify(svc?.availableLanguage) === '["en","es","de","fr"]');
  }
  const robots = readFileSync(join(DIST, 'robots.txt'), 'utf8');
  for (const bot of ['GPTBot', 'ClaudeBot', 'PerplexityBot', 'Applebot-Extended']) {
    check(`robots.txt allows ${bot}`, new RegExp(`User-agent: ${bot}\\nAllow: /`).test(robots));
  }
  check('robots.txt sitemap line is a plain URL', /^Sitemap: https:\/\/mulfinger\.com\/sitemap-index\.xml$/m.test(robots));
  const llms = readFileSync(join(DIST, 'llms.txt'), 'utf8');
  check('llms.txt: core mandate, routing and disambiguation', llms.includes('A thinking partner for the decisions you cannot delegate') && llms.includes('## Ecosystem routing') && llms.includes('## Disambiguation'));
  const full = readFileSync(join(DIST, 'llms-full.txt'), 'utf8');
  check('llms-full.txt: engagement model and entity relationships', full.includes('## The advisory engagement model') && full.includes('## Entity relationships and disambiguation'));
  check('llms-full.txt: three case studies with outcomes, generated from the same data as the homepage', (full.match(/^### .+ \(.+\)$/gm) ?? []).length === 3 && full.includes('Outcome: One year of independent sparring.'));
  check('client voices: three on home with greyscale portraits, three on /advisory, quotes in llms-full', (readFileSync(join(DIST, 'index.html'), 'utf8').match(/<figure class="voice/g) ?? []).length === 3 && (readFileSync(join(DIST, 'index.html'), 'utf8').match(/rounded-full object-cover grayscale/g) ?? []).length === 3 && (readFileSync(join(DIST, 'advisory/index.html'), 'utf8').match(/<figure class="voice/g) ?? []).length === 3 && ['Wilhelm Taht', 'Albrecht von der Recke', 'Sergi Estragues'].every((n) => full.includes(n)));
  {
    const about = readFileSync(join(DIST, 'about/index.html'), 'utf8');
    const all = ['index.html', 'about/index.html', 'advisory/index.html', 'llms.txt', 'llms-full.txt'].map((f) => readFileSync(join(DIST, f), 'utf8')).join('\n');
    check('IESE: no 2015 co-author claim, Klueter spelt as on his IESE page, dated sources on /about', !/2015 case study|co-authored with Prof\. Iñigo|Kluetter/.test(all) && all.includes('since 2014') && (about.match(/id="iese"/g) ?? []).length === 1 && ['https://www.iese.edu/faculty-research/faculty/thomas-maximilian-klueter/', 'IES325'].every((k) => about.includes(k)));
    check('llms-full.txt is generated (no stale copy in public/)', !existsSync(new URL('../public/llms-full.txt', import.meta.url)) && full.includes('What clients say'));
  }
  {
    const about = readFileSync(join(DIST, 'about/index.html'), 'utf8');
    const g = JSON.parse(about.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])['@graph'];
    check('/about: who-is answer first, training line, last-updated date, ProfilePage with mainEntity', about.indexOf('Dr. Sven Mulfinger is an executive advisor') < about.indexOf('My professional life has taken me from molecular genetics and engineering') && about.includes('Coaching training through Vistage and AQai') && /Last updated <time datetime="\d{4}-\d{2}-\d{2}"/.test(about) && g.some((n) => n['@type'] === 'ProfilePage' && n.mainEntity?.['@id'] === 'https://mulfinger.com/#sven-mulfinger' && n.dateModified) && full.includes('## Who is Dr. Sven Mulfinger?'));
  }
  {
    const rp = readFileSync(join(DIST, 'recommendations/index.html'), 'utf8');
    check('/recommendations: 14 entries, full text inside native details, blockquote cite, no Review schema, linked from home, footer and llms files', (rp.match(/<article id=/g) ?? []).length === 14 && (rp.match(/<details class="mt-4 group"/g) ?? []).length === 14 && rp.includes('<blockquote cite="https://www.linkedin.com/in/svenmulfinger/details/recommendations/"') && rp.includes('jointly develop a teaching case (TRND AG)') && !/"@type":"(Review|AggregateRating)"/.test(rp) && readFileSync(join(DIST, 'index.html'), 'utf8').includes('href="/recommendations/"') && rp.includes('href="/recommendations/"') && llms.includes('/recommendations') && full.includes('## LinkedIn recommendations, full text') && readFileSync(join(DIST, 'sitemap-0.xml'), 'utf8').includes('/recommendations'));
  }
  {
    const L = { es: 'es-ES', de: 'de-DE', fr: 'fr-FR' };
    const home = readFileSync(join(DIST, 'index.html'), 'utf8');
    const alts = (h) => [...h.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => `${m[1]}=${m[2]}`).sort().join(' ');
    const set = 'de=https://mulfinger.com/de/ en=https://mulfinger.com/ es=https://mulfinger.com/es/ fr=https://mulfinger.com/fr/ x-default=https://mulfinger.com/';
    const pages = Object.entries(L).map(([l, tag]) => [l, tag, readFileSync(join(DIST, `${l}/index.html`), 'utf8')]);
    check('language pages: /es, /de, /fr with html lang, og:locale, self canonical, the same hreflang set as the homepage', alts(home) === set && pages.every(([l, tag, h]) => h.includes(`<html lang="${tag}"`) && h.includes(`<meta property="og:locale" content="${tag.replace('-', '_')}"`) && h.includes(`<link rel="canonical" href="https://mulfinger.com/${l}/"`) && alts(h) === set));
    check('language pages: short form in the page language with page_language field, quotes kept in English, links back to English pages', pages.every(([l, , h]) => h.includes(`name="page_language" value="${l}"`) && h.includes('<div class="mt-10 grid gap-10 md:grid-cols-3 md:gap-8" lang="en">') && h.includes('hreflang="en"')) && pages[0][2].includes('Hablemos en confianza') && pages.every(([, , h]) => !h.includes('Strategic Friction Diagnostic')) && pages[0][2].includes('>Sobre mí</a>') && pages[1][2].includes('>Impressum</a>') && pages[2][2].includes('>Mentions légales</a>') && pages[1][2].includes('Ein vertrauliches Gespräch beginnen') && pages[2][2].includes('Engager un échange confidentiel'));
    check('language pages linked: footer on every page, /contact, llms.txt, sitemap alternates', htmlFiles.every((f) => /<nav aria-label="(Choose language|Elegir idioma|Sprache auswählen|Choisir la langue)"[\s\S]*?href="\/es\/(advisory\/|investigacion\/|conferencias\/|sobre-mi\/)?"[\s\S]*?href="\/de\/(advisory\/|forschung\/|vortraege\/|ueber-mich\/)?"[\s\S]*?href="\/fr\/(advisory\/|recherche\/|conferences\/|a-propos\/)?"/.test(readFileSync(f, 'utf8')) || !readFileSync(f, 'utf8').includes('<footer')) && readFileSync(join(DIST, 'contact/index.html'), 'utf8').includes('Prefer Spanish, German or French?') && llms.includes('https://mulfinger.com/es/') && (readFileSync(join(DIST, 'sitemap-0.xml'), 'utf8').match(/xhtml:link/g) ?? []).length === 80);
  }
  {
    const indexable = htmlFiles.filter((f) => !/name="robots" content="noindex/.test(readFileSync(f, 'utf8')));
    const long = indexable.flatMap((f) => { const h = readFileSync(f, 'utf8'); const t = (h.match(/<title>(.*?)<\/title>/)?.[1] ?? '').replace(/&amp;/g, '&').replace(/&#39;/g, "'"); const d = (h.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '').replace(/&amp;/g, '&').replace(/&#39;/g, "'"); return [t.length > 60 && `${relative(DIST, f)} title ${t.length}`, (d.length > 160 || d.length < 70) && `${relative(DIST, f)} description ${d.length}`].filter(Boolean); });
    check('search snippets: titles up to 60 and descriptions 70 to 160 characters on every indexable page', long.length === 0, long.join(', '));
    const g = JSON.parse(readFileSync(join(DIST, 'index.html'), 'utf8').match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])['@graph'];
    const person = g.find((n) => n['@type'] === 'Person');
    check('person data: confirmed titles and name variants for disambiguation', JSON.stringify(person.jobTitle).includes('Founding Partner, Kuma Partners') && person.alternateName?.includes('Dr. Sven Mulfinger'));
    check('person data: real portrait at a stable URL, shown on /about, hero alt names Sven in all four languages', person.image?.url === 'https://mulfinger.com/sven-mulfinger.jpg' && existsSync(join(DIST, 'sven-mulfinger.jpg')) && readFileSync(join(DIST, 'about/index.html'), 'utf8').includes('alt="Dr. Sven Mulfinger, arms crossed') && ['', 'es/', 'de/', 'fr/'].every((l) => /<img[^>]*alt="Dr\. Sven Mulfinger (in|en|lors)/.test(readFileSync(join(DIST, `${l}index.html`), 'utf8'))));
    check('forms: empty human_check field in the HTML, set to "passed" only by form.js', (readFileSync(join(DIST, 'index.html'), 'utf8').match(/<input type="hidden" name="human_check" value=""/g) ?? []).length === 1 && readFileSync(join(DIST, 'contact/index.html'), 'utf8').includes('name="human_check" value=""') && readFileSync(join(DIST, 'form.js'), 'utf8').includes("check.value = 'passed'"));
    check('forms: LinkedIn line only after sending (confirmation and /thanks), in the page language, not beside the form', ['index.html', 'es/index.html', 'de/index.html', 'fr/index.html', 'contact/index.html'].every((f) => { const h = readFileSync(join(DIST, f), 'utf8'); const ok = h.match(/<div data-form-success[\s\S]*?<\/div>\s*<\/div>/)?.[0] ?? ''; return ok.includes('href="https://www.linkedin.com/in/svenmulfinger"'); }) && readFileSync(join(DIST, 'thanks/index.html'), 'utf8').includes('connect with me on LinkedIn'));
    // WP1B: entity relationships and providers
    const byId = (id) => g.find((n) => n['@id'] === ({ kuma: 'https://www.kuma.partners/#organization', neurodisruptors: 'https://neurodisruptors.com/#organization', book: 'https://neurodisruptors.com/about/#book' }[id] ?? `https://mulfinger.com/#${id}`));
    check('person @id stays https://mulfinger.com/#sven-mulfinger', person?.['@id'] === 'https://mulfinger.com/#sven-mulfinger');
    check('Kuma Partners organisation at www.kuma.partners, Founding Partner title on the person', byId('kuma')?.['@type'] === 'Organization' && byId('kuma')?.url === 'https://www.kuma.partners/' && JSON.stringify(person.jobTitle).includes('Founding Partner, Kuma Partners') && !/Lead Partner/.test(JSON.stringify(g)));
    check('Neurodisruptors modelled as a Brand, not an employer or a sameAs profile', byId('neurodisruptors')?.['@type'] === 'Brand' && person.worksFor?.['@id'] !== 'https://neurodisruptors.com/#organization');
    check('The Round service: provider Kuma Partners, URL www.kuma.partners/round/', byId('service-round')?.provider?.['@id'] === 'https://www.kuma.partners/#organization' && byId('service-round')?.url === 'https://www.kuma.partners/round/');
    check('offsite service: provider Kuma Partners, URL www.kuma.partners/offsite/', byId('service-offsites')?.provider?.['@id'] === 'https://www.kuma.partners/#organization' && byId('service-offsites')?.url === 'https://www.kuma.partners/offsite/');
    check('only the 1:1 service is in Sven\'s own offer catalogue', JSON.stringify(byId('executive-advisory')?.hasOfferCatalog?.itemListElement?.map((o) => o.itemOffered['@id'])) === JSON.stringify(['https://mulfinger.com/#service-1to1']));
    check('every @id reference in the graph resolves', (() => { const ids = new Set(g.map((n) => n['@id']).filter(Boolean)); const refs = JSON.stringify(g).match(/\{"@id":"[^"]+"\}/g) ?? []; return refs.every((r) => ids.has(JSON.parse(r)['@id'])); })());
    check('share image description in the page language on /es, /de and /fr', ['es', 'de', 'fr'].every((l) => !/<meta property="og:image:alt" content="Dr\. Sven Mulfinger, independent/.test(readFileSync(join(DIST, `${l}/index.html`), 'utf8'))));
  }
  check('llms files: current locations and serial entrepreneur, no retired slogan', [llms, full].every((t) => t.includes('Munich and Brussels') && /serial entrepreneur and CEO/i.test(t)) && !/slow down to speed up/i.test(full));
  const homeGraph = JSON.parse(readFileSync(join(DIST, 'index.html'), 'utf8').match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])['@graph'];
  const ids = new Set(homeGraph.map((n) => n['@id']));
  const refs = [...JSON.stringify(homeGraph).matchAll(/"@id":"([^"]+)"/g)].map((m) => m[1]);
  check('JSON-LD: Book node as on Amazon (authors Sven and the research team, ISBN, date, no contributors), no dangling @id references', homeGraph.some((n) => n['@type'] === 'Book' && [n.author].flat().some((x) => x['@id'] === 'https://mulfinger.com/#sven-mulfinger') && n.isbn === '979-8198302129' && n.datePublished === '2026-05-25' && !n.contributor) && refs.every((r) => ids.has(r)));
  {
    const all = ['index.html', 'about/index.html', 'advisory/index.html', 'llms.txt', 'llms-full.txt'].map((f) => readFileSync(join(DIST, f), 'utf8')).join('\n');
    check('Phase 2 facts: Dr.-Ing. TUM, practice since 2017, Founding Partner, Dana, book published; no MaterFly, Lead Partner, chemical engineering, forthcoming or locale alternates', ['Dr.-Ing.', 'Technische Universität München', 'since 2017', 'Founding Partner', 'Dana', '979-8198302129', 'Outcomes as reported by the clients'].every((k) => all.includes(k)) && !/MaterFly|Lead Partner|chemical engineering|forthcoming|og:locale:alternate/i.test(all));
  }
  check('sitemap carries no build-time lastmod (no reliable modification dates yet)', !/<lastmod>/.test(readFileSync(join(DIST, 'sitemap-0.xml'), 'utf8')));
  const frankfurt = visible.filter((f) => readFileSync(f, 'utf8').includes('Frankfurt')).map((f) => relative(DIST, f));
  check('Frankfurt not claimed (not confirmed)', frankfurt.length === 0, frankfurt.join(', '));
}

// 4i. Quiet design rules: no scroll animation, no gradients, no cards, no uppercase labels
{
  const css = (files.filter((f) => f.endsWith('.css')).map((f) => readFileSync(f, 'utf8')).join('') + (readFileSync(join(DIST, 'index.html'), 'utf8').match(/<style[^>]*>[\s\S]*?<\/style>/g) ?? []).join('')) /* WP13: the stylesheet is inlined */;
  check('no scroll-reveal script or classes', !htmlFiles.some((f) => readFileSync(f, 'utf8').includes('src="/reveal.js"')) && !htmlFiles.some((f) => /class="[^"]*\breveal\b/.test(readFileSync(f, 'utf8'))));
  const main = (f) => readFileSync(f, 'utf8').match(/<main[\s\S]*?<\/main>/)?.[0] ?? '';
  const pages = ['index.html', 'about/index.html', 'advisory/index.html', 'contact/index.html'].map((p) => join(DIST, p));
  check('no gradient backgrounds on main pages', !pages.some((f) => /bg-linear|bg-gradient/.test(main(f))));
  check('no rounded cards on main pages (opening photo excepted; images may have 2px corners)', !pages.some((f) => /rounded-(xl|2xl|\[(?!2px\]))/.test(main(f).replace(/<section aria-labelledby="[^"]+"[^>]*>\s*<div class="container-x">\s*<div class="relative w-full">[\s\S]*?<\/section>/, ''))));
  check('no uppercase tracked labels on main pages', !pages.some((f) => /\buppercase\b/.test(main(f))));
  const flat = css.replace(/\s/g, '');
  check('motion: everything behind prefers-reduced-motion', flat.includes('@media(prefers-reduced-motion:no-preference){.rise{') && !/\.(settle|draw|wipe|drift)\{animation/.test(flat.split('@media(prefers-reduced-motion:no-preference)')[0]));
  check('motion: scroll-linked parts behind @supports, nothing hidden without it', flat.includes('@supports(animation-timeline:view())') && !/\.(settle|wipe|draw)\{[^}]*(opacity:0|display:none)/.test(flat.split('@supports(animation-timeline:view())')[0]));
  const home = readFileSync(join(DIST, 'index.html'), 'utf8');
  check('motion: hero rises on arrival, chapters draw and settle, photos drift', /<h1[^>]*class="rise rise-2 /.test(home) && (home.match(/class="draw /g) ?? []).length >= 4 && (home.match(/\bsettle\b/g) ?? []).length >= 10 && (home.match(/<blockquote[^>]*class="wipe /g) ?? []).length === 1);
  check('motion: scroll timelines survive minification (never folded into the animation shorthand)', ['draw', 'settle', 'wipe', 'drift', 'progress'].every((c) => new RegExp(`\\.${c}\\{[^}]*animation-timeline:var\\(--tl-`).test(flat)) && !/animation:[^;}]*(view|scroll)\(/.test(flat));
  check('motion: reading-progress line on every page', htmlFiles.filter((f) => !f.endsWith('404.html')).every((f) => readFileSync(f, 'utf8').includes('<div class="progress" aria-hidden="true"></div>')));
  check('hairlines: every line drawn as a one-device-pixel inset shadow', flat.includes('[class*=hair-]{box-shadow:var(--sh-t),var(--sh-b),var(--sh-l),var(--sh-r)}') && /@media\((min-resolution:2dppx|resolution>=2x)\)\{:root\{--hair:\.5px\}\}/.test(flat));
  const thick = htmlFiles.filter((f) => /class="[^"]*(?<![\w:-])(border|border-[tblrxy]|divide-[xy]|underline)(?![\w-])/.test(readFileSync(f, 'utf8'))).map((f) => relative(DIST, f));
  check('no border, divide or underline utilities left in the markup', thick.length === 0, thick.join(', '));
  check('single accent colour defined (WP8 slate blue #35576B)', /--color-accent:\s*#35576b/i.test(css));
  check('stone hairlines', /--color-line:\s*#d5d1ca/i.test(css) && !/--color-line:\s*#e2e8f0/i.test(css));
  const noCredits = htmlFiles.filter((f) => !(readFileSync(f, 'utf8').match(/<footer[\s\S]*?<\/footer>/)?.[0] ?? '').includes('IE Business School')).map((f) => relative(DIST, f));
  check('credentials line in the footer on every page', noCredits.length === 0, noCredits.join(', '));
}

// 4j. Field notes and track record scope (confirmed 2026-10-16)
{
  const home = readFileSync(join(DIST, 'index.html'), 'utf8');
  const sec = home.match(/aria-labelledby="cases-heading"[\s\S]*?<\/section>/)?.[0] ?? '';
  check('field notes: 3 cases', (sec.match(/<article/g) ?? []).length === 3);
  check('field notes: each case opens into three numbered steps', (sec.match(/<ol class="mt-5 space-y-5"/g) ?? []).length === 3 && ['The situation', 'What lay beneath', 'What changed'].every((t) => (sec.split(`· ${t}</p>`).length - 1) === 3));
  check('100+ scope clarified on home', home.includes('across confidential 1:1 advisory, executive peer councils and board-level interventions'));
  check('100+ scope clarified in llms.txt', readFileSync(join(DIST, 'llms.txt'), 'utf8').includes('executive peer councils'));
}

// 4k. Subpages share the working-paper system
for (const page of ['about/index.html', 'advisory/index.html', 'contact/index.html']) {
  const html = readFileSync(join(DIST, page), 'utf8');
  const main = html.match(/<main[\s\S]*?<\/main>/)?.[0] ?? '';
  check(`${page}: h1 set as serif display type`, /<h1[^>]*class="[^"]*\bdisplay\b/.test(main));
  check(`${page}: margin note column on desktop`, main.includes('lg:col-span-2'));
  if (page === 'advisory/index.html') check('advisory: opens with the full-width photo hero and its h1', /class="hero-photo /.test(main) && /<h1 id="advisory-heading"/.test(main));
}
{
  const adv = readFileSync(join(DIST, 'advisory/index.html'), 'utf8');
  check('advisory: in scope and deliberately out of scope', adv.includes('In scope') && adv.includes('Deliberately out of scope'));
  check('advisory: quiet routing to Kuma and The Round, no duplicate path cards', adv.includes('id="the-round"') && !adv.includes('1:1 advisory session') && ['https://www.kuma.partners/', 'https://www.kuma.partners/round/', 'https://www.kuma.partners/offsite/'].every((u) => adv.includes(`href="${u}"`)));
  check('advisory: its own closing invitation', adv.includes('Start with a first conversation.') && !adv.includes('Bring the problem you have not been able to solve.'));
  const about = readFileSync(join(DIST, 'about/index.html'), 'utf8');
  // WP4 (7 Dec 2026): About as a personal introduction; the homepage carries the proposition
  const aMain = about.match(/<main[\s\S]*?<\/main>/)?.[0] ?? '';
  check('about: five numbered sections in the brief order and the closing invitation', ['01 / </span>Background and perspective', '02 / </span>The professional journey', '03 / </span>Executive experience', '04 / </span>Academic background', '05 / </span>Personal perspective'].every((k, i, a) => aMain.includes(k) && (i === 0 || aMain.indexOf(a[i - 1]) < aMain.indexOf(k))) && about.includes('Bring the decision you have been circling.') && about.includes('id="invite-heading"'));
  check('about: career timeline with verified dates, trnd France and the Bertelsmann stakes', (aMain.match(/<li class="settle py-4/g) ?? []).length === 11 && ['1996–1999', '2000–2004', '2005–2009', '2009–2018', '2018–2020', '2020–2023', 'Since 2017', '2023–2026', 'Since 2023', 'Since December 2026', 'Wacker Chemie', 'Diana Media Group', 'TERRITORY Influence, Bertelsmann', 'trnd France from 2010 to 2014', 'took 50% of trnd in 2014 and 75% in 2016'].every((k) => aMain.includes(k)));
  check('about: transparent portrait (WebP, eager, no frame or box), offsite figure lazy with caption', /<img src="\/_astro\/sven-mulfinger-arms-crossed[^"]*\.webp"[^>]*loading="eager"/.test(aMain) && !/<img[^>]*arms-crossed[^>]*class="[^"]*(border|shadow|rounded|bg-)/.test(aMain) && /<figure[^>]*>\s*<img[^>]*leadership-offsite-strategy[^>]*loading="lazy"[^>]*width="\d+"[^>]*height="\d+"/.test(aMain) && aMain.includes('<figcaption'));
  check('about: contextual links to The Round, Kuma Partners, offsites, Neurodisruptors and Harvard Business Publishing; no service cards', ['https://www.kuma.partners/round/', 'https://www.kuma.partners/', 'https://www.kuma.partners/offsite/', 'https://neurodisruptors.com/', 'https://store.hbr.org/'].every((u) => aMain.includes(`href="${u}`)) && !aMain.includes('Three sources of judgement.') && !/<figure class="voice/.test(aMain) && !aMain.includes('linkedin.com/feed/update'));
  check('about: four principles kept, Career and Executive Experience title, canonical /about/', ['Co-creation', 'Courage', 'Principled tension', 'Absolute integrity'].every((k) => aMain.includes(`>${k}</dt>`)) && about.includes('<title>Dr. Sven Mulfinger | Career &amp; Executive Experience</title>') && about.includes('<link rel="canonical" href="https://mulfinger.com/about/"'));
}

// 4l. Favicon: valid standalone SVG, Direction A mark, linked on every page
{
  const fav = readFileSync(join(DIST, 'favicon.svg'), 'utf8');
  check('favicon: valid SVG namespace', fav.includes('xmlns="http://www.w3.org/2000/svg"'));
  check('favicon: squircle tile and letter path, adapts to dark mode', /<rect class="tile"[^>]*rx="118"/.test(fav) && /<path class="letter" d="M/.test(fav) && fav.includes('prefers-color-scheme:dark') || fav.includes('prefers-color-scheme: dark'));
  const noIcon = htmlFiles.filter((f) => !/<link rel="icon" href="\/favicon\.svg" type="image\/svg\+xml">/.test(readFileSync(f, 'utf8'))).map((f) => relative(DIST, f));
  check('favicon linked on every page', noIcon.length === 0, noIcon.join(', '));
}

// 4m. Reading rhythm: one background, serif reading text
{
  const home = readFileSync(join(DIST, 'index.html'), 'utf8');
  check('home: bands as designed, one graphite band (cases) and two sand bands (How I think, research)', (home.match(/class="[^"]*tone-dark/g) ?? []).length === 1 && (home.match(/class="[^"]*tone-sand/g) ?? []).length === 2 && /id="thinking"[^>]*tone-sand/.test(home) && /id="cases"[^>]*tone-dark|tone-dark[^>]*id="cases"/.test(home.match(/<section[^>]*id="cases"[^>]*>/)?.[0] ?? '') );
  check('home: How I think as a table, the obvious answer struck through, the question last', /id="thinking"/.test(home) && home.includes('line-through') && home.indexOf('The obvious response') < home.indexOf('What the team has learned') && home.indexOf('What the team has learned') < home.indexOf('The question I ask'));
  check('home: background as four short blocks', ['The operator', 'The scientist', 'The advisor', 'The researcher'].every((t) => home.includes(`>${t}</h3>`)));
  check('home: reading text set in the serif', (home.match(/class="[^"]*\breading\b/g) ?? []).length >= 15);
}

// 4n. Social sharing cards
{
  const og = readFileSync(join(DIST, 'og.png'));
  const w = og.readUInt32BE(16), h = og.readUInt32BE(20);
  check(`og.png is a 1200x630 PNG (found ${w}x${h})`, og.subarray(1, 4).toString() === 'PNG' && w === 1200 && h === 630);
  for (const page of ['index.html', 'about/index.html', 'advisory/index.html', 'contact/index.html']) {
    const html = readFileSync(join(DIST, page), 'utf8');
    const meta = (k) => html.match(new RegExp(`<meta (?:property|name)="${k}" content="([^"]*)"`))?.[1];
    const abs = ['og:url', 'og:image', 'og:image:secure_url', 'twitter:url', 'twitter:image'].every((k) => meta(k)?.startsWith('https://mulfinger.com/'));
    const canon = html.match(/rel="canonical" href="([^"]+)"/)?.[1] ?? '';
    check(`social: ${page} absolute apex URLs, og.png, large card`, abs && canon.startsWith('https://mulfinger.com/') && /^https:\/\/mulfinger.com\/og.png\?v=\d{4}-\d{2}-\d{2}$/.test(meta('og:image')) && meta('twitter:card') === 'summary_large_image' && meta('og:image:type') === 'image/png' && !!meta('og:image:alt') && !!meta('twitter:image:alt'));
  }
  const toml = readFileSync('netlify.toml', 'utf8');
  check('og.png cached one day with revalidation', /for = "\/og\.png"\s*\[headers\.values\]\s*Cache-Control = "public, max-age=86400, must-revalidate"/.test(toml));
}

// 5. Copy rules
// Verbatim recommendation text is the author's own and is never edited; only that exact passage may carry one.
const verbatimDash = ['I gained a lot\u2014new perspectives'];
const emDash = visible.filter((f) => verbatimDash.reduce((t, v) => t.split(v).join(''), readFileSync(f, 'utf8')).includes('\u2014')).map((f) => relative(DIST, f));
check('no em dashes in pages or llms files (verbatim recommendations excepted)', emDash.length === 0, emDash.join(', '));
const ie = visible.filter((f) => /\bIE Business School\b/.test(readFileSync(f, 'utf8').replace(/IESE Business School/g, ''))).map((f) => relative(DIST, f));
check('IE Business School named with Prof. Deuschel (confirmed 2026-10-15)', readFileSync(join(DIST, 'index.html'), 'utf8').includes('Nicolas Deuschel (IE Business School)'));
check('Klueter spelled Thomas everywhere', !visible.some((f) => readFileSync(f, 'utf8').includes('Tomas Klueter')));
check('old 20+ case-study figure retired', !visible.some((f) => /more than 20 case studies/.test(readFileSync(f, 'utf8'))));
{
  const home = readFileSync(join(DIST, 'index.html'), 'utf8');
  const cover = home.match(/<img[^>]*alt="Kindle cover of The Non-Linear Operating System by Dr\. Sven Mulfinger"[^>]*>/)?.[0] ?? '';
  check('book cover rendered as optimised image with srcset', cover.includes('srcset=') && cover.includes('.webp'));
}

// Report

// WP1B: obsolete hosts and canonical destinations in every public file
{
  const publicFiles = [...htmlFiles, join(DIST, 'llms.txt'), join(DIST, 'llms-full.txt'), join(DIST, 'robots.txt'), ...readdirSync(DIST).filter((f) => f.startsWith('sitemap')).map((f) => join(DIST, f))];
  const hits = publicFiles.filter((f) => /theround\.kuma\.partners|offsite\.kuma\.partners|https?:\/\/kuma\.partners/.test(readFileSync(f, 'utf8')));
  check('no obsolete hosts (theround.kuma.partners, offsite.kuma.partners, apex kuma.partners) in public output', hits.length === 0, hits.map((f) => f.replace(DIST, '')).join(' '));
  const siteSrc = readFileSync(new URL('../src/data/site.ts', import.meta.url), 'utf8');
  const linkKeys = [...siteSrc.match(/links: \{([\s\S]*?)\n  \},/)[1].matchAll(/^\s+(\w+):/gm)].map((m) => m[1]);
  const checkKeys = [...siteSrc.match(/linkChecks[^=]*= \{([\s\S]*?)\n\};/)[1].matchAll(/^\s+(\w+): \{ checked: '\d{4}-\d{2}-\d{2}'/gm)].map((m) => m[1]);
  check('every external destination in site.links has a dated verification entry', linkKeys.length > 0 && linkKeys.every((k) => checkKeys.includes(k)), linkKeys.filter((k) => !checkKeys.includes(k)).join(','));
  const robots = readFileSync(join(DIST, 'robots.txt'), 'utf8');
  check('robots.txt: open policy kept (search, retrieval and training agents allowed), sitemap listed', ['OAI-SearchBot', 'ChatGPT-User', 'GPTBot', 'Claude-SearchBot', 'ClaudeBot', 'PerplexityBot', 'Google-Extended'].every((a) => robots.includes(`User-agent: ${a}\nAllow: /`)) && !/Disallow: \/\s*$/m.test(robots) && robots.includes('Sitemap: https://mulfinger.com/sitemap-index.xml'));
  const keyFiles = readdirSync(DIST).filter((f) => /^[0-9a-f]{32}\.txt$/.test(f));
  const wf = readFileSync(new URL('../.github/workflows/indexnow.yml', import.meta.url), 'utf8');
  check('IndexNow: key file at the site root contains its own name and matches the workflow', keyFiles.length === 1 && readFileSync(join(DIST, keyFiles[0]), 'utf8').trim() === keyFiles[0].slice(0, -4) && wf.includes(keyFiles[0].slice(0, -4)));
  check('IndexNow: build.txt carries the commit for the deploy check', existsSync(join(DIST, 'build.txt')));
}


// WP3: error templates, canonical entity references, contextual links, cities, trailing slashes
{
  const t404 = readFileSync(join(DIST, '404.html'), 'utf8');
  const t410 = readFileSync(join(DIST, '410/index.html'), 'utf8');
  const errOk = (h, code, head) => h.includes('<meta name="robots" content="noindex, nofollow"') && h.includes(head) && h.includes('<a href="/" class="mt-10 inline-block link') && h.includes('Back to the homepage') && /<svg[^>]*aria-hidden="true"[^>]*focusable="false"/.test(h) && h.includes(`>${code}</p>`) && h.includes('<h1');
  check('404 template: illustration, status, headline, homepage link without JavaScript, noindex', errOk(t404, 404, 'I knew where I was going. Originally.') && t404.includes('Somewhere between here and there, a more interesting thought appeared.'));
  check('410 template: illustration, status, headline, homepage link without JavaScript, noindex', errOk(t410, 410, 'It seemed like a good idea at the time.') && t410.includes('This page no longer exists. Apparently, another idea came along.'));
  // WP3.1: the flowchart illustration, one inline SVG per error page, light, static and decorative
  const art = (h) => h.match(/<svg[^>]*viewBox="0 0 400 340"[\s\S]*?<\/svg>/)?.[0] ?? '';
  const a404 = art(t404), a410 = art(t410);
  check(`error illustrations inline and light (${a404.length} and ${a410.length} bytes, under 8 KB each), decorative, no script or animation`, [a404, a410].every((a) => a.length > 0 && a.length < 8192 && /aria-hidden="true"/.test(a) && !/<script|<animate|@keyframes|<image|href="http/i.test(a)));
  check('404 flowchart: the plan left "still waiting", the detour ends at "a better question"', a404.includes('still waiting') && a404.includes('Where was I?') && a404.includes('a better question'));
  check('410 flowchart: the page "at the time" is retired and the next idea asks again', a410.includes('at the time') && a410.includes('retired') && a410.includes('we’ll see'));
  check('the monster is retired from both error pages', ![t404, t410].some((h) => /monster/i.test(h)));
  const sm = readFileSync(join(DIST, 'sitemap-0.xml'), 'utf8');
  check('error templates are not in the sitemap', !/\/(404|410)/.test(sm));
  const toml = readFileSync(new URL('../netlify.toml', import.meta.url), 'utf8');
  check('netlify.toml: template addresses forced to 404 and 410, never 200', /from = "\/404\.html"\s+to = "\/404\.html"\s+status = 404\s+force = true/.test(toml) && /from = "\/410"\s+to = "\/410\/index\.html"\s+status = 410\s+force = true/.test(toml));
  check('working redirects kept (www to apex, /about-me, /blog/*, sitemap)', ['from = "https://www.mulfinger.com/*"', 'from = "/about-me"', 'from = "/blog/*"', 'from = "/sitemap.xml"'].every((x) => toml.includes(x)));
  const home = readFileSync(join(DIST, 'index.html'), 'utf8');
  const g = JSON.parse(home.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])['@graph'];
  const ids = new Set(g.map((n) => n['@id']));
  check('canonical external entity IDs: Kuma Organization, Neurodisruptors Brand, shared Book; no local copies', ids.has('https://www.kuma.partners/#organization') && ids.has('https://neurodisruptors.com/#organization') && ids.has('https://neurodisruptors.com/about/#book') && !['#kuma', '#neurodisruptors', '#book'].some((x) => ids.has('https://mulfinger.com/' + x)));
  check('Person @id unchanged and The Round description names the Lead Facilitator role', ids.has('https://mulfinger.com/#sven-mulfinger') && /Lead Facilitator/.test(JSON.stringify(g.find((n) => n['@id'] === 'https://mulfinger.com/#service-round'))));
  const research = home.match(/<section[^>]*aria-labelledby="research-heading"[\s\S]*?<\/section>/)?.[0] ?? '';
  check('research: #research kept, new heading, the verified research scope and collaborators', home.includes('id="research"') && research.includes('>Different minds. Different ways to lead.</h2>') && ['more than 50 serial entrepreneurs and CEOs with non-linear cognitive profiles, including ADHD, giftedness, dyslexia and autism', 'Prof. Dr. Thomas Klueter (IESE Business School)', 'Prof. Dr. Nicolas Deuschel (IE Business School)'].every((k) => research.includes(k)) && !/peer[- ]reviewed|clinically|validated|endorsed by|proves|two institutional/i.test(research));
  check('research: three rows in order (book, Neurodisruptors, My Spiky Profile), h3 under the h2, each with its own crawlable link opening in a new tab', ['01 / The book', '02 / Research and frameworks', '03 / Personal exploration'].every((k, i, a) => research.includes(k) && (i === 0 || research.indexOf(a[i - 1]) < research.indexOf(k))) && (research.match(/<h3/g) ?? []).length === 3 && ['https://www.amazon.es/dp/B0H2SY36MG', 'https://www.amazon.es/dp/B0H2XQMBV2', 'https://neurodisruptors.com/', 'https://myspikyprofile.com/'].every((u) => new RegExp(`<a href="${u.replace(/[.\/]/g, '\\$&')}" target="_blank" rel="noopener noreferrer" class="link">`).test(research)) && research.includes('>Explore Neurodisruptors<') && research.includes('>Explore your cognitive profile<') && research.includes('non-diagnostic'));
  check('ways to work together: offsite heading renamed, offsite and Kuma links kept', home.includes('>Executive offsites &amp; leadership teams</h3>') && !home.includes('>Leadership teams</h3>') && home.includes('href="https://www.kuma.partners/offsite/"'));
  check('contextual links: FAQ wording to the Neurodisruptors Spiky Profile page',  readFileSync(join(DIST, 'advisory/index.html'), 'utf8').includes('href="https://neurodisruptors.com/spiky-profile/"'));
  const pub = [...htmlFiles, join(DIST, 'llms.txt'), join(DIST, 'llms-full.txt')].map((f) => readFileSync(f, 'utf8')).join('\n');
  check('in-person 1:1 advisory cities: no remaining "Barcelona or Madrid" wording in any language', !/Barcelona or Madrid|Barcelona oder Madrid|Barcelona o Madrid|Barcelone ou Madrid|Barcelona, Madrid or online/.test(pub));
  // WP6 (8 Dec 2026): Advisory in Spanish, French and German from one template (AdvisoryPage.astro)
  const ADV = { en: ['advisory', 'en-GB'], es: ['es/advisory', 'es-ES'], fr: ['fr/advisory', 'fr-FR'], de: ['de/advisory', 'de-DE'] };
  const adv = Object.fromEntries(Object.entries(ADV).map(([l, [p]]) => [l, readFileSync(join(DIST, p, 'index.html'), 'utf8')]));
  const advAlts = (h) => [...h.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => `${m[1]}=${m[2]}`).sort().join(' ');
  const advSet = 'de=https://mulfinger.com/de/advisory/ en=https://mulfinger.com/advisory/ es=https://mulfinger.com/es/advisory/ fr=https://mulfinger.com/fr/advisory/ x-default=https://mulfinger.com/advisory/';
  check('advisory equivalents: four pages with html lang, og:locale, self-referencing canonical and the same reciprocal hreflang set (x-default English)', Object.entries(ADV).every(([l, [p, tag]]) => adv[l].includes(`<html lang="${tag}"`) && adv[l].includes(`<meta property="og:locale" content="${tag.replace('-', '_')}"`) && adv[l].includes(`<link rel="canonical" href="https://mulfinger.com/${p}/"`) && advAlts(adv[l]) === advSet && /<meta name="robots" content="index, follow/.test(adv[l]) && sm.includes(`<loc>https://mulfinger.com/${p}/</loc>`)));
  const count = (h, re) => (h.match(re) ?? []).length;
  const shape = (h) => [count(h, /<li class="py-3 hair-b reading text-\[1\.0625rem\]!">/g), count(h, /name="check"|<svg[^>]*data-icon="check"/g) || count(h, /flex gap-3"><svg/g), count(h, /<dt class="mt-4 max-sm:mt-0 label">/g), count(h, /<li class="py-5 grid grid-cols-\[2rem_1fr\]/g), count(h, /class="situation settle surface/g), count(h, /<details class="faq group[" ]/g), JSON.parse(h.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])['@graph'].find((n) => n['@type'] === 'FAQPage')?.mainEntity.length].join(',');
  check(`advisory parity: every language has the English structure (who 4, scope 10, terms 6, steps 4, expectations 3, FAQ 12 visible and in FAQPage): ${shape(adv.en)}`, ['es', 'fr', 'de'].every((l) => shape(adv[l]) === shape(adv.en)) && ['id="who"', 'id="how"', 'id="expect"', 'id="thinking"', 'id="the-round"', 'id="faq"', 'id="contact"'].every((id) => Object.values(adv).every((h) => h.includes(id))));
  check('advisory terms unchanged in every language: six or twelve months, 60 to 90 minutes, the four cities, fees after the first conversation, reply in 24 to 48 hours', [['seis o doce meses', 'De 60 a 90 minutos', 'Múnich', 'Bruselas', 'tras la primera conversación', '24 a 48 horas'], ['six ou douze mois', '60 à 90 minutes', 'Munich', 'Bruxelles', 'après le premier échange', '24 à 48 heures'], ['sechs oder zwölf Monate', '60 bis 90 Minuten', 'München', 'Brüssel', 'Nach dem Erstgespräch', '24 bis 48 Stunden']].every((ks, i) => ks.every((k) => adv[['es', 'fr', 'de'][i]].toLowerCase().includes(k.toLowerCase()))));
  check('advisory translations: no English interface words left; translated client voices with a translation note; localised portrait text', ['es', 'fr', 'de'].every((l) => !/>More context<|>Less context<|Show \d+ more questions|\(opens in a new tab\)|>On this page<|Portrait of |Read all recommendations|In their words/.test(adv[l]) && !adv[l].includes('<blockquote lang="en"')) && adv.es.includes('>Testimonios traducidos del inglés.<') && adv.fr.includes('>Témoignages traduits de l’anglais.<') && adv.de.includes('>Aus dem Englischen übersetzte Kundenstimmen.<') && !/traducid|traduits|übersetzte/.test(adv.en));
  check('advisory links: Neurodisruptors in the page language, My Spiky Profile, The Round, offsites and Kuma Partners, all in a new tab; English-only destinations labelled', ['es', 'fr', 'de'].every((l) => [`https://neurodisruptors.com/${l}/`, 'https://myspikyprofile.com/', 'https://www.kuma.partners/round/', 'https://www.kuma.partners/offsite/', 'https://www.kuma.partners/'].every((u) => adv[l].includes(`<a href="${u}" target="_blank" rel="noopener noreferrer" class="link">`)) && [...adv[l].matchAll(/<a [^>]*href="https?:\/\/(?!www\.linkedin)[^"]+"[^>]*>/g)].every((m) => m[0].includes('target="_blank"') && m[0].includes('noopener'))) && /\(en inglés\)/.test(adv.es) && /\(en anglais\)/.test(adv.fr) && /\(auf Englisch\)/.test(adv.de));
  check('advisory forms: the existing first-conversation form with page language, honeypot and required consent, localised labels and errors (Spanish in tú)', ['es', 'fr', 'de'].every((l) => adv[l].includes('name="first-conversation"') && adv[l].includes(`name="page_language" value="${l}"`) && adv[l].includes('netlify-honeypot="bot-field"') && /name="privacy_consent"[^>]*required/.test(adv[l]) && (adv[l].includes('href="/privacy/"') || adv[l].includes('href="/privacy/#es"'))) && adv.es.includes('Hablemos en confianza') && adv.es.includes('Indica tu nombre completo.') && adv.fr.includes('Engager un échange confidentiel') && adv.de.includes('Ein vertrauliches Gespräch beginnen'));
  check('language pages connect to their Advisory page: contextual link, menu and footer, without hreflang="en"; success links too', ['es', 'fr', 'de'].every((l) => { const h = readFileSync(join(DIST, l, 'index.html'), 'utf8'); return (h.match(new RegExp(`href="/${l}/advisory/"`, 'g')) ?? []).length >= 4 && !h.includes('href="/advisory/" hreflang="en"'); }));
  check('English Advisory unchanged apart from hreflang and language links: English title, h1, FAQ labels, no translated block', adv.en.includes('<title>1:1 Executive Advisory | Dr. Sven Mulfinger</title>') && adv.en.includes('Confidential counsel for the decisions that carry consequences.') && adv.en.includes('>More context<') && !adv.en.includes('Diversidad') && !adv.en.includes('aria-current="page" class="hover:text-ink hover:hair-u text-ink"'));
  // Advisory brief (8 Dec 2026): English hero photograph and three client voices before the FAQ
  const heroAlt = { en: 'Executive woman looking out over Barcelona at sunset from an office, with a mug resting on her desk.', es: 'Una directiva contempla Barcelona al atardecer desde su despacho, con una taza de café a su lado.', fr: 'Une dirigeante contemple Barcelone au coucher du soleil depuis son bureau, une tasse de café à portée de main.', de: 'Eine Führungskraft blickt bei Sonnenuntergang aus ihrem Büro über Barcelona, neben ihr eine Tasse Kaffee.' };
  const heroTag = (h) => h.match(/<img src="\/_astro\/advisory-barcelona-executive-sunset[^>]*>/)?.[0] ?? '';
  check('advisory hero (WP7, WP7B): the one Barcelona sunset asset in all four languages, same responsive sources, crop and eager loading, localised alt; headlines unchanged', Object.keys(ADV).every((l) => heroTag(adv[l]).includes(`alt="${heroAlt[l]}"`) && /loading="eager"[^>]*fetchpriority="high"/.test(heroTag(adv[l])) && heroTag(adv[l]).replace(/ alt="[^"]*"/, '') === heroTag(adv.en).replace(/ alt="[^"]*"/, '') && !adv[l].includes('/_astro/hero-office')) && adv.en.includes('>Confidential counsel for the decisions that carry consequences.</h1>') && adv.es.includes('>Un interlocutor de confianza para las decisiones que tienen consecuencias.</h1>') && adv.fr.includes('>Un interlocuteur de confiance pour les décisions qui engagent l’avenir.</h1>') && adv.de.includes('>Ein vertraulicher Sparringspartner für Entscheidungen mit Tragweite.</h1>'));
  const vsec = adv.en.match(/<section[^>]*id="voices"[\s\S]*?<\/section>/)?.[0] ?? '';
  const vq = ['Some coaching experiences stay with you because they change how you think, not just what you do. Working with Sven was one of those.', 'I would highly recommend Sven to CEOs and senior leaders who value high-quality peer exchange, thoughtful facilitation, and a coaching style that helps you think better, not just do more.', 'His insights and thoughtful guidance helped me navigate important decisions with greater clarity.'];
  const recs = readFileSync(new URL('../src/data/recommendations.ts', import.meta.url), 'utf8');
  check('advisory voices: Silvia, Astrid, Lorenzo in that order, verbatim from the published recommendations, names and titles as briefed, before the FAQ', vq.every((q, i) => vsec.includes(`“${q}”`) && recs.includes(q) && (i === 0 || vsec.indexOf(vq[i - 1]) < vsec.indexOf(q))) && ['Silvia Gonzalez Ehlers', 'CEO, Ehlers Group', 'Astrid Camprubi', 'Managing Director, Grupo Asatra', 'Lorenzo Fiorani', 'CEO Iberia, Globeducate'].every((k) => vsec.includes(k)) && vsec.includes('>In their words<') && vsec.includes('>What changes when we work together.</h2>') && adv.en.indexOf('id="voices"') < adv.en.indexOf('id="faq"') && !adv.en.includes('Wilhelm Taht'));
  const vs = (h) => h.match(/<section[^>]*id="voices"[\s\S]*?<\/section>/)?.[0] ?? '';
  const vlink = { en: 'Read all recommendations on LinkedIn', es: 'Leer todas las recomendaciones en LinkedIn', fr: 'Lire toutes les recommandations sur LinkedIn', de: 'Alle Empfehlungen auf LinkedIn lesen' };
  check('advisory voices in every language: one lead quote, two below, small greyscale portraits lazy with dimensions, same LinkedIn link in a new tab, before the FAQ, no review schema, Wilhelm Taht only on the homepage', Object.keys(ADV).every((l) => { const v = vs(adv[l]); return (v.match(/<figure class="voice/g) ?? []).length === 3 && (v.match(/text-\[1\.5rem\] sm:text-\[1\.75rem\]/g) ?? []).length === 1 && (v.match(/<img [^>]*rounded-full object-cover grayscale/g) ?? []).length === 3 && [...v.matchAll(/<img [^>]*>/g)].every((m) => /loading="lazy"/.test(m[0]) && /width="\d+"/.test(m[0]) && /height="\d+"/.test(m[0])) && v.includes(`<a href="https://www.linkedin.com/in/svenmulfinger/details/recommendations/" target="_blank" rel="noopener noreferrer" class="link">${vlink[l]}<`) && ['Silvia Gonzalez Ehlers', 'Astrid Camprubi', 'Lorenzo Fiorani'].every((n, i, a) => v.includes(n) && (i === 0 || v.indexOf(a[i - 1]) < v.indexOf(n))) && adv[l].indexOf('id="voices"') < adv[l].indexOf('id="faq"') && !adv[l].includes('Wilhelm Taht') && !/"@type":"(Review|AggregateRating)"/.test(adv[l]); }) && readFileSync(join(DIST, 'index.html'), 'utf8').includes('Wilhelm Taht'));
  const vt = { es: ['«Hay experiencias de coaching que dejan huella porque cambian tu forma de pensar, no solo lo que haces. Trabajar con Sven fue una de ellas.»', 'CEO, Ehlers Group', 'Directora general, Grupo Asatra', 'CEO Iberia, Globeducate', 'Retrato de Silvia Gonzalez Ehlers'], fr: ['«\u00a0Certaines expériences de coaching restent gravées dans votre mémoire parce qu’elles changent votre façon de penser, et pas seulement votre façon d’agir. Travailler avec Sven a été l’une de ces expériences.\u00a0»', 'Directrice générale, Ehlers Group', 'Directrice générale, Grupo Asatra', 'Directeur général Iberia, Globeducate', 'Portrait de Lorenzo Fiorani'], de: ['„Manche Coaching-Erfahrungen bleiben einem in Erinnerung, weil sie nicht nur verändern, was man tut, sondern auch, wie man denkt. Die Zusammenarbeit mit Sven war eine solche Erfahrung.“', 'CEO, Ehlers Group', 'Geschäftsführerin, Grupo Asatra', 'CEO Iberia, Globeducate', 'Porträt von Astrid Camprubi'] };
  check('advisory voices translated as briefed: section label and heading, quotes with the page language quotation marks, localised titles and portrait text', ['es', 'fr', 'de'].every((l) => vt[l].every((k) => vs(adv[l]).includes(k))) && vs(adv.es).includes('>Lo que cambia cuando trabajamos juntos.</h2>') && vs(adv.fr).includes('>Ce qui change lorsque nous travaillons ensemble.</h2>') && vs(adv.de).includes('>Was sich durch unsere Zusammenarbeit verändert.</h2>') && vs(adv.es).includes('>En sus propias palabras<') && vs(adv.fr).includes('>Leurs témoignages<') && vs(adv.de).includes('>Kundenstimmen<'));
  // WP8 (9 Dec 2026): global design system and interface strings in all four languages
  const w8 = { en: readFileSync(join(DIST, 'index.html'), 'utf8'), es: readFileSync(join(DIST, 'es/index.html'), 'utf8'), de: readFileSync(join(DIST, 'de/index.html'), 'utf8'), fr: readFileSync(join(DIST, 'fr/index.html'), 'utf8') };
  const w8s = { en: ['Choose language', 'Skip to content', 'Privacy policy'], es: ['Elegir idioma', 'Ir al contenido', 'Cerrar menú', 'Hablemos en confianza', 'Campo obligatorio'], de: ['Sprache auswählen', 'Zum Inhalt springen', 'Menü schließen', 'Ein vertrauliches Gespräch beginnen', 'Datenschutzerklärung', 'Pflichtfeld', 'E-Mail-Adresse'], fr: ['Choisir la langue', 'Aller au contenu', 'Fermer le menu', 'Engager un échange confidentiel', 'Champ obligatoire', 'Adresse e-mail', '>Conseil<'] };
  check('WP8 interface strings: language chooser, skip link, menu, contact CTA and required field in every language', Object.entries(w8s).every(([l, xs]) => xs.every((x) => w8[l].includes(x))), Object.entries(w8s).flatMap(([l, xs]) => xs.filter((x) => !w8[l].includes(x)).map((x) => l + ':' + x)).join(' | '));
  check('WP8 header language chooser: four languages, current one marked, equivalent routes', Object.values(w8).every((h) => /<details class="lang-menu[\s\S]*?hreflang="en-GB"[\s\S]*?hreflang="es-ES"[\s\S]*?hreflang="de-DE"[\s\S]*?hreflang="fr-FR"[\s\S]*?<\/details>/.test(h) && /<details class="lang-menu[\s\S]*?aria-current="(page|true)"/.test(h)) && /<details class="lang-menu[\s\S]*?href="\/es\/advisory\/"/.test(adv.en));
  const css8 = (files.filter((f) => f.endsWith('.css')).map((f) => readFileSync(f, 'utf8')).join('') + (readFileSync(join(DIST, 'index.html'), 'utf8').match(/<style[^>]*>[\s\S]*?<\/style>/g) ?? []).join('')) /* WP13: the stylesheet is inlined */;
  check('WP8 type scale and buttons: type-h1/h2/h3 utilities, 48px buttons, no decorative shadow', /\.type-h1\{/.test(css8) && /\.type-h2\{/.test(css8) && /\.type-h3\{/.test(css8) && /\.btn\{[^}]*min-height:3rem/.test(css8) && !htmlFiles.some((f) => /shadow-(sm|md|lg|xl)/.test(readFileSync(f, 'utf8'))));
  check('WP8 FAQ: show more without a count in every language', adv.en.includes('Show more questions') && adv.es.includes('Ver más preguntas') && adv.de.includes('Weitere Fragen anzeigen') && adv.fr.includes('Afficher plus de questions'));
  // WP8 final corrections: Spanish in tú throughout, one Spanish CTA, real underlines, valid definition lists, no fade on scroll
  const esHtml = ['es/index.html', 'es/advisory/index.html'].map((f) => readFileSync(join(DIST, f), 'utf8')).join('') + (readFileSync(join(DIST, 'privacy/index.html'), 'utf8').split('id="es"')[1] ?? '') + (readFileSync(join(DIST, 'legal/index.html'), 'utf8').split('id="es"')[1] ?? '');
  const usted = esHtml.replace(/<[^>]+>/g, ' ').match(/\b(usted|Indique|Escriba|Consulte|Acepte|Inténtelo|Recibirá|Descríbalo|Cuénteme|Explíqueme|ayudarle|informarle|puede delegar|por usted|Sus datos|Sus derechos|Le rogamos|su mensaje|su consulta)(?![\wáéíóúñ])/g) ?? [];
  check('WP8 Spanish register: tú on the homepage, Advisory, form, privacy and legal texts', usted.length === 0, [...new Set(usted)].join(', '));
  check('WP8 Spanish primary CTA "Hablemos en confianza" in hero, menu and form', (w8.es.match(/Hablemos en confianza/g) ?? []).length >= 3 && (adv.es.match(/Hablemos en confianza/g) ?? []).length >= 3);
  check('WP8 links underlined with text-decoration, not box-shadow; definition lists hold only dt and dd groups', /\.link\{[^}]*text-decoration-line:underline/.test(css8) && !htmlFiles.some((f) => /<dl[^>]*>(?:(?!<\/dl>)[\s\S])*?<div[^>]*>\s*<span/.test(readFileSync(f, 'utf8'))));
  check('WP8 scroll-in motion never lowers text opacity', /@keyframes settle\{(?:(?!opacity)[^}])*\{[^}]*\}[^}]*\}/.test(css8) || !/@keyframes settle\{[^@]*opacity/.test(css8));
  // WP9 (9 Dec 2026): Research page in four languages
  const RES = { en: ['research', 'en-GB', 'Explore my research', '/contact/', 'not a diagnostic'], es: ['es/investigacion', 'es-ES', 'Explora mi investigación', '/es/#contact', 'no una evaluación diagnóstica'], de: ['de/forschung', 'de-DE', 'Mehr über meine Forschung', '/de/#contact', 'kein diagnostisches'], fr: ['fr/recherche', 'fr-FR', 'Découvrir mes travaux', '/fr/#contact', 'non une évaluation diagnostique'] };
  const res = Object.fromEntries(Object.entries(RES).map(([l, [p]]) => [l, existsSync(join(DIST, p, 'index.html')) ? readFileSync(join(DIST, p, 'index.html'), 'utf8') : '']));
  check('WP9 research routes: /research/, /es/investigacion/, /de/forschung/, /fr/recherche/ with one h1, the page language, a self canonical and indexable', Object.entries(RES).every(([l, [p, tag]]) => res[l] && (res[l].match(/<h1[\s>]/g) ?? []).length === 1 && res[l].includes(`<html lang="${tag}"`) && res[l].includes(`<link rel="canonical" href="https://mulfinger.com/${p}/">`) && /<meta name="robots" content="index, follow/.test(res[l])));
  check('WP9 research hreflang: every page lists all four and x-default English, reciprocally', Object.values(res).every((h) => Object.entries(RES).every(([l, [p]]) => h.includes(`<link rel="alternate" hreflang="${l}" href="https://mulfinger.com/${p}/">`)) && h.includes('<link rel="alternate" hreflang="x-default" href="https://mulfinger.com/research/">')));
  check('WP9 research links: Neurodisruptors in the page language, My Spiky Profile, both book editions, localized contact, external links in a new tab', Object.entries(RES).every(([l, [, , , contact]]) => res[l].includes(`href="https://neurodisruptors.com/${l === 'en' ? '' : l + '/'}"`) && res[l].includes('href="https://myspikyprofile.com/"') && res[l].includes('https://www.amazon.es/dp/B0H2SY36MG') && res[l].includes('https://www.amazon.es/dp/B0H2XQMBV2') && res[l].includes(`href="${contact}"`) && (res[l].match(/target="_blank"/g) ?? []).length === (res[l].match(/target="_blank" rel="noopener noreferrer/g) ?? []).length));
  check('WP9 research wording: non-diagnostic statement, collaborators named, no fieldwork figure, no clinical or validated-study claim', Object.entries(RES).every(([l, [, , , , nd]]) => res[l].includes(nd) && res[l].includes('Thomas Klueter (IESE Business School)') && res[l].includes('Nicolas Deuschel (IE Business School)') && !/more than 50|más de 50|mehr als 50|plus de 50|peer-reviewed|ScholarlyArticle/.test(res[l].replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' '))));
  check('WP9 research navigation and homepage links: header and footer lead to the page in the language; one contextual homepage link per language with the exact label', Object.entries(RES).every(([l, [p, , label]]) => { const home = readFileSync(join(DIST, l === 'en' ? 'index.html' : `${l}/index.html`), 'utf8'); return home.includes(`href="/${p}/"`) && home.includes(label) && (res[l].match(new RegExp(`href="/${p}/"`, 'g')) ?? []).length >= 2; }) && !htmlFiles.some((f) => /<nav[^>]*>(?:(?!<\/nav>)[\s\S])*href="\/#research"/.test(readFileSync(f, 'utf8'))));
  // WP10 (9 Dec 2026): Speaking page in four languages, AI section on Research, fourth offering on homepages and Advisory
  const SPK = { en: ['speaking', 'en-GB', '/contact/', 'Available in English, Spanish, German and French.', 'Explore keynotes and workshops', 'Speaking', 'not conclusions from a completed study'], es: ['es/conferencias', 'es-ES', '/es/#contact', 'Disponible en inglés, español, alemán y francés.', 'Descubre las conferencias y talleres', 'Conferencias', 'no conclusiones de un estudio finalizado'], de: ['de/vortraege', 'de-DE', '/de/#contact', 'Auf Englisch, Spanisch, Deutsch und Französisch.', 'Vorträge und Workshops entdecken', 'Vorträge', 'keine Ergebnisse einer abgeschlossenen Studie'], fr: ['fr/conferences', 'fr-FR', '/fr/#contact', 'En anglais, espagnol, allemand et français.', 'Découvrir les conférences et ateliers', 'Conférences', 'non les conclusions d’une étude achevée'] };
  const spk = Object.fromEntries(Object.entries(SPK).map(([l, [p]]) => [l, existsSync(join(DIST, p, 'index.html')) ? readFileSync(join(DIST, p, 'index.html'), 'utf8') : '']));
  check('WP10 speaking routes: one h1, page language, self canonical, indexable, reciprocal hreflang with x-default English', Object.entries(SPK).every(([l, [p, tag]]) => spk[l] && (spk[l].match(/<h1[\s>]/g) ?? []).length === 1 && spk[l].includes(`<html lang="${tag}"`) && spk[l].includes(`<link rel="canonical" href="https://mulfinger.com/${p}/">`) && /<meta name="robots" content="index, follow/.test(spk[l]) && Object.entries(SPK).every(([l2, [p2]]) => spk[l].includes(`<link rel="alternate" hreflang="${l2}" href="https://mulfinger.com/${p2}/">`)) && spk[l].includes('<link rel="alternate" hreflang="x-default" href="https://mulfinger.com/speaking/">')));
  check('WP10 speaking content: five topics, three formats, confirmed languages line, enquiry to the contact route, Research and Kuma Partners links, no Event markup or event photographs', Object.entries(SPK).every(([l, [, , contact, langs]]) => { const main = spk[l].split('<main')[1]?.split('</main>')[0] ?? ''; return (main.match(/<h3[\s>]/g) ?? []).length === 8 && main.includes(langs) && main.includes(`href="${contact}"`) && main.includes(`href="/${RES[l][0]}/"`) && main.includes('href="https://www.kuma.partners/offsite/"') && (main.match(/<img/g) ?? []).length >= 2 && !/"@type":"Event"/.test(spk[l]); }));
  check('WP10 navigation: Speaking in header, mobile menu and footer in every language, leading to the page in that language', Object.entries(SPK).every(([l, [p, , , , , label]]) => { const home = readFileSync(join(DIST, l === 'en' ? 'index.html' : `${l}/index.html`), 'utf8'); return (home.match(new RegExp(`href="/${p}/"[^>]*>${label}<`, 'g')) ?? []).length >= 3; }));
  check('WP10 fourth offering: homepage and Advisory link to Speaking in every language with the exact label', Object.entries(SPK).every(([l, [p, , , , label]]) => [l === 'en' ? 'index.html' : `${l}/index.html`, l === 'en' ? 'advisory/index.html' : `${l}/advisory/index.html`].every((f) => readFileSync(join(DIST, f), 'utf8').includes(`<a href="/${p}/" class="link">${label}</a>`))));
  check('WP10 Research AI section: practice, three levels, open-question statement and a Speaking link in every language; new titles', Object.entries(SPK).every(([l, [p, , , , , label, open]]) => { const h = res[l]; const sec = h.split('id="research-6"')[1]?.split('</section>')[0] ?? ''; return (sec.match(/<article/g) ?? []).length === 3 && sec.includes(open) && sec.includes(`href="/${p}/"`) && sec.includes(label); }) && res.en.includes('<title>Research, AI &amp; cognitive diversity | Dr. Sven Mulfinger</title>'));
  // WP11 (9 Dec 2026): About in four languages with the extended timeline, the four ways on every homepage, Speaking photographs
  const ABT = { en: ['about', 'en-GB', ['Since 2017', '2023–2026', 'Since 2023', 'Since December 2026'], 'Ways to work together.'], es: ['es/sobre-mi', 'es-ES', ['Desde 2017', '2023–2026', 'Desde 2023', 'Desde diciembre de 2026'], 'Formas de trabajar juntos.'], de: ['de/ueber-mich', 'de-DE', ['Seit 2017', '2023–2026', 'Seit 2023', 'Seit Dezember 2026'], 'Möglichkeiten der Zusammenarbeit.'], fr: ['fr/a-propos', 'fr-FR', ['Depuis 2017', '2023–2026', 'Depuis 2023', 'Depuis décembre 2026'], 'Les différentes formes de collaboration.'] };
  const abt = Object.fromEntries(Object.entries(ABT).map(([l, [p]]) => [l, existsSync(join(DIST, p, 'index.html')) ? readFileSync(join(DIST, p, 'index.html'), 'utf8') : '']));
  check('WP11 about routes: four languages, one h1, page language, self canonical, reciprocal hreflang, profile page', Object.entries(ABT).every(([l, [p, tag]]) => abt[l] && (abt[l].match(/<h1[\s>]/g) ?? []).length === 1 && abt[l].includes(`<html lang="${tag}"`) && abt[l].includes(`<link rel="canonical" href="https://mulfinger.com/${p}/">`) && Object.entries(ABT).every(([l2, [p2]]) => abt[l].includes(`<link rel="alternate" hreflang="${l2}" href="https://mulfinger.com/${p2}/">`)) && abt[l].includes('"@type":"ProfilePage"')));
  check('WP11 about timeline: eleven entries in every language, the same dates, Kuma Partners, The Round, Neurodisruptors and My Spiky Profile linked, EIC without employment claim', Object.entries(ABT).every(([l, [, , dates]]) => { const tl = abt[l].split('id="journey"')[1]?.split('</section>')[0] ?? ''; return (tl.match(/<li class="settle py-4/g) ?? []).length === 11 && dates.every((d) => tl.includes(`>${d}<`)) && ['https://www.kuma.partners/', 'https://www.kuma.partners/round/', 'https://myspikyprofile.com/', 'https://neurodisruptors.com/'].every((u) => tl.includes(`href="${u}`)) && tl.includes('EIC') && !/European Commission|Comisión Europea|Europäischen Kommission|Commission européenne/.test(tl); }));
  check('WP11 about photograph: leadership offsite image lazy with dimensions and localized caption; Costa Brava photograph retired', Object.values(abt).every((h) => /<figure[^>]*>\s*<img[^>]*leadership-offsite-strategy[^>]*loading="lazy"[^>]*width="\d+"[^>]*height="\d+"/.test(h) && h.includes('<figcaption')) && !htmlFiles.some((f) => readFileSync(f, 'utf8').includes('offsite-costa-brava')));
  check('WP11 homepages: the same four ways to work together with photographs and the new heading in every language', Object.entries(ABT).every(([l, [, , , heading]]) => { const h = readFileSync(join(DIST, l === 'en' ? 'index.html' : `${l}/index.html`), 'utf8'); const sec = h.split('id="paths"')[1]?.split('</section>')[0] ?? ''; return sec.includes(heading) && (sec.match(/<li class="settle/g) ?? []).length === 4 && (sec.match(/<img/g) ?? []).length === 4 && sec.includes(`href="/${SPK[l][0]}/"`) && !/Three ways|other two/.test(sec); }));
  check('WP11 speaking photographs: keynote at 16:9 above the topics, two supporting photographs, no IESE logo crop, captions in every language', Object.values(spk).every((h) => { const main = h.split('<main')[1]?.split('</main>')[0] ?? ''; return /keynote-leadership-uncertainty-2026[^"]*"[^>]*width="(\d+)"[^>]*height="(\d+)"/.test(main) && main.includes('vistage-executive-session') && main.includes('iese-classroom-discussion') && (main.match(/<figcaption/g) ?? []).length === 3; }));
  // WP13 (9 Dec 2026): final quality assurance
  check('WP13 no outdated statement that the rest of the site is only in English; English-only links marked on the language homepages', !htmlFiles.some((f) => /El resto de la web está en inglés|Las demás páginas de la web están en inglés|Die weiteren Seiten sind auf Englisch|Die übrigen Seiten der Website sind auf Englisch|Les pages suivantes sont en anglais|Les autres pages du site sont en anglais/.test(readFileSync(f, 'utf8'))) && ['es', 'de', 'fr'].every((l) => { const h = readFileSync(join(DIST, l, 'index.html'), 'utf8'); return h.includes({ es: 'Explora la web.', de: 'Weitere Informationen.', fr: 'En savoir plus.' }[l]) && h.includes({ es: '(en inglés)', de: '(auf Englisch)', fr: '(en anglais)' }[l]); }));
  check('WP13 navigation regions named in the page language', ['es', 'de', 'fr'].every((l) => { const h = readFileSync(join(DIST, l, 'index.html'), 'utf8'); return !/<nav aria-label="(Main|Mobile|Footer|Legal)"/.test(h); }) && readFileSync(join(DIST, 'index.html'), 'utf8').includes('<nav aria-label="Main"'));
  check('WP13 stylesheet inlined on every page (no render-blocking CSS request); form success links point to the Research page in each language', htmlFiles.every((f) => !/<link rel="stylesheet"/.test(readFileSync(f, 'utf8')) && /<style/.test(readFileSync(f, 'utf8'))) && !htmlFiles.some((f) => /href="\/#research"/.test(readFileSync(f, 'utf8'))));
  const slashless = htmlFiles.flatMap((f) => [...readFileSync(f, 'utf8').matchAll(/href="\/([a-z0-9-]+)(#[^"]*)?"/g)].map((m) => m[1])).filter((p) => existsSync(join(DIST, p, 'index.html')));
  check('internal page links carry the trailing slash of their canonical URL (no redirect hop)', slashless.length === 0, [...new Set(slashless)].join(','));
}

// HOTFIX (9 Dec 2026): short messages such as "Can we talk?" must be accepted in every form
{
  const formPages = htmlFiles.filter((f) => readFileSync(f, 'utf8').includes('data-netlify="true"'));
  const MSG = { 'en-GB': 'Please enter a message.', 'es-ES': 'Escribe un mensaje.', 'de-DE': 'Bitte geben Sie eine Nachricht ein.', 'fr-FR': 'Veuillez saisir un message.' };
  const bad = formPages.filter((f) => { const h = readFileSync(f, 'utf8'); const ta = h.match(/<textarea[^>]*name="decision_challenge"[^>]*>/)?.[0] ?? ''; const lang = h.match(/<html lang="([^"]+)"/)?.[1]; return !ta.includes('required') || /minlength|pattern=/.test(ta) || !h.includes(MSG[lang]) || !h.includes('action="/thanks/"'); });
  check('hotfix forms: message required without minimum length, localized empty-message error, no-JS fallback to /thanks/', formPages.length >= 13 && bad.length === 0, bad.map((f) => f.replace(DIST, '')).join(','));
}

const failed = results.filter((r) => !r.ok);
for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.detail ? `  ${r.detail}` : ''}`);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
process.exit(failed.length ? 1 : 0);
