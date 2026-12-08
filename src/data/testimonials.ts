// Client voices: verbatim excerpts from public LinkedIn recommendations, chosen by Sven on 2026-10-24.
// Used by the homepage, /advisory and /llms-full.txt. Photos supplied by Sven.
import wilhelm from '../assets/images/clients/wilhelm-taht.jpg';
import albrecht from '../assets/images/clients/albrecht-von-der-recke.jpg';
import sergi from '../assets/images/clients/sergi-estragues.jpg';

export type Testimonial = { id: string; name: string; role: string; company: string; quote: string; photo: ImageMetadata };

export const testimonials: Testimonial[] = [
  {
    id: 'wilhelm-taht',
    name: 'Wilhelm Taht',
    role: 'Senior Vice President and General Manager',
    company: 'Scopely',
    quote: 'Sven always seems to have just the right perspective, tool, process, or question to bring to the table. Sven’s style and insights made a real difference for me.',
    photo: wilhelm,
  },
  {
    id: 'albrecht-von-der-recke',
    name: 'Albrecht von der Recke',
    role: 'CEO EMEA and Board Member',
    company: 'fonYou',
    quote: 'Sven has a rare ability to quickly understand complex leadership and business situations, cut through noise, and challenge assumptions in a constructive way.',
    photo: albrecht,
  },
  {
    id: 'sergi-estragues',
    name: 'Sergi Estragues',
    role: 'General Manager Africa',
    company: 'Griffith Foods',
    quote: 'He has a way of asking questions that stop you in your tracks, the kind that make you pause, rethink assumptions, and see your own situation more clearly. Over time, that changes how you think, not just what you decide.',
    photo: sergi,
  },
];

// Advisory page voices (8 Dec 2026, Advisory brief): verbatim excerpts from the same public LinkedIn
// recommendations as /recommendations (src/data/recommendations.ts). Astrid's title is the brief's English
// rendering of "Directora General". Only the English /advisory/ page shows them; not in llms-full beyond the
// full recommendations section, which already carries all three.
import silvia from '../assets/images/clients/silvia-gonzalez-ehlers.jpg';
import astrid from '../assets/images/clients/astrid-camprubi.jpg';
import lorenzo from '../assets/images/clients/lorenzo-fiorani.jpg';

export const advisoryVoices: Testimonial[] = [
  {
    id: 'silvia-gonzalez-ehlers',
    name: 'Silvia Gonzalez Ehlers',
    role: 'CEO',
    company: 'Ehlers Group',
    quote: 'Some coaching experiences stay with you because they change how you think, not just what you do. Working with Sven was one of those.',
    photo: silvia,
  },
  {
    id: 'astrid-camprubi',
    name: 'Astrid Camprubi',
    role: 'Managing Director',
    company: 'Grupo Asatra',
    quote: 'I would highly recommend Sven to CEOs and senior leaders who value high-quality peer exchange, thoughtful facilitation, and a coaching style that helps you think better, not just do more.',
    photo: astrid,
  },
  {
    id: 'lorenzo-fiorani',
    name: 'Lorenzo Fiorani',
    role: 'CEO Iberia',
    company: 'Globeducate',
    quote: 'His insights and thoughtful guidance helped me navigate important decisions with greater clarity.',
    photo: lorenzo,
  },
];

export const linkedinRecommendations = 'https://www.linkedin.com/in/svenmulfinger/details/recommendations/';
