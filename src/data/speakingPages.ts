// Speaking page in every language (WP10, 9 Dec 2026): /speaking/, /es/conferencias/, /de/vortraege/, /fr/conferences/.
// Words from WP9-WP10-complete-Claude-implementation.pdf. Topic headings are descriptive, not branded programmes.
// The four-language line is confirmed by Sven (9 Dec 2026). No event photographs: the hero is text-led.
import type { Lang } from './i18n';

export const speakingPaths: Record<Lang, string> = { en: '/speaking/', es: '/es/conferencias/', de: '/de/vortraege/', fr: '/fr/conferences/' };

export type Item = { t: string; b: string };
export type SpeakingText = {
  title: string; description: string; ogAlt: string;
  kicker: string; h1: string; lead: string; languages: string;
  topicsLabel: string; topics: Item[];
  formatsLabel: string; formats: Item[];
  nextLabel: string; cta: string; contactHref: string; kuma: [string, string];
  /** The fourth offering on the homepage and the alternative engagement on the Advisory page */
  offer: { t: string; b: string; link: string };
  newTab: string;
};

export const speaking: Record<Lang, SpeakingText> = {
  en: {
    title: 'Speaking & workshops | Dr. Sven Mulfinger',
    description: 'Keynotes and workshops on AI, organisational culture, negotiation, leadership and cognitive diversity for executives and founders.',
    ogAlt: 'Dr. Sven Mulfinger, keynotes and workshops for founders and executives',
    kicker: 'Speaking',
    h1: 'Ideas that change how we work and lead.',
    lead: 'I deliver keynotes and interactive workshops for founders, executives and organisations. Drawing on scientific training, entrepreneurship and executive advisory, I connect ideas with the decisions and challenges leaders face in practice.',
    languages: 'Available in English, Spanish, German and French.',
    topicsLabel: 'Topics',
    topics: [
      { t: 'AI and human judgement', b: 'Practical AI use, strategy to execution, AI readiness and the impact on individuals and teams.' },
      { t: 'Culture and organisational behaviour', b: 'How everyday decisions, incentives and leadership behaviour shape the culture people experience.' },
      { t: 'Negotiation tactics', b: 'Understanding interests, preparing alternatives and navigating difficult conversations without losing sight of the relationship.' },
      { t: 'Leadership development', b: 'Strategic judgement, decision-making, execution and the development of effective leadership teams.' },
      { t: 'Neurodivergence and cognitive diversity', b: 'Understanding different cognitive profiles and creating conditions in which different minds can contribute.' },
    ],
    formatsLabel: 'Formats',
    formats: [
      { t: 'Keynotes', b: 'Focused talks that introduce ideas and challenge assumptions.' },
      { t: 'Interactive workshops', b: 'Practical sessions that turn concepts into discussion, exercises and actionable next steps.' },
      { t: 'Executive education', b: 'Learning experiences adapted to the audience and its leadership challenges.' },
    ],
    nextLabel: 'Enquiries',
    cta: 'Discuss a speaking engagement', contactHref: '/contact/',
    kuma: ['For executive offsites and broader team interventions, explore ', '.'],
    offer: { t: 'Keynotes & workshops', b: 'AI, culture, negotiation, leadership and cognitive diversity.', link: 'Explore keynotes and workshops' },
    newTab: ' (opens in a new tab)',
  },
  es: {
    title: 'Conferencias y talleres | Dr. Sven Mulfinger',
    description: 'Conferencias y talleres sobre IA, cultura organizativa, negociación, liderazgo y diversidad cognitiva para fundadores y directivos.',
    ogAlt: 'Dr. Sven Mulfinger, conferencias y talleres para fundadores y directivos',
    kicker: 'Conferencias',
    h1: 'Ideas que transforman nuestra forma de trabajar y liderar.',
    lead: 'Imparto conferencias y talleres participativos para fundadores, directivos y organizaciones. Combino mi formación científica, mi experiencia empresarial y el asesoramiento a directivos para conectar las ideas con los retos reales del liderazgo.',
    languages: 'Disponible en inglés, español, alemán y francés.',
    topicsLabel: 'Temas',
    topics: [
      { t: 'IA y criterio humano', b: 'Uso práctico de la IA, ejecución estratégica, preparación para la IA e impacto en personas y equipos.' },
      { t: 'Cultura y comportamiento organizativo', b: 'Cómo las decisiones cotidianas, los incentivos y el comportamiento de los líderes configuran la cultura que viven las personas.' },
      { t: 'Tácticas de negociación', b: 'Comprender intereses, preparar alternativas y abordar conversaciones difíciles sin perder de vista la relación.' },
      { t: 'Desarrollo directivo', b: 'Criterio estratégico, toma de decisiones, ejecución y desarrollo de equipos directivos eficaces.' },
      { t: 'Neurodivergencia y diversidad cognitiva', b: 'Comprender distintos perfiles cognitivos y crear condiciones para que diferentes formas de pensar aporten valor.' },
    ],
    formatsLabel: 'Formatos',
    formats: [
      { t: 'Conferencias', b: 'Intervenciones centradas en presentar ideas y cuestionar supuestos.' },
      { t: 'Talleres participativos', b: 'Sesiones prácticas con debate, ejercicios y próximos pasos concretos.' },
      { t: 'Formación directiva', b: 'Experiencias de aprendizaje adaptadas al público y a sus retos de liderazgo.' },
    ],
    nextLabel: 'Contacto',
    cta: 'Hablemos de tu próximo evento', contactHref: '/es/#contact',
    kuma: ['Para encuentros estratégicos fuera de la oficina e intervenciones con equipos directivos, descubre ', '.'],
    offer: { t: 'Conferencias y talleres', b: 'IA, cultura, negociación, liderazgo y diversidad cognitiva.', link: 'Descubre las conferencias y talleres' },
    newTab: ' (se abre en una pestaña nueva)',
  },
  de: {
    title: 'Vorträge und Workshops | Dr. Sven Mulfinger',
    description: 'Vorträge und Workshops zu KI, Unternehmenskultur, Verhandlung, Führung und kognitiver Vielfalt für Gründer und Führungskräfte.',
    ogAlt: 'Dr. Sven Mulfinger, Vorträge und Workshops für Gründer und Führungskräfte',
    kicker: 'Vorträge',
    h1: 'Impulse, die unser Arbeiten und Führen verändern.',
    lead: 'Ich halte Vorträge und gestalte interaktive Workshops für Gründer, Führungskräfte und Organisationen. Dabei verbinde ich wissenschaftliche Ausbildung, unternehmerische Erfahrung und Führungskräfteberatung mit den konkreten Herausforderungen des Führungsalltags.',
    languages: 'Auf Englisch, Spanisch, Deutsch und Französisch.',
    topicsLabel: 'Themen',
    topics: [
      { t: 'KI und menschliches Urteilsvermögen', b: 'Praktische KI-Nutzung, Strategieumsetzung, KI-Bereitschaft und Auswirkungen auf Einzelne und Teams.' },
      { t: 'Unternehmenskultur und Verhalten', b: 'Wie alltägliche Entscheidungen, Anreize und Führungsverhalten die gelebte Kultur prägen.' },
      { t: 'Verhandlungstaktik', b: 'Interessen verstehen, Alternativen vorbereiten und schwierige Gespräche führen, ohne die Beziehung aus dem Blick zu verlieren.' },
      { t: 'Führungskräfteentwicklung', b: 'Strategisches Urteilsvermögen, Entscheidungen, Umsetzung und wirksame Führungsteams.' },
      { t: 'Neurodivergenz und kognitive Vielfalt', b: 'Unterschiedliche kognitive Profile verstehen und Bedingungen schaffen, unter denen verschiedene Denkweisen ihren Beitrag leisten können.' },
    ],
    formatsLabel: 'Formate',
    formats: [
      { t: 'Vorträge', b: 'Konzentrierte Impulse, die neue Perspektiven eröffnen und Annahmen hinterfragen.' },
      { t: 'Interaktive Workshops', b: 'Praxisorientierte Formate mit Diskussionen, Übungen und konkreten nächsten Schritten.' },
      { t: 'Weiterbildung für Führungskräfte', b: 'Lernformate, abgestimmt auf die Zielgruppe und ihre Führungsaufgaben.' },
    ],
    nextLabel: 'Anfrage',
    cta: 'Eine Veranstaltung besprechen', contactHref: '/de/#contact',
    kuma: ['Für Executive Offsites und umfassende Arbeit mit Führungsteams wenden Sie sich an ', '.'],
    offer: { t: 'Vorträge und Workshops', b: 'KI, Kultur, Verhandlung, Führung und kognitive Vielfalt.', link: 'Vorträge und Workshops entdecken' },
    newTab: ' (öffnet in einem neuen Tab)',
  },
  fr: {
    title: 'Conférences et ateliers | Dr. Sven Mulfinger',
    description: 'Conférences et ateliers sur l’IA, la culture organisationnelle, la négociation, le leadership et la diversité cognitive pour les dirigeants et fondateurs.',
    ogAlt: 'Dr. Sven Mulfinger, conférences et ateliers pour fondateurs et dirigeants',
    kicker: 'Conférences',
    h1: 'Des idées qui transforment nos façons de travailler et de diriger.',
    lead: 'J’anime des conférences et des ateliers interactifs pour les fondateurs, les dirigeants et les organisations. Ma formation scientifique, mon expérience entrepreneuriale et mon activité de conseil me permettent de relier les idées aux défis concrets des dirigeants.',
    languages: 'En anglais, espagnol, allemand et français.',
    topicsLabel: 'Thèmes',
    topics: [
      { t: 'IA et discernement humain', b: 'Usages concrets de l’IA, mise en œuvre de la stratégie, préparation à l’IA et effets sur les individus et les équipes.' },
      { t: 'Culture et comportements organisationnels', b: 'Comment les décisions quotidiennes, les incitations et les comportements des dirigeants façonnent la culture vécue par les équipes.' },
      { t: 'Tactiques de négociation', b: 'Comprendre les intérêts, préparer des alternatives et aborder les conversations difficiles sans perdre de vue la relation.' },
      { t: 'Développement du leadership', b: 'Discernement stratégique, prise de décision, mise en œuvre et développement d’équipes de direction efficaces.' },
      { t: 'Neurodivergence et diversité cognitive', b: 'Comprendre les différents profils cognitifs et créer des conditions permettant à chacun de contribuer.' },
    ],
    formatsLabel: 'Formats',
    formats: [
      { t: 'Conférences', b: 'Des interventions ciblées pour ouvrir de nouvelles perspectives et remettre en question les idées reçues.' },
      { t: 'Ateliers interactifs', b: 'Des séances pratiques associant échanges, exercices et pistes d’action concrètes.' },
      { t: 'Formation des dirigeants', b: 'Des formats d’apprentissage adaptés au public et à ses enjeux de leadership.' },
    ],
    nextLabel: 'Contact',
    cta: 'Échangeons sur votre événement', contactHref: '/fr/#contact',
    kuma: ['Pour les séminaires stratégiques et les interventions auprès des équipes de direction, découvrez ', '.'],
    offer: { t: 'Conférences et ateliers', b: 'IA, culture, négociation, leadership et diversité cognitive.', link: 'Découvrir les conférences et ateliers' },
    newTab: ' (s’ouvre dans un nouvel onglet)',
  },
};
