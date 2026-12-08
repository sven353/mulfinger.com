// Content of the Advisory page in its four languages (WP6, 8 December 2026). One template renders all
// four: src/components/AdvisoryPage.astro. English is the source and must stay word for word as approved;
// /es/advisory/, /fr/advisory/ and /de/advisory/ follow Mulfinger_Advisory_ES_FR_DE.pdf (8 Dec 2026),
// adapted to the current English page where it is newer. Register: tú (ES), vous (FR), Sie (DE).
// Commercial terms are the English ones: 6 or 12 months, two 60 to 90-minute sessions a month, in person in
// Barcelona, Madrid, Munich or Brussels or online, direct access in between, fees after the first conversation.
// Links in paragraphs and FAQ bodies are written as [anchor](https://url) and open in a new tab.
import type { Lang } from './i18n';
import type { FaqItem } from './faq';
import { faq as faqEn } from './faq';
import { site } from './site';
import type { FormText } from './formText';
import type { ImageMetadata } from 'astro';
import type { Testimonial } from './testimonials';
import { advisoryVoicesIn, linkedinRecommendations } from './testimonials';
import heroSunset from '../assets/images/advisory-barcelona-executive-sunset.webp';

const KUMA = site.links.kuma;
const OFFSITE = site.links.offsite;
const ROUND = site.links.round;
const MSP = site.links.myspikyprofile;
// Neurodisruptors language homepages, checked live on 8 Dec 2026 (200, self-referencing canonical, html lang).
const ND: Record<Lang, string> = {
  en: site.links.neurodisruptors,
  es: 'https://neurodisruptors.com/es/',
  fr: 'https://neurodisruptors.com/fr/',
  de: 'https://neurodisruptors.com/de/',
};

export type Step = { when: string; t: string; b: string };
export type AdvisoryContent = {
  title: string; description: string; ogAlt?: string;
  /** Hero photograph and its crop: the Barcelona sunset strip in all four languages (WP7, WP7B; illustrative, AI-generated). */
  hero: { src: ImageMetadata; pos: string };
  heroAlt: string; tag: string; h1: string; lead: string; cta?: string; note?: string;
  onPage: { label: string; items: [string, string][] };
  who: { note: string; heading: string; intro: string; forWhom: string[]; inH: string; inScope: string[]; outH: string; outScope: string[] };
  how: { note: string; heading: string; terms: [string, string, string][]; seqH: string; steps: Step[] };
  expect: { note: string; heading: string; items: { t: string; b: string }[] };
  memo: { note: string; heading: string; margin: string; label: string; quote: string; paras: [string, string, string] };
  other: { label: string; paras: string[] };
  /** Not on the English page: research and the optional, non-diagnostic My Spiky Profile (localisation brief). */
  diversity?: { heading: string; body: string; links: { label: string; href: string; en?: boolean }[] };
  faq: { heading: string; intro: string; items: FaqItem[]; count: (n: number) => string; more: string; less: string; showMore: (n: number) => string; showFewer: string };
  /** Three client voices before the FAQ (WP7, WP7B). note: shown on translated pages only; portrait: alt text per person. */
  voices: { label: string; heading: string; items: Testimonial[]; link: string; href: string; note?: string; portrait?: (name: string) => string; marks: [string, string] };
  invite: { heading: string; body: string };
  /** Screen-reader note on links that open in a new tab, and the visible note for English-only destinations. */
  newTab: string; enOnly?: string;
  /** Wording of the short form on this page, over formText[lang]. */
  form?: Partial<FormText>;
};

// One hero for all four languages: same asset, crop and loading (WP7B).
const HERO = { src: heroSunset, pos: 'object-[33%_center] sm:object-[38%_center] lg:object-[52%_62%]' };

export const advisoryPaths: Record<Lang, string> = { en: '/advisory/', es: '/es/advisory/', fr: '/fr/advisory/', de: '/de/advisory/' };

