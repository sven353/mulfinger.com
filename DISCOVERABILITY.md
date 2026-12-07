# Discoverability standards

Applies to every public page. Reviewed 3 Dec 2026.

## SEO and international SEO

- One URL per language: `/`, `/de/`, `/es/`, `/fr/`. No automatic redirect by browser language, location or cookie.
- Every page: `<html lang>` matching content (`en-GB`, `de`, `es`, `fr`), self-referencing canonical on the apex `https://neurodisruptors.com`, full reciprocal hreflang set (en, de, es, fr) and `x-default` pointing to the English page.
- Pages that exist only in English (Insights, My Spiky Profile) carry hreflang only for themselves and are linked from translated pages with `hreflang="en"` and a visible EN tag.
- Title 25 to 65 characters and a distinct description of 110 to 160 characters per page and language; one h1; logical heading order. Open Graph and Twitter tags with the correct `og:locale` per language.
- Confirmation pages (`/thanks/`, `/de/danke/`, `/es/gracias/`, `/fr/merci/`) are `noindex` and excluded from the sitemap. Admin routes send `X-Robots-Tag: noindex`.

## Sitemap and canonical

- `sitemap.xml` lists every indexable URL; no redirected, noindex or private URLs. Language alternates (hreflang) are in the page HTML, not in the sitemap, and canonicals use the apex domain. (Corrected 4 Dec 2026: this line used to say the sitemap carries alternates.)
- Image sitemap: the file declares the image namespace and lists `image:loc` entries on the canonical pages that show public educational graphics (PNG, per language) and on the Insights articles (their article image). Never listed: private reports, participant graphics, research, previews, duplicates, or image files as page URLs. Rebuild with `node spiky-docs/seo/sitemap-images.mjs`. Robots and headers do not block `/assets/`; no change was made to crawler or training permissions.
- A new page needs: sitemap entry, canonical, hreflang, llms.txt entry when it is a key explainer. `predeploy.mjs` checks internal links and structured data.

## Structured data (JSON-LD)

- Stable `@id` for Person (Dr. Sven Mulfinger), Organization or brand (Neurodisruptors), Book (The Non-Linear Operating System), WebSite and each WebApplication or DefinedTerm (My Spiky Profile, My Operating Profile, How to Work with Me). Reference entities by `@id` instead of repeating them.
- Educational graphics: one ImageObject per graphic and language in the page graph (`@id` `https://neurodisruptors.com/#image-gXX-{lang}`), referenced from the page node by `hasPart`. Fields: name, description (alt), caption, contentUrl, width, height, encodingFormat, creator (the Neurodisruptors organisation), creditText. No licence, date or author claims are made because none is verified.
- `inLanguage` equals the page language. FAQPage answers match the visible text word for word.
- No ratings, reviews, medical claims or credentials that are not published and confirmed by the owner. Public credential line: Dr. Sven Mulfinger, Dr.-Ing., TUM; never imply a medical doctor.

## Educational graphics and sharing

- Registry: `spiky-docs/redesign/registry.mjs`. Filenames are descriptive, lowercase ASCII, one native stem per language (for example `same-mind-different-conditions.png`, `gleicher-kopf-andere-bedingungen.png`). The existing `g0X.svg` URLs stay and serve as the SVG download.
- Alt text and captions are localised, carry the source line and the illustrative caveat, and make no claim of indexing or rich results.
- Attribution policy: "Source: Neurodisruptors | The Non-Linear Operating System." plus the brand line in every export; reuse needs permission. Copyable citation: "Neurodisruptors. {graph title}. The Non-Linear Operating System. {public page URL}#graphic-gXX." No year is invented.
- Public sharing: Share (native where supported, otherwise WhatsApp, LinkedIn, email, copy link), Copy citation, Download PNG and SVG. Invitation copy sits under the homepage graphic G01 only. Assessment screens and reports are untouched.
- Share cards (1200x630): English homepage, framework in four languages, assessment entry (English). The translated homepages keep their existing cards. Cards use the approved Spiky line with invented values, never participant data.

## IndexNow

- Push to main: incremental. The workflow compares the previous commit with the new one, ignores `?v=` cache tags and whitespace, and submits new, materially changed and removed canonical public pages only. Excluded: noindex, non-canonical, private, research, asset and image URLs.
- It confirms the new deployment first (key file reachable, one changed page identical to the repository, up to 10 minutes) and skips with a clear log if the previous commit or the deploy cannot be verified. Batches stay under 10,000 URLs with up to 3 attempts. The key file is public by design; nothing secret is logged. A failure never affects the deployment (`continue-on-error`, exit code 0).
- Manual run (Actions, Run workflow): full submission of every public page. The first submission after this release should be a manual run.
- Needs no new permission (`contents: read`); it adds the standard `actions/checkout` step.

## AI crawler policy

