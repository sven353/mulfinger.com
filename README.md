# mulfinger.com

Personal advisory site of Dr. Sven Mulfinger. A static Astro site styled with Tailwind CSS, deployed from GitHub to Netlify. It replaces the previous HubSpot site.

## Hotfix (9 December 2026, contact form submissions, awaiting owner upload)

Root cause: the message field of every contact form (shared `ContactForm.astro`) carried `minlength="20"`. Once a visitor typed a short message such as "Can we talk?" (12 characters) or "¿Podemos hablar?" (16), the browser marked the field too short, `form.js` stopped the submission and showed "Please describe it in a sentence or two." No request was sent, so nothing reached Netlify. The rule dates from the first form (9cd8e52, 15 October 2026) and was carried into the short multilingual form (db8e438, 8 November 2026); it was not introduced by WP8 to WP13. Netlify form detection, the hidden form-name fields, the honeypot and the POST handler were all working.

Fix: the message stays required (whitespace alone is rejected) with no minimum length; empty-message errors are "Please enter a message." / "Escribe un mensaje." / "Bitte geben Sie eine Nachricht ein." / "Veuillez saisir un message."; the no-JavaScript fallback posts to `/thanks/` instead of `/thanks` (avoids a redirect after posting). Name, email, consent, honeypot and the human check are unchanged. `scripts/verify.mjs` gains one check for this.

Forms on the site: `first-conversation` on the four homepages, four About pages and four Advisory pages; `executive-diagnostic` on /contact/. Speaking pages link to these forms.

## Final status (9 December 2026, WP13 final quality assurance, live in ec9e9d1)

The redesign and repositioning is complete. WP11 is live as 3f0f2b3 (production build.txt checked on 9 Dec 2026); no WP12 package exists in the repository, so WP11 is the latest integrated release. WP13 is a quality pass only: no new pages, dependencies or design changes. After WP13 is uploaded and verified, the project is closed; future changes are limited to business developments, publications, appointments, speaking engagements and maintenance.

### Architecture

Astro (static), Tailwind CSS v4, self-hosted fonts, Netlify (build `npm run build`, publish `dist`, settings in `netlify.toml`). Shared templates: `AboutPage`, `AdvisoryPage`, `ResearchPage`, `SpeakingPage`, `LangHome` (language homepages), `Paths` (four ways to work together). Words live in `src/data/` (one file per page group, four languages each); facts and external links in `src/data/site.ts`. The stylesheet is inlined into every page (WP13).

### Public routes and language equivalents

| Page | English | Spanish | German | French |
|---|---|---|---|---|
| Home | / | /es/ | /de/ | /fr/ |
| About | /about/ | /es/sobre-mi/ | /de/ueber-mich/ | /fr/a-propos/ |
| Advisory | /advisory/ | /es/advisory/ | /de/advisory/ | /fr/advisory/ |
| Research | /research/ | /es/investigacion/ | /de/forschung/ | /fr/recherche/ |
| Speaking | /speaking/ | /es/conferencias/ | /de/vortraege/ | /fr/conferences/ |

English only: /recommendations/, /contact/ (full form). /privacy/ and /legal/ are English and Spanish on one page (noindex, follow). /thanks/ is noindex. 404 and 410 are templates. Each group of four is reciprocal in hreflang (x-default English) and in the sitemap.

### Brand ecosystem

- mulfinger.com: personal authority, 1:1 advisory, background, research and speaking.
- www.kuma.partners: executive teams, leadership alignment, offsites (/offsite/) and The Round (/round/); linked from the ways to work together, About timeline, Advisory and Speaking.
- neurodisruptors.com (language versions /es/, /de/, /fr/): cognitive diversity, neurodivergent leadership and The Non-Linear Operating System; linked from Research, About, Advisory and Speaking.
- myspikyprofile.com (English only): self-reflection tool, never described as diagnostic.
External links open in a new tab with rel="noopener noreferrer".

### SEO and GEO configuration

Self-referencing canonicals on the apex host, reciprocal hreflang, sitemap with alternates (`astro.config.mjs`), one Person entity `https://mulfinger.com/#sven-mulfinger` (sameAs LinkedIn only) with ProfilePage on the four About pages and WebPage elsewhere, Book and the Kuma and Neurodisruptors IDs those sites publish. No BreadcrumbList, because no visible breadcrumbs exist. `robots.txt` allows search and AI crawlers (owner decision of 7 Dec 2026, unchanged). `llms.txt` and `llms-full.txt` list all page groups in four languages.

### Test commands

`npm run check` builds and runs `scripts/verify.mjs` (266 checks). Responsive, accessibility and Lighthouse runs for WP13 used Playwright Chromium and Lighthouse 12 from a scratch folder; they are not part of the repository.

### Deployment and rollback

Upload the ZIP contents to the repository root on main with the GitHub web interface and commit. Netlify builds and publishes; the IndexNow workflow submits changed URLs after build.txt shows the new commit. Rollback: revert the commit, or redeploy the previous deploy in Netlify.

### Outstanding owner confirmations

- Vistage start year (shown as 2023 to 2026).
- Founding dates of Neurodisruptors and My Spiky Profile (shown as "since 2023", the start of the direction, not a launch date).
- "More than 50": field research participants (homepage, llms-full.txt, Book structured data), not leaders advised.
- "More than 250 employees across five countries": not used; add it only with confirmed company and period.
- Technology commercialisation: not stated anywhere on the site; add only if you want it claimed and can name where it applies.
- Publication permission for recognisable people in the event photographs and for the published testimonials.
- The Spanish, German and French About text and homepage offering texts drafted in WP11.

### Maintenance schedule

- Monthly: check Search Console and Bing Webmaster Tools for errors; run `npm run check` before any upload.
- Quarterly: test the contact forms in each language; check external links (Kuma, Neurodisruptors, My Spiky Profile, Amazon) and the facts in `src/data/site.ts`.
- When something changes (appointment, publication, speaking engagement): update the data file, `llms.txt` and `llms-full.txt` together.

### WP13 changes

- Language availability: the language homepages' "more" heading is now "Explora la web." / "Weitere Informationen." / "En savoir plus."; English-only destinations there are marked; the footer note claiming the rest of the site is English is removed; the Spanish privacy links go to the Spanish section of the policy; form success links point to the Research page in each language.
- Accessibility: navigation regions are named in the page language; the Kuma link on the language homepages has a localized new-tab note.
- Mobile: the three figures on the language homepages stack below 640 px (German labels overflowed at 320 to 600 px); headings break long words only when they cannot fit, with hyphens for German; the data protection summary under the short contact form stacks below 640 px (German compound words pushed it 10 px past a 320 px screen when opened).
- Performance: stylesheet inlined, removing the render-blocking stylesheet request (lab figures vary by page within simulation noise; see the WP13 report); About photograph sizes corrected so desktop gets the sharper source.
- Structured data: knowsAbout extended with topics stated on the Research and Speaking pages.
- Redirect: /about-me goes straight to /about/ (one hop).

## Earlier stage (9 December 2026, WP11 professional journey, speaking photography and multilingual consistency, live in 3f0f2b3)

WP9 + WP10 is live as 6516547. WP11 follows the WP11 brief (9 Dec 2026). Baseline: main 6516547. No commit, push or deploy.

### WP11 what changed

- About in four languages: /about/ moves to one template (src/components/AboutPage.astro) and one words file (src/data/aboutPages.ts), and gains /es/sobre-mi/, /de/ueber-mich/ and /fr/a-propos/ with reciprocal hreflang, sitemap alternates and the localized form band. The timeline keeps the six earlier entries and splits the recent work into five entries: executive advisory (since 2017), Vistage Chair (2023 to 2026), Founding Partner of Kuma Partners with The Round (since 2023), Neurodisruptors and My Spiky Profile (since 2023), EIC business coach (since December 2026). Date, position and organisation sit on separate lines. Owner decision: localized About pages; the timeline entries and captions are as supplied, the rest of the Spanish, German and French About text is a draft translation of the approved English page for review.
- About photograph: the Costa Brava photograph is replaced by the leadership offsite photograph (leadership-offsite-strategy.jpg) with the supplied captions and alt text. Owner confirmed it is an original photograph.
- Homepages: the heading and introduction are replaced in all four languages ("Ways to work together." and equivalents). All four homepages now show the same four offerings in the 2 x 2 grid with photographs (src/data/ways.ts); the fourth uses the Vistage session photograph (vistage-executive-session.jpg). The English offering texts are unchanged; Spanish, German and French offering texts are draft translations for review. The language homepages renumber their chapters (ways is 04).
- Speaking: the Keynote 2026 photograph at its natural 16:9 below the introduction with caption; the Vistage session and IESE classroom photographs side by side under the formats (stacked on phones). The IESE logo printed on the classroom photograph is cropped out (owner decision). The cognitive diversity topic links to Neurodisruptors (page language) and My Spiky Profile; the Kuma Partners line now leads to the Kuma offsite page. Topic names stay as approved in WP10.
- Navigation: About in header, menu and footer leads to the About page in the page language.
- Research: the Spanish title is now "Investigación sobre liderazgo, neurodivergencia e IA" as supplied.
- Facts: llms.txt and llms-full.txt carry the new timeline entries and the localized About pages; profile date 9 December 2026.

### WP11 open points

- Vistage dates: shown as 2023 to 2026, following the owner's answer; please confirm the start year.
- Draft translations to review: the Spanish, German and French About text outside the timeline and captions, and the three translated offering texts on the language homepages.
- "More than 50": every occurrence (homepage research, llms-full.txt, Book structured data) refers to field research participants, not to leaders advised, so it is unchanged and still needs confirmation. "More than 250 employees across five countries" does not appear anywhere on the site.
- Wording now partly outdated: the language homepages' "more" chapter heading ("El resto de la web está en inglés.") and the footer note ("Las demás páginas de la web están en inglés.") and their German and French equivalents; About, Research and Speaking now exist in those languages. Not changed without approved wording.
- Image permissions: recognisable attendees appear in the Keynote 2026, Vistage session, IESE classroom and leadership offsite photographs; publication permission is the owner's to confirm.
- EIC: presented as selection to the business coach network from December 2026; no employment, completed assignments or endorsement implied.

### WP11 change register

New: src/components/AboutPage.astro, src/data/aboutPages.ts, src/data/ways.ts, src/pages/es/sobre-mi.astro, src/pages/de/ueber-mich.astro, src/pages/fr/a-propos.astro, src/assets/images/leadership-offsite-strategy.jpg, src/assets/images/keynote-leadership-uncertainty-2026.jpg, src/assets/images/vistage-executive-session.jpg, src/assets/images/iese-classroom-discussion.jpg.
Changed: src/pages/about.astro, src/pages/index.astro, src/components/Paths.astro, src/components/LangHome.astro, src/components/SpeakingPage.astro, src/components/Header.astro, src/components/Footer.astro, src/data/speakingPages.ts, src/data/researchPages.ts, src/data/langPages.ts, src/data/site.ts, astro.config.mjs, public/llms.txt, src/pages/llms-full.txt.ts, scripts/verify.mjs, README.md.
No deletions: src/assets/images/offsite-costa-brava.jpg is no longer used but stays in the repository.

