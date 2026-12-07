// Advisory FAQ: twelve questions. The first five show by default; the rest sit behind "Show more questions".
// Questions 7 to 12 (added 2026-10-24 for GEO) use only facts Sven has confirmed elsewhere on the site.
// Used by Faq.astro on /advisory, the FAQPage JSON-LD in Seo.astro and /llms-full.txt.
//
// Each item: q = question, verdict = one visible line, body = expanded context.
// Links go in the body ONLY, written as [anchor text](https://url). They render as
// external links (new tab, rel="noopener noreferrer"). Never put a link in the verdict.
//
// Terms confirmed by Sven on 2026-10-15: 6 or 12-month retainer, two 60 to 90-minute
// sessions a month, unlimited direct voice and message access for critical dilemmas,
// in-person sessions in Barcelona, Madrid, Munich or Brussels (owner update 7 Dec 2026), reply within 24 to 48 hours,
// The Round by application or peer nomination. IE Business School collaboration confirmed 2026-10-15.

export type FaqItem = { q: string; verdict: string; body: string };

import { site } from './site';
const KUMA = site.links.kuma;
const OFFSITE = site.links.offsite;
const ROUND = site.links.round;
const NEURO = site.links.neurodisruptors;

export const faq: FaqItem[] = [
  {
    q: 'Who is 1:1 Executive Advisory designed for?',
    verdict: 'Founders, CEOs and senior executives who carry the final call and whose company has outgrown the way they lead it.',
    body: 'Typically you already execute well. What has changed is the scale: more people, more stakes, less room to get the big calls wrong. You want someone outside the company who will tell you what they see and help you think it through. Entry-level business coaching and generic career advice sit elsewhere.',
  },
  {
    q: 'What kinds of decisions and dilemmas do we examine?',
    verdict: 'The ones only you can make, and the ones you keep postponing.',
    body: 'Common examples: a co-founder relationship that has quietly broken down, an executive who no longer fits the stage of the company, decisions that keep landing on your desk, a strategy the team agrees with in the room and ignores outside it, a board conversation you need to prepare, or your own role changing as the company grows.',
  },
  {
    q: 'What is the cadence and how does priority direct access work?',
    verdict: 'A 6 or 12-month retainer with two working sessions a month and direct access in between.',
    body: 'Each month includes two focused sessions of 60 to 90 minutes, online or in person in Barcelona, Madrid, Munich or Brussels. Between sessions you have unlimited direct voice and message access for critical boardroom or founder dilemmas, so a decision that cannot wait for the next session does not have to. Periodically we also review your key strategic documents.',
  },
  {
    q: 'How does this personal advisory differ from Kuma Partners?',
    verdict: '1:1 advisory works with you as a leader. Kuma Partners works with your executive team as a system.',
    body: `When the issue sits with you, your judgement, your role or a decision only you can take, 1:1 is the right room. When the friction sits between executives, the work moves to my institutional practice, [Kuma Partners](${KUMA}): team diagnostics, alignment sprints and [strategic offsites](${OFFSITE}), run with partners who have led companies themselves.`,
  },
  {
    q: "What are the criteria and format for 'The Round'?",
    verdict: 'A confidential CEO peer board in Barcelona, run by Kuma Partners and joined through a candidate review.',
    body: `Twelve to fifteen members meet for a monthly half-day board to work on live issues with peers who carry comparable weight, with individual sparring sessions with me in between, a one-day, one-night immersion and an annual offsite. Members are selected so the group is balanced in scale and ambition and free of conflicts of interest. There is no commercial pitching in the room. More at [The Round by Kuma Partners](${ROUND}).`,
  },
  {
    q: 'What happens after I get in touch?',
    verdict: 'I read your message myself, reply within 24 to 48 hours and suggest a first conversation if there is a fit.',
    body: 'That first conversation is confidential and is about whether we should work together at all: chemistry, the size of the challenge and whether I am the right person. If we both see a fit, we map the main friction points in a short Strategic Friction Diagnostic and agree the outcomes we are aiming for before an advisory agreement is signed. If I am not the right person, I will say so.',
  },
  {
    q: 'Who is Dr. Sven Mulfinger?',
    verdict: 'An executive advisor based in Barcelona who has built start-ups for 20 years, served as CEO in the corporate world and leads Kuma Partners.',
    body: 'He trained in molecular genetics and holds a doctorate in engineering (Dr.-Ing.) from the Technische Universität München. He has advised founders and CEOs since 2017, with executive coaching as the main focus since 2023. He has guided more than 100 founders, managing directors and C-suite leaders across confidential 1:1 advisory, executive peer councils and board-level interventions throughout Europe. With Prof. Dr. Thomas Klueter (IESE Business School) and Prof. Dr. Nicolas Deuschel (IE Business School) he researches how founders with non-linear minds lead and govern.',
  },
  {
    q: 'Where do sessions take place, and in which languages?',
    verdict: 'In person in Barcelona, Madrid, Munich or Brussels, or online from anywhere, in English, Spanish, German or French.',
    body: 'Most clients combine the two: in person when a decision needs a longer, quieter conversation, online when time matters more than the room. I grew up between languages and institutions in Brussels and work in all four languages myself, which matters when a leadership team spans several countries.',
  },
  {
    q: 'Is this coaching, consulting or therapy?',
    verdict: 'The closest description is confidential thought partnership on the decisions in front of you.',
    body: 'A consultant typically delivers a report; here we work on your live decisions together over six or twelve months. Therapy looks at the person; this work stays on your role, your company and the people around you. Coaching skills are part of the craft, but the conversations sit closer to a sparring partner who has carried similar responsibility.',
  },
  {
    q: 'How confidential is the work?',
    verdict: 'Nothing you share reaches your board, investors or team unless you decide it should.',
    body: 'Confidentiality is total. I do not take on work where my interests and yours could pull apart, and I say so when something is outside my competence.',
  },
  {
    q: 'How are fees set?',
    verdict: 'Fees are shared after the first conversation, once the scope is clear.',
    body: 'The retainer depends on the term you choose, six or twelve months, and on the scope we agree in the Strategic Friction Diagnostic. You see the full terms in an advisory agreement before any work starts. The first conversation is exploratory and carries no obligation.',
  },
  {
    q: 'Do you work with neurodivergent founders and CEOs?',
    verdict: 'Yes, and it is a focus of my research.',
    body: `With Prof. Dr. Thomas Klueter (IESE Business School) and Prof. Dr. Nicolas Deuschel (IE Business School) I study how founders with [spiky cognitive profiles](https://neurodisruptors.com/spiky-profile/), such as ADHD, giftedness or dyslexia, lead, delegate and govern. That lens informs the work whether or not a leader identifies with a label. The research is published at [neurodisruptors.com](${NEURO}).`,
  },
];

// Helpers shared by the component and the schema
const LINK = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g;

/** Plain text for JSON-LD and llms files: "anchor (url)". */
export const toPlain = (s: string) => s.replace(LINK, '$1 ($2)');

/** Body split into text and link segments for rendering. */
export const segments = (s: string) => {
  const out: Array<{ text: string; href?: string }> = [];
  let last = 0;
  for (const m of s.matchAll(LINK)) {
    if (m.index! > last) out.push({ text: s.slice(last, m.index) });
    out.push({ text: m[1], href: m[2] });
    last = m.index! + m[0].length;
  }
  if (last < s.length) out.push({ text: s.slice(last) });
  return out;
};
