# mulfinger.com: WP1A audit (SEO, GEO and ecosystem)

Date: 7 December 2026
Baseline: sven353/mulfinger.com, main, commit ecbd6c4 (16 November 2026, v74 live)
Status: accepted on 7 December 2026 with Sven's decisions (WP1A review). WP1B implemented the technical foundations; see README. Superseded point: the /blog/* homepage redirect stays until a URL-by-URL migration table exists (section 8); no 410 is applied.

How this was checked: the mulfinger.com repository was read and built locally. The repositories of kuma.partners (sven353/kumapartners), The Round ledger (sven353/theround), the old offsite site (sven353/offsite.kuma.partners), Neurodisruptors (sven353/neurodisruptors) and My Spiky Profile (sven353/myspikyprofile) were read at their latest commits. This session could not open the live websites (the network allowlist refused mulfinger.com and kuma.partners), so every statement about live HTTP behaviour below comes from the redirect and header files in the repositories and is marked "from config, not tested live".

---

## 1. Executive summary

The technical base of mulfinger.com is sound and most of what the master prompt asks for in WP1 already exists: one canonical host, clean titles and descriptions, a JSON-LD graph with a stable Person, language pages with reciprocal hreflang, a sitemap, llms.txt and a 194-check build test. A rebuild is not needed.

The real problems sit elsewhere:

1. Two websites sell Sven's one-to-one work. mulfinger.com sells "1:1 Executive Advisory" (6 or 12-month retainer). neurodisruptors.com/executive-services sells "Private Executive Sparring" and an "Executive Operating Review" with Sven, priced, to the same founders and CEOs. In November Sven chose Neurodisruptors as "the home for his one-to-one work". The master prompt assigns individual advisory to mulfinger.com. This has to be decided before any content work, or the two sites will compete for the same searches and confuse AI answers.
2. Outdated destinations. mulfinger.com still links The Round to theround.kuma.partners and offsites to offsite.kuma.partners in seven places, including the structured data and llms files. Both old hosts redirect (from config), but each costs a hop and keeps the old names alive in AI answers.
3. Structured data says some things that are not true. kuma.partners and neurodisruptors.com sit in the Person's sameAs (sameAs is for profiles of the same person), and The Round is marked as provided by Sven personally, while it is a Kuma Partners offering.
4. Facts differ between the sites: Klueter versus Kluetter, "executive advisor" versus "Executive Coach", two different definitions of "100+", and The Round described as a "private peer group" on mulfinger.com but as a "confidential CEO peer board" of 12 to 15 on kuma.partners.
5. Executive offsites are under-represented on mulfinger.com: a small "Offsites" link inside the "Leadership teams" row. Meanwhile kuma.partners/offsite already lists Sven as facilitator and has eight insight articles.
6. The search tool used in this session returned LinkedIn for "Sven Mulfinger" queries, but not mulfinger.com. That is a weak signal, not proof, but indexing has to be checked in Google Search Console and Bing Webmaster Tools before any further GEO work.

Recommended order: fix the foundations and facts first (small, safe, one package), settle the ownership decisions, then add two pages (offsites, research) and only later an Insights section with real articles.

---

## 2. Existing functionality worth preserving

- Design direction C, typography (Schibsted Grotesk, Newsreader, Inter), palette, photography and the homepage headline "A thinking partner for the decisions you cannot delegate."
- Single source of truth for claims in src/data/site.ts, faq.ts, cases.ts, recommendations.ts and testimonials.ts. The identity record the prompt asks for in WP2 should extend this file rather than add a new system.
- scripts/verify.mjs (194 checks on every build): titles, descriptions, canonicals, hreflang, JSON-LD validity, banned strings, image alt text, form fields. Every change below should add a check here.
- Canonical host https://mulfinger.com with a forced 301 from www (from config, not tested live).
- Language pages /es/, /de/ and /fr/ with html lang, self canonicals, reciprocal hreflang plus x-default, localised share text and the short form in the page language.
- The "three ways to work together" section (src/components/Paths.astro) on the homepage and /advisory: 1:1 Executive Advisory, The Round, Leadership teams. The prompt's section 9.2 already exists in substance; it needs updating, not replacing.
- /recommendations with the 14 LinkedIn recommendations verbatim, client quotes with portraits, three case studies with confirmed figures.
- Contact forms: Netlify Forms, honeypot, human_check label, consent, success state hidden until a successful submission, LinkedIn line after sending. Tested end to end on 16 November.
- Strict Content Security Policy, HSTS, no third-party scripts, no analytics, no cookies.
- llms.txt and a generated llms-full.txt (served with X-Robots-Tag noindex).