- Current state (robots.txt): all search, retrieval and assistant crawlers allowed; training-related agents (GPTBot, ClaudeBot, CCBot, Google-Extended, Applebot-Extended) are also currently allowed. Changing any of this is an owner decision.
- Keep the four purposes separate when deciding: search indexing, AI retrieval for answers, user-requested fetching, model training.
- Public educational content must be in the initial HTML, never behind JavaScript interaction or a login, and never redirected to another language.
- Robots.txt is not access control. Private content (admin, shared results, participant data) is protected by the application.

## GEO and AEO content principles

- Answer-first: a one or two sentence definition under each key heading, then detail. Name the framework, author and date.
- Each key concept has a stable URL and a plain definition: Non-Linear Operating System, spiky and relatively even profiles, cognitive operating variability, hidden cognitive effort, ease versus energy, energy architecture, activation, engagement, depletion and recovery, environmental conditions, self-awareness and self-regulation, neurodivergent leadership, the assessment and reports.
- Educational graphs need a text explanation in the HTML.

## Ecosystem entities (WP3, 7 Dec 2026)

- Sven is described with one Person identifier on every site: `https://mulfinger.com/#sven-mulfinger` (mulfinger.com is his authoritative personal site). Do not create a local Person ID for him.
- `sameAs` lists only profiles of Sven himself (LinkedIn, mulfinger.com). Never an organisation or team page.
- Kuma Partners is `https://www.kuma.partners/#organization` (Founding Partner of Kuma Partners; Lead Facilitator of The Round). The book is `https://neurodisruptors.com/about/#book` on every site.
- Executive services link general executive advisory to https://mulfinger.com/advisory/; specialist work on non-linear minds stays here.

## Scientific credibility and attribution

- Sven Mulfinger is sole author of The Non-Linear Operating System; collaborators (Prof. Klueter, IESE; Prof. Deuschel, IE) are named as collaborators, not co-authors or institutional endorsement.
- Significant claims carry a source; limitations are stated. Self-reported experience is never presented as measured ability. The assessment is educational and self-reflective, not diagnostic and not a validated psychometric instrument.

## Public versus private

- Public: pages in the sitemap, llms files, definition pages. Private: `spiky-docs/`, `/api/`, admin, participant data, invitation codes, research environments. No private address, no confirmed correspondence address; location is Barcelona, Spain.

## Cross-domain linking

- neurodisruptors.com owns framework, methodology, assessment and research; myspikyprofile.com owns broad everyday education and links in for discovery; mulfinger.com owns personal authority and coaching; kuma.partners owns organisational application. Link with descriptive anchors, consistent sameAs, no duplicated long-form text across domains; use canonical to the owning domain where content must overlap.

## Brand differentiation (Dec 2026)

Entity relationship: MySpikyProfile.com is the educational and personal discovery gateway to the Non-Linear Operating System. Neurodisruptors.com is the home of the framework, the original My Spiky Profile application, personalised reports and professional development resources, created by Dr. Sven Mulfinger.

Search ownership register: see README, Search ownership register. Editorial only; no keyword stuffing, no content removed.

Visual ownership. MySpikyProfile.com owns even versus spiky, linear and radar comparison, fictional profiles, templates, worksheets, ADHD, autism, dyslexia and giftedness examples and everyday differences. Neurodisruptors.com keeps same mind different conditions, hidden effort, ease versus energy, the three architectures, activation, engagement, depletion and recovery, self-awareness and regulation, and professional application.

Signature graphics and messages: (1) "Same mind. Different conditions." (g02, existing). (2) "Performance is visible. Effort is not." (g04, existing, no measured values). (3) "From self-awareness to effective leadership": no approved awareness and regulation graphic exists, so it is recorded as a future editorial opportunity and has not been generated. Share messages per graphic live in `spiky-docs/redesign/attribution.mjs` (GMSG).

Radar: not replicated on this site. A future personal radar needs a separate methodological review.

Channel priorities (both sites may use all channels). MySpikyProfile.com: Google Search and Images, Pinterest, educational Instagram, community resources, educator and practitioner directories, worksheets and graphics. Neurodisruptors.com: LinkedIn thought leadership, specialist professional publications, leadership and coaching communities, professional newsletters, framework references and research discussions, workshops and speaking, and invitations to discover a personal profile. No accounts, posts, outreach or outreach database were created by this release.

Technical safeguards: no cross-domain canonicals, no robots.txt change, no IndexNow change, no unsupported GEO markup, no claim of improved rankings, AI citations or Google Images indexing.

## Search Console baseline and release (5 Dec 2026)

Source: two Search Console exports dated 5 December 2026, reporting 17 September to 3 December 2026 (78 days), search type Web (text-based). The standard report and the generative AI features report are separate datasets and are not added together.