export const advisory: Record<Lang, AdvisoryContent> = {
  en: {
    title: '1:1 Executive Advisory | Dr. Sven Mulfinger',
    description: 'How 1:1 advisory with Sven Mulfinger works: who it is for, a 6 or 12-month retainer with two sessions a month and the questions leaders ask first.',
    hero: HERO,
    heroAlt: 'Executive woman looking out over Barcelona at sunset from an office, with a mug resting on her desk.',
    tag: 'Dr. Sven Mulfinger · 1:1 Executive Advisory',
    h1: 'Confidential counsel for the decisions that carry consequences.',
    lead: 'We work together over six or twelve months. Twice a month we sit down for 60 to 90 minutes on the decisions in front of you, in Barcelona, Madrid, Munich, Brussels or online, with direct access in between.',
    onPage: { label: 'On this page', items: [['#who', 'Who this is for'], ['#how', 'How it works'], ['#expect', 'What to expect'], ['#the-round', 'Other ways to work together'], ['#faq', 'FAQ']] },
    who: {
      note: 'Fit', heading: 'Who this is for, and where I draw the line.',
      intro: 'Typically you already execute well. What has changed is the scale, the stakes or the people around you.',
      forWhom: [
        'Founders whose company has outgrown the way they lead it',
        'Scale-up CEOs facing decisions only they can take',
        'Enterprise executives stepping into a bigger or different role',
        'Leaders whose team looks aligned in meetings but splinters in execution',
      ],
      inH: 'In scope',
      // Mirrors FAQ Q2 so the page and the schema say the same thing.
      inScope: [
        'A co-founder relationship that has quietly broken down',
        'An executive who no longer fits the stage of the company',
        'Decisions that keep landing back on your desk',
        'A strategy the team agrees with in the room and ignores outside it',
        'A board conversation you need to prepare',
        'Your own role changing as the company grows',
      ],
      outH: 'Deliberately out of scope',
      outScope: [
        'Entry-level business coaching or generic career advice',
        'Therapy',
        'A consulting report or a strategy deck',
        'Work with the whole leadership team, which runs through Kuma Partners',
      ],
    },
    how: {
      note: 'Engagement', heading: 'How an engagement works.',
      terms: [
        ['calendar', 'Term', '6-month or 12-month retainer'],
        ['clock', 'Sessions', 'Two working sessions of 60 to 90 minutes a month, fortnightly'],
        ['pin', 'Where', 'Online, or in person in Barcelona, Madrid, Munich or Brussels'],
        ['message', 'Between sessions', 'Direct priority access by voice or message when a decision cannot wait'],
        ['document', 'Also included', 'Periodic review of your key strategic documents'],
        ['coin', 'Fees', 'Shared after the first conversation, once scope is clear'],
      ],
      seqH: 'The sequence',
      steps: [
        { when: 'Before anything is agreed', t: 'First conversation', b: 'Confidential and exploratory. We look at the situation and decide together whether working together makes sense.' },
        { when: 'Before the agreement is signed', t: 'Strategic Friction Diagnostic', b: 'If it does, we map what is really driving the situation and agree the outcomes we are aiming for.' },
        { when: 'Six or twelve months', t: 'Working sessions', b: 'Two sessions a month on the live decisions, with direct access in between when something cannot wait.' },
        { when: 'At the end of the term', t: 'Review', b: 'We review against the outcomes we set and decide together whether to continue, change course or stop.' },
      ],
    },
    expect: {
      note: 'Expectations', heading: 'What to expect.',
      items: [
        { t: 'Mutual candour', b: 'I will tell you what I see, including the parts that are uncomfortable. I ask the same of you: bring the real issue rather than the presentable one.' },
        { t: 'Rigorous preparation', b: 'I prepare every session. You come with the decision in front of you and the information that matters.' },
        { t: 'Confidentiality', b: 'Nothing you share reaches your board, investors or team unless you decide it should.' },
      ],
    },
    memo: {
      note: 'How I think', heading: 'A request I hear often, and the question I ask first.',
      margin: 'A composite pattern from practice, not an individual client.',
      label: 'Field memo · The COO request', quote: '“We need to hire a COO.”',
      paras: [
        'The obvious response is to start a search.',
        'Before that, I want to know which decisions the CEO actually wants to stop making, and which ones they will still quietly take back. A senior hire is often a container for decisions the founder has not yet decided to release.',
        'If that stays unresolved, the new COO inherits the title without the authority. Sometimes the answer is still a COO, and it is a far better hire once the decisions the role owns are clear.',
      ],
    },
    other: {
      label: 'Other ways to work together',
      paras: [
        `Looking for a leadership team offsite or work with the whole executive team? [Kuma Partners](${KUMA}) and [executive offsites at Kuma Partners](${OFFSITE}).`,
        `Looking for a confidential CEO peer board in Barcelona? [The Round](${ROUND}).`,
      ],
    },
    faq: {
      heading: 'Before you get in touch.', intro: 'The questions leaders ask before a first conversation. Open any one for the short answer.',
      items: faqEn, count: (n) => `${n} questions`, more: 'More context', less: 'Less context', showMore: (n) => `Show ${n} more questions`, showFewer: 'Show fewer questions',
    },
    voices: { label: 'In their words', heading: 'What changes when we work together.', items: advisoryVoicesIn('en'), link: 'Read all recommendations on LinkedIn', href: linkedinRecommendations, marks: ['“', '”'] },
    invite: { heading: 'Start with a first conversation.', body: 'Confidential and exploratory. If there is a fit, we map the situation in a short Strategic Friction Diagnostic before anything is signed. If I am not the right person for what you describe, I will say so.' },
    newTab: ' (opens in a new tab)',
  },

  es: {
    title: 'Asesoramiento estratégico individual | Dr. Sven Mulfinger',
    description: 'Asesoramiento confidencial para fundadores, CEOs y altos directivos. Sesiones en Barcelona, Madrid, Múnich, Bruselas y online.',
    ogAlt: 'Dr. Sven Mulfinger, asesoramiento estratégico individual para fundadores, CEOs y altos directivos',
    hero: HERO,
    heroAlt: 'Una directiva contempla Barcelona al atardecer desde su despacho, con una taza de café a su lado.',
    tag: 'Dr. Sven Mulfinger · Asesoramiento estratégico individual',
    h1: 'Un interlocutor de confianza para las decisiones que tienen consecuencias.',
    lead: 'Trabajamos juntos durante seis o doce meses. Dos veces al mes dedicamos entre 60 y 90 minutos a las decisiones que tienes sobre la mesa, en Barcelona, Madrid, Múnich, Bruselas o por videollamada. Entre sesiones tienes acceso directo a mí.',
    cta: 'Iniciar una conversación confidencial', note: 'Leo personalmente cada mensaje. Sin compromiso de continuar.',
    onPage: { label: 'En esta página', items: [['#who', 'A quién va dirigido'], ['#how', 'Cómo trabajamos'], ['#expect', 'Qué puedes esperar'], ['#the-round', 'Otras formas de colaborar'], ['#faq', 'Preguntas frecuentes']] },
    who: {
      note: 'Perfil', heading: 'A quién va dirigido y dónde están los límites.',
      intro: 'Normalmente ya sabes ejecutar. Lo que ha cambiado es la dimensión de la empresa, lo que está en juego o las personas que te rodean.',
      forWhom: [
        'Fundadores cuya empresa ha crecido más allá de su forma habitual de dirigirla',
        'CEOs de empresas en expansión ante decisiones que solo ellos pueden tomar',
        'Altos directivos que asumen nuevas responsabilidades',
        'Líderes cuyos equipos parecen alineados en las reuniones, pero no en la ejecución',
      ],
      inH: 'Qué podemos abordar',
      inScope: [
        'Una relación entre socios fundadores que se ha deteriorado',
        'Un directivo que ya no encaja en la etapa de la empresa',
        'Decisiones que siempre vuelven a tu mesa',
        'Una estrategia que el equipo acepta en la reunión pero no aplica',
        'Una conversación con el consejo que necesitas preparar',
        'La evolución de tu propio papel a medida que crece la empresa',
      ],
      outH: 'Qué queda fuera',
      outScope: [
        'Coaching empresarial para principiantes u orientación profesional genérica',
        'Terapia',
        'Informes de consultoría o presentaciones de estrategia',
        'El trabajo con todo el equipo directivo, que se realiza a través de Kuma Partners',
      ],
    },
    how: {
      note: 'Colaboración', heading: 'Cómo trabajamos.',
      terms: [
        ['calendar', 'Duración', 'Acuerdo de seis o doce meses'],
        ['clock', 'Sesiones', 'Dos al mes, de 60 a 90 minutos, cada dos semanas'],
        ['pin', 'Lugar', 'Online o presencial en Barcelona, Madrid, Múnich o Bruselas'],
        ['message', 'Entre sesiones', 'Acceso directo y prioritario por llamada o mensaje cuando una decisión no puede esperar'],
        ['document', 'Incluye', 'La revisión periódica de documentos estratégicos clave'],
        ['coin', 'Honorarios', 'Se comunican tras la primera conversación, una vez definido el alcance'],
      ],
      seqH: 'El proceso',
      steps: [
        { when: 'Antes de acordar nada', t: 'Primera conversación', b: 'Confidencial y exploratoria. Analizamos la situación y decidimos juntos si tiene sentido colaborar.' },
        { when: 'Antes de firmar', t: 'Diagnóstico de fricciones estratégicas (Strategic Friction Diagnostic)', b: 'Identificamos qué está detrás de la situación y acordamos los resultados que buscamos.' },
        { when: 'Durante seis o doce meses', t: 'Sesiones de trabajo', b: 'Sesiones de trabajo sobre decisiones reales, con acceso directo entre reuniones.' },
        { when: 'Al finalizar', t: 'Revisión', b: 'Revisamos los resultados acordados y decidimos si continuar, cambiar el enfoque o cerrar la colaboración.' },
      ],
    },
    expect: {
      note: 'Expectativas', heading: 'Qué puedes esperar.',
      items: [
        { t: 'Franqueza mutua', b: 'Te diré lo que veo, incluso cuando resulte incómodo. Espero lo mismo de ti: trae el problema real, no su versión más presentable.' },
        { t: 'Preparación rigurosa', b: 'Preparo cada sesión. Tú aportas la decisión que debes tomar y la información relevante.' },
        { t: 'Confidencialidad', b: 'Nada de lo que compartas llegará a tu consejo, inversores o equipo salvo que tú lo decidas.' },
      ],
    },
    memo: {
      note: 'Cómo pienso', heading: 'Una petición frecuente y la pregunta que hago primero.',
      margin: 'Un patrón habitual en mi práctica, no el caso de un cliente concreto.',
      label: 'Nota de trabajo · Contratar a un director de operaciones (COO)', quote: '«Necesitamos contratar a un COO.»',
      paras: [
        'La reacción más obvia es iniciar una búsqueda.',
        'Antes quiero saber qué decisiones quiere dejar de tomar realmente el CEO y cuáles acabará recuperando discretamente. A menudo se contrata a un directivo para asumir decisiones que el fundador aún no está dispuesto a delegar.',
        'Si esto no se resuelve, el nuevo COO hereda el cargo, pero no la autoridad. A veces contratar a un COO sigue siendo la respuesta, pero será una contratación mucho más acertada si está claro qué decisiones le corresponden.',
      ],
    },
    other: {
      label: 'Otras formas de colaborar',
      paras: [
        `¿Buscas una jornada estratégica fuera de la oficina o trabajar con todo el equipo directivo? [Kuma Partners](${KUMA}) y sus [offsites para equipos directivos](${OFFSITE}) (páginas en inglés).`,
        `¿Buscas un grupo confidencial de intercambio entre CEOs en Barcelona? [The Round](${ROUND}) (en inglés).`,
      ],
    },
    diversity: {
      heading: 'Diversidad cognitiva y liderazgo',
      body: 'En Neurodisruptors puedes conocer mi trabajo sobre diversidad cognitiva, pensamiento no lineal y liderazgo. Si quieres explorar tus propias fortalezas cognitivas y las situaciones que te exigen más esfuerzo, My Spiky Profile ofrece una experiencia de reflexión personal no diagnóstica. No es un requisito para trabajar conmigo.',
      links: [{ label: 'Conocer la investigación', href: ND.es }, { label: 'Descubrir tu perfil cognitivo', href: MSP, en: true }],
    },
    faq: {
      heading: 'Antes de ponerte en contacto.', intro: 'Las preguntas que suelen hacerse los líderes antes de una primera conversación. Abre cualquiera para ver la respuesta breve.',
      count: (n) => `${n} preguntas`, more: 'Más contexto', less: 'Menos contexto', showMore: (n) => `Ver ${n} preguntas más`, showFewer: 'Ver menos preguntas',
      items: [
        { q: '¿A quién va dirigido?', verdict: 'A fundadores, CEOs y altos directivos que tienen la última palabra y necesitan una perspectiva independiente ante una mayor complejidad.', body: 'Normalmente ya sabes ejecutar; lo que ha cambiado es la dimensión de la empresa y lo que está en juego. El coaching empresarial para principiantes y la orientación profesional genérica quedan fuera.' },
        { q: '¿Qué decisiones abordamos?', verdict: 'Las que solo tú puedes tomar y las que sigues aplazando.', body: 'Por ejemplo: socios, equipo, delegación, estrategia, consejo o la evolución de tu papel.' },
        { q: '¿Cómo funcionan las sesiones y el acceso directo?', verdict: 'Dos sesiones mensuales de 60 a 90 minutos durante seis o doce meses.', body: 'Online o presencial en Barcelona, Madrid, Múnich o Bruselas. Entre sesiones tienes acceso directo, prioritario e ilimitado por llamada o mensaje para decisiones críticas, y revisamos periódicamente tus documentos estratégicos clave.' },
        { q: '¿En qué se diferencia de Kuma Partners?', verdict: 'El asesoramiento individual se centra en ti y tus decisiones. Kuma Partners trabaja con el equipo directivo como conjunto.', body: `Cuando la fricción está entre directivos, el trabajo pasa a [Kuma Partners](${KUMA}): diagnósticos, procesos de alineación y [offsites estratégicos](${OFFSITE}) (en inglés), con socios que han dirigido empresas.` },
        { q: '¿Cómo funciona The Round?', verdict: 'Un grupo confidencial de 12 a 15 CEOs en Barcelona, gestionado por Kuma Partners, al que se accede mediante una selección de candidatos.', body: `Una reunión mensual de media jornada sobre asuntos reales, sesiones individuales conmigo entre reuniones, una jornada con pernoctación y un offsite anual. Los miembros se seleccionan para que el grupo esté equilibrado y libre de conflictos de interés, y no se permiten presentaciones comerciales. Más información en [The Round](${ROUND}) (en inglés).` },
        { q: '¿Qué ocurre al contactar?', verdict: 'Leo tu mensaje personalmente y respondo en 24 a 48 horas.', body: 'Si encaja, proponemos una primera conversación confidencial sobre si tiene sentido trabajar juntos. Antes de firmar, definimos las principales fricciones en un breve diagnóstico (Strategic Friction Diagnostic) y acordamos los objetivos. Si no soy la persona adecuada, te lo diré.' },
        { q: '¿Quién es el Dr. Sven Mulfinger?', verdict: 'Asesor ejecutivo en Barcelona, con veinte años de trayectoria empresarial y experiencia como CEO, y socio fundador de Kuma Partners.', body: 'Con formación en genética molecular, es doctor en ingeniería (Dr.-Ing.) por la Universidad Técnica de Múnich. Asesora a fundadores y CEOs desde 2017, con el coaching ejecutivo como foco principal desde 2023, y ha acompañado a más de 100 fundadores, directores generales y altos directivos. Colabora en investigación con el Prof. Dr. Thomas Klueter (IESE Business School) y el Prof. Dr. Nicolas Deuschel (IE Business School).' },
        { q: '¿Dónde y en qué idiomas?', verdict: 'En Barcelona, Madrid, Múnich y Bruselas o por videollamada, en español, inglés, alemán y francés.', body: 'Muchos clientes combinan ambas modalidades: en persona cuando una decisión necesita una conversación más larga y tranquila, online cuando el tiempo importa más que el lugar.' },
        { q: '¿Es coaching, consultoría o terapia?', verdict: 'Es un espacio confidencial para pensar juntos sobre decisiones reales.', body: 'Integra competencias de coaching, pero no es terapia ni un encargo de consultoría para entregar un informe.' },
        { q: '¿Qué grado de confidencialidad tiene?', verdict: 'Nada se comparte con tu consejo, inversores o equipo sin tu decisión.', body: 'Evito conflictos de interés y señalo los límites de mi competencia.' },
        { q: '¿Cómo se fijan los honorarios?', verdict: 'Tras la primera conversación, según la duración y el alcance acordado.', body: 'Conocerás todas las condiciones en un acuerdo de asesoramiento antes de comenzar. La primera conversación no implica compromiso.' },
        { q: '¿Trabajas con fundadores y CEOs neurodivergentes?', verdict: 'Sí. Mi investigación aborda cómo los perfiles cognitivos desiguales influyen en la dirección, la delegación y la gobernanza.', body: `No hace falta identificarse con una etiqueta. Más información en [Neurodisruptors](${ND.es}); exploración personal opcional en [My Spiky Profile](${MSP}) (en inglés).` },
      ],
    },
    voices: { label: 'En sus propias palabras', heading: 'Lo que cambia cuando trabajamos juntos.', items: advisoryVoicesIn('es'), note: 'Testimonios traducidos del inglés.', link: 'Leer todas las recomendaciones en LinkedIn', href: linkedinRecommendations, portrait: (n) => `Retrato de ${n}`, marks: ['«', '»'] },
    invite: { heading: 'Empecemos con una conversación.', body: 'Confidencial y exploratoria. Si encajamos, analizamos la situación mediante un breve diagnóstico de fricciones estratégicas antes de firmar nada. Si no soy la persona adecuada, te lo diré.' },
    newTab: ' (se abre en una pestaña nueva)', enOnly: '(en inglés)',
    // The Spanish landing page uses usted; this page uses tú, as the brief asks, so its form does too.
    form: {
      name: 'Nombre completo', nameErr: 'Indica tu nombre completo.',
      emailErr: 'Indica un correo electrónico válido.',
      msg: '¿Qué está ocurriendo?', msgPh: 'Qué has intentado y qué está en juego. Bastan unas frases.', msgErr: 'Descríbelo en una o dos frases.',
      dpRows: [
        ['Responsable', '{owner}'],
        ['Finalidad', 'Responder a tu mensaje y ver si puedo ayudarte.'],
        ['Legitimación', 'Tu consentimiento y la aplicación de medidas precontractuales a petición tuya.'],
        ['Destinatarios', 'No se ceden datos a terceros, salvo a encargados del tratamiento como Netlify (alojamiento, con cláusulas contractuales tipo).'],
        ['Derechos', 'Acceso, rectificación, supresión, limitación, oposición y portabilidad. Escribe a {email}.'],
      ],
      dpMorePre: 'Consulta la ',
      consentErr: 'Acepta la Política de privacidad para enviar tu mensaje.',
      note: 'Leo personalmente cada mensaje. Sin compromiso de continuar.',
      submit: 'Iniciar una conversación confidencial',
      failure: 'No se ha podido enviar tu mensaje. Inténtalo de nuevo en unos momentos.',
      okBody: 'Recibirás mi respuesta en un plazo de 24 a 48 horas. Si tiene sentido, concertaremos una primera conversación confidencial.',
      okLinks: [['/es/', 'Volver al inicio'], ['/#research', 'Sobre la investigación (en inglés)']],
      okLi: ['Mientras tanto, también puedes ', 'conectar conmigo en LinkedIn', '.'],
      more: ['¿Necesitas más espacio? Utiliza el ', 'formulario de contacto completo', ' (en inglés); puedes escribir en español.'],
    },
  },

  fr: {
    title: 'Conseil stratégique aux dirigeants | Dr. Sven Mulfinger',
    description: 'Accompagnement confidentiel des fondateurs, CEO et cadres dirigeants, à Barcelone, Madrid, Munich, Bruxelles et à distance.',
    ogAlt: 'Dr. Sven Mulfinger, conseil stratégique individuel aux fondateurs, CEO et cadres dirigeants',
    hero: HERO,
    heroAlt: 'Une dirigeante contemple Barcelone au coucher du soleil depuis son bureau, une tasse de café à portée de main.',
    tag: 'Dr. Sven Mulfinger · Conseil stratégique individuel aux dirigeants',
    h1: 'Un interlocuteur de confiance pour les décisions qui engagent l’avenir.',
    lead: 'Nous travaillons ensemble pendant six ou douze mois. Deux fois par mois, nous consacrons 60 à 90 minutes aux décisions qui vous occupent, à Barcelone, Madrid, Munich, Bruxelles ou à distance. Entre les séances, vous pouvez me joindre directement.',
    cta: 'Engager une conversation confidentielle', note: 'Je lis personnellement chaque message. Sans engagement.',
    onPage: { label: 'Sur cette page', items: [['#who', 'À qui s’adresse cet accompagnement'], ['#how', 'Déroulement'], ['#expect', 'Nos engagements'], ['#the-round', 'Autres formes de collaboration'], ['#faq', 'Questions fréquentes']] },
    who: {
      note: 'Pour qui', heading: 'À qui s’adresse cet accompagnement, et quelles en sont les limites ?',
      intro: 'Vous savez déjà faire avancer les choses. Ce qui a changé, c’est la taille de l’entreprise, l’importance des enjeux ou votre entourage professionnel.',
      forWhom: [
        'Fondateurs dont l’entreprise a dépassé leur mode de direction habituel',
        'Dirigeants d’entreprises en forte croissance face à des décisions qui leur incombent',
        'Cadres dirigeants prenant de nouvelles responsabilités',
        'Dirigeants dont l’équipe semble alignée en réunion mais ne l’est plus dans l’action',
      ],
      inH: 'Sujets abordés',
      inScope: [
        'Des relations dégradées entre cofondateurs',
        'Un dirigeant qui ne correspond plus au stade de développement de l’entreprise',
        'Des décisions qui remontent systématiquement jusqu’à vous',
        'Une stratégie approuvée en réunion mais ignorée ensuite',
        'La préparation d’un échange avec le conseil',
        'L’évolution de votre propre rôle',
      ],
      outH: 'Hors périmètre',
      outScope: [
        'Le coaching entrepreneurial pour débutants ou le conseil de carrière généraliste',
        'La thérapie',
        'Un rapport de conseil ou une présentation stratégique',
        'Le travail avec l’ensemble du comité de direction, qui relève de Kuma Partners',
      ],
    },
    how: {
      note: 'Déroulement', heading: 'Comment se déroule l’accompagnement ?',
      terms: [
        ['calendar', 'Durée', 'Six ou douze mois'],
        ['clock', 'Rythme', 'Deux séances de 60 à 90 minutes par mois, toutes les deux semaines'],
        ['pin', 'Lieu', 'À distance ou à Barcelone, Madrid, Munich ou Bruxelles'],
        ['message', 'Entre les séances', 'Accès direct et prioritaire par téléphone ou message lorsqu’une décision ne peut attendre'],
        ['document', 'Inclus', 'Revue périodique de vos documents stratégiques clés'],
        ['coin', 'Honoraires', 'Communiqués après le premier échange, une fois le périmètre défini'],
      ],
      seqH: 'Les étapes',
      steps: [
        { when: 'Avant tout engagement', t: 'Premier échange', b: 'Confidentiel et exploratoire, pour comprendre la situation et décider ensemble de la pertinence d’une collaboration.' },
        { when: 'Avant signature', t: 'Diagnostic des points de friction stratégiques (Strategic Friction Diagnostic)', b: 'Nous identifions les causes de la situation et convenons des résultats recherchés.' },
        { when: 'Pendant six ou douze mois', t: 'Séances de travail', b: 'Des séances consacrées aux décisions en cours, avec accès direct entre les rendez-vous.' },
        { when: 'À l’issue de l’accompagnement', t: 'Bilan', b: 'Nous évaluons les résultats et décidons ensemble de poursuivre, d’ajuster ou de conclure.' },
      ],
    },
    expect: {
      note: 'Engagements', heading: 'Ce que vous pouvez attendre de moi.',
      items: [
        { t: 'Franchise réciproque', b: 'Je vous dirai ce que je vois, même lorsque c’est inconfortable. J’attends la même franchise de votre part : abordons le véritable problème, pas sa version présentable.' },
        { t: 'Préparation rigoureuse', b: 'Je prépare chaque séance. Vous apportez la décision à prendre et les informations utiles.' },
        { t: 'Confidentialité', b: 'Rien de ce que vous partagez ne sera transmis à votre conseil, à vos investisseurs ou à votre équipe sans votre décision.' },
      ],
    },
    memo: {
      note: 'Ma démarche', heading: 'Une demande fréquente, et la question que je pose d’abord.',
      margin: 'Un schéma fréquent dans ma pratique, pas le cas d’un client en particulier.',
      label: 'Note de terrain · Recruter un directeur des opérations (COO)', quote: '« Nous devons recruter un COO. »',
      paras: [
        'Le réflexe serait de lancer un recrutement.',
        'Avant cela, je veux savoir quelles décisions le CEO souhaite réellement cesser de prendre et lesquelles il risque de reprendre discrètement. Un recrutement de haut niveau sert souvent à absorber des décisions que le fondateur n’est pas encore prêt à déléguer.',
        'Sans clarification, le nouveau COO hérite du titre, mais pas de l’autorité. Le recrutement reste parfois la bonne réponse, mais il sera bien plus pertinent si les décisions relevant du poste sont clairement définies.',
      ],
    },
    other: {
      label: 'Autres formes de collaboration',
      paras: [
        `Vous souhaitez organiser un séminaire stratégique ou travailler avec l’ensemble de votre comité de direction ? [Kuma Partners](${KUMA}) et ses [séminaires stratégiques pour dirigeants](${OFFSITE}) (pages en anglais).`,
        `Vous recherchez un cercle confidentiel de pairs dirigeants à Barcelone ? [The Round](${ROUND}) (en anglais).`,
      ],
    },
    diversity: {
      heading: 'Diversité cognitive et leadership',
      body: 'Neurodisruptors présente mes travaux sur la diversité cognitive, la pensée non linéaire et le leadership. My Spiky Profile propose une démarche de réflexion personnelle, non diagnostique, pour explorer vos forces cognitives et les situations qui vous demandent davantage d’effort. Ce n’est pas un préalable à notre collaboration.',
      links: [{ label: 'Découvrir les travaux de recherche', href: ND.fr }, { label: 'Explorer votre profil cognitif', href: MSP, en: true }],
    },
    faq: {
      heading: 'Avant de prendre contact.', intro: 'Les questions que se posent les dirigeants avant un premier échange. Ouvrez une question pour lire la réponse courte.',
      count: (n) => `${n} questions`, more: 'Plus de contexte', less: 'Moins de contexte', showMore: (n) => `Afficher ${n} autres questions`, showFewer: 'Afficher moins de questions',
      items: [
        { q: 'À qui s’adresse cet accompagnement ?', verdict: 'Aux fondateurs, CEO et cadres dirigeants qui assument la décision finale et recherchent un regard indépendant face à des enjeux plus complexes.', body: 'Vous savez déjà faire avancer les choses ; ce qui a changé, c’est la taille de l’entreprise et l’importance des enjeux. Le coaching entrepreneurial pour débutants et le conseil de carrière généraliste n’en font pas partie.' },
        { q: 'Quels sujets abordons-nous ?', verdict: 'Les décisions qui vous incombent et celles que vous repoussez.', body: 'Par exemple : associés, équipe, délégation, stratégie, conseil ou évolution de votre rôle.' },
        { q: 'Quel est le rythme et comment fonctionne l’accès direct ?', verdict: 'Deux séances mensuelles de 60 à 90 minutes pendant six ou douze mois.', body: 'À distance ou à Barcelone, Madrid, Munich ou Bruxelles. Entre les séances, vous disposez d’un accès direct, prioritaire et illimité par téléphone ou message pour les décisions critiques, et nous passons périodiquement en revue vos documents stratégiques clés.' },
        { q: 'Quelle différence avec Kuma Partners ?', verdict: 'L’accompagnement individuel porte sur vous et vos décisions. Kuma Partners intervient auprès du comité de direction dans son ensemble.', body: `Lorsque la friction se situe entre dirigeants, le travail passe à [Kuma Partners](${KUMA}) : diagnostics, démarches d’alignement et [séminaires stratégiques](${OFFSITE}) (en anglais), menés avec des associés qui ont eux-mêmes dirigé des entreprises.` },
        { q: 'Comment fonctionne The Round ?', verdict: 'Un cercle confidentiel de 12 à 15 dirigeants à Barcelone, animé par Kuma Partners, avec sélection des candidats.', body: `Une réunion mensuelle d’une demi-journée sur des sujets concrets, des échanges individuels avec moi entre les réunions, une immersion d’une journée avec nuitée et un séminaire annuel. Les membres sont sélectionnés pour former un groupe équilibré et sans conflit d’intérêts, et le démarchage commercial est exclu. En savoir plus sur [The Round](${ROUND}) (en anglais).` },
        { q: 'Que se passe-t-il après mon message ?', verdict: 'Je le lis personnellement et réponds sous 24 à 48 heures.', body: 'Si la situation s’y prête, nous échangeons en toute confidentialité sur l’opportunité de travailler ensemble. Avant toute signature, nous définissons les principaux points de friction dans un court diagnostic (Strategic Friction Diagnostic) et convenons des objectifs. Si je ne suis pas la bonne personne, je vous le dirai.' },
        { q: 'Qui est le Dr. Sven Mulfinger ?', verdict: 'Conseiller de dirigeants à Barcelone, fort de vingt ans d’expérience entrepreneuriale et de responsabilités de CEO, et associé fondateur de Kuma Partners.', body: 'Issu de la génétique moléculaire, il est docteur en ingénierie (Dr.-Ing.) de l’Université technique de Munich. Il conseille des fondateurs et des CEO depuis 2017, avec le coaching de dirigeants comme activité principale depuis 2023, et a accompagné plus de 100 fondateurs, directeurs généraux et cadres dirigeants. Il collabore à ses recherches avec le Prof. Dr. Thomas Klueter (IESE Business School) et le Prof. Dr. Nicolas Deuschel (IE Business School).' },
        { q: 'Où et dans quelles langues ?', verdict: 'À Barcelone, Madrid, Munich et Bruxelles ou à distance, en français, anglais, allemand et espagnol.', body: 'Beaucoup de clients combinent les deux : en présentiel lorsqu’une décision demande un échange plus long et plus posé, à distance lorsque le temps compte davantage que le lieu.' },
        { q: 'Coaching, conseil ou thérapie ?', verdict: 'Un espace confidentiel pour réfléchir ensemble aux décisions réelles.', body: 'Des compétences de coaching y contribuent, mais il ne s’agit ni de thérapie ni d’une mission de conseil visant à produire un rapport.' },
        { q: 'Quelle confidentialité ?', verdict: 'Rien n’est transmis à votre conseil, vos investisseurs ou votre équipe sans votre décision.', body: 'J’évite les conflits d’intérêts et précise les limites de mes compétences.' },
        { q: 'Comment sont fixés les honoraires ?', verdict: 'Après le premier échange, selon la durée et le périmètre convenus.', body: 'Vous connaissez l’ensemble des conditions, dans une convention d’accompagnement, avant de commencer. Le premier échange est sans engagement.' },
        { q: 'Accompagnez-vous des dirigeants neurodivergents ?', verdict: 'Oui. Mes recherches portent sur les profils cognitifs hétérogènes et leurs liens avec la direction, la délégation et la gouvernance.', body: `Aucune étiquette n’est nécessaire. En savoir plus sur [Neurodisruptors](${ND.fr}) ; exploration personnelle facultative sur [My Spiky Profile](${MSP}) (en anglais).` },
      ],
    },
    voices: { label: 'Leurs témoignages', heading: 'Ce qui change lorsque nous travaillons ensemble.', items: advisoryVoicesIn('fr'), note: 'Témoignages traduits de l’anglais.', link: 'Lire toutes les recommandations sur LinkedIn', href: linkedinRecommendations, portrait: (n) => `Portrait de ${n}`, marks: ['«\u00a0', '\u00a0»'] },
    invite: { heading: 'Commençons par un échange.', body: 'Confidentiel et exploratoire. Si une collaboration paraît pertinente, nous identifions les points de friction stratégiques avant toute signature. Si je ne suis pas la bonne personne, je vous le dirai.' },
    newTab: ' (s’ouvre dans un nouvel onglet)', enOnly: '(en anglais)',
    form: {
      name: 'Nom complet', email: 'Adresse e-mail',
      msg: 'Quelle est votre situation ?', msgPh: 'Ce que vous avez essayé et ce qui est en jeu. Quelques phrases suffisent.',
      dp: 'Informations essentielles sur la protection des données',
      consentPost: ' et consens au traitement de mes données pour répondre à ce message.',
      note: 'Je lis personnellement chaque message. Sans engagement.',
      submit: 'Engager une conversation confidentielle',
      okLinks: [['/fr/', 'Retour à l’accueil'], ['/#research', 'La recherche (en anglais)']],
      more: ['Besoin de davantage de place ? Utilisez le ', 'formulaire de contact complet', ' (en anglais) ; vous pouvez écrire en français.'],
    },
  },

  de: {
    title: 'Executive Advisory & Sparring | Dr. Sven Mulfinger',
    description: 'Vertrauliches strategisches Sparring für Gründer, CEOs und Führungskräfte in Barcelona, Madrid, München, Brüssel und online.',
    ogAlt: 'Dr. Sven Mulfinger, Executive Advisory und strategisches Sparring für Gründer, CEOs und Führungskräfte',
    hero: HERO,
    heroAlt: 'Eine Führungskraft blickt bei Sonnenuntergang aus ihrem Büro über Barcelona, neben ihr eine Tasse Kaffee.',
    tag: 'Dr. Sven Mulfinger · Executive Advisory im Einzelgespräch',
    h1: 'Ein vertraulicher Sparringspartner für Entscheidungen mit Tragweite.',
    lead: 'Wir arbeiten sechs oder zwölf Monate zusammen. Zweimal im Monat nehmen wir uns 60 bis 90 Minuten für die Entscheidungen, die bei Ihnen anstehen: in Barcelona, Madrid, München, Brüssel oder online. Auch zwischen den Terminen bin ich direkt erreichbar.',
    cta: 'Ein vertrauliches Gespräch beginnen', note: 'Ich lese jede Nachricht persönlich. Ohne Verpflichtung zur Zusammenarbeit.',
    onPage: { label: 'Auf dieser Seite', items: [['#who', 'Für wen'], ['#how', 'Ablauf'], ['#expect', 'Was Sie erwarten können'], ['#the-round', 'Weitere Formen der Zusammenarbeit'], ['#faq', 'Häufige Fragen']] },
    who: {
      note: 'Für wen', heading: 'Für wen das Angebot gedacht ist und wo seine Grenzen liegen.',
      intro: 'Sie wissen bereits, wie man Dinge voranbringt. Verändert haben sich die Größe des Unternehmens, die Tragweite der Entscheidungen oder die Menschen in Ihrem Umfeld.',
      forWhom: [
        'Gründer, deren Unternehmen über ihren bisherigen Führungsstil hinausgewachsen ist',
        'CEOs wachsender Unternehmen vor Entscheidungen, die nur sie treffen können',
        'Führungskräfte mit neuen oder größeren Verantwortungsbereichen',
        'Führungsteams, die sich in Sitzungen einig sind, aber in der Umsetzung auseinanderlaufen',
      ],
      inH: 'Mögliche Themen',
      inScope: [
        'Eine belastete Beziehung zwischen Mitgründern',
        'Eine Führungskraft, die nicht mehr zur Entwicklungsphase des Unternehmens passt',
        'Entscheidungen, die immer wieder bei Ihnen landen',
        'Eine Strategie, die im Meeting Zustimmung findet, aber nicht umgesetzt wird',
        'Ein anstehendes Gespräch mit dem Aufsichts- oder Beirat',
        'Die Veränderung Ihrer eigenen Rolle',
      ],
      outH: 'Nicht Teil des Angebots',
      outScope: [
        'Business Coaching für Einsteiger oder allgemeine Karriereberatung',
        'Therapie',
        'Beratungsberichte oder Strategiepräsentationen',
        'Die Arbeit mit dem gesamten Führungsteam, die über Kuma Partners erfolgt',
      ],
    },
    how: {
      note: 'Ablauf', heading: 'So läuft die Zusammenarbeit ab.',
      terms: [
        ['calendar', 'Laufzeit', 'Sechs oder zwölf Monate'],
        ['clock', 'Rhythmus', 'Zwei Arbeitssitzungen pro Monat à 60 bis 90 Minuten, im Zweiwochenrhythmus'],
        ['pin', 'Ort', 'Online oder persönlich in Barcelona, Madrid, München oder Brüssel'],
        ['message', 'Zwischen den Terminen', 'Direkter, bevorzugter Kontakt per Anruf oder Nachricht, wenn eine Entscheidung nicht warten kann'],
        ['document', 'Enthalten', 'Regelmäßige Durchsicht wichtiger strategischer Unterlagen'],
        ['coin', 'Honorar', 'Nach dem Erstgespräch, sobald der Umfang geklärt ist'],
      ],
      seqH: 'Die Schritte',
      steps: [
        { when: 'Bevor etwas vereinbart ist', t: 'Erstgespräch', b: 'Vertraulich und ergebnisoffen. Wir betrachten die Situation und entscheiden gemeinsam, ob eine Zusammenarbeit sinnvoll ist.' },
        { when: 'Vor Vertragsabschluss', t: 'Analyse strategischer Reibungspunkte (Strategic Friction Diagnostic)', b: 'Wir klären die Ursachen und vereinbaren die angestrebten Ergebnisse.' },
        { when: 'Sechs oder zwölf Monate', t: 'Arbeitssitzungen', b: 'Arbeitssitzungen zu konkreten Entscheidungen, mit direktem Kontakt zwischen den Terminen.' },
        { when: 'Am Ende der Laufzeit', t: 'Abschlussbilanz', b: 'Wir prüfen die vereinbarten Ergebnisse und entscheiden gemeinsam, ob wir weitermachen, den Ansatz ändern oder die Zusammenarbeit beenden.' },
      ],
    },
    expect: {
      note: 'Erwartungen', heading: 'Was Sie erwarten können.',
      items: [
        { t: 'Offenheit auf beiden Seiten', b: 'Ich sage Ihnen, was ich sehe, auch wenn es unbequem ist. Dasselbe erwarte ich von Ihnen: Bringen Sie das eigentliche Problem mit, nicht die vorzeigbare Version.' },
        { t: 'Sorgfältige Vorbereitung', b: 'Ich bereite jede Sitzung vor. Sie bringen die anstehende Entscheidung und die relevanten Informationen mit.' },
        { t: 'Vertraulichkeit', b: 'Nichts, was Sie mir anvertrauen, gelangt ohne Ihre Entscheidung an Ihr Gremium, Ihre Investoren oder Ihr Team.' },
      ],
    },
    memo: {
      note: 'Wie ich denke', heading: 'Eine häufige Anfrage und die Frage, die ich zuerst stelle.',
      margin: 'Ein wiederkehrendes Muster aus der Praxis, kein einzelner Kunde.',
      label: 'Praxisnotiz · Die Suche nach einem COO', quote: '„Wir brauchen einen COO.“',
      paras: [
        'Naheliegend wäre es, die Suche zu starten.',
        'Zunächst möchte ich wissen, welche Entscheidungen der CEO tatsächlich abgeben will und welche er sich später stillschweigend wieder zurückholt. Häufig soll eine neue Führungskraft Entscheidungen übernehmen, die der Gründer noch gar nicht loslassen möchte.',
        'Bleibt das ungeklärt, erhält der neue COO den Titel, aber nicht die Entscheidungsbefugnis. Manchmal ist ein COO weiterhin die richtige Lösung. Die Besetzung gelingt jedoch deutlich besser, wenn klar ist, welche Entscheidungen zur Rolle gehören.',
      ],
    },
    other: {
      label: 'Weitere Formen der Zusammenarbeit',
      paras: [
        `Sie planen einen strategischen Offsite oder möchten mit dem gesamten Führungsteam arbeiten? [Kuma Partners](${KUMA}) und [Executive Offsites](${OFFSITE}) (Seiten auf Englisch).`,
        `Sie suchen einen vertraulichen Austausch mit anderen CEOs in Barcelona? [The Round](${ROUND}) (auf Englisch).`,
      ],
    },
    diversity: {
      heading: 'Kognitive Vielfalt und Führung',
      body: 'Auf Neurodisruptors finden Sie meine Arbeit zu kognitiver Vielfalt, nichtlinearem Denken und Führung. My Spiky Profile bietet Ihnen die Möglichkeit, eigene kognitive Stärken und Situationen mit erhöhtem Aufwand zu reflektieren. Das Angebot dient der Selbstreflexion, nicht der Diagnose, und ist keine Voraussetzung für unsere Zusammenarbeit.',
      links: [{ label: 'Forschung entdecken', href: ND.de }, { label: 'Das eigene kognitive Profil erkunden', href: MSP, en: true }],
    },
    faq: {
      heading: 'Vor Ihrer Kontaktaufnahme.', intro: 'Die Fragen, die Führungskräfte vor einem ersten Gespräch stellen. Öffnen Sie eine Frage für die kurze Antwort.',
      count: (n) => `${n} Fragen`, more: 'Mehr Kontext', less: 'Weniger Kontext', showMore: (n) => `${n} weitere Fragen anzeigen`, showFewer: 'Weniger Fragen anzeigen',
      items: [
        { q: 'Für wen ist Executive Advisory gedacht?', verdict: 'Für Gründer, CEOs und erfahrene Führungskräfte, die letztlich entscheiden müssen und angesichts wachsender Komplexität eine unabhängige Perspektive suchen.', body: 'Sie wissen bereits, wie man Dinge voranbringt; verändert haben sich die Größe des Unternehmens und die Tragweite der Entscheidungen. Business Coaching für Einsteiger und allgemeine Karriereberatung gehören nicht zum Angebot.' },
        { q: 'Welche Entscheidungen besprechen wir?', verdict: 'Diejenigen, die nur Sie treffen können, und diejenigen, die Sie immer wieder aufschieben.', body: 'Zum Beispiel zu Mitgründern, Team, Delegation, Strategie, Gremien oder Ihrer eigenen Rolle.' },
        { q: 'Wie funktionieren Termine und direkter Kontakt?', verdict: 'Zwei Sitzungen à 60 bis 90 Minuten monatlich über sechs oder zwölf Monate.', body: 'Online oder persönlich in Barcelona, Madrid, München oder Brüssel. Zwischen den Terminen haben Sie bei kritischen Entscheidungen direkten, bevorzugten und unbegrenzten Kontakt per Anruf oder Nachricht, und wir sehen regelmäßig Ihre wichtigsten strategischen Unterlagen durch.' },
        { q: 'Was unterscheidet das Angebot von Kuma Partners?', verdict: 'Im Einzelgespräch stehen Sie und Ihre Entscheidungen im Mittelpunkt. Kuma Partners arbeitet mit dem gesamten Führungsteam.', body: `Wenn die Reibung zwischen Führungskräften liegt, übernimmt [Kuma Partners](${KUMA}), etwa durch Analysen, Abstimmungsprozesse und [strategische Offsites](${OFFSITE}) (auf Englisch), gemeinsam mit Partnern, die selbst Unternehmen geführt haben.` },
        { q: 'Wie funktioniert The Round?', verdict: 'Ein vertraulicher Kreis von 12 bis 15 CEOs in Barcelona, organisiert von Kuma Partners, mit Auswahlverfahren.', body: `Eine monatliche halbtägige Sitzung zu konkreten Themen, Einzelgespräche mit mir zwischen den Treffen, ein eintägiges Treffen mit Übernachtung und ein jährlicher Offsite. Die Mitglieder werden so ausgewählt, dass die Gruppe ausgewogen und frei von Interessenkonflikten ist; Verkaufspräsentationen sind ausgeschlossen. Mehr unter [The Round](${ROUND}) (auf Englisch).` },
        { q: 'Was passiert nach meiner Anfrage?', verdict: 'Ich lese Ihre Nachricht persönlich und antworte innerhalb von 24 bis 48 Stunden.', body: 'Wenn es passt, führen wir ein vertrauliches Erstgespräch darüber, ob eine Zusammenarbeit sinnvoll ist. Vor Vertragsabschluss klären wir in einer kurzen Analyse (Strategic Friction Diagnostic) die zentralen Reibungspunkte und vereinbaren die Ziele. Falls ich nicht der Richtige bin, sage ich Ihnen das.' },
        { q: 'Wer ist Dr. Sven Mulfinger?', verdict: 'Executive Advisor in Barcelona, mit zwanzig Jahren unternehmerischer Erfahrung und CEO-Verantwortung, und Gründungspartner von Kuma Partners.', body: 'Mit einem Hintergrund in Molekulargenetik ist er promovierter Ingenieur (Dr.-Ing.) der Technischen Universität München. Seit 2017 berät er Gründer und CEOs, seit 2023 mit Executive Coaching als Schwerpunkt, und hat mehr als 100 Gründer, Geschäftsführer und Führungskräfte begleitet. Er forscht in Zusammenarbeit mit Prof. Dr. Thomas Klueter (IESE Business School) und Prof. Dr. Nicolas Deuschel (IE Business School).' },
        { q: 'Wo und in welchen Sprachen?', verdict: 'In Barcelona, Madrid, München und Brüssel oder online, auf Deutsch, Englisch, Spanisch und Französisch.', body: 'Viele Kunden kombinieren beides: persönlich, wenn eine Entscheidung ein längeres, ruhigeres Gespräch braucht, online, wenn Zeit wichtiger ist als der Ort.' },
        { q: 'Ist das Coaching, Beratung oder Therapie?', verdict: 'Es ist ein vertraulicher Rahmen, um konkrete Entscheidungen gemeinsam zu durchdenken.', body: 'Coaching-Kompetenzen fließen ein, doch es handelt sich weder um Therapie noch um einen Beratungsauftrag mit einem Bericht als Ergebnis.' },
        { q: 'Wie vertraulich ist die Zusammenarbeit?', verdict: 'Ohne Ihre Entscheidung wird nichts an Gremien, Investoren oder Team weitergegeben.', body: 'Ich vermeide Interessenkonflikte und benenne die Grenzen meiner Kompetenz.' },
        { q: 'Wie wird das Honorar festgelegt?', verdict: 'Nach dem Erstgespräch, abhängig von Laufzeit und vereinbartem Umfang.', body: 'Alle Konditionen liegen Ihnen vor Beginn in einer Beratungsvereinbarung vor. Das Erstgespräch ist unverbindlich.' },
        { q: 'Arbeiten Sie mit neurodivergenten Gründern und CEOs?', verdict: 'Ja. Meine Forschung beschäftigt sich damit, wie ungleich ausgeprägte kognitive Stärken Führung, Delegation und Governance beeinflussen.', body: `Eine Selbstzuordnung zu einer bestimmten Kategorie ist nicht erforderlich. Mehr auf [Neurodisruptors](${ND.de}); freiwillige Selbstreflexion auf [My Spiky Profile](${MSP}) (auf Englisch).` },
      ],
    },
    voices: { label: 'Kundenstimmen', heading: 'Was sich durch unsere Zusammenarbeit verändert.', items: advisoryVoicesIn('de'), note: 'Aus dem Englischen übersetzte Kundenstimmen.', link: 'Alle Empfehlungen auf LinkedIn lesen', href: linkedinRecommendations, portrait: (n) => `Porträt von ${n}`, marks: ['„', '“'] },
    invite: { heading: 'Beginnen wir mit einem Gespräch.', body: 'Vertraulich und ergebnisoffen. Wenn eine Zusammenarbeit sinnvoll erscheint, analysieren wir vor Vertragsabschluss die strategischen Reibungspunkte. Wenn ich nicht der Richtige für Ihr Anliegen bin, sage ich Ihnen das.' },
    newTab: ' (öffnet in einem neuen Tab)', enOnly: '(auf Englisch)',
    form: {
      name: 'Vollständiger Name', email: 'E-Mail-Adresse',
      msg: 'Was beschäftigt Sie gerade?', msgPh: 'Was haben Sie bereits versucht und was steht auf dem Spiel? Einige Sätze genügen.',
      dp: 'Grundinformationen zum Datenschutz',
      consentPost: ' gelesen und willige in die Verarbeitung meiner Daten zur Beantwortung dieser Nachricht ein.',
      note: 'Ich lese jede Nachricht persönlich. Ohne Verpflichtung zur Zusammenarbeit.',
      submit: 'Ein vertrauliches Gespräch beginnen',
      okLinks: [['/de/', 'Zur Startseite'], ['/#research', 'Zur Forschung (auf Englisch)']],
      more: ['Sie möchten Ihr Anliegen ausführlicher schildern? Nutzen Sie das ', 'vollständige Kontaktformular', ' (auf Englisch); Sie können auf Deutsch schreiben.'],
    },
  },
};
