# Neurodisruptors

Source of [neurodisruptors.com](https://neurodisruptors.com), the public home of the Non-Linear Operating System framework, My Spiky Profile and the executive sparring offer of Dr. Sven Mulfinger. Plain HTML, CSS and vanilla JavaScript, Netlify Functions for the assessment, no third-party requests.

Production repository: https://github.com/sven353/neurodisruptors (branch `main`, deployed by Netlify). This README describes production. Research release candidates (RC2, RC3) live in separate Netlify projects and are not production functionality.

## Documentation map

| Document | Content |
| --- | --- |
| `README.md` | This overview and the site build notes below |
| `CHANGELOG.md` | Dated milestones, newest first |
| `ROADMAP.md` | Completed, outstanding and owner decisions, with maturity levels |
| `DISCOVERABILITY.md` | SEO, international SEO, AI crawler, GEO and structured data standards |
| `CLAUDE.md` | Permanent instructions for AI coding agents |
| `TESTING.md` | Historical browser test log of the V2 site |
| `spiky-docs/README.md` | My Spiky Profile setup, environment variables and operation |
| `spiky-docs/` | Assessment, report, research, privacy and security documents (blocked from the public site by `_redirects`) |

## Brand ecosystem

| Site | Role |
| --- | --- |
| neurodisruptors.com (this repository) | Framework, assessment infrastructure, methodology, research, professional applications, neurodivergent leadership |
| myspikyprofile.com | Educational, SEO, GEO and acquisition site: the concept of the Spiky Profile, examples, templates and free reflection resources (separate project, English only) |
| mulfinger.com | Sven's authoritative personal site: professional identity, general executive advisory and strategic sparring (separate repository) |
| kuma.partners | Executive leadership and organisational application (separate firm, never the operator of this site) |

MySpikyProfile.com is the educational and personal discovery gateway to the Non-Linear Operating System. Neurodisruptors.com is the home of the framework, the original My Spiky Profile application, personalised reports and professional development resources, created by Dr. Sven Mulfinger.

Tagline: MySpikyProfile helps people understand the concept. Neurodisruptors helps people understand themselves and apply that understanding to how they work, live and lead.

Entities stay distinct: the Neurodisruptors brand; the Non-Linear Operating System framework and book; My Spiky Profile (Report 01); My Operating Profile (Report 02); How to Work with Me; MySpikyProfile.com; Dr. Sven Mulfinger. Reuse the existing entity ids in structured data, add no duplicate entities and no unverified sameAs. Since WP3 (7 Dec 2026) Sven's Person id is `https://mulfinger.com/#sven-mulfinger` on every site, Kuma Partners is `https://www.kuma.partners/#organization` and the book is `https://neurodisruptors.com/about/#book`; see DISCOVERABILITY.md, Ecosystem entities.

The latest Search Console baseline, page roles and keyword-to-page mapping are in `DISCOVERABILITY.md` (Search Console baseline and release, 5 Dec 2026).

### Error pages (404 and 410)

Branded error pages live in `404.html` (English fallback), `de/404.html`, `es/404.html` and `fr/404.html`. Rebuild with `node spiky-docs/redesign/error-pages.mjs` after any header or footer change (it reads the four homepages; run `home.mjs` first if needed). `_redirects` maps `/de/*`, `/es/*` and `/fr/*` to the matching page with status 404 (not forced) and serves `/404.html` with status 410 for /free-webinars and /adhd-resources. The pages are noindex, have no canonical or structured data and are not in the sitemap or IndexNow. The illustration is `assets/img/neurodisruptors-404-lost-map.webp`. Analytics: the site has none; any measurement is a separate future decision that needs owner approval.

### Search ownership register

| Owned by MySpikyProfile.com | Owned by Neurodisruptors.com |
| --- | --- |
| Spiky Profile, what is a Spiky Profile, free test, test online, examples, chart, radar chart, template, worksheet | Non-Linear Operating System, non-linear thinking, cognitive patterns, operating patterns and conditions, operating variability |
| ADHD, Autism and Dyslexia Spiky Profile, giftedness and twice-exceptionality | Cognitive energy management, hidden effort, sustainable performance |
| Understanding neurodiversity, everyday cognitive differences, educational visual explanations | My Operating Profile, personal Spiky Profile reports, How to work with me |
| | Neurodivergent leadership, non-linear leadership, neurodivergence in executive teams, executive coaching, professional application |
| | The book (Sven's name and general executive advisory are owned by mulfinger.com) |

This is an editorial strategy only. Existing useful content stays and keywords are not stuffed.

### Cross-domain content ownership (permanent development rule)

Before adding or changing content, decide whether it is educational acquisition or personal and professional application. Educational definitions, illustrative examples, generic Spiky Profile search intentions and reflection templates belong primarily to MySpikyProfile.com. The framework, the application, reports, operating conditions, leadership and professional development belong primarily to Neurodisruptors.com. Avoid duplicate full content. Keep contextual links, separate canonicals and separate sitemaps (no cross-domain canonicals). Never move or duplicate the application without owner approval. The single homepage cross-domain block links to https://myspikyprofile.com/what-is-a-spiky-profile/ (English only, flagged to DE, ES and FR visitors). Do not repeat it site-wide.

Operator and data controller: Dr. Sven Mulfinger as self-employed professional (autónomo) in Spain. Neurodisruptors is a brand, not a company. Public location: Barcelona, Spain.

## The framework and the assessment

The Non-Linear Operating System is the overarching framework (book, published on Amazon). Canonical product names: The Non-Linear Operating System; My Spiky Profile (Report 01); My Operating Profile (Report 02); How to Work with Me (personal operating card). My Spiky Profile is a free, non-diagnostic self-reflection at `/my-spiky-profile/`, English only for now. It separates self-reported experience from measured ability and is not a validated psychometric instrument. Methodology and rules: `spiky-docs/v7/`, `spiky-docs/v7.1/`, `spiky-docs/v7.2/`, `spiky-docs/two-level-assessment.md`.

Work in progress, "A simpler journey". Current stage (6 Dec 2026): WP5 to WP7B.1 live on main (`f1d4cf2`, soft launch, human gates open); WP8 (honest part states, paired discoveries for varying answers and for ease against energy, first-person My Personal Profile, Report 02 on the hub and consistent with reused energy answers, complete deliverable review) prepared for review (`wp8-release.md`). New sessions start in `sj2`: Quick Discovery or Deep Exploration, a five-level hub ("What I have discovered") with modules (Explore more of my Spiky Profile, Explore my energy, Explore my Operating Profile, Reflect on my discoveries, Through Your Eyes), My First Discoveries (one A4 page), celebrations at five milestones, own words on demand and Save and continue later. Recovery switch: `JOURNEY` in `assets/spiky/app7.js` (`sj1` WP2, `df1` discovery first). Details: `spiky-docs/simpler-journey/wp5-release.md`; owner decisions: `decisions.md`; human pilot (prepared, not run): `pilot-pack.md`; earlier stages: `wp1-audit.md`, `wp2-release.md`, `wp3-release.md`.

Navigation hotfix (6 Dec 2026, for review, against `48b2add`): after an owner report of dead Back and Next buttons and a failed reload, navigation and rendering are guarded, load failures are told apart, an expired session says that answers are kept, and a stand-alone recovery screen (`assets/spiky/recover.js`) replaces the bare message. Nothing is transmitted. The owner's exact trigger was not reproduced. Register, causes and coverage: `spiky-docs/simpler-journey/wp8-navigation-audit.md`.

Review stage (6 Dec 2026, after WP8 went live as `2b3dbda`): a product validation and critical review across the six synthetic participants found 16 confirmed defects, two of them statements in Report 02 that are untrue for the participant (one energy answer printed under three processes; the draining question called skipped). Nothing was changed in the application. Findings, causes, proposals, the recommended order (repair release, then five observed sessions, then decisions) and the open owner decisions are in `spiky-docs/simpler-journey/product-review-2026-12-06.md`. Next step: owner decisions on that file; no further build before them.

WP8 final reliability closure (7 Dec 2026, prepared for review, against `23c1a90`): D54/D55 (automatic technical incident reporting and admin notification) approved and implemented, with 30-day retention and an updated privacy notice (revision 8); `SPIKY_INCIDENT_MODE` stays off pending a separate production-activation decision. Permanent GitHub Actions workflow for cross-browser testing (Chromium, Firefox, WebKit) at `.github/workflows/assessment-cross-browser.yml`, not yet runnable until uploaded. A new tablet-viewport journey found a genuine pre-existing layout defect (NAV-09, 768px) needing a design decision, not fixed in this release. Full outstanding-validation matrix, decisions and evidence: `TESTING.md`, `decisions.md`, `spiky-docs/simpler-journey/wp8-navigation-audit.md`.

Reports are generated in the browser as PDFs with educational graphics and completion celebrations. The server receives data only when the participant chooses to save or share (see `spiky-docs/README.md` and `spiky-docs/privacy/`). Research collection is off in production (`SPIKY_RESEARCH` unset).

## Four-language architecture

English (`/`), German (`/de/`), Spanish (`/es/`) and French (`/fr/`). EN stays EN, DE stays DE, ES stays ES, FR stays FR.

- Language is carried by the URL path only. There is no browser-language, location or cookie based redirect, so a visitor, search engine or AI crawler always receives the language of the URL requested.
- Every page has reciprocal hreflang (en, de, es, fr, x-default pointing to English) and a self-referencing canonical. The language switcher links to the same page in the other language.
- German uses the informal du form. Approved glossaries: `spiky-docs/i18n/`.
- Documented exception: My Spiky Profile, its reports, the Insights articles and the research environment are English only. Translated pages mark these links with `hreflang="en"` and an EN tag, and `assets/js/lang-dialog.js` explains it before entry.
- Page checks per language: `spiky-docs/checks/i18n-de.mjs`, `i18n-es.mjs`, `i18n-fr.mjs`.

### Form routing (language persistence)

Each language has its own Netlify form and its own confirmation page. Netlify keeps one success page per form name, so a shared name returned the German page to English visitors (defect confirmed on production on 3 Dec 2026).

| Language | Page | Form name | Action | Confirmation page |
| --- | --- | --- | --- | --- |
| EN | `/executive-services/` | `conversation-en` | `/thanks/` | `/thanks/` |
| DE | `/de/executive-services/` | `conversation-de` | `/de/danke/` | `/de/danke/` |
| ES | `/es/executive-services/` | `conversation-es` | `/es/gracias/` | `/es/gracias/` |
| FR | `/fr/executive-services/` | `conversation-fr` | `/fr/merci/` | `/fr/merci/` |

`assets/js/main.js` sends the form in the background and then opens the form's own action; without JavaScript the native POST runs and Netlify shows the same language. Validation messages for DE, ES and FR are in the page language. Rules for any new form: unique name per language, hidden `form-name` equal to the name, action pointing to a noindex confirmation page in the same language. `spiky-docs/checks/form-language.mjs` enforces this before every deploy. The stale root page `/danke/` (German) is not linked and should be removed or redirected to `/de/danke/`.

## Technical architecture

- Static site served from the repository root by Netlify (`netlify.toml`, `_redirects`, strict site-wide CSP in `spiky-docs/security/csp-site-wide.txt`).
- Netlify Functions in `netlify/functions/spiky-*.mjs` (access, content, event, feedback, notify, report, research, save, share, cleanup, admin) with shared code in `netlify/spiky-lib/`. Storage: Netlify Blobs. Optional saved copies are encrypted (`SPIKY_DATA_KEY`) and kept 12 months.
- Private routes are protected by the application, not by robots.txt.

## Educational graphics, image SEO and sharing

- Source of truth: `spiky-docs/redesign/registry.mjs` (real mapping, stems per language, URLs, alt, caption, citation, creator, rights) with the wording in `attribution.mjs`. Graph content stays in `graphs.mjs` and `strings.mjs`.
- Mapping: g01 Spiky Profile cognitive strengths and challenges (homepage), g02 same mind different conditions (homepage and framework), g03 cognitive ease and energy matrix, g04 hidden cognitive effort, g05 neurodiversity and environmental support, g06 non-linear operating system, three architectures (framework).
- Rebuild, in this order from the repo root: `node spiky-docs/redesign/exports.mjs`, `node spiky-docs/redesign/export-png.mjs`, `node spiky-docs/redesign/graph-assets.mjs`, `node spiky-docs/seo/sitemap-images.mjs`. Share cards: `node spiky-docs/og/build_og_cards.mjs` then `node spiky-docs/og/apply-og-cards.mjs`. The renderer needs `rsvg-convert`, ImageMagick and python3 with fonttools and brotli; it uses the repo's own fonts. Output is committed, Netlify does not build it.
- Do not run `spiky-docs/redesign/framework.mjs`: its template still carries the older head metadata and would overwrite the approved titles and descriptions. The explorer and variability builders contain the same risk for the framework head; the graph blocks are refreshed by `graph-assets.mjs` instead.
- Attribution: every export shows "Source: Neurodisruptors | The Non-Linear Operating System." and "NEURODISRUPTORS | neurodisruptors.com". No open licence is offered. Rights line: "For permission to reproduce or adapt this illustration, please contact Neurodisruptors."
- Sharing: the row under each graphic (Download PNG, Download SVG, Share, Copy citation) uses `assets/js/graph-share.js`. It shares the public page plus `#graphic-gXX`, never a session or report URL, makes no request until a button is pressed and uses no third-party code.
- Checks: `spiky-docs/checks/graph-assets.mjs` (part of predeploy), `spiky-docs/test/indexnow.test.mjs` (part of predeploy), and the rendered-browser check `spiky-docs/test/graph-share-browser.cjs` (manual, needs Playwright and a local server).
- IndexNow: `.github/workflows/indexnow.yml` runs `spiky-docs/seo/indexnow.mjs`. A push to main submits only new, changed and removed canonical public pages, after the new deployment is confirmed live; a manual run submits every public page. Details in `DISCOVERABILITY.md`.

## Testing, deployment and rollback

- Test: `npm ci` then `node spiky-docs/checks/predeploy.mjs`. It checks pages, links, structured data, localisation, contact form language, function and scenario tests.
- Deploy: Netlify runs the same command as the build; a failing check keeps the previous deploy live. Uploads are made by the owner through GitHub; Claude does not push, merge or deploy.
- Rollback: Netlify, Deploys, select the previous good deploy, Publish deploy (immediate). Then revert the commit in GitHub. Baseline tag: `v7.2.0-baseline`.

# Site build notes (V2)

## Structure

```
index.html                 One-page site: hero, #sparring, #workshops, #framework (+ #book), #about (+ #research), #connect
privacy-policy/            Privacy policy (controller: Sven Mulfinger)
legal-notice/              LSSI legal notice
good-day-bad-day/          Self-reflection prompt page (prompt text lives in the page builder; edit both together)
thanks/                    Contact form confirmation (Netlify Forms redirect target)
404.html                   Not found page (Netlify and GitHub Pages both pick it up)
executive-coaching/, speaking-workshops/, ...   Legacy V1 URLs, redirect stubs (11). Needed on GitHub Pages;
                           on Netlify the _redirects 301! rules win, so the stubs can be deleted once Netlify is confirmed
_redirects                 Netlify 301s for the legacy V1 URLs
netlify.toml               Security and cache headers
CNAME, .nojekyll           GitHub Pages
assets/css/main.css        All styles, tokens at the top; the design layer (corners, gradients, icons, reveal) sits at the end
assets/js/main.js          Mobile drawer, focus trap, Esc, section highlighting, form preselect, short dropdown labels on phones, scroll reveal
assets/fonts/              Inter (variable) and Instrument Serif, woff2, OFL licences included
assets/img/                Favicon, touch icons, logos, photos, Open Graph cards (og-*.jpg, 1200x630) and the insight images
assets/img/graphs/{lang}/  The six public educational graphics per language. Primary crawlable file: {native-stem}.png (2400 px).
                           The SVG exports g01..g06.svg, g02-overloaded.svg and g02-supported.svg keep their URLs; the page saves them as {native-stem}.svg
                           sven-session-800/1200.webp, sven-session.jpg: About photo. sven-mulfinger.webp/.jpg: headshot used in the Person schema
                           Large source images (team-sven-mulfinger.png, book-nonlinear-os.png, logo-square-2026.png, 1.4 to 2.6 MB each): check use before
                           referencing them; compress first.
llms.txt                   Plain-language site summary for AI assistants and answer engines
llms-full.txt              Full plain text of the definition, profile, explainer and every FAQ answer (generated)
about/                     Profile page for Dr. Sven Mulfinger (ProfilePage schema)
spiky-profile/             The Spiky Profile, defined (DefinedTerm schema)
```

## Releasing CSS or JS changes

main.css and main.js are loaded with a release tag (main.css?v=2026102103, bumped for each release). Change the tag on every release that touches either file, on all pages (ASSET_V in the page builder and design_build.py). netlify.toml also tells browsers to re-check both files on every visit, so a stale stylesheet can no longer survive a release.

## Editing the FAQ

The visible FAQ (#faq) and the FAQPage answers in the JSON-LD must match word for word. Closed, each item shows only its question. Each schema answer is the first paragraph of the opened answer (.faq__preview) followed by the detail paragraph, or search engines and AI answer engines treat the structured data as unreliable. If you change a question or answer in the HTML, make the same change in the JSON-LD block in the <head>.

## Search and AI visibility checklist (your side)

1. Google Search Console: add the property neurodisruptors.com (DNS verification), submit https://neurodisruptors.com/sitemap.xml, then request indexing for /, /about/ and /spiky-profile/.
2. Bing Webmaster Tools: import the property from Search Console and submit the same sitemap. ChatGPT search and Copilot draw on Bing's index.
3. Keep the three profiles pointing at each other: neurodisruptors.com, kuma.partners and mulfinger.com should each list the other two plus LinkedIn as sameAs. If the job title or bio changes, change it everywhere.
4. Add any further profile (IESE page, Google Scholar, ORCID, Crunchbase, talk pages) to SAME_AS in geo_build.py.

## Netlify checklist (domain)

Domain management: set neurodisruptors.com as the primary domain. The www address (www dot neurodisruptors.com) should then answer with a 301 to https://neurodisruptors.com/. Every canonical and Open Graph URL on the site points at the apex, so the apex must be the address that serves the site directly.

## Netlify checklist (form submissions)

A 404 page after submitting the form, while GET /thanks/ works, means Netlify did not treat the POST as a form submission. Check in this order:

1. Site configuration, Build and deploy, Continuous deployment: the site is linked to github.com/sven353/neurodisruptors, branch main, publish directory `.` (the repo root), no build command. If the live site lags behind the repo, this link is missing or builds are failing or paused.
2. Forms: click Enable form detection if it is shown.
3. Deploys: Trigger deploy, Clear cache and deploy site. The deploy summary should list the four forms conversation-en, conversation-de, conversation-es and conversation-fr.
4. Send one test inquiry from the live site. It should land on /thanks/ and appear under Forms, Active forms, conversation-en. Then set up email notifications for all four forms (or "any form").

## Form notifications: if an inquiry email does not arrive

1. Forms, conversation-en (and -de, -es, -fr): open the form and look at Verified submissions. If the test is there, the form works and the problem is the email. If it is not there, switch to Spam submissions. If it is in neither list, the submission was rejected before storage (honeypot filled, or form detection not active on that deploy).
2. A submission in Spam never triggers a notification. Mark it as verified, and use realistic content for tests (Akismet flags "test", "asdf" and repeated identical messages).
3. Forms, Submission notifications: the email notification must point at this form (or "any form") and at the right address. Netlify sends from formresponses@netlify.com; replies go to the sender's email.
4. Google Workspace (kuma.partners mail runs on smtp.google.com): search All Mail and Spam for from:formresponses@netlify.com. If an admin quarantine is active, check admin.google.com, Reporting, Email log search. Add a Gmail filter for from:formresponses@netlify.com with "Never send it to Spam".
5. Redundancy: add a second email notification to an address on another domain, plus an outgoing webhook (Zapier, Make or n8n) that posts each inquiry to Slack or HubSpot. Netlify's own forum has open reports of verified submissions where no email was ever sent, so do not rely on email alone.

## Applying a release from a zip

Uploading a zip through GitHub's web interface adds and overwrites files but never deletes them. To make the repo match a release exactly, run this in your local clone:

```
git rm -r -q .
unzip -q ~/Downloads/neurodisruptors-v2.zip -d ../nd-release && cp -R ../nd-release/neurodisruptors-v2/. . && rm -rf ../nd-release
git add -A
git status            # review: deletions, additions, modifications
git commit -m "Release"
git push
```

## Run locally

```
python3 -m http.server 8080
```

Then open http://localhost:8080. Use a server rather than opening the file directly, because asset paths are root-relative.

## Deploy

Netlify: connect the repo, publish directory `.`. The build command in `netlify.toml` runs `spiky-docs/checks/predeploy.mjs` before every deploy. It checks that every page is complete (no half-uploaded file), that internal links and images resolve, that the generated blocks (journey, kind words, About chart, framework explorer) are filled, that structured data parses, that the prices are present, that no secret values or em dashes slipped in, and it runs the function tests. If anything fails, Netlify stops the deploy and the site that is live stays live; the deploy log lists each problem. Run it locally with `node spiky-docs/checks/predeploy.mjs`. The contact form is picked up automatically by Netlify Forms (one form per language: `conversation-en`, `conversation-de`, `conversation-es`, `conversation-fr`). Turn on email notifications under Site settings, Forms.

GitHub Pages: works as is, including the legacy redirects (via the stub pages). Netlify Forms does not run on GitHub Pages, so the form needs another endpoint there (Formspree or similar: change the form `action`).

## Open items before go-live

- Contact form: confirm the hosting (Netlify Forms) or swap the endpoint. After the first deploy, send one test submission so Netlify registers the form, then switch on email notifications.
- Legal notice and privacy policy: confirm the NIF as published (ES4339734W) and that the Impact Hub address and contact@kuma.partners are still right now that you, not Stralea, are the owner. All three values live in one OWNER block in the page builder.
- Portrait for the About section: source file now in assets/img/team-sven-mulfinger.png.
- Proof bar claims: confirm the IE collaboration and the 100+ founders figure before launch.