Results: 263/263 checks, five new WP11 checks. 21 routes tested at 320, 390, 768, 1024 and 1440 px (105 runs): no horizontal scroll, console errors or broken images; zero axe findings; layout shift under 0.02; language switching keeps the reader on the same page. Against a build of 6516547, English Advisory, Research, Recommendations, Contact and legal pages are unchanged; the language Advisory, Research and Speaking pages differ only in the About link (and the Spanish Research title).

Rollback: revert the WP11 commit to return to 6516547.

## Earlier stage (9 December 2026, WP9 + WP10 Research AI section and Speaking in four languages, live in 6516547)

WP9 is live as 55448d8 (production build.txt checked on 9 Dec 2026). This release applies the consolidated WP9 + WP10 brief (WP9-WP10-complete-Claude-implementation.pdf): practical AI on the Research page, a new Speaking page and a fourth way to work together. Baseline: main 55448d8.

### WP9 + WP10 what changed

- Research (four languages): new hero introduction, titles and descriptions; section 06 rebuilt as "Artificial intelligence / Human judgement": practical use from strategy to execution, three ruled columns (individual, team, organisation; stacked on phones), the open-question statement ("questions I explore, not conclusions from a completed study") and a link to Speaking. Sections 01 to 05 and 07 unchanged.
- Speaking (new): /speaking/, /es/conferencias/, /de/vortraege/, /fr/conferences/. One template (src/components/SpeakingPage.astro) and one words file (src/data/speakingPages.ts). Text-led hero with the language line (English, Spanish, German and French, confirmed by Sven on 9 Dec 2026), five topics (the AI topic links to Research), three formats, the enquiry button to the contact route (/contact/ in English, the form on /es/, /de/ and /fr/) and the Kuma Partners line. No photographs: the supplied references show a Round session and an offsite, so they are not used as speaking evidence.
- Navigation: About, Advisory, Research, Speaking, Kuma Partners and the contact link, in header, mobile menu and footer in every language, each leading to the page in that language. The desktop navigation now starts at 1024 px (was 900 px), because the Spanish labels wrapped at 900 px; below that the existing menu is used.
- Homepage: the three approved offerings keep their texts, photographs and the heading; they now sit in a 2 x 2 grid from 640 px with the fourth, "Keynotes & workshops". The fourth has no photograph (none approved); on tablet and desktop a stone panel lists the five topics, on phones it is text only. The language homepages get the same fourth offering as a block at the end of their "how I work" chapter.
- Advisory (four languages): "Keynotes & workshops" added inside the existing "other ways to work together" block, before the research block.
- SEO: localized titles, descriptions, og tags, self-canonicals, reciprocal hreflang with x-default English and sitemap alternates for the Speaking group; WebPage about the existing Person; no Event or rating markup. llms.txt and llms-full.txt list Speaking and describe practical AI use as practice, not as research results. Live checks of www.kuma.partners and www.kuma.partners/round/ recorded in site.ts.

### WP9 + WP10 open points

- The homepage heading and intro still say "Three ways to work together" and "The other two", as the brief asks to keep them, now above four blocks. Suggest "Ways to work together." or similar if Sven agrees.
- The Spanish Research title is 61 characters as supplied; the snippet check allows it as an exception.
- Section 06 is split into label "Artificial intelligence" and heading "Human judgement." (localized), following the "06 / Label, Heading" pattern of the other sections.
- From WP9 still open: the "more than 50" fieldwork figure on the homepage, in llms-full.txt and in the Book structured data.

### WP9 + WP10 change register

New: src/components/SpeakingPage.astro, src/data/speakingPages.ts, src/pages/speaking.astro, src/pages/es/conferencias.astro, src/pages/de/vortraege.astro, src/pages/fr/conferences.astro.
Changed: src/data/researchPages.ts and src/components/ResearchPage.astro (hero, section 06, metadata), src/components/Paths.astro (2 x 2 grid and fourth offering), src/components/LangHome.astro and src/components/AdvisoryPage.astro (fourth offering), src/components/Header.astro and Footer.astro (Speaking, 1024 px breakpoint, contact links on Speaking pages), src/data/i18n.ts and src/data/site.ts (navigation, live link checks), astro.config.mjs (sitemap alternates for both groups), public/llms.txt, src/pages/llms-full.txt.ts, scripts/verify.mjs (five WP10 checks, three widened), README.md.

Results: 258/258 checks. Compared with a build of 55448d8, the other pages differ only in the shared header, menu and footer. 18 affected routes tested at 320, 390, 768, 1024 and 1440 px (90 runs): no horizontal scroll, no console errors, no broken images, zero axe findings (WCAG 2.2 AA); layout shift under 0.03; keyboard reaches every control; language switching keeps the reader on the same page; contact buttons land on an existing form.

Rollback: revert the WP9-WP10 commit to return to 55448d8.

## Earlier stage (9 December 2026, WP9 Research page in four languages, live in 55448d8)

WP8 is complete and live: the first package as 34a7d17 and the final corrections as 9f7b374 (production build.txt checked on 9 Dec 2026). WP9 adds a dedicated Research page from WP9-research-mulfinger-implementation.pdf. Baseline: main 9f7b374.

### WP9 what changed