---

## 3. Reusable patterns from Neurodisruptors and My Spiky Profile

Both are built differently (Neurodisruptors: static HTML with build scripts; My Spiky Profile: its own static generator with site.config.json). Code cannot be copied across, but the rules can.

| Pattern | Source | Purpose there | Use on mulfinger.com | Adaptation | Benefit | Effort |
|---|---|---|---|---|---|---|
| DISCOVERABILITY.md standards file | neurodisruptors | One page of SEO, hreflang, JSON-LD and crawler rules every page must meet | Yes | Rewrite for Astro and this site; keep short | One place to check before every change | Low |
| IndexNow on push to main (incremental, GitHub Action) | neurodisruptors, myspikyprofile | Tells Bing, Yandex and others about changed URLs quickly | Yes | Same key-file approach in public/, workflow file in .github | Faster pickup by Bing (and so by ChatGPT search, which uses Bing) | Low |
| Image sitemap for educational graphics | neurodisruptors | Indexes original graphics | Later, only if the frameworks in section 14 of the prompt are built | Astro sitemap serialize hook | Image search and citation of graphics | Medium |
| Graphic registry with alt text, caption, copyable citation, PNG and SVG download | neurodisruptors | Citable, shareable original graphics | Later, with the first approved framework | Smaller version in an Astro component | Citations and attribution | Medium |
| Answer-first rule (one or two sentence definition under key headings) | neurodisruptors | GEO extractability | Yes, for new pages | Editorial rule only | Clear answers for AI search | Low |
| Central link config with a "checked" date per external link | myspikyprofile site.config.json | Every cross-domain link verified and dated | Yes | Add checked dates to site.links in site.ts | Stops outdated destinations like the Round subdomain | Low |
| Status and noindex switches for unapproved content | myspikyprofile (guides status and indexing flags) | Drafts can exist without being indexed | Yes, for Insights | A draft flag in the content collection, excluded from sitemap and noindexed | Drafts safe in the repo | Low |
| Explicit AI crawler policy separating search, retrieval, user fetch and training | both | Owner decision recorded | Yes | See section 4, item 6 | Clear and deliberate policy | Low |

Not reusable: the Neurodisruptors colour scheme and component library, the assessment and report code, and its informal German "du" (mulfinger.com uses "Sie").

---

## 4. Confirmed technical issues (from the repository)

