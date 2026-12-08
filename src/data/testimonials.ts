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

// WP7B (8 Dec 2026): the owner's translations of the same three excerpts, word for word from the brief
// (apostrophes set typographically). The English excerpts above remain the source of truth; the translated
// pages say that the quotes are translated. Names and companies are never translated.
export type VoiceText = { quote: string; role: string; company: string };
export const advisoryVoicesText: Record<'es' | 'fr' | 'de', VoiceText[]> = {
  fr: [
    { quote: 'Certaines expériences de coaching restent gravées dans votre mémoire parce qu’elles changent votre façon de penser, et pas seulement votre façon d’agir. Travailler avec Sven a été l’une de ces expériences.', role: 'Directrice générale', company: 'Ehlers Group' },
    { quote: 'Je recommande vivement Sven aux dirigeants et cadres supérieurs qui apprécient les échanges de qualité entre pairs, une animation réfléchie et une approche du coaching qui aide à mieux penser, plutôt qu’à simplement en faire davantage.', role: 'Directrice générale', company: 'Grupo Asatra' },
    { quote: 'Ses éclairages et ses conseils avisés m’ont aidé à aborder des décisions importantes avec davantage de clarté.', role: 'Directeur général Iberia', company: 'Globeducate' },
  ],
  de: [
    { quote: 'Manche Coaching-Erfahrungen bleiben einem in Erinnerung, weil sie nicht nur verändern, was man tut, sondern auch, wie man denkt. Die Zusammenarbeit mit Sven war eine solche Erfahrung.', role: 'CEO', company: 'Ehlers Group' },
    { quote: 'Ich empfehle Sven ausdrücklich CEOs und erfahrenen Führungskräften, die einen hochwertigen Austausch auf Augenhöhe, eine durchdachte Moderation und einen Coaching-Ansatz schätzen, der dabei hilft, besser zu denken, statt einfach noch mehr zu tun.', role: 'Geschäftsführerin', company: 'Grupo Asatra' },
    { quote: 'Seine Impulse und seine fundierte Begleitung haben mir geholfen, wichtige Entscheidungen mit größerer Klarheit anzugehen.', role: 'CEO Iberia', company: 'Globeducate' },
  ],
  es: [
    { quote: 'Hay experiencias de coaching que dejan huella porque cambian tu forma de pensar, no solo lo que haces. Trabajar con Sven fue una de ellas.', role: 'CEO', company: 'Ehlers Group' },
    { quote: 'Recomendaría sin duda a Sven a CEOs y altos directivos que valoren el intercambio de calidad entre iguales, una facilitación reflexiva y un estilo de coaching que ayuda a pensar mejor, no simplemente a hacer más.', role: 'Directora general', company: 'Grupo Asatra' },
    { quote: 'Sus aportaciones y su orientación me ayudaron a afrontar decisiones importantes con mayor claridad.', role: 'CEO Iberia', company: 'Globeducate' },
  ],
};
/** The three advisory voices in a page language: same people and portraits, translated words. */
export const advisoryVoicesIn = (lang: 'en' | 'es' | 'fr' | 'de'): Testimonial[] =>
  lang === 'en' ? advisoryVoices : advisoryVoices.map((t, i) => ({ ...t, ...advisoryVoicesText[lang][i] }));

export const linkedinRecommendations = 'https://www.linkedin.com/in/svenmulfinger/details/recommendations/';
