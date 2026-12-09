// Single source of truth for names, links and claims used across the site.
// Every public claim lives here so it can be checked or changed in one place.

export const site = {
  name: 'Sven Mulfinger',
  title: 'Dr. Sven Mulfinger | Executive advisor for founders and CEOs',
  // Search snippet: kept under 160 characters (v71). The longer profile below feeds the person data.
  description: 'Independent counsel for founders and CEOs on consequential decisions and turning points. Serial entrepreneur and CEO, based in Barcelona, working across Europe.',
  profile:
    'Independent counsel for founders and CEOs facing consequential decisions, friction in the executive team and turning points for the company. Serial entrepreneur and CEO, based in Barcelona, working in Barcelona, Madrid, Munich and Brussels and online worldwide, in English, Spanish, German and French.',
  url: 'https://mulfinger.com',
  locale: 'en_GB',
  ogImage: '/og.png?v=2026-11-08', // bump the version whenever og.png changes, so every app fetches the new image
  ogImageAlt: 'Dr. Sven Mulfinger, independent counsel for founders and CEOs: a thinking partner for the decisions you cannot delegate',
  // Canonical external destinations (WP1B, 2026-12-07). Old hosts theround.kuma.partners and
  // offsite.kuma.partners must not appear in public output; scripts/verify.mjs fails the build if they do.
  links: {
    kuma: 'https://www.kuma.partners/',
    round: 'https://www.kuma.partners/round/',
    offsite: 'https://www.kuma.partners/offsite/',
    neurodisruptors: 'https://neurodisruptors.com/',
    myspikyprofile: 'https://myspikyprofile.com/',
    linkedin: 'https://www.linkedin.com/in/svenmulfinger', // confirmed by Sven 2026-10-15
  },
  languages: ['English', 'Spanish', 'German', 'French'],
};

// Plain answer to "Who is Dr. Sven Mulfinger?", used on /about and in /llms-full.txt.
export const whoIs = 'Dr. Sven Mulfinger is an executive advisor based in Barcelona and Founding Partner of Kuma Partners. He works with founders, CEOs and their leadership teams on consequential decisions, friction in the executive team and turning points for the company, drawing on twenty years as a serial entrepreneur and corporate CEO, a doctorate in engineering from the Technische Universität München and research with IESE and IE Business School.';

// Coaching training as Sven states it (2026-11-08): formal training through Vistage and AQai; ExO as a further training.
// DISC, Insight and Leadership Circle are tools he uses without certification.
export const training = 'Coaching training through Vistage and AQai (Adaptability), plus Exponential Organizations. I work with DISC, Insight and Leadership Circle as tools.';

// Shown on /about and used as dateModified for the profile page. Update when the profile facts change.
export const profileUpdated = { iso: '2026-12-09', label: '9 December 2026' };

// The book, as listed on Amazon (checked 2026-11-08). Klueter and Deuschel are research collaborators, not authors.
export const book = {
  title: 'The Non-Linear Operating System',
  subtitle: 'How Exceptional Leaders Think, Decide and Build Differently',
  series: 'The Non-Linear Mind',
  authors: 'Dr. Sven Mulfinger and the Neurodisruptors Research Team',
  published: '2026-05-25',
  publishedLabel: '25 May 2026',
  publisher: 'Independently published',
  pages: 323,
  isbn: '979-8198302129',
  paperback: 'https://www.amazon.es/dp/B0H2XQMBV2',
  kindle: 'https://www.amazon.es/dp/B0H2SY36MG', // neon cover, shown on the site; the paperback has a red cover
};

// Confirmed by Sven on 2026-10-15. IE Business School collaboration (Prof. Deuschel) confirmed later the same day.
// Commercial terms confirmed the same day live in src/data/faq.ts (Q5, Q6, Q8, Q12).
export const badges = [
  { label: 'Research', value: 'IESE & IE Business School', note: 'Active research collaborator' },
  { label: 'Track record', value: '100+ leaders guided', note: 'Founders, MDs and C-suite across Europe' },
  { label: 'Working languages', value: 'EN · ES · DE · FR', note: 'Advising internationally' },
];

// When and how each external destination in site.links was last checked. "repository" means the target
// site's own canonical tag and redirect files were read; "live" means the URL was requested over HTTP.
// Update the date and method whenever a link is checked again (see DISCOVERABILITY.md, External links).
export const linkChecks: Record<keyof typeof site.links, { checked: string; method: 'repository' | 'live' | 'owner'; note: string }> = {
  kuma: { checked: '2026-12-09', method: 'live', note: 'Loaded in a browser: 200. Netlify primary domain www.kuma.partners (sven353/kumapartners); apex redirects to www.' },
  round: { checked: '2026-12-09', method: 'live', note: 'Loaded in a browser: 200, self-referencing canonical https://www.kuma.partners/round/. theround.kuma.partners 301s here (sven353/theround _redirects).' },
  offsite: { checked: '2026-12-08', method: 'live', note: 'Loaded in a browser: 200, self-referencing canonical https://www.kuma.partners/offsite/. Source: offsite-v2.html served at /offsite/ (sven353/kumapartners); offsite.kuma.partners 301s here.' },
  neurodisruptors: { checked: '2026-12-08', method: 'live', note: 'Loaded in a browser: 200, self-referencing canonical https://neurodisruptors.com/.' },
  myspikyprofile: { checked: '2026-12-08', method: 'live', note: 'Loaded in a browser: 200, self-referencing canonical https://myspikyprofile.com/, robots index, follow.' },
  linkedin: { checked: '2026-10-15', method: 'owner', note: 'Confirmed by Sven.' },
};

export const nav = [
  { href: '/about', label: 'About' },
  { href: '/advisory', label: 'Advisory' },
  { href: '/research', label: 'Research' },
  { href: '/speaking', label: 'Speaking' },
  { href: '/contact', label: 'Contact' },
];