| # | Issue | Where | Severity | Fix |
|---|---|---|---|---|
| 1 | The Round linked to https://theround.kuma.partners | site.ts links.round, Paths.astro (link text "theround.kuma.partners"), faq.ts, llms.txt, llms-full.txt | High | Use https://www.kuma.partners/round/ (canonical on that page, with trailing slash). Link text "The Round at Kuma Partners". |
| 2 | Offsites linked to https://offsite.kuma.partners | site.ts links.offsite, faq.ts, llms.txt, llms-full.txt | High | Use https://www.kuma.partners/offsite/ |
| 3 | kuma.partners linked without www | site.ts links.kuma | Low | https://www.kuma.partners/ (Netlify primary domain), saves a redirect |
| 4 | sameAs on the Person includes kuma.partners and neurodisruptors.com | Seo.astro line 33 | High (entity confusion) | sameAs: LinkedIn only (plus any other verified personal profile, such as an Amazon author page or Maven profile if confirmed). Kuma Partners through worksFor and founder; Neurodisruptors as a Brand or Organization with founder pointing to the Person. |
| 5 | The Round Service has provider Sven | Seo.astro line 54 | High | provider: Kuma Partners (#kuma); Sven linked as the facilitator through a description or the Person's makesOffer only if wanted. Description aligned with the live page. |
| 6 | Robots allows training crawlers (GPTBot, ClaudeBot, Google-Extended, Applebot-Extended) as well as search and retrieval agents | public/robots.txt | Decision | Allowed in October with "all crawlers welcome". The prompt asks for an explicit owner decision. Neurodisruptors has the same open policy. See decision D7. |
| 7 | Sitemap lastmod is the build time for every URL | astro.config.mjs (lastmod: new Date()) | Medium | Remove the global lastmod, or set per-page dates from a small map of substantive changes. A date that changes on every deploy teaches search engines to ignore it. |
| 8 | Old HubSpot /blog/* redirects to the homepage | netlify.toml | Medium | Blanket homepage redirects are treated as soft 404s. Replace with 410 for removed posts, or specific 301s for posts with a real equivalent once the old URL list is known (section 8). |
| 9 | Research in the main navigation points to a homepage anchor (/#research) | site.ts nav | Medium | A dedicated /research/ page (decision D4). An anchor is not an indexable URL. |
| 10 | Trailing slashes: Astro builds /about/index.html, links use /about, trailingSlash 'ignore' | astro.config.mjs | Low, from config, not tested live | Netlify serves both forms. Canonicals and sitemap already use one form. Check live that /about and /about/ do not both return 200 without a redirect; if so, pick one and redirect. |
| 11 | Person @id is https://mulfinger.com/#sven-mulfinger, the prompt proposes #person | Seo.astro | None | Keep the current @id. It is already published and cited in llms-full.txt; changing it gains nothing and breaks continuity. |
| 12 | No Search Console or Bing Webmaster data available to this session | not applicable | High | Sven to confirm both are verified for https://mulfinger.com and send exports (section 20 of the prompt cannot be baselined without them). |
| 13 | IndexNow (correction made in WP1B: this row first said mulfinger.com had none; a full-sitemap workflow already existed in .github/workflows/indexnow.yml, missed because hidden folders were not listed) | .github/workflows/indexnow.yml | Low | WP1B replaces it with an incremental version that submits only changed URLs after confirming the deploy. |

---

## 5. Unverified technical issues (need a live check)

These could not be tested from this session. Sven can either allow mulfinger.com and kuma.partners in the session's network settings, or paste the URLs in the chat (that unlocks fetching here), or run the checks himself.

- Redirect chains: http to https to apex for mulfinger.com, www.mulfinger.com, and the Kuma destinations. From config: www.mulfinger.com 301 to apex (one hop); theround.kuma.partners 301 to www.kuma.partners/round/; offsite.kuma.partners 301 to www.kuma.partners/offsite/:splat; kuma.partners apex to www (Netlify primary domain).
- Whether /about and /about/ both answer 200 (item 10).
- Core Web Vitals. No field data available. Lab test with PageSpeed Insights on the homepage, /about and /de/ (mobile). Expectation from the build: one hero image with srcset and fetchpriority, self-hosted fonts, two small scripts, no third parties, so LCP and CLS should be within thresholds; confirm rather than assume.
- Index coverage: which mulfinger.com URLs Google and Bing have indexed, and whether old HubSpot URLs still appear.
- Structured data in Google's Rich Results Test and the Schema.org validator. The graph parses (checked by verify.mjs), but eligibility is a separate matter, and FAQPage results are no longer shown for most sites.

---

## 6. Content and positioning gaps

- Executive offsites: present only as a link. No text on mulfinger.com explains Sven's own approach to designing and facilitating offsites, although memory and kuma.partners show it is a core part of his work (constellr: four offsites in eight months; Company Momentum format; leadership team and co-founder alignment).
- The Round: described in one paragraph with outdated wording and the old link. Sven's role (monthly 1:1 sparring with each member, likely Group Chair of Barcelona 01) is not stated.
- Research: one homepage chapter. No page that states publication status (independently published book), the collaborators and their role, the population (more than 50 serial entrepreneurs and CEOs) and the limits of the research.
- Relationship between the brands: mulfinger.com links to Neurodisruptors once, never to My Spiky Profile. No page explains how Kuma Partners, The Round, Neurodisruptors and My Spiky Profile relate to Sven.
- Insights: none on mulfinger.com. Kuma Partners already has eight offsite insights; Neurodisruptors has an insights series. New mulfinger.com articles must cover different questions (section 14).

---

## 7. Identity inconsistencies (do not choose silently)

| Topic | mulfinger.com | Other sources | Recommendation |
|---|---|---|---|
| Spelling of the IESE collaborator | Klueter (corrected 8 Nov from his IESE faculty page and LinkedIn posts) | Kluetter on neurodisruptors.com (14 times) and in my notes | Klueter everywhere. Sven to confirm; then correct Neurodisruptors in its own workstream. |
| Kuma Partners title | Founding Partner | Founding Partner on kuma.partners; "Lead Partner" in the master prompt's draft biography | Founding Partner. Do not use Lead Partner. |
| Main professional identifier | Executive advisor | "Executive Coach" in the Neurodisruptors About title; "executive coach, offsite facilitator and strategic advisor" in his own descriptions | Executive advisor as the primary identifier on mulfinger.com; executive coaching named as part of the work where it answers real questions. Align the Neurodisruptors About title. |
| 100+ | "100+ leaders guided": founders, MDs and C-suite across confidential 1:1 advisory, executive peer councils and board-level interventions (confirmed Oct 2026) | "100+ conversations: executive coaching with non-linear founders and senior leaders" on neurodisruptors.com | Two different claims. Keep the mulfinger.com definition; ask Sven whether the Neurodisruptors figure is a separate count or should be aligned. |
| Experience timeline | Advising founders and CEOs since 2017, coaching as main focus since 2023, 20 years as serial entrepreneur and CEO | "4 years connecting leadership and neurodivergence" on neurodisruptors.com | Compatible. No change. |
| Locations | 1:1 in person in Barcelona or Madrid; works in Barcelona, Madrid, Munich and Brussels and online | Kuma presence line: Barcelona, London, Lisbon, Paris, Munich | Keep the distinction: Sven's personal availability versus the Kuma network. Never imply offices. |
| Vistage | Training through Vistage named; chair role past | Stepped out Sept 2026 | Correct as is. Never present as current. |
| The Round | "A private peer group in Barcelona ... monthly sessions" | Live page: confidential CEO peer board, 12 to 15 vetted peers, monthly half-day board, monthly 1:1 sparring with Sven, two annual retreats, by candidate review | Align with the live page. Sven to confirm his title (Group Chair of Barcelona 01?). |
| Book authorship | "Dr. Sven Mulfinger and the Neurodisruptors Research Team" (as on Amazon) | Sven said he is sole author; Neurodisruptors says sole author | Keep the Amazon credit in the Book data (it must match the listing); state in prose that the collaborators are not co-authors. Fine as is. |
| Leadership studies | Not mentioned | "Leadership studies: Wharton · ESADE" on neurodisruptors.com About | Unverified. Ask Sven before using anywhere. |
| Neurodisruptors relationship | Linked as research home | Neurodisruptors About: "founder of Neurodisruptors"; it is a brand Sven runs as autónomo, not a company | Model Neurodisruptors as a Brand founded by Sven, not as an employer. |

---

## 8. Historical URL migration

Known from the repository: the old site ran on HubSpot. Redirects exist for /about-me to /about, /blog/* to / and /sitemap.xml to /sitemap-index.xml.

Not available to this session: the old HubSpot sitemap, Search Console, backlink data or the Wayback Machine. A migration table cannot be built honestly without them.

What is needed from Sven: a Search Console export of pages (Indexing, Pages, both indexed and not indexed) and of the top pages under Performance for the last 16 months, or the old HubSpot sitemap if he still has access. With that, each old URL gets a row (old URL, current status, current destination, recommended destination, reason) and /blog/* gets specific 301s or a 410.

---

## 9. Executive offsite positioning (kuma.partners/offsite/)

Live page (from the repository, served file offsite-v2.html):
- Title: "Executive Offsites in Barcelona | Kuma Partners"; canonical https://www.kuma.partners/offsite/
- H1: "Executive offsites in and around Barcelona. Change what happens next."
- Three formats: The Horizon & Founder Reset, The Strategy-to-Execution Offsite, The Company Momentum Offsite. Three case stories. "From the first call to the 90 days after": we talk, we prepare, we facilitate, we follow up.
- Sven listed under "Who facilitates": "Dr. Sven Mulfinger, Founding Partner · leadership teams, co-founder alignment and M&A", linking to LinkedIn, alongside other partners.
- Eight insight articles at /offsite/insights/ already target generic offsite searches (executive offsite versus leadership retreat, how to plan an executive committee offsite, Barcelona offsite guide).

Assessment: kuma.partners owns the service and the generic "executive offsite" searches well. What is missing is the person: nothing public explains how Sven himself designs and runs these days, and the offsite page links to his LinkedIn rather than to mulfinger.com.

The quote "The setting should serve the conversation, never the other way around." is not published on any of the repositories checked. It is new wording; it can be used, but not presented as an existing quotation.

---

## 10. The Round positioning (kuma.partners/round/)

Live page (round/index.html): "The Round · Confidential CEO peer board in Barcelona". A year-long membership for founders, CEOs and managing directors with final P&L responsibility; 12 to 15 vetted peers, no direct competitors; monthly half-day board hosted in rotation; monthly 1:1 sparring with Dr. Sven Mulfinger between boards, rotating into pods; a 24-hour immersion and an annual offsite; member accountability ledger; Chatham House Rule; candidate review; city partner model. It does not link to mulfinger.com.

Assessment: well defined. It is a peer board, not group coaching or a networking club, and mulfinger.com should describe it that way. A separate Round page on mulfinger.com would only duplicate kuma.partners. Recommended: an accurate paragraph in the "ways to work together" section, a short section on /advisory explaining individual advisory versus peer advisory, and Sven's role stated once he confirms it.

---

## 11. Proposed information architecture

Recommended main navigation (desktop and mobile, one model only):

About · Advisory · Offsites · Research · Contact

- Offsites goes to a new personal page on mulfinger.com (decision D3); The Round stays inside Advisory and the homepage section, because the service lives on kuma.partners.
- Insights is added to the navigation only when at least three approved articles exist. Empty sections in the menu harm both trust and crawling.
- Kuma Partners stays in the footer and in context, not in the main navigation.
- A "Work with me" dropdown is not recommended: the current menu is five items and works on a phone without a submenu; a dropdown adds a tap and hides the offers.
- Language pages keep their current single-page structure; the new pages are English only at first and linked from the language pages with hreflang="en" and an "(in English)" note, as already done for /advisory.

---

## 12. Proposed homepage changes (keep the rest)

- Keep the headline, hero, case studies, voices, research chapter and contact band.
- Eyebrow above the headline: "Dr. Sven Mulfinger · Executive advisor and strategic sparring partner".
- Supporting line under the headline, adapted from the prompt to his voice and his confirmed scope, for example: "I work with founders, CEOs and their leadership teams when decisions become consequential, conversations become difficult or the company outgrows the way it has been led." Sven to approve the wording.
- "Ways to work together" (Paths.astro): three rows renamed and rewritten: 1:1 executive advisory (to /advisory); Executive offsites (to the new /offsites page, plus "Offsites at Kuma Partners" to kuma.partners/offsite/); The Round, peer advisory (to kuma.partners/round/). Each with the same visual weight. Kuma Partners mentioned in the offsite row as the firm that delivers.
- Research chapter: one sentence and a link to My Spiky Profile ("a free reflective discovery, not a diagnosis"), and a link to the new /research page.

---

## 13. Proposed executive offsite page (personal, on mulfinger.com)

Purpose: rank and be cited for the person ("executive offsite facilitator Barcelona", "who facilitates leadership offsites in Spain", "Sven Mulfinger offsites"), while kuma.partners keeps the service searches. Different intent, little overlap, provided the page is written from Sven's practice and does not repeat the Kuma formats.

URL: /offsites/ (short, matches the navigation label; /executive-offsites/ is also fine; choose one now and never change it).
Title (60 characters or fewer): "Executive offsite facilitation | Dr. Sven Mulfinger"
H1 options: "The conversations your leadership team never quite gets around to having." or a line taken from Sven's own LinkedIn posts on offsites.

Sections (fewer than the prompt's fifteen, so each one carries real content):
1. What an offsite is for: decisions and commitments that ordinary meetings do not produce.
2. Why many offsites fail: agenda filled with presentations, no owner for the outcome. From Sven's own posts only.
3. How Sven prepares: interviews, the questions the team avoids, design of the days. Must be confirmed by Sven.
4. In the room: facilitation of trade-offs and disagreement; the setting serves the conversation.
5. After: owners, dates and the 90-day follow-up (this is on the Kuma page, so it is a confirmed part of the offer).
6. Two short case notes drawn only from confirmed engagements (constellr, with permission; the Berlin offsite photo already on the site).
7. Kuma Partners: the team, the formats, the venue work; link "Offsites at Kuma Partners".
8. Three to five questions people actually ask (no FAQ schema needed).

Material needed from Sven: his LinkedIn posts on offsites, permission to name constellr or another client, confirmation of his role in preparation and facilitation, and one or two photographs of real offsite work.

---

## 14. Keyword ownership and cannibalisation

All terms are hypotheses; no search volumes were available.

| Intent | Owner | Notes |
|---|---|---|
| Sven Mulfinger, Dr. Sven Mulfinger, who is | mulfinger.com (home, /about) | Neurodisruptors About also targets his name; keep it about his Neurodisruptors role and link to mulfinger.com as the main profile |
| Executive advisor for founders and CEOs, CEO sparring partner, strategic sparring | mulfinger.com /advisory | Conflicts with neurodisruptors.com/executive-services ("Private Executive Sparring"). Decision D1. |
| Executive coaching for CEOs, executive coach Barcelona | Decision D1 | Neurodisruptors titles Sven "Executive Coach"; mulfinger.com uses advisor. One site should own it. |
| Executive offsite facilitator, offsite facilitator Barcelona | mulfinger.com /offsites | Person intent |
| Executive offsite Barcelona, leadership offsite, executive offsite versus retreat | kuma.partners/offsite/ and its insights | Service intent; do not write the same articles on mulfinger.com |
| CEO peer board, executive peer advisory Barcelona | kuma.partners/round/ | mulfinger.com links in, does not compete |
| ADHD executive coaching, neurodivergent leadership | neurodisruptors.com | mulfinger.com should not add a neurodivergent advisory page (it would compete with /executive-services and /about on neurodisruptors.com). Link instead. |
| Spiky profile, cognitive self-discovery | myspikyprofile.com and neurodisruptors.com | Link only |
| Founder bottleneck, decision rights, strategic alignment versus artificial agreement | mulfinger.com Insights | Practitioner topics no other site covers |

The prompt's article 3 ("Why most executive offsites fail") and article 4 ("What an executive offsite should achieve") overlap with existing Kuma insights. Recommendation: one article on mulfinger.com, written from Sven's personal practice, and the generic "how to plan" material left to Kuma. Article 5 (ADHD and executive leadership) belongs on neurodisruptors.com.

---

## 15. Proposed implementation plan

Each package is one ZIP of 80 files or fewer, uploaded by Sven to sven353/mulfinger.com (main), verified on the live site afterwards.

WP1B, technical and factual foundations (about 12 files, no visible design change)
- Correct The Round, offsite and Kuma URLs everywhere, with a check that fails the build if the old hosts reappear.
- JSON-LD: sameAs cleaned; Kuma Partners and Neurodisruptors modelled correctly; The Round provider Kuma Partners; Round and offsite descriptions aligned with the live pages.
- Sitemap lastmod fixed; /blog/* redirect replaced (410 until the migration table exists).
- Crawler policy per decision D7.
- docs/seo-geo-audit.md (this file) and a short DISCOVERABILITY.md; README updated.
- IndexNow (if Sven agrees to the GitHub Action).

WP2, identity record and positioning (about 10 to 15 files)
- Extend site.ts into the identity record (verified facts, sources, verification dates); align bios on home, /about, llms files and the language pages.
- Homepage eyebrow, supporting line and the reworked "ways to work together" section; /advisory section on advisory versus coaching versus peer advisory.

WP3, new pages (about 10 files each)
- /offsites/ once Sven's material is in hand.
- /research/ with publication status, collaborators, method and limits.
- Navigation change, sitemap, llms files, checks.

WP4, Insights (only with approved articles)
- Content collection with draft flag, noindex for drafts, article template with author, dates and Article JSON-LD.
- First two articles: "When the founder becomes the bottleneck" (from the existing case) and "What a strategic sparring partner actually does".

Later: case study pages only where the client agrees; original frameworks only after Sven approves the concepts; GEO benchmark run monthly with the fixed question list.

Cross-repository recommendations (not to be implemented here without separate approval):
- kuma.partners/offsite/ and /round/: link Sven's name to mulfinger.com (currently LinkedIn or nothing).
- neurodisruptors.com: Kluetter to Klueter; About title aligned with the main identifier; a clear link to mulfinger.com as Sven's main profile; outcome of decision D1 on /executive-services.
- myspikyprofile.com: the stated requirement of a contextual link to mulfinger.com is not met in the current repository (only Neurodisruptors links); add on the About section.

---

## 16. Decisions requiring Sven's confirmation

D1. One-to-one work: which site owns it? Options: (a) mulfinger.com owns executive advisory and sparring for all founders and CEOs; Neurodisruptors keeps only the Executive Operating Review and work explicitly framed around non-linear minds, and links to mulfinger.com for long-term sparring. (b) Neurodisruptors owns all one-to-one work and mulfinger.com becomes the profile and links there. (c) Both keep their offers with clearly different audiences and names. Recommendation: (a), because the advisory name, the client quotes and the case figures all sit on mulfinger.com.

D2. Primary identifier: "Executive advisor" with "strategic sparring partner" as the second line. Executive coaching named inside the text, not as the title. Confirm.

D3. Personal offsite page on mulfinger.com: yes or no, URL /offsites/ or /executive-offsites/, and will Sven provide his offsite LinkedIn posts and one client permission?

D4. A /research/ page replacing the homepage anchor in the navigation: yes or no.

D5. Navigation: About · Advisory · Offsites · Research · Contact. Confirm, or keep the current four items.

D6. Sven's role in The Round to state publicly: Group Chair of The Round Barcelona 01, and the monthly 1:1 sparring with members?

D7. Crawlers: keep training crawlers (GPTBot, ClaudeBot, Google-Extended, Applebot-Extended, CCBot) allowed, or allow search and retrieval agents only (OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot, Googlebot, Bingbot)? Blocking training does not remove the site from Google, Bing or AI search answers. Neurodisruptors currently allows both; one policy for all sites is simpler.

D8. Klueter spelling confirmed for all sites.

D9. The "100+" figure: same claim on both sites, or two separate counts?

D10. "Leadership studies: Wharton · ESADE" (Neurodisruptors About): true and usable?

D11. Search Console and Bing Webmaster Tools: are both verified for mulfinger.com, and can Sven send the exports in section 8?

D12. Insights: which of Sven's existing writing (LinkedIn posts, the book, talks) may be used as source material, and who approves each article before it goes live?

---

## 17. Complexity and dependencies

| Package | Complexity | Depends on |
|---|---|---|
| WP1B foundations | Low | D7, D8 (can start with the rest) |
| WP2 identity and positioning | Medium | D1, D2, D6, D9 |
| /offsites/ | Medium | D3 and Sven's material |
| /research/ | Low to medium | D4, D10 |
| Insights | Medium to high | D12, approved articles |
| Migration table | Low once data exists | D11 |
| Cross-repo fixes | Low each | Separate approval per repo |

---

## 18. Keeping effort and cost down

- Do not rebuild what works: the stack, the design, the checks and the language pages stay.
- Change facts in one place (site.ts and friends) so every page, the JSON-LD and the llms files follow.
- Write new pages only when Sven's own material exists; drafting six articles and fourteen briefs before the ownership decisions would mean rewriting them.
- Leave the generic offsite and neurodivergence topics to the sites that already rank for them.
- One verification pass on the live site after each upload, against the checklist in the prompt's section 21.

### Note on the master prompt itself

- "Natural Oxford English": British spelling is used throughout, but without the serial (Oxford) comma, which is Sven's standing house style.
- "Lead Partner at Kuma Partners" in the draft biography is out of date; Founding Partner is the confirmed title.
- The Round's canonical address is https://www.kuma.partners/round/ with a trailing slash (the prompt writes it without; both work, the page's own canonical has the slash).
- The proposed Person @id #person is not adopted; the existing #sven-mulfinger stays for continuity.