- New routes: /research/, /es/investigacion/, /de/forschung/, /fr/recherche/. One template (src/components/ResearchPage.astro) and one words file (src/data/researchPages.ts); one H1, a text-led hero, seven numbered chapters on the WP8 grid, the book in a dark band, the AI readiness chapter on stone. No new images: the existing book cover is reused.
- SEO: the supplied titles and descriptions, self-canonicals, reciprocal hreflang (en, es, de, fr and x-default English), localized og:title, og:description, og:locale and share-image text, WebPage about the existing Person (#sven-mulfinger). The sitemap lists the four pages with their alternates (astro.config.mjs, researchAlternates). llms.txt and llms-full.txt list the new page.
- Navigation: Research in the header, mobile menu and footer now leads to the Research page in the page language instead of the homepage anchor /#research. On the Research pages in Spanish, German and French the contact links lead to the form on the language homepage (/es/#contact and so on).
- Homepage links: one contextual link per homepage with the exact label (Explore my research; Explora mi investigación; Mehr über meine Forschung; Découvrir mes travaux). On the language homepages it replaces the earlier link to the English research anchor in the "more" list. No other homepage copy changed.
- Tool links: Neurodisruptors in the page language (neurodisruptors.com/, /es/, /de/, /fr/, each a self-canonical page, checked 9 Dec 2026); My Spiky Profile at https://myspikyprofile.com/ (English only, marked as such on the translated pages).

### WP9 evidence decisions

- Section 01: the brief says "doctoral research in molecular genetics". The verified facts are a doctorate in engineering (Dr.-Ing., TUM) after training in molecular genetics, so the page says "My training in molecular genetics and my doctorate in engineering at the Technical University of Munich..." in all four languages. If the brief's wording is preferred, it is one string per language in researchPages.ts.
- Section 02: the two collaborators are named exactly as on the homepage and About page (Prof. Dr. Thomas Klueter, IESE Business School; Prof. Dr. Nicolas Deuschel, IE Business School), with "Research collaboration with", localized. No logos.
- The "more than 50 entrepreneurs and CEOs" figure is not used on the Research pages. It remains on the homepage, in llms-full.txt and in the site-wide Book description in the structured data, all unchanged from before WP9; whether to soften those is an open question for the owner.
- Section 04: book cover, title, subtitle, authors, "Independently published, 25 May 2026" and the Kindle and paperback links on Amazon, as already verified on 8 Nov 2026.
- Section 07: the only verified publication is the book, listed as a citation in English with its language. The IESE teaching cases are not his publications (he is their protagonist or led the case project), so they are not listed.
- No scholarly article markup, ratings, new affiliations or credentials.

### WP9 change register

New: src/components/ResearchPage.astro, src/data/researchPages.ts, src/pages/research.astro, src/pages/es/investigacion.astro, src/pages/de/forschung.astro, src/pages/fr/recherche.astro.
Changed: astro.config.mjs (sitemap alternates), public/llms.txt, src/pages/llms-full.txt.ts, src/data/site.ts and src/data/i18n.ts (navigation key /research), src/components/Header.astro and Footer.astro (Research and contact links), src/components/LangHome.astro (hreflang only on English targets), src/components/Chapter.astro (optional heading language), src/data/advisoryPages.ts (exports the Neurodisruptors language map), src/data/langPages.ts and src/pages/index.astro (homepage links), scripts/verify.mjs (five WP9 checks, three existing checks widened for the new routes), README.md.

Results: 253/253 checks. Built HTML differs from 9f7b374 only in the new pages, the Research and contact links in header, menu and footer, the homepage research links, sitemap and the two llms files. Research pages and homepages tested at 320, 390, 768, 1024 and 1440 px: no horizontal scroll, no console errors, no broken images, zero axe findings (WCAG 2.2 AA); keyboard focus visible; language chooser and footer switcher keep the reader on the Research page.

Next steps: owner review; after upload, verify build.txt, the four routes, metadata and the IndexNow workflow run (it submits only changed URLs). WP10 not started.

Rollback: revert the WP9 commit to return to 9f7b374.

## Earlier stage (9 December 2026, WP8 multilingual editorial design system, live in 34a7d17 and 9f7b374)

WP7B was uploaded as 6f17e7f (Netlify deploy 6b187c58). The first WP8 package was uploaded as 34a7d17 and is live; the final corrections below complete WP8 on top of it. WP8 applies the global design specification of 9 Dec 2026 (WP8_Mulfinger_Global_Design_Specification.pdf) to every route in English, Spanish, German and French as one change. Baseline: main 6f17e7f. No new framework, dependency, remote font or image.

### WP8 decisions

- Tokens: ink #24282B, slate blue #35576B (links, labels, focus, the contact band), paper #F8F7F4 (canvas), warm stone #EAE5DC (selected bands), hairline #D5D1CA, white for form fields. Measured contrast on paper: ink 13.9:1, steel 11.3:1, muted 5.7:1, slate 7.2:1; on stone muted 4.9:1; on slate text 7.2:1.
- Type: `type-h1` clamp(36px to 64px), line height 1.06; `type-h2` clamp(28px to 42px), 1.15; `type-h3` clamp(20px to 25px), 1.25, weight 500. Labels and navigation 14 px; buttons and fields 16 px with a 48 px minimum height (`btn`).
- Body text stays at 18 px on mobile and 19 px from 640 px. The specification asks for 17 and 18 px; the larger size was the first priority of the design audit and is kept as a deliberate deviation.
- Layout: content up to 1200 px with 20, 32 and 48 px gutters; 12 columns with a 32 px gap, section label in 2 columns and content in 10; prose measure 42rem (about 670 px); section spacing 48/64/88 px; hero heading in 7 columns and supporting copy in 4; photo strip clamp(200px, 25vw, 360px) with the WP7 focal points.
- Header 68 px with a menu below 900 px. A compact language chooser (EN, ES, DE, FR) sits in the header on every page and links to the equivalent route; the footer switcher stays.
- Cards on the Advisory page (terms, expectations, the memo) became hairline-ruled columns; the shadow on the book cover is gone. The data protection disclosure in the forms keeps its frame because it is a control, not decoration.
- Forms: visible asterisk with the localised "Required field" legend; screen readers hear the full word. Fields, validation, privacy links, consent text, endpoints and Netlify form names are unchanged. The success message still appears only after a confirmed submission.
- FAQ: rows of at least 48 px, native details and summary (the browser exposes the expanded state), keyboard operable; all questions and answers unchanged.
- Interface strings from the specification are applied where the role already exists. Register (owner decision, 9 Dec 2026): English direct, professional and personal; Spanish tú everywhere, including the form, the privacy policy and the legal notice; German Sie; French vous. The full English contact form keeps its approved label "Professional or direct email" and its additional field. Message-field prompts stay as approved.

### WP8 change register

| File | Change |
|---|---|
| src/styles/global.css | Tokens, container and gutters, `type-h1/h2/h3`, `btn`, 14 px labels, stone and slate tones with inverted buttons, language-chooser marker |
| src/components/Header.astro, public/menu.js | 68 px bar, menu below 900 px, header language chooser (closes on outside click and Escape), menu button named "Menu" |
| src/components/Chapter.astro, PhotoHero.astro, Invite.astro, Faq.astro | 2 + 10 column grid, 32 px gaps, new spacing, type scale; hero 7 + 4 columns |
| src/components/AdvisoryPage.astro, Paths.astro, LangHome.astro, Footer.astro | Grid alignment, hairline columns instead of boxes, type scale, wider measure |
| src/components/ContactForm.astro | Visible required markers, 48 px button, white button on slate, "Send message" on /contact |
| src/pages/index.astro, about.astro, recommendations.astro, contact.astro, thanks.astro | Type scale, grid, measure, no book shadow, "Read all recommendations", 44 px case toggles |
| src/data/i18n.ts, formText.ts, langPages.ts, advisoryPages.ts | Interface and form strings from the specification in four languages |
| scripts/verify.mjs | Checks updated for the new grid, tokens and strings; four new WP8 checks (244 in total) |
| README.md | This section and the design system notes |

### WP8 final corrections (owner approval of 9 Dec 2026)

- Spanish register unified to tú: homepage copy (hero, about, how I work, invitation), the shared form (labels, placeholder, validation, failure and success messages, data protection summary), the Spanish privacy policy and legal notice. The consent sentence is first person and unchanged; legal meaning is preserved. The Spanish h1 now ends "que no puedes delegar" and the privacy heading reads "7. Tus derechos".
- Primary contact CTA: EN Start a confidential conversation, ES Hablemos en confianza, DE Ein vertrauliches Gespräch beginnen, FR Engager un échange confidentiel, in hero, mobile menu, Advisory hero and form buttons. The Spanish button now fits one line at 320 and 390 px.
- Accessibility: link underlines are real text underlines (`link`, new `link-u`, legal pages) instead of box-shadows; the Advisory terms list puts its icon inside the `dt`, so the definition list is valid (pixel-identical result); the scroll-linked `settle` animation moves without fading, so text never shows below full contrast. Axe (WCAG 2.2 AA) now reports zero findings on all 16 routes at 390 and 1440 px, with and without reduced motion.
- No changes to photography, testimonials, content, palette, body size, header language chooser or form fields.

Results: 248/248 checks. Titles, descriptions, canonicals, hreflang, structured data, sitemap, robots.txt and llms.txt are identical to 6f17e7f; heading text differs only where the Spanish register changed (/es/ h1 and invitation heading, the Spanish privacy heading 7). All 16 routes at 320, 390, 768, 1024 and 1440 px: no horizontal scroll, no console errors, no broken images. No IndexNow until deployment.

### WP8 post-deployment checklist

1. The Netlify deploy of the WP8 commit is published and https://mulfinger.com/build.txt shows the new commit.
2. Netlify Forms: send one real test message from /es/ (first-conversation, page_language es) and one from /contact/ (executive-diagnostic); confirm both arrive in Netlify and by notification email, human_check reads "passed", and the in-page success message appears only after sending. Delete the test entries afterwards.
3. Language switching: on /, /advisory/ and /es/advisory/ open the header chooser (desktop and phone) and the footer switcher; each language opens the equivalent page with no redirect hop.
4. SEO: spot-check title, canonical and hreflang on /, /es/, /de/advisory/ and /fr/advisory/; sitemap-index.xml and robots.txt return 200; Google Search Console URL inspection for /es/ (its h1 changed).
5. IndexNow: the IndexNow workflow (.github/workflows/indexnow.yml) runs on the push, waits until https://mulfinger.com/build.txt shows the new commit and submits only the changed URLs. Check that the run in GitHub Actions is green; expect most HTML pages, since shared markup changed. No manual submission unless the run fails (then use the workflow's manual run).

Outstanding for WP9 and WP10: the research anchor (#research) stays as it is until WP9; the full contact form on /contact/ stays English only; the privacy policy and legal notice stay English and Spanish.

Rollback: revert the final-corrections commit to return to 34a7d17 (WP8 as first uploaded), or revert both WP8 commits, or redeploy Netlify deploy 6b187c58 (6f17e7f, before WP8).

## Earlier stage (8 December 2026, WP7B Advisory alignment in French, German and Spanish, live in 6f17e7f)

WP7 (English /advisory/: Barcelona sunset hero and three client voices before the FAQ) was uploaded as 396d3ef and is live (Netlify deploy of 396d3ef, 8 Dec 2026, 22:37). WP7B extends it to /fr/advisory/, /de/advisory/ and /es/advisory/ from the owner's brief of 8 Dec 2026. Baseline: main 396d3ef.

### WP7B change register

| File | Change |
|---|---|
| src/data/testimonials.ts | `advisoryVoicesText`: the owner's French, German and Spanish wording of the three excerpts and localised titles; `advisoryVoicesIn(lang)` returns the same people and portraits with the page-language words. English excerpts stay the source |
| src/data/advisoryPages.ts | One shared hero (same asset, crop and loading) for all four languages with localised alt text; the voices block in every language with label, heading, translation note, link text, portrait alt text and quotation marks; the single Wilhelm Taht voice and the office photograph removed from the translated pages |
| src/components/AdvisoryPage.astro | The voices section renders in every language; the translation note sits below the voices and before the LinkedIn link, on translated pages only; the old single-voice section is gone |
| src/components/Voice.astro | Optional quotation marks (« » with non-breaking spaces in French, «» in Spanish, „“ in German); English unchanged |
| scripts/verify.mjs | Hero, voices and translation checks cover all four languages; one new check for the translated wording |
| README.md | This register |

No new image files: the translated pages reuse advisory-barcelona-executive-sunset.webp and the three portraits. Results: 240/240 checks; every page except /fr/advisory/, /de/advisory/ and /es/advisory/ builds to identical HTML (homepage, About, recommendations, the language homepages and the English Advisory page also pixel-identical at 1440 px); all four Advisory pages checked at 1440, 1024, 768 and 390 px with no overflow, no layout shift, no truncated quotes and all portraits loaded. Outstanding before publication: permission for the three portraits and recommendations (including the translated versions); the LinkedIn recommendations URL is the existing one and was not opened.

## Earlier stage (8 December 2026, WP7 Advisory hero and client voices, live in 396d3ef)

WP7 changes the English /advisory/ page only, from Mulfinger_Advisory_Claude_Prompt.pdf (8 Dec 2026). Baseline: main bf6a3b4 (WP6 live). Every other page, including the homepage, About and the Spanish, French and German Advisory pages, builds to identical HTML; homepage and About screenshots at 1440 and 390 px are pixel-identical.

### WP7 change register

| File | Change |
|---|---|
| src/assets/images/advisory-barcelona-executive-sunset.webp (new) | Hero strip supplied by Sven (2172 x 724, converted from PNG at quality 95). Illustrative, AI-generated imagery: never described as a client photograph or a verified view. Served as responsive WebP, eager, high priority |
| src/assets/images/clients/silvia-gonzalez-ehlers.jpg, astrid-camprubi.jpg, lorenzo-fiorani.jpg (new) | Portraits supplied by Sven (400 x 400), shown small, round and greyscale like the homepage, lazy |
| src/data/testimonials.ts | `advisoryVoices`: three verbatim excerpts, checked against the published recommendations in src/data/recommendations.ts; Astrid's title in English as briefed |
| src/data/advisoryPages.ts | Hero image and crop per language (English: the sunset strip, crop tuned at 390, 768, 1024 and 1440 px; translations keep the office photograph); English voices section |
| src/components/AdvisoryPage.astro | Hero from the content file; "In their words / What changes when we work together." before the FAQ (lead quote across the column, two below, link to the LinkedIn recommendations); the single Wilhelm Taht voice remains on the translated pages only |
| scripts/verify.mjs | Three new checks (hero, voices verbatim and in order, layout and link); two existing checks updated |

Unchanged: title, description, canonical, headline, heading order and structured data (no Review or rating schema). Open: publication permission for the three portraits and recommendations; the LinkedIn recommendations URL is the one already used on /recommendations/ and was not opened (no LinkedIn browsing); the translated Advisory pages still show the office photograph and Wilhelm Taht. Test results: 239/239 checks.

## Earlier stage (8 December 2026, WP6 Advisory in Spanish, French and German, live in bf6a3b4)

WP6 adds /es/advisory/, /fr/advisory/ and /de/advisory/ from Mulfinger_Advisory_ES_FR_DE.pdf (8 Dec 2026). Baseline: main 2fc490b (WP5 live). The English Advisory page now renders from the same template; its visible output is unchanged (full-page screenshots at 390 and 1280 px pixel-identical); only its hreflang links and the footer language links (now to the equivalent Advisory pages) changed.

### WP6 change register

| File | Change |
|---|---|
| src/components/AdvisoryPage.astro (new) | One template for the four Advisory pages, markup moved unchanged from src/pages/advisory.astro |
| src/data/advisoryPages.ts (new) | English words (verbatim) and the Spanish, French and German words from the brief, adapted to the newer English page |
| src/pages/advisory.astro, src/pages/es/advisory.astro, src/pages/fr/advisory.astro, src/pages/de/advisory.astro (three new) | Each renders the template in its language |
| src/layouts/Layout.astro | `alternates` takes a map of equivalent pages; footer language links follow it |
| src/components/Header.astro, Footer.astro | On language pages the Advisory link leads to that language's Advisory page |
| src/components/Faq.astro, Voice.astro, Invite.astro, ContactForm.astro | Optional props for items and interface words, a localised portrait alt with the quote marked as English, and page-specific form wording; English defaults unchanged |
| src/components/LangHome.astro, src/data/langPages.ts, src/data/formText.ts | Language homepages link to their Advisory page (contextual link, menu, footer, success message); Advisory removed from their "in English" list |
| public/llms.txt, src/pages/llms-full.txt.ts | The three Advisory pages listed |
| scripts/verify.mjs | Eight Advisory checks (equivalents and hreflang, structure parity, terms, no English leftovers, links, form, landing links, English unchanged); sitemap alternates 32; image allow-list |
| README.md, DISCOVERABILITY.md | This register; languages and hreflang |

Decisions taken during implementation (owner review): Spanish Advisory uses tú as briefed while the Spanish homepage uses usted; the PDF FAQ answers are split into the visible answer and the context line, with material details from the English FAQ restored (unlimited direct access, molecular genetics, coaching focus since 2023, advisory agreement before work starts, in-person or online combination); the French and German SEO titles were shortened to fit the 60-character check (Conseil stratégique aux dirigeants, Executive Advisory & Sparring); interface words the PDF did not give (section labels, memo margin note and quote, FAQ controls, step labels, success links) were translated here and need native review. Test results: 236/236 checks.

## Earlier stage (8 December 2026, WP5 Research section, live in 2fc490b)

WP5 changes homepage section 06 (#research) and one heading in section 07, from Mulfinger_Research_Implementation_Brief.pdf (8 Dec 2026). Baseline: main bf1deb9, which is also the live production build (build.txt checked 8 Dec 2026). WP3, WP3.1 and WP4 (About) are live and preserved.

### WP5 change register

| File | Change | Visible? | Verified |
|---|---|---|---|
| src/pages/index.astro | Section 06: new heading "Different minds. Different ways to lead.", three-paragraph introduction (approved copy, research scope and collaborators unchanged), then three editorial rows with hairline dividers: 01 The book (Kindle and paperback links kept), 02 Neurodisruptors (research and frameworks), 03 My Spiky Profile (non-diagnostic personal exploration). The large margin cover and the separate phone cover are replaced by one small cover in the first row. The earlier contextual link on "spiky cognitive profile" is replaced by the explicit My Spiky Profile row. | Yes (section 06) | 228 checks |
| src/components/Paths.astro | Third row heading "Leadership teams" becomes "Executive offsites & leadership teams"; copy, image and links unchanged | Yes (section 07, homepage only) | 228 checks |
| src/assets/images/brand/neurodisruptors-mark.svg (new) | The Neurodisruptors mark exactly as in the neurodisruptors.com header (sven353/neurodisruptors index.html, favicon.svg), with the header's currentColor fixed to the favicon's ink #0f1115 so it cannot invert in dark mode | Yes | Decorative, empty alt, 32 x 32 reserved |
| src/assets/images/brand/myspikyprofile-symbol.svg (new) | My Spiky Profile symbol, unchanged copy of src/assets/img/brand/myspikyprofile-symbol.svg in sven353/myspikyprofile (brand kit) | Yes | Decorative, empty alt, 216 x 355 reserved |
| src/data/site.ts | linkChecks: offsite, neurodisruptors and myspikyprofile checked live on 8 Dec 2026 (200, self-referencing canonicals) | No | Build check |
| public/llms.txt, src/pages/llms-full.txt.ts | Home summary names the three research pathways and the renamed offsite row; My Spiky Profile added as a non-diagnostic reflective experience; research summary uses the new wording; the line "Related research, diagnostics and founder tracks" removed | No | Text diff |
| scripts/verify.mjs | Home image count (10: one cover and two decorative brand marks), three new research checks (scope and collaborators, row order and links, no endorsement or clinical wording) and one for the section 07 heading | No | 228/228 |
| README.md, DISCOVERABILITY.md | This register; research section notes | No | |

Test results (8 Dec 2026): 228/228 checks. Outside section 06 the homepage HTML differs only in the renamed h3 and the hashed asset names; the JSON-LD graph is byte-identical. Every other page and file is unchanged except llms.txt and llms-full.txt. Screenshots at 390 and 1280 px: everything above section 06 is pixel-identical; below section 07 the only differences are sub-pixel anti-aliasing in a few text lines moved by the taller section. No console errors, no horizontal overflow, keyboard order through the research links is Kindle, paperback, Neurodisruptors, My Spiky Profile, all with the 2 px focus outline; axe (WCAG 2 A and AA) reports only the existing site-wide link-in-text-block finding. Lab comparison (390 px, 4x CPU throttle, local server, three runs each): LCP 0.54 to 0.56 s after, 0.55 to 0.62 s before; CLS 0 in both. These are lab figures, not field data. IndexNow simulation against the previous build submits only https://mulfinger.com/.

Outstanding: book author credits remain as on the Amazon listing (owner question open); Amazon links not rechecked live (Amazon blocks the browser used for checks); no indexing claims without Search Console or Bing evidence; stale search snapshots to be investigated separately.

## Earlier stage (7 December 2026, WP4 About, approved and live in bf1deb9)

WP4 rebuilds /about/ only, from Mulfinger_About_Editorial_Brief.pdf (7 Dec 2026): a shorter, more personal introduction that leaves the proposition, research, client results and ways of working to the homepage. Baseline: main de2dd95. The homepage is unchanged: its HTML differs only in the hashed name of the shared stylesheet, the stylesheet only gains or loses utilities used by /about/, and full-page screenshots of the homepage at 390, 768 and 1280 px are pixel-identical before and after.

### WP4 change register

| File | Change | Reason | Visible? | Verified |
|---|---|---|---|---|
| src/pages/about.astro | Five numbered sections in the brief order (background and perspective, professional journey, executive experience, academic background, personal perspective); compact career timeline; executive experience since 2017 with Vistage, The Round and Kuma Partners; IESE chronology replaced by a short academic section; four principles and the invite form unchanged; main body about 41% shorter (1,183 to 702 words); title "Dr. Sven Mulfinger, Career & Executive Experience" with a new description | Editorial brief | Yes (/about/ only) | 225 checks; screenshots 390, 768, 1280 px; axe |
| src/assets/images/sven-mulfinger-arms-crossed.png (new), src/assets/images/sven-mulfinger-portrait.jpg (deleted) | Transparent portrait, served as responsive WebP with alpha (280 to 1086 px), no frame or box, standing on the section rule | Brief | Yes | Alpha kept in the WebP output |
| src/assets/images/offsite-costa-brava.jpg (new) | Editorial figure with caption, lazy-loaded WebP (480, 768, 1024 px) | Brief | Yes | Loads on all widths |
| src/data/site.ts | profileUpdated 7 December 2026 (About "Last updated" and ProfilePage dateModified, llms-full.txt) | Profile content changed | About footer line | 225 checks |
| public/llms.txt | About entry describes the new page | Machine-readable summary | No | Text diff |
| scripts/verify.mjs | About checks updated (portrait alt, opening sentence, IESE sources now the Klueter page and IES325) and five new About checks (section order, timeline facts, portrait and figure loading, contextual links, principles, title and canonical); the image allow-list names the two new images | Regression coverage | No | 225 checks |

Unchanged on purpose: homepage, shared navigation, footer, language routes, the Person image at /sven-mulfinger.jpg used in structured data, the Person @id, canonical /about/, redirects, error pages and IndexNow.

Open before publication: permission from the people shown in the Costa Brava photograph (and the client, if the session is identifiable); a higher-resolution original of that photograph (the copy in the brief is 1024 px wide, slightly soft on large retina screens); owner review of the copy.

## Earlier stage (7 December 2026, WP3.1)

WP3.1 (this repository): the error-page monster is replaced by an original flowchart illustration ("The Process", concept A of three, owner-selected 7 Dec 2026) with new copy. 404: "I knew where I was going. Originally." 410: "It seemed like a good idea at the time." Same template, statuses, redirects, noindex and sitemap exclusion as WP3. The same release restores this README and DISCOVERABILITY.md, which an upload of the Neurodisruptors and Kuma Partners WP3 packages had overwritten, and removes the files that upload added to this repository (see the WP3.1 register).

### WP3.1 change register

| File | Change | Reason | Visible? | Approval | Verified |
|---|---|---|---|---|---|
| src/components/ErrorIllustration.astro (new), src/components/Monster.astro (deleted) | Inline SVG flowchart for 404 (a plan abandoned after one step, a detour to "a better question") and 410 (an idea "at the time", retired, followed by better ones) | Owner rejected the monster as generic; concept A selected | Yes (error pages only) | Approved 7 Dec 2026 | Screenshots 390, 768 and 1280 px; no overflow, no console errors |
| src/components/ErrorPage.astro | New headline and text for 404 and 410; illustration column widened (320 px mobile, 460 px desktop) | WP3.1 wording | Yes (error pages only) | Approved wording | 221 checks |
| scripts/verify.mjs | Error checks updated for the new copy and illustration: inline, under 8 KB, decorative, no script or animation, monster retired | Keep regression coverage | No | Within scope | 221 checks |
| README.md, DISCOVERABILITY.md | Restored to the WP3 Package A text and updated for WP3.1 | Overwritten by the Kuma and Neurodisruptors files | No | Owner request | Text diff |
| CHANGELOG.md, design-lock.json and the stray HTML, CSS and llms files at the repository root (deleted) | Removed | Belong to the Neurodisruptors (WP3-B) and Kuma Partners (WP3-C) repositories; never part of this site | No (the build never read them) | Owner request | Repository listing |

## Earlier stage (7 December 2026, WP3)

WP3 Package A (this repository) prepared: error pages with the Mulfinger monster (404 and 410 templates, served with their real status), canonical entity IDs shared with Kuma Partners and Neurodisruptors, two contextual links, owner-confirmed corrections (in-person 1:1 advisory in Barcelona, Madrid, Munich and Brussels; Lead Facilitator of The Round in machine-readable descriptions), internal links with trailing slashes, the incremental IndexNow workflow. Packages B (sven353/neurodisruptors) and C (sven353/kumapartners) are delivered separately. The historical Wix and HubSpot URL migration map awaits approval; no redirect for old URLs has been added or changed.

### WP3 change register (Package A)

| File | Change | Reason | Master PDF ref | Visible? | Approval | Verified |
|---|---|---|---|---|---|---|
| .github/workflows/indexnow.yml | Incremental IndexNow workflow (WP1B version) | GitHub still had the full-sitemap version | R13 | No | Approved WP1B/WP3 | Build and local diff test; live run after upload |
| src/components/Seo.astro | Kuma Partners, Neurodisruptors and the book referenced by their canonical IDs; Round description names the Lead Facilitator; 1:1 service cities | One entity per thing across sites; owner confirmations 7 Dec 2026 | R10, D6 | No | Approved | 218 checks |
| src/components/ErrorPage.astro, Monster.astro, src/pages/404.astro, 410.astro | Shared error template with the monster illustration (illustration replaced in WP3.1) | WP3 creative brief | Revision 2 | Yes (error pages only) | Approved | Screenshots 390 and 1280 px |
| netlify.toml | Template addresses forced to 404 and 410 | An error page must never answer 200 (/404 and /404.html did) | Revision 2 | No | Approved | Live check after upload |
| scripts/trailing-slash.mjs, package.json | Internal page links written with their trailing slash | Live check: /about answered 301 to /about/ | WP3 section 10 | No (href only) | Approved scope | 218 checks |
| src/pages/index.astro | "spiky cognitive profile" links to myspikyprofile.com | Contextual link | Link 4 | Link only | Approved | Visual diff |
| src/data/faq.ts | "spiky cognitive profiles" links to neurodisruptors.com/spiky-profile/; cities | Contextual link; owner correction | Link 5 | Link and cities | Approved | Visual diff |
| src/components/Paths.astro, src/pages/advisory.astro, src/data/langPages.ts, llms files | Cities for in-person 1:1 advisory | Owner correction 7 Dec 2026 | Q4 | Yes, one phrase each | Approved | Text diff |
| astro.config.mjs | 404 and 410 excluded from the sitemap | Error templates never indexable | Revision 2 | No | Approved | Check |
| scripts/verify.mjs | 11 new checks (218 in total) | Regression protection | WP3 section 18 | No | | Pass |

## Project stage (7 December 2026)

WP1A audit accepted (`docs/seo-geo-audit.md`). WP1B, technical foundations, delivered: canonical external destinations, corrected entity relationships in the JSON-LD, sitemap without fabricated dates, documented crawler policy, IndexNow and new regression checks. Standards for every page: `DISCOVERABILITY.md`.

Next: WP2 (professional identity and claims registry, homepage positioning, advisory differentiation), then WP3A `/offsites/`, WP3B `/research/`, WP4 Insights. Historical URL migration waits for Search Console, Bing and HubSpot data; until then `/blog/*` keeps its homepage redirect.

Open factual questions (not published until confirmed): Sven's title in The Round (Group Chair of Barcelona 01?); the Neurodisruptors "100+ conversations" figure; "Wharton · ESADE" on the Neurodisruptors About page. Cross-repository backlog: `docs/seo-geo-audit.md`, section 15, and the WP1B delivery note.

## Tech stack

- Astro 7, fully static output in `dist/`
- Tailwind CSS v4 via `@tailwindcss/vite`, plus `@tailwindcss/typography`
- Self-hosted fonts via Fontsource: Newsreader (serif, all headings) and Inter (body and navigation). No Google Fonts calls, so the CSP and the Privacy Policy stay accurate.
- `@astrojs/sitemap` for `sitemap-index.xml`
- Netlify: hosting, CDN, HTTPS, Forms
- No front-end framework and no trackers. Two small scripts in `public/`: `menu.js` (mobile menu) and `form.js` (form validation and in-place confirmation)

## Structure

```
src/
  data/
    site.ts               names, links, nav and ALL public claims (badges). Edit claims here only.
    legal.ts              owner, NIF/NIE, contact email, address, hosting: single source for both legal pages and the form notice
    faq.ts                6-question advisory FAQ (question, one-line verdict, expanded body with [text](url) links).
                          Feeds Faq.astro on /advisory, the FAQPage schema and /llms-full.txt.
  layouts/Layout.astro    html shell, SEO, header, footer. Takes an optional `faq` prop.
  components/
    Seo.astro             meta, canonical, OpenGraph, Twitter card, JSON-LD graph
                          (Person, Organization, ProfessionalService, 3 x Service, WebSite, WebPage, FAQPage when `faq` is passed)
    Header.astro          sticky nav + full-screen mobile drawer (drawer sits outside <header> on purpose)
    Footer.astro          footer with credentials row
    Faq.astro             question + visible verdict, <details> 'Read context' toggle, outbound links only inside the toggle
    ContactForm.astro     Netlify form "executive-diagnostic": honeypot, required privacy consent checkbox,
                          first-layer data protection summary, in-place success state
    LegalShell.astro      shared frame and typography for the two legal pages
  pages/
    index.astro           home: hero with portrait, three situations, background, four-step process,
                          engagement paths (1:1 primary), research feature, final invitation
    about.astro           systems lineage
    advisory.astro        who it is for, how an engagement works, what to expect, The Round and Kuma Partners, 6-question FAQ
    contact.astro         "Discuss a leadership challenge" with the simplified form
    legal.astro           Legal Notice | Aviso Legal (LSSI-CE), English + Spanish, noindex follow
    privacy.astro         Privacy Policy | Política de Privacidad (GDPR, LOPDGDD), English + Spanish, noindex follow
    thanks.astro          fallback success page for visitors without JavaScript (noindex)
    404.astro
    llms-full.txt.ts      generates /llms-full.txt at build time, including all FAQ answers
  styles/global.css       design tokens and base styles
public/
  llms.txt                GEO summary for AI search and assistants (static)
  robots.txt              allows all crawlers incl. AI bots, points to the sitemap
  favicon.svg, og.png, menu.js, form.js
scripts/verify.mjs        post-build checks (see Verification)
netlify.toml              build, security headers, caching, redirects
```

## Design system

Editorial authority (FT, Monocle, HBR rather than a tech landing page). Tokens in `src/styles/global.css` (WP8, 9 Dec 2026):
paper #F8F7F4 (canvas), stone #EAE5DC (selected bands), ink #24282B (text, primary button), steel #33363A (reading text), muted #5E6266 (notes), line #D5D1CA (hairlines), accent #35576B (links, labels, focus, contact band).
Headings use the display face with the `type-h1`, `type-h2` and `type-h3` utilities; `label` is the 14 px sans marker. No boxed cards or decorative shadows: hairline rules and whitespace carry the rhythm.
Primary button `btn` (ink on paper, white on dark bands, 48 px minimum); secondary links are underlined text.

Photography: one photograph site-wide, `src/assets/images/sven-hero.jpg`, in the home hero only. Astro converts it to responsive WebP (480 to 1256 px, 18 to 56 kB) at build time. The 4:5 crop is set by `object-[44%_40%]` in `src/pages/index.astro`; to swap the photo, replace the file under the same name and check the crop. `npm run verify` fails if a second `<img>` or a placeholder appears.

## Local development

Requires Node 22.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # outputs dist/
npm run verify    # post-build checks, run after build
npm run check     # build + verify in one go
npm run preview   # serve dist/ locally
```

Netlify Forms only work on Netlify. Locally, the form validates but submission will fail with the error message.

## Verification

`npm run verify` checks the built site and exits non-zero on any failure:

- required files exist: all pages, `llms.txt`, `llms-full.txt`, `robots.txt`, sitemap, `og.png`, scripts
- sitemap lists the four main pages and excludes `/thanks`
- every internal link and `#anchor` resolves
- the form keeps `data-netlify="true"`, the honeypot, the hidden `form-name` and all four required fields
- JSON-LD parses, contains Person and Service, and a 12-question FAQPage with plain-text answers on home and advisory
- the FAQ renders 12 items, each with a toggle; all 5 outbound links sit inside the expanded context and use `target="_blank" rel="noopener noreferrer"`
- `llms-full.txt` contains all 12 FAQ answers
- the proof bar sits directly after the hero with 3 credentials; home links to kuma.partners and offsite.kuma.partners in a new tab
- every page starts with `<!doctype html>` (catches a broken frontmatter fence)
- no em dashes anywhere in pages or llms files; IE Business School appears only with Prof. Deuschel as confirmed; Klueter spelled Thomas

Status on 2026-10-24: build clean, 177/177 checks passed. No horizontal overflow and nothing left half-faded on any main page from 390 to 2560 px wide.

## Deployment pipeline

GitHub repo `sven353/mulfinger.com`, branch `main`. Netlify builds every push to `main` (`npm run build`, publish `dist`, settings from `netlify.toml`).

Command line:

```bash
git add .
git commit -m "Add GEO layer, FAQ schema, hardened Netlify form, security headers, and project docs"
git push origin main
```

Or through the GitHub web interface: Add file > Upload files, then commit to `main`. Files deleted locally must also be deleted in the repo by hand, because an upload never removes files.

Netlify then builds, runs the form detection and publishes atomically. If a build fails, the previous version stays live. Every deploy can be rolled back from Netlify > Deploys.

## DNS (IONOS)

The domain is registered at IONOS and points to Netlify's load balancer.

| Type  | Host | Value | Notes |
|-------|------|-------|-------|
| A     | @    | 75.2.60.5 | Netlify load balancer. Remove any other A or AAAA records on @. |
| CNAME | www  | `<project-name>.netlify.app` | Netlify then redirects www to the apex, see `netlify.toml` |

Keep the existing MX, SPF, DKIM and DMARC records for email untouched.

After DNS resolves, Netlify > Domain management shows both domains as verified and issues the Let's Encrypt certificate automatically. Only then, turn on HSTS preload by submitting the domain at hstspreload.org. The header is already set, and preload is hard to undo, so be sure every subdomain serves HTTPS first.

## Security headers

Set in `netlify.toml` for every response: HSTS (1 year, subdomains, preload), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` (camera, microphone, geolocation off), `Cross-Origin-Opener-Policy`, and a CSP. The CSP allows only scripts, fonts and images from this domain. All scripts are external files, so there is no inline JavaScript. Fetch and form posts are allowed only to this domain.

If you ever add a third-party embed (analytics, Calendly, video), its domain must be added to the CSP or it will be blocked.

## Caching

`/_astro/*` holds every fingerprinted build file (CSS, fonts, processed images) and is cached for a year as immutable. `/assets/*` gets the same rule for future hashed assets. Unhashed files (`og.png`, `favicon.svg`, scripts, `llms*.txt`) get short caches so edits appear after the next deploy. HTML always revalidates.

## Inbound lead workflow (Netlify Forms)

1. A visitor submits the application at /contact. With JavaScript, the page shows the in-place confirmation. Without it, Netlify redirects to /thanks.
2. The visitor must tick the privacy consent box. The value `privacy_consent=accepted` is stored with the submission as the consent record.
3. The submission lands in Netlify > Project > Forms > `executive-diagnostic`. The honeypot (`bot-field`) and Netlify's spam filter catch most bots. Flagged entries go to the Spam tab.
4. Set up notifications once: Forms > Form notifications > Add notification > Email notification, recipient sven@mulfinger.com, form `executive-diagnostic`. For faster triage, add a Slack notification as well.
5. Triage within a few working days, as the confirmation promises. Reply from your own inbox. The visitor's address is in the `email` field.
6. Record qualified leads in HubSpot (private portal "Sven Mulfinger"), or export from Netlify as CSV.
7. Delete submissions in Netlify once handled. The Privacy Policy promises deletion when no engagement follows.
8. Data protection requests arrive at sven@kuma.partners and must be answered within one month.

The free Netlify tier includes 100 submissions per month.

## GEO layer

Entity graph (`src/components/Seo.astro`, in the `<head>` of every page): Person `#sven-mulfinger` (permanent id; jobTitle, slogan, knowsAbout, sameAs LinkedIn only, worksFor Kuma Partners, brand Neurodisruptors, IESE and IE affiliation), Organization `https://www.kuma.partners/#organization` and Brand `https://neurodisruptors.com/#organization` (the IDs those sites publish), Book `https://neurodisruptors.com/about/#book`, ProfessionalService `#executive-advisory` whose offer catalogue holds only the 1:1 service, four Service nodes (1:1 by Sven; The Round, offsites and team work provided by Kuma Partners), WebSite, WebPage, and FAQPage on /advisory only. No alumniOf, by Sven's choice.

`robots.txt` explicitly allows GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended and Applebot-Extended. This open policy, including training crawlers, is Sven's decision of 7 December 2026; the reasoning and the four crawler purposes are in `DISCOVERABILITY.md`. IndexNow: see `DISCOVERABILITY.md`.

`llms.txt` carries an entity summary, ecosystem routing, a disambiguation note (Sven Mulfinger vs Kuma Partners) and the page index. `llms-full.txt` adds the biography, situations, core diagnostic scenarios, the advisory engagement model, entity relationships and all FAQ answers.

Canonical host is the apex `https://mulfinger.com` everywhere (www redirects to it), so all schema and llms URLs use the apex form.


`llms.txt` follows the llmstxt.org format: H1, summary, then link sections. `llms-full.txt` is the full profile with biography, credentials, approach, engagement modes, research and all FAQ answers. It is generated from `src/data/faq.ts` at build time, so FAQ edits flow through automatically. Both are linked from every page's `<head>`, are served as UTF-8 plain text and carry `X-Robots-Tag: noindex` so they do not compete with the HTML pages in classic search. Update `public/llms.txt` and the intro in `src/pages/llms-full.txt.ts` whenever a claim in `src/data/site.ts` changes.

## Claims policy

Only claims confirmed by Sven appear anywhere on the site, including the llms files and the schema. Confirmed on 2026-10-16: the three Field Reflections cases are real, anonymised engagements with accurate figures; the 100+ track record covers founders, managing directors and C-suite leaders across 1:1 advisory, executive peer councils and board-level interventions. Confirmed later on 2026-10-15: IE Business School collaboration (Prof. Dr. Nicolas Deuschel), Prof. Dr. Thomas Klueter (spelling), research across more than 50 serial entrepreneurs and CEOs. Not confirmed and therefore excluded: a genetics-specific doctorate, Frankfurt as a location, alumniOf institutions. Confirmed on 2026-10-15: IESE Business School research collaboration, more than 100 founders and CEOs guided, molecular genetics and chemical engineering background, doctorate, four working languages. IE Business School is deliberately not mentioned. The field of the doctorate is not stated.

Commercial terms confirmed the same day and published in the FAQ: 6 or 12-month retainer, two 60 to 90-minute sessions per month, unlimited direct voice and message access, in-person sessions in Barcelona or Madrid, response to applications within 24 to 48 hours, The Round by application or peer nomination. If any of these change, update `src/data/faq.ts`, the advisory page and the contact page together.

## Content to complete

- `src/data/legal.ts`: replace the address placeholder with the full postal address (street, number, postcode, town). LSSI-CE Art. 10 requires it.
- Have both legal pages reviewed by your lawyer or gestor before relying on them.
- `src/pages/about.astro`: replace the portrait placeholder with `public/sven.jpg` (rendered greyscale)

## Writing rules for this site

UK spelling, no serial comma, no em dashes, no bold labels, short paragraphs.

Editorial rules from the October 2026 audit, enforced by `npm run verify`:

- describe real leadership situations in the words leaders use, not frameworks or conceptual jargon
- no slogan banners: "Slow down to speed up" may appear at most once
- no product labels (Mode, Format, Rhythm, Led by) on the home page; engagement paths are described in prose
- every external link opens in a new tab with `rel="noopener noreferrer"`
- the FAQ lives only on /advisory
- primary call to action everywhere: "Discuss a leadership challenge"

## Changelog
- 2026-12-09 (hotfix, pending upload): contact forms accept short messages in all four languages; localized empty-message errors; no-JS fallback to /thanks/.
- 2026-12-09 (v87, WP13, pending approval): final quality assurance: language availability wording, localized navigation names, mobile figures, inlined stylesheet, About image sizes, knowsAbout, /about-me redirect.
- 2026-12-09 (v86, WP11, pending approval): About in four languages with the extended timeline (Vistage, Kuma Partners, Neurodisruptors and My Spiky Profile, EIC) and the leadership offsite photograph; four ways to work together with photographs on all homepages; Speaking photographs (Keynote 2026, Vistage session, IESE classroom); Spanish Research title.
- 2026-12-09 (v85, WP9 + WP10, pending approval): Research section 06 on practical AI and human judgement, new hero and metadata; Speaking page in four languages; Speaking in all navigation; fourth offering on the homepages and Advisory pages; desktop navigation from 1024 px.
- 2026-12-09 (v84, WP9, pending approval): Research page in English, Spanish, German and French (/research/, /es/investigacion/, /de/forschung/, /fr/recherche/); navigation Research links to it; one contextual homepage link per language; sitemap alternates and llms files updated.
- 2026-12-09 (v83, WP8, approved with final corrections): Multilingual editorial design system: tokens, type scale, 12-column grid, header language chooser, form and FAQ targets, interface strings in four languages; Spanish in tú throughout, "Hablemos en confianza" as the Spanish CTA; zero axe findings (real underlines, valid definition list, no fading scroll motion). SEO metadata unchanged.
- 2026-12-08 (v82, WP7B, pending approval): French, German and Spanish Advisory pages aligned with WP7: the Barcelona sunset hero (localised alt text) and the three client voices before the FAQ in the owner’s translations, with a translation note and the LinkedIn recommendations link; Wilhelm Taht removed from the translated Advisory pages and kept on the homepage. 240 checks.
- 2026-12-08 (v81, WP7, pending approval): English /advisory/ gets the Barcelona sunset hero strip (advisory-barcelona-executive-sunset.webp) and three client voices before the FAQ (Silvia Gonzalez Ehlers, Astrid Camprubi, Lorenzo Fiorani) with a link to the LinkedIn recommendations; Wilhelm Taht leaves the English Advisory page and stays on the homepage. Copy, FAQ, metadata and structured data unchanged. 239 checks.
- 2026-12-08 (v80, WP6, pending approval): Advisory in Spanish, French and German at /es/advisory/, /fr/advisory/ and /de/advisory/, rendered with the English page from one template (AdvisoryPage.astro, advisoryPages.ts). Reciprocal hreflang with x-default English, self canonicals, sitemap alternates, FAQPage per language, localised form wording on the existing first-conversation form, Neurodisruptors links to its language homepages. Language homepages link to their Advisory page. English Advisory visibly unchanged. 236 checks.
- 2026-12-08 (v79, WP5, pending approval): Homepage research section rebuilt from the Research Implementation Brief: "Different minds. Different ways to lead.", a short introduction (field research with more than 50 serial entrepreneurs and CEOs; research collaboration with Prof. Dr. Thomas Klueter, IESE, and Prof. Dr. Nicolas Deuschel, IE) and three rows from research to practice: the book, Neurodisruptors and My Spiky Profile, with the original book cover, the Neurodisruptors mark and the My Spiky Profile symbol. Section 07 heading "Executive offsites & leadership teams". llms files and link checks updated. Structured data unchanged. 228 checks.
- 2026-12-07 (v78, WP4, pending approval): /about/ rebuilt as a personal introduction from the editorial brief: transparent arms-crossed portrait without a frame, compact career timeline (1996 to today, trnd France and the Gruner + Jahr stakes kept), executive experience since 2017 with Vistage, The Round and Kuma Partners and a Costa Brava offsite photograph, a short academic section (IESE since 2014, the Klueter teaching case, the Royco case on Harvard Business Publishing, research with Prof. Klueter and Prof. Deuschel, Neurodisruptors), the four principles and the unchanged invite form. Title "Dr. Sven Mulfinger | Career & Executive Experience". The IESE classroom chronology and the "Three sources of judgement" and "Neuroscience, organisations and governance" sections are removed. profileUpdated set to 7 December 2026. Homepage pixel-identical.
- 2026-12-07 (v77, WP3.1): Error-page illustration replaced. The monster (Monster.astro, deleted) gives way to ErrorIllustration.astro, an inline SVG flowchart in the site palette: on the 404 a tidy plan (Start, Find the page, Found?, End) is left after one step for a "hang on" detour through "Ooh, what’s that?", "Fascinating" and "Where was I?" to "a better question", with End "still waiting"; on the 410 "Good idea? Yes, at the time" leads to a retired page while another idea brings better ones and loops back to "Good idea?" ("we’ll see"). New copy: 404 "I knew where I was going. Originally." / "Somewhere between here and there, a more interesting thought appeared."; 410 "It seemed like a good idea at the time." / "This page no longer exists. Apparently, another idea came along." Static, no scripts, decorative. verify.mjs error checks updated (221 checks). README.md and DISCOVERABILITY.md restored after the WP3-B and WP3-C packages were uploaded here by mistake; their files removed from this repository.
- 2026-12-07 (v76, WP3 Package A): Error pages with the Mulfinger monster, a shared ErrorPage component with an inline SVG for 404 (lost, map upside down) and 410 (page eaten); /404, /404.html and /410/ forced to their error status in netlify.toml. Canonical external IDs for Kuma Partners (https://www.kuma.partners/#organization), Neurodisruptors (https://neurodisruptors.com/#organization) and the book (https://neurodisruptors.com/about/#book). In-person 1:1 advisory in Barcelona, Madrid, Munich and Brussels (owner confirmation) on home, /advisory, FAQ, language pages, JSON-LD and llms files. The Round described with Sven as Lead Facilitator in machine-readable text. Contextual links to myspikyprofile.com and the Neurodisruptors Spiky Profile page. Post-build trailing-slash step for internal links. Incremental IndexNow workflow. 218 checks.
- 2026-12-07 (v75, WP1B): Technical foundations. External destinations moved to their canonical addresses (www.kuma.partners/, /round/ and /offsite/; the retired theround and offsite subdomains removed from all public output) with dated verification entries in `linkChecks`. JSON-LD: sameAs limited to LinkedIn, Neurodisruptors as a Brand, The Round and a new offsites Service provided by Kuma Partners, Sven's offer catalogue limited to 1:1 advisory, Person id unchanged. The Round described as on its live page (confidential CEO peer board, 12 to 15 members, monthly half-day board, candidate review) in the paths section, FAQ, advisory and llms files. Sitemap without build-time lastmod. IndexNow workflow rewritten from full-sitemap submission after a fixed 5-minute wait to incremental submission after a confirmed deploy (`scripts/indexnow.mjs`, `dist/build.txt` marker). `DISCOVERABILITY.md` and the WP1A audit in `docs/`. 207 checks.

- 2026-10-16 (v20): Reading rhythm: bold lead-ins on the three situations, paragraph measure capped at 40ch, alternating paper and mist sections, grouped engagement paths, four-step process on one continuous timeline axis (vertical on mobile).
- 2026-10-16 (v21): Mobile-only layout pass (below 1024 px): natural hero order (headline, lead, photo, full-width CTA), section padding py-10, balanced headings, hairline separators between situations and process steps, compact path cards with 44 px touch targets, softer glass header, drawer locked against sideways scroll. Desktop unchanged.
- 2026-10-16 (v22): Documentary photographs on the 1:1 Advisory and Kuma Partners cards. All three path cards share one anatomy (16:9 photo and caption, eyebrow, title, description, action pinned to the bottom); About The Round now links to theround.kuma.partners.
- 2026-10-16 (v23): Social sharing: new 1200x630 editorial OG card (rendered from HTML with the site's own Inter and Newsreader), complete OpenGraph and X metadata with absolute apex URLs and image alt text, og.png cached one day with must-revalidate.
- 2026-10-16 (v24): Kuma Partners card now shows the Berlin leadership team offsite (Sven and Vincent Azé at the board), cropped at centre 35%.
- 2026-10-17 (v25): Page hierarchy: secondary text token darkened to #2D3748, narrative body copy at 15/16 px with 1.7 leading, background section as an asymmetric statement and stacked pillars, field reflections as white outcome cards with a highlighted resolution, research band on a soft mist background.
- 2026-10-23 (v26): Redesign, "the working paper". The site now reads like an edited essay: one warm ivory background, warm hairlines, Newsreader for reading text, Inter only for navigation and notes, a single petrol accent, section names as quiet margin notes. No gradients, cards, uppercase labels or scroll animation. Typographic hero; documentary photographs only (Berlin offsite, The Round), square-cornered with captions. Homepage adds "How I think" (two draft patterns for Sven to replace) and a background told as operator, scientist and advisor. About, Advisory, Contact, FAQ, header, footer and social card rebuilt in the same system. Removed: public/reveal.js and the two staged photographs.
- 2026-10-24 (v27): Motion that follows the reader's scroll. The opening composes itself on arrival; a thin petrol reading-progress line runs along the top; section rules draw in from the left; headings and blocks of text settle into place; the two client remarks are written out across the line; photographs drift slightly slower than the page; margin notes stay beside the text while a chapter is read. Built with CSS scroll-driven animations (no JavaScript); browsers without support and visitors who prefer reduced motion see the finished page.
- 2026-10-24 (v28): New Berlin offsite photograph and caption on the homepage.
- 2026-10-24 (v29): Homepage "The operator" paragraph rewritten: 20 years building start-ups, CEO in the corporate world, then Kuma Partners (stated by Sven).
- 2026-10-24 (v30): Less text, more rhythm. Homepage roughly halved in reading length: 1:1 conversation photograph in the opening, bleeding off the right edge and uncovered on arrival; the three situations as cards that stack while you scroll; one "How I think" pattern (the COO pattern moved to /advisory); the Berlin offsite as a full-width strip with a large pull quote; background led by four figures; one field case open and two behind "Read the case"; research cut to two sentences. About timeline cut from six steps to five with the 20-year operator story.
- 2026-10-24 (v31): Advisory FAQ folded: each item shows only the question; opening it shows the one-line answer, with the longer context one more click away. First five questions visible, the rest behind "Show more questions". Six questions added for GEO (who Sven is, locations and languages, coaching vs consulting vs therapy, confidentiality, fees, neurodivergent founders), all built from facts already confirmed on the site. FAQPage schema and llms-full.txt now carry 12 questions.
- 2026-10-24 (v32): All three field cases folded on the homepage: context, title and a one-line summary visible; the full situation, underneath and what changed open with "Read the case".
- 2026-10-24 (v33): "Three ways to work together" shows a small photograph beside each way of working (1:1, The Round, leadership teams) on the homepage and /advisory; the large Round photo moved into its row. New leadership-teams image (path-teams.jpg). The 1:1 thumbnail (path-advisory.jpg) is a copy of the hero photograph until Sven supplies its own.
- 2026-10-24 (v34): Opening rebuilt as a full-width photograph strip with a paper panel (name, headline, subtitle, button) over its lower right corner; on phones the panel overlaps the bottom of the photo. The three situations are now one framed panel of three columns that fill in from left to right while scrolling, replacing the stacking cards and their empty space.
- 2026-10-24 (v35): Full-width Berlin strip and its pull quote removed from the homepage. In "Three ways to work together" the Berlin offsite photo now sits beside Leadership teams; 1:1 Executive Advisory shows Sven in conversation; The Round keeps its own photo. path-teams.jpg deleted.
- 2026-10-24 (v36): Research section: larger book cover on desktop, cover now also shown on phones above the heading, and the 50+ founders described as operating with a non-linear mind (ADHD, giftedness, dyslexia, autism and others).
- 2026-10-24 (v37): Opening strip capped at 1,440 px wide and sized to the photograph's proportions, so very wide screens no longer blow the 1,264 px source up and crop into it; photograph served at full resolution with lighter compression.
- 2026-10-24 (v38): Situations reframed for the people who get in touch: margin note "Why leaders get in touch", a line on founders and CEOs seeking advisory or a sparring partner, line icons instead of "One of three", titles addressed to the reader, and a link to a first conversation. Short folded FAQ (five questions) back on the homepage before the invitation, linking to all 12 on /advisory; FAQPage schema stays on /advisory only.
- 2026-10-24 (v39): Background adds "The researcher": recent research on cognitive preferences, within and beyond the neurodivergent spectrum, with a focus on leadership (stated by Sven). Same line added to the research pillar on /about.
- 2026-10-24 (v40): Hero rebuilt from Sven's original photograph (1,264 px) with a carefully resampled 2,528 px version for retina screens (hero-conversation.jpg), so browsers no longer stretch it. Panel moved to the right edge of the strip and narrowed so it never crosses Sven's face. advisory-conversation.jpg deleted (no longer used).
- 2026-10-24 (v41): Opening photograph uncovered from the left; it now sits flush under the header line, aligned to its ends, with soft rounded corners (panel rounded to match). Lines site-wide drawn at a single device pixel on retina screens (Safari and Firefox) and lightened so they read as hairlines in every browser; footer and invitation rules no longer black.
- 2026-10-24 (v42): /advisory section "When 1:1 is not the right room" renamed "Three ways I work with leaders and leadership teams" (margin note "Ways to work together"), with an intro covering 1:1, The Round and Kuma Partners.
- 2026-10-24 (v43): Shared PhotoHero component: /advisory now opens with the same rounded photo strip and headline panel as the homepage; "On this page" links moved below it. Panel headline slightly smaller so longer titles stay inside the photo at every width.
- 2026-10-24 (v44): True hairlines site-wide. Chrome rounds borders, thin heights and text underlines up to a full CSS pixel (two or three device pixels on retina), so every line is now drawn as an inset shadow at 1/device-pixel-ratio: section rules, boxes, list rows, FAQ, header, footer, form fields and link underlines all measure one device pixel at densities 1, 1.5, 2 and 3. New hair-* utilities in global.css; verify.mjs fails if a border, divide or underline utility reappears.
- 2026-10-24 (v45): New opening photograph (hero-office.jpg, 1,584 px) on home and /advisory, shown without any reveal or zoom animation so it stays sharp. Panel moved to the left and narrowed so all three people stay visible; it stays inside the photo at every desktop width. hero-conversation.jpg deleted.
- 2026-10-24 (v46): Homepage and /advisory split so nothing is said twice. Home: FAQ removed, replaced by a one-line bridge to /advisory. Advisory: "In scope" vs "Deliberately out of scope", the four steps labelled with when they happen, the COO pattern set as a field memo, the three path rows replaced by a two-line note to Kuma Partners and The Round, and its own closing invitation ("Start with a first conversation."). No new facts added.
- 2026-10-24 (v47): Less reading fatigue on the homepage. Three surfaces only: paper, one sand band (research and book) and one dark band (field notes, with a short outcome line above each case drawn from the confirmed case text). Situations on white cards with bold opening words; background as a 2x2 grid of short blocks. Chapter takes tone="sand"|"dark", which re-maps the colour tokens so lines, links and text adapt automatically.
- 2026-10-24 (v48): Field notes as three raised panels on the dark band; the outcome line sits at the right of the context line on desktop; an opened case shows three numbered steps (the situation, what lay beneath, what changed) side by side on desktop, stacked on phones. Case wording unchanged.
- 2026-10-24 (v49): Hero copy. Eyebrow "Dr. Sven Mulfinger · Independent counsel for founders and CEOs"; subtitle "For the moments that weigh most: a turning point for the company, friction inside the executive team or a call that only you can make."; button "Start a confidential conversation"; line under it "I read every message myself. No obligation to continue." Same button and line on /advisory.
- 2026-10-24 (v50): Case studies section renamed ("Case studies" / "Results from the room."); The lonely decision now one year of sparring (stated by Sven). Path thumbnails served sharper (higher resolution, quality 90) with 2px corners. Footer credentials: serial entrepreneur and CEO, 100+ leaders, IESE and IE; in person in Barcelona, Madrid, Munich and Brussels, online across the world (stated by Sven).
- 2026-10-24 (v51): Research text rewritten by Sven (three paragraphs on the spiky profile, the 50+ founders and CEOs and the aim of the research); book cover larger (up to 272 px desktop, 184 px phones).
- 2026-10-24 (v52): /advisory gets colour and icons. Engagement terms as six white icon tiles on a sand band; What to expect as three icon cards; the COO field memo on a dark band in the middle of the page; tick and cross marks on the in-scope and out-of-scope lists. New Icon component (line icons in the petrol accent).
- 2026-10-24 (v53): GEO and mobile pass. llms.txt and llms-full.txt updated (serial entrepreneur and CEO, 20 years, Munich and Brussels, recent research on cognitive preferences, IE and Prof. Deuschel in the research text, retired slogan removed, contact wording) and llms-full.txt now carries the three case studies, generated from src/data/cases.ts like the homepage. JSON-LD: Book node, work locations, extra knowsAbout, broken #one-to-one anchor fixed. Sitemap lastmod dates. Mobile: invisible 44px tap areas on text links for touch screens, larger menu buttons, shorter opening photo on phones so the headline is in the first view.
- 2026-10-24 (v54): Client voices. Three verbatim LinkedIn recommendation excerpts (Wilhelm Taht, Scopely; Albrecht von der Recke, fonYou; Sergi Estragues, Griffith Foods) with small greyscale portraits, from src/data/testimonials.ts. Homepage strip "What clients say." after the case studies, one quote (Wilhelm) above the closing invite on /advisory, and the quotes in llms-full.txt. No review schema, since Google ignores self-published reviews.
- 2026-10-24 (v55): New opening photo (hero-office.jpg, same file name, 1584×672) on the homepage and /advisory. Crop centred on larger screens and at 64% on phones so both faces stay clear of the text panel; neutral alt text.
- 2026-10-24 (v56): Invite becomes a petrol band (.tone-petrol) with a short Netlify form, "first-conversation" (name, email, message, consent, first-layer data protection), on the homepage, /about and /advisory. Button "Start a confidential conversation", note "I read every message myself. No obligation to continue." The full form ("executive-diagnostic") stays on /contact and is linked from the band. form.js now handles any number of forms per page.
- 2026-11-08 (v57): IESE corrected from evidence (Prof. Klueter's and Prof. Gallo's recommendations, four LinkedIn posts, HBR listing IES325). Removed the 2015 co-author claim; now guest speaker since 2014, protagonist of the Klueter teaching case taught every year in the MBA and Executive MBA, and the Gallo Royco case via Harvard Business Publishing. New dated section "In the classroom at IESE." on /about. Kluetter corrected to Klueter everywhere, with his IESE page as sameAs. Repo cleanup: stale public/llms-full.txt (it blocked the generated profile since 15 Oct), nested mulfinger-com/ copy, old images, reveal.js, unused Badges.astro. Includes the v56 contact band, which had not been pushed.
- 2026-11-08 (v58): Phase 2 facts confirmed by Sven. Doctorate as Dr.-Ing., Technische Universität München (chemical engineering removed). Advising founders and CEOs since 2017, executive coaching the main focus since 2023. Founding Partner (was Lead Partner). Career with named companies and years (Wacker Chemie, Diana Media Group, trnd, TERRITORY Influence, Dana), Gruner + Jahr stake 2014 and 2016 with press link in llms-full. MaterFly removed. Book shown as published 25 May 2026 with ISBN and Amazon links (book data in site.ts); Book schema authors as on Amazon, collaborators removed. Case outcomes labelled as reported by the clients. og:locale alternates removed.
- 2026-11-08 (v59): /about opens with a plain answer to "Who is Dr. Sven Mulfinger?" (also in llms-full). Coaching training line as Sven states it: Vistage and AQai (Adaptability), plus Exponential Organizations; DISC, Insight and Leadership Circle as tools. "Last updated" date on /about and in llms-full, from site.ts. /about is now a ProfilePage in the search data with Sven as mainEntity.
- 2026-11-08 (v60): The neon cover on the homepage is the Kindle edition (the paperback has a red cover), so the research section links both editions on Amazon and the alt text names the Kindle cover.
- 2026-11-08 (v61): New page /recommendations with the 14 LinkedIn recommendations Sven approved, verbatim and generated from his copy (src/data/recommendations.ts), grouped as advisory, facilitation, operator and IESE faculty. Each has a pull quote, title, date and LinkedIn relationship, with the full text in native details. blockquote cite to the LinkedIn originals, no Review schema. Linked from the homepage quotes, the footer and llms.txt; full texts in llms-full. Em dash check exempts the one verbatim dash in Wilhelm Taht's text.
- 2026-11-08 (v62): Redesign to direction C (graphite, stone and muted blue), chosen from the design board. Tokens: stone #EEECE8, graphite #23262A, muted blue #4A6274; Schibsted Grotesk for headings (self-hosted, @fontsource-variable/schibsted-grotesk), Newsreader kept for reading. Full-width hero photo with muted colour and the headline below on the grid (home and /advisory). Numbered sections ("02 / How I think") with a graphite rule. How I think on a sand band as a table, the obvious answer struck through. Case studies as three columns on graphite, outcome first, figures only for case 01. Situations without cards. The invitation band is muted blue (tone-accent, was tone-petrol). Checks updated to the new design.
- 2026-11-08 (v63): New share image (public/og.png, 1200×630) in the direction C style: hero photo with muted colour, grotesk headline, the four cities and IESE and IE Business School. Replaces the old serif card with the Berlin photo and "Barcelona and Madrid". Alt text updated.
- 2026-11-08 (v64): Share image address now carries a version (og.png?v=2026-11-08) so WhatsApp, Slack and Teams fetch the new image. New hero photo from Sven (hero-office.jpg, same file name, 2172×724), cropped at 72% on phones and 62% on larger screens so both faces stay in view; a 2172px size added for sharp retina screens. Share image re-rendered with the new photo.
- 2026-11-08 (v65): Phone view only (desktop unchanged). Tighter section rhythm below 640px; smaller situation numbers; book cover small beside the links instead of large above the research heading; ways to work together with a small square photo beside the title and the text full width; /advisory term tiles and expectation cards as rows without boxes on phones (new hair-r-0 utility); form notes 13px on phones; footer link lists side by side. Homepage about 900px shorter on a phone.
- 2026-11-08 (v66): Language landing pages /es, /de and /fr (src/components/LangHome.astro, content in src/data/langPages.ts, written from confirmed facts only; usted, Sie, vous). Each has html lang, og:locale, a self canonical and the same hreflang set as the homepage (en, es, de, fr, x-default); the sitemap pairs them (xhtml:link). The short form in the invite band speaks the page language (src/data/formText.ts) and sends a page_language field; the full form on /contact stays English. Client quotes stay verbatim in English. Linked from the footer on every page (English · Español · Deutsch · Français), from /contact and from llms.txt.
- 2026-11-08 (v67): Editorial pass on /es after an outside review: plainer Spanish in the hero, Quién soy, situations, how it works and the invitation ("Un criterio independiente…", "He estado al otro lado de la mesa", "Hablemos de su situación"); Strategic Friction Diagnostic described in plain words on all three language pages; socio fundador, Gründungspartner, associé fondateur; one line on when work moves to Kuma Partners. Header and footer now follow the page language (chrome in src/data/i18n.ts), the logo and contact links stay on the language page, and the footer says the other pages are in English.
- 2026-11-08 (v68): Editorial pass on /de after an outside review: "Ein Sparringspartner für Entscheidungen, die nur Sie treffen können.", "Ich weiß, wie es ist, selbst die Verantwortung zu tragen.", plainer situations, "Vertrauliches Sparring für Gründer und CEOs", direct contact between sessions in plain words, "Was beschäftigt Sie gerade?". Button "Ein vertrauliches Gespräch vereinbaren". German footer brand line reworded; Startseite. Optional how.intro line in the template.
- 2026-11-08 (v69): Editorial pass on /fr after an outside review: "Un regard indépendant sur les décisions que vous seul pouvez prendre.", "J’ai moi aussi été à votre place.", concrete situations, "Un accompagnement personnel pour les fondateurs et dirigeants" (was Conseil exécutif 1:1), no "si cela a du sens", "Parlons de ce qui vous préoccupe.", button "Échanger en toute confidentialité". Form and footer text in French reworked; menu item Accompagnement.
- 2026-11-08 (v70): Coloured bands (sand, graphite) keep the same distance between the section rule and the heading as plain sections: 112px on desktop, 95px on phones, measured on every page. Fixed in Chapter.astro, so all four languages and the homepage and /advisory bands follow.
- 2026-11-08 (v71): SEO and GEO check after the redesign and language pages. Titles up to 60 characters and descriptions 70 to 160 on every indexable page (homepage was 301, Spanish title 86); site.profile keeps the long text for the person data. Person jobTitle now the confirmed titles (Independent executive advisor; Founding Partner, Kuma Partners) with alternateName Dr. Sven Mulfinger and Dr.-Ing. Sven Mulfinger. Share image description in the page language on /es, /de and /fr. New checks for all three.
- 2026-11-08 (v72): Real portrait, confirmed by Sven. public/sven-mulfinger.jpg (1000×1000, stable URL) is the Person image in the JSON-LD; the same portrait sits beside the opening on /about. The hero photo alt text now names Sven on the homepage, /advisory and the three language pages, since he is in the picture. New check.
- 2026-11-16 (v73): Clear bot label in the form emails. Both forms carry a hidden human_check field that is empty in the HTML; form.js sets it to "passed" when a person sends the form from the page. Scanners that post straight to Netlify leave it empty or fill it with junk, so the notification shows "Human Check: passed" only for real enquiries. New check.
- 2026-11-16 (v74): LinkedIn line after sending. The in-place confirmation of both forms (in the page language) and the /thanks fallback now say "While you wait, you can also connect with me on LinkedIn", opening in a new tab. Nothing added beside the forms, so the form stays the only action before sending. New check.
- 2026-10-16 (v19): Favicon Direction A: Newsreader capital M (wght 650, opsz 24, outlined from the site font) in a squircle tile, inverting in dark browser chrome.
- 2026-10-16 (v18): /advisory and /about aligned with the homepage: diagonal paper gradient heroes (not animated), serif headings, hairline grids, scroll reveal with stagger, rounded path cards on /advisory, rounded hover rows in the FAQ, warm closing panel on /about. FAQ stays at six questions.
- 2026-10-16 (v17): The Round session photo (`src/assets/images/the-round-session.jpg`) in The Round card, 16:9 crop at 35% height, rounded-2xl, caption. Site now carries two photographs.
- 2026-10-16 (v16): Field Reflections section (three anonymised cases: dilemma, what lay beneath, resolution) between the process and the engagement paths. 100+ track record clarified on home, About, proof bar and both llms files.
- 2026-10-16 (v15): Scroll reveal (`public/reveal.js`, IntersectionObserver, threshold 0.12, 100/200/300 ms stagger), hidden state only with JavaScript and no reduced-motion preference; hero never animated. Background and process sections restructured, engagement paths as three equal cards with 1:1 tinted as primary, light proof bar above the footer on every page.
- 2026-10-15 (v14): Situations section rebuilt as a three-column editorial grid: header, one full-width hairline, then three equal columns. Staggered indents and per-item rules removed.
- 2026-10-15 (v13): Hero rebalanced to a 42/58 split from md upwards with the photo in its natural 3:2 landscape ratio, showing both conversation partners and the city view. Mobile order: eyebrow, headline, photo, supporting text, call to action. Text column capped at 27.5rem.
- 2026-10-15 (v12): Hero photo frame softened (3:4, rounded-2xl mobile, 1.5rem desktop, ink/5 hairline, faint shadow), subtle diagonal cream-to-grey gradients on the hero and situations sections, quieter caption, more air above the CTA.
- 2026-10-15 (v11): Real book cover in the research section (optimised WebP, 3.4 MB source down to 32 to 280 kB per size). Research copy updated with Prof. Dr. Thomas Klueter (IESE) and Prof. Dr. Nicolas Deuschel (IE Business School) and the 50+ figure, carried through About, schema affiliation and both llms files.
- 2026-10-15 (v10): Single photograph in the hero (`src/assets/images/sven-hero.jpg`), optimised to responsive WebP, eager and high priority, 4:5 crop centred on Sven. Hero rebuilt as 7/5 columns; on mobile the order is headline, subhead, photo, call to action. Portrait placeholder removed from About. Legal pages no longer reference the removed mono font. Verify script at 121 checks.
- 2026-10-15 (v9): GEO upgrade. Person `#sven-mulfinger` with new jobTitle, knowsAbout and LinkedIn in sameAs; ProfessionalService `#executive-advisory` with serviceType, areaServed and language codes; Kuma Partners organisation described for disambiguation. llms.txt restructured (entity summary, ecosystem routing, disambiguation); llms-full.txt gains the engagement model, diagnostic scenarios and entity relationships. Applebot-Extended allowed in robots.txt. LinkedIn link in the footer. Verify script at 115 checks.
- 2026-10-15 (v8): Editorial authority redesign. Newsreader serif headings with Inter body, warm paper palette, boxed cards replaced by hairline rules. New home in eight sections: two-column hero with portrait frame and reassurance note, three narrative situations, background, four-step process, engagement paths with 1:1 as the primary offer, research feature, final invitation. Advisory restructured around buyer questions. Contact simplified to four fields plus consent (fields `role_organisation`, `decision_challenge`). Privacy Policy updated to match. All external links open in a new tab. New favicon and OG image. Verify script at 93 checks.
- 2026-10-15 (v7): Editorial overhaul. New hero ("A thinking partner for the decisions you cannot delegate."), four real situations replace the philosophy cards, one approach section carries "Slow down to speed up", engagement modes rewritten as prose without product labels, home FAQ removed, advisory FAQ cut to six qualification questions, footer slogan removed, CTAs unified, site title, description, OG image and llms files updated.
- 2026-10-15 (v6): Legal Notice (/legal) and Privacy Policy (/privacy) in English and Spanish under LSSI-CE, GDPR and LOPDGDD, both noindex follow and excluded from the sitemap. Footer links to both on every page. Form gains a required privacy consent checkbox and a first-layer data protection summary. Verify script at 87 checks.
- 2026-10-15 (v5): Hero refined: hairline grid at 40% of the line colour, paragraph directly under the headline, horizontal button group, clear primary and outline hierarchy, more editorial spacing. Proof bar rebuilt as a full-width three-credential strip (IESE, 100+, EN · ES · DE · FR). Engagement cards gain a descriptor line and a second Kuma link to offsite.kuma.partners; external links open in a new tab. Verify script at 66 checks.
- 2026-10-15 (v4): 12-question FAQ with visible one-line verdicts and 'Read context' toggles, smooth expansion where supported, outbound links to kuma.partners, offsite.kuma.partners, theround.kuma.partners and neurodisruptors.com only inside the expanded context. FAQPage schema extended to 12 answers. `/llms-full.txt` now generated from the FAQ data. Confirmed terms applied site-wide (24 to 48 hour reply, Madrid sessions, nomination route for The Round, retainer cadence). Verify script extended to 61 checks.
- 2026-10-15 (v3): GEO layer (`llms.txt`, `llms-full.txt`, AI-friendly `robots.txt`), FAQ component with FAQPage schema on home and advisory, Service schema for the three engagement modes, WebPage schema. Form renamed to `executive-diagnostic` with new fields, inline validation and in-place confirmation. Hardened headers and caching in `netlify.toml`, `/sitemap.xml` redirect. `scripts/verify.mjs` and npm `verify` and `check` scripts. Full README.
- 2026-10-15 (v2): Monochrome Swiss redesign, Layout and Badges components, /contact page, new copy, The Round and Kuma comparison on /advisory.
- 2026-10-15 (v1): Initial build.