| Measure | Standard search | Generative AI features |
| --- | --- | --- |
| Impressions | 968 | 118 |
| Clicks | 20 | 3 |
| CTR | 2.07% | 2.54% |
| Average position | about 9.85 | not reported |

Disclosed queries containing variations of "spiky": 185 impressions, zero clicks. The sample is small. No keyword volumes, rankings, traffic forecasts or cannibalisation are inferred from it. Priority page /spiky-profile/: 315 impressions, 2 clicks, 0.63% CTR, position 13.45.

Completed in this release: /spiky-profile/ title, description, H1 and definition rewritten around the spiky cognitive profile, with the assessment-score versus self-report distinction and contextual links to the application, the framework, Insights, research and MySpikyProfile.com; descriptions of two Insights articles sharpened; /cookiepolicy redirected to the privacy policy cookies section; sitemap lastmod refreshed. Unchanged by decision: all five Insights titles (current titles are as strong or stronger than the candidates; the candidate for /good-day-bad-day/ describes a different page, because that page is a free AI prompt tool, not an article), framework metadata, application pages, image sitemap, robots.txt, IndexNow.

Page roles. /spiky-profile/ defines the term and orients the reader. /framework/ explains the Non-Linear Operating System: architectures, hidden effort, energy and operating variability. /the-non-linear-operating-system/ is a legacy URL that redirects to the book on the homepage (/#book); it is not a content page. /my-spiky-profile/ is the original application and the main call to action.

Keyword-to-page mapping (current, not forecast):
- spiky profile, spike profile, spikey profile, spiky profiles, spiky cognitive profile, what is a spiky (cognitive) profile: /spiky-profile/
- spiky profile ADHD, autism, neurodivergence: the profile-by-profile sections of /spiky-profile/ (generic educational examples live on MySpikyProfile.com)
- spiky profile template, worksheet, radar chart: MySpikyProfile.com, not this site
- Non-Linear Operating System, operating variability, hidden effort, cognitive energy: /framework/
- neurodiversity versus neurodivergence: the Insights article on three frames
- founder variability, boards: the Insights article on boards
- Sven Mulfinger, Dr. Sven Mulfinger: /about/
- neurodivergent executive coaching: /executive-services/ (position 43 to 50 in this sample, no change made)

Historical URLs. Live check on 5 Dec 2026: www redirects to the apex domain. /cookiepolicy returned 404 and now redirects permanently to /privacy-policy/#cookies. /free-webinars and /adhd-resources were V1 pages with no equivalent today and no plan to restore them in the roadmap; by owner decision on 5 Dec 2026 they now return HTTP 410 (Gone) instead of redirecting to the homepage. /adhdressources (no hyphen) was never a page and stays a 404. /the-non-linear-operating-system/ keeps its redirect to the book on the homepage. Other V1 redirects (/gallery, /registration to the homepage) were not part of this decision and are unchanged.

Analytics (inspection only; a separate future decision, nothing implemented). The site loads no analytics provider, sets no cookies and shows no consent banner. Public outbound clicks (for example to MySpikyProfile.com) and visits to the application entry page cannot be measured by the site today. The only application figures are the server-side operational counts in the admin insights (sessions and steps started, reached and completed, no answers), which are not tied to a referrer. Search Console remains the search measure. Any new tracking needs owner approval first, and no cognitive responses, medical information or personal profile data may ever enter marketing analytics.

Measurement dates: 5 January 2027 and 5 March 2027. Compare the same Search Console exports (standard and generative AI features, same filters) for /spiky-profile/, the five Insights pages and the "spiky" query group. Do not claim causation from a small sample.

Error pages (5 Dec 2026). Branded 404 pages in four languages (404.html, de/404.html, es/404.html, fr/404.html): noindex, no canonical, no hreflang, no structured data, not in the sitemap and therefore not in IndexNow. Missing pages return a genuine 404; the 410 rules reuse /404.html.

## Insights essay: Diagnosed with ADHD at 50 (5 Dec 2026)

- One page per query: the essay replaced the earlier article at `/insights/diagnosed-with-adhd-at-50/` so there is no second page competing for the same title phrase. Do not publish another page on this topic without a distinct angle.
- Medium: publish on neurodisruptors.com first, then on Medium set the canonical link (story settings) to this URL.
- Images carry their meaning in alt text and captions because the words inside the diagrams are not readable to crawlers. AI-generated photographs are labelled as such.
- Measurement: check this URL in Search Console on 5 January and 5 March 2027 together with the other Insights pages.

## Measurement and monitoring

- Google Search Console and Bing Webmaster Tools (sitemaps submitted): monthly review of indexing, hreflang and coverage per language.
- Privacy-conscious conversion measurement only (no participant answers, inferred conditions or sensitive data in advertising or analytics).
- Quarterly small AI-answer benchmark with recorded citations; never fabricate results.
