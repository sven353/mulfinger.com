// About page in every language (WP11, 9 Dec 2026): /about/, /es/sobre-mi/, /de/ueber-mich/, /fr/a-propos/.
// English: the approved WP4 text, with the WP11 timeline (entries A to E) and the new offsite photograph.
// Spanish, German and French: the WP11 timeline and captions as supplied; the rest is a native draft of the
// approved English page for Sven's review (Spanish tú, German Sie, French vous).
// Links use [text](https://...) and are rendered by segments() from faq.ts.
import { site } from './site';
import { ND } from './advisoryPages';
import type { Lang } from './i18n';

export const aboutPaths: Record<Lang, string> = { en: '/about/', es: '/es/sobre-mi/', de: '/de/ueber-mich/', fr: '/fr/a-propos/' };

const K = site.links.kuma;
const R = site.links.round;
const O = site.links.offsite;
const M = site.links.myspikyprofile;
const KLUETER = 'https://www.iese.edu/faculty-research/faculty/thomas-maximilian-klueter/';
const HBP = 'https://store.hbr.org/product/repositioning-royco-minute-soup-evaluating-a-word-of-mouth-campaign/IES325';

export type Role = { when: string; role: string; org?: string; note?: string };
export type AboutText = {
  title: string; description: string;
  kicker: string; h1: string; lead: string; intro: string; portraitAlt: string;
  journey: { note: string; heading: string; intro: string };
  career: Role[];
  experience: { note: string; heading: string; paras: string[]; alt: string; caption: string; more: string[]; training: string };
  academic: { note: string; heading: string; paras: string[] };
  foundations: { note: string; heading: string; intro: string; items: [string, string][] };
  updated: string; updatedLabel: string;
  invite: { heading: string; body: string };
  newTab: string;
};

export const about: Record<Lang, AboutText> = {
  en: {
    title: 'Dr. Sven Mulfinger | Career & Executive Experience',
    description: "From molecular genetics and a TUM doctorate to founder, CEO and executive advisor: Dr. Sven Mulfinger's career, executive experience and academic work.",
    kicker: 'Background and perspective',
    h1: 'Sitting on both sides of the table.',
    lead: 'Dr. Sven Mulfinger is an executive advisor and Founding Partner of Kuma Partners, based in Barcelona.',
    intro: 'My professional life has taken me from molecular genetics and engineering to entrepreneurship, corporate leadership and executive advisory. I have founded companies and led international businesses. These experiences shaped my understanding of the responsibility that comes with being the person who ultimately has to make the decision.',
    portraitAlt: 'Dr. Sven Mulfinger, arms crossed, in a dark shirt and glasses, smiling at the camera',
    journey: { note: 'The professional journey', heading: 'From genetics to the C-suite.', intro: 'A European upbringing in Brussels, where both my parents worked for the EU institutions, shaped my international perspective, and an early lesson: most conflict between capable people comes from different operating assumptions rather than bad intent. My career then took me through science, industry and entrepreneurship.' },
    career: [
      { when: '1996–1999', role: 'Doctorate in engineering (Dr.-Ing.)', org: 'Technische Universität München, Weihenstephan', note: 'After training in molecular genetics: PCR-based detection of fungal infections in malt and cereals.' },
      { when: '2000–2004', role: 'International sales', org: 'Wacker Chemie', note: 'Management trainee, then International Sales Manager for France, Spain and Benelux.' },
      { when: '2005–2009', role: 'Co-founder and CEO', org: 'Diana Media Group' },
      { when: '2009–2018', role: 'Co-founder and CEO', org: 'trnd Southern Europe, and trnd France from 2010 to 2014', note: 'Gruner + Jahr, part of Bertelsmann, took 50% of trnd in 2014 and 75% in 2016.' },
      { when: '2018–2020', role: 'CEO Western and Southern Europe', org: 'TERRITORY Influence, Bertelsmann' },
      { when: '2020–2023', role: 'Co-founder, CXO and CSO', org: 'Dana, women’s mental health' },
      { when: 'Since 2017', role: 'Executive advisor to founders and CEOs', note: 'Independent executive advisory and coaching, the main focus of my professional work since 2023.' },
      { when: '2023–2026', role: 'Vistage Chair and executive coach', org: 'Vistage', note: 'Chaired an international CEO peer advisory group in Barcelona, facilitating strategic discussions, peer learning and individual executive coaching.' },
      { when: 'Since 2023', role: 'Founding Partner', org: `[Kuma Partners](${K})`, note: `Executive advisory, leadership offsites, strategy workshops, keynotes and leadership development. Lead Facilitator of [The Round](${R}), a peer advisory forum for founders and CEOs.` },
      { when: 'Since 2023', role: `[Neurodisruptors](${ND.en}) & [My Spiky Profile](${M})`, note: 'Entrepreneurial and research initiatives exploring cognitive diversity, neurodivergence, leadership and non-linear thinking. Development of digital tools and practical frameworks for individuals, leaders and organisations.' },
      { when: 'Since December 2026', role: 'European Innovation Council (EIC) business coach', note: 'Selected to join the EIC network of business coaches supporting European innovators and entrepreneurs.' },
    ],
    experience: {
      note: 'Executive experience', heading: 'Years in the room with leaders.',
      paras: [
        'I began advising founders and CEOs in 2017 and made executive advisory and coaching the main focus of my work in 2023.',
        `Through chairing an international Vistage CEO peer group in Barcelona, my current role as Lead Facilitator of [The Round](${R}) and my work as a Founding Partner of [Kuma Partners](${K}), I have worked with founders, CEOs, boards and leadership teams: one to one, in peer groups and at [executive offsites](${O}).`,
      ],
      alt: 'Leadership team discussing strategic priorities around a table with flipcharts.',
      caption: 'A leadership team working through strategic priorities during an executive offsite.',
      more: [
        'Working with an individual CEO is very different from facilitating a room of experienced executives. In both settings, the quality of a decision depends in part on the quality of the conversation that precedes it.',
        'Sometimes the most useful contribution is a difficult question. Sometimes it is helping a group recognise something that everyone senses but nobody has yet articulated.',
      ],
      training: 'Coaching training through Vistage and AQai (Adaptability), plus Exponential Organizations. I work with DISC, Insight and Leadership Circle as tools.',
    },
    academic: {
      note: 'Academic background', heading: 'Curiosity beyond the boardroom.',
      paras: [
        `I have been a guest speaker at IESE Business School since 2014. An entrepreneurship teaching case developed with [Prof. Thomas Klueter](${KLUETER}) examines the choices I faced before founding trnd and is discussed every year in MBA and Executive MBA classes. Prof. Iñigo Gallo’s IESE case on the Royco Minute Soup word-of-mouth campaign, a project I led at trnd, is distributed through [Harvard Business Publishing](${HBP}).`,
        `With Prof. Klueter and Prof. Nicolas Deuschel of IE Business School, my research now explores cognitive diversity, non-linear thinking and their implications for leadership and governance. [Neurodisruptors](${ND.en}) brings together this research and the book that draws on it, The Non-Linear Operating System.`,
      ],
    },
    foundations: {
      note: 'Personal perspective', heading: 'What you can hold me to.',
      intro: 'My background in science, organisational behaviour and governance informs how I approach executive work. I look beyond the immediate symptoms and consider the conditions that may be producing them.',
      items: [
        ['Co-creation', 'You know your company. I bring pattern recognition from many others. The answer is built together, and you own it.'],
        ['Courage', 'I will say what others in the room cannot or will not. That includes the part of the problem that sits with you.'],
        ['Principled tension', 'Some tensions should not be resolved quickly. I hold them open long enough for a better decision to emerge.'],
        ['Absolute integrity', 'Confidentiality is total. I do not take work where my interests and yours could pull apart, and I say so when something is outside my competence.'],
      ],
    },
    updated: 'Last updated', updatedLabel: '9 December 2026',
    invite: { heading: 'Bring the decision you have been circling.', body: 'A first conversation is confidential and exploratory. If I am not the right person for what you describe, I will say so.' },
    newTab: ' (opens in a new tab)',
  },

  es: {
    title: 'Dr. Sven Mulfinger | Trayectoria y experiencia directiva',
    description: 'De la genética molecular y un doctorado en la TUM a fundador, CEO y asesor de directivos: la trayectoria y la experiencia de Dr. Sven Mulfinger.',
    kicker: 'Trayectoria y perspectiva',
    h1: 'A ambos lados de la mesa.',
    lead: 'Dr. Sven Mulfinger es asesor de directivos y socio fundador de Kuma Partners, con base en Barcelona.',
    intro: 'Mi vida profesional me ha llevado de la genética molecular y la ingeniería al emprendimiento, la dirección de empresas y el asesoramiento a directivos. He fundado empresas y he dirigido negocios internacionales. Estas experiencias han definido mi forma de entender la responsabilidad de quien, al final, tiene que tomar la decisión.',
    portraitAlt: 'Dr. Sven Mulfinger, con los brazos cruzados, camisa oscura y gafas, sonriendo a la cámara',
    journey: { note: 'Trayectoria profesional', heading: 'De la genética a la alta dirección.', intro: 'Crecí en Bruselas, en un entorno europeo: mis padres trabajaban en las instituciones de la UE. Eso marcó mi perspectiva internacional y me dejó una lección temprana: la mayoría de los conflictos entre personas capaces nacen de supuestos de trabajo distintos, no de malas intenciones. Después, mi carrera pasó por la ciencia, la industria y el emprendimiento.' },
    career: [
      { when: '1996–1999', role: 'Doctorado en ingeniería (Dr.-Ing.)', org: 'Universidad Técnica de Múnich (TUM), Weihenstephan', note: 'Tras formarme en genética molecular: detección de infecciones fúngicas en malta y cereales mediante PCR.' },
      { when: '2000–2004', role: 'Ventas internacionales', org: 'Wacker Chemie', note: 'Management trainee y después International Sales Manager para Francia, España y el Benelux.' },
      { when: '2005–2009', role: 'Cofundador y CEO', org: 'Diana Media Group' },
      { when: '2009–2018', role: 'Cofundador y CEO', org: 'trnd Sur de Europa, y trnd Francia de 2010 a 2014', note: 'Gruner + Jahr, del grupo Bertelsmann, adquirió el 50 % de trnd en 2014 y el 75 % en 2016.' },
      { when: '2018–2020', role: 'CEO para Europa Occidental y del Sur', org: 'TERRITORY Influence, Bertelsmann' },
      { when: '2020–2023', role: 'Cofundador, CXO y CSO', org: 'Dana, salud mental de la mujer' },
      { when: 'Desde 2017', role: 'Asesor de fundadores y CEOs', note: 'Asesoramiento ejecutivo independiente y coaching, el eje principal de mi actividad profesional desde 2023.' },
      { when: '2023–2026', role: 'Chair de Vistage y coach ejecutivo', org: 'Vistage', note: 'Lideré un grupo internacional de asesoramiento entre CEOs en Barcelona, facilitando conversaciones estratégicas, aprendizaje entre iguales y sesiones individuales de coaching ejecutivo.' },
      { when: 'Desde 2023', role: 'Socio fundador', org: `[Kuma Partners](${K})`, note: `Asesoramiento ejecutivo, encuentros estratégicos de equipos directivos, talleres de estrategia, conferencias y desarrollo del liderazgo. Facilitador principal de [The Round](${R}), un foro de asesoramiento entre fundadores y CEOs.` },
      { when: 'Desde 2023', role: `[Neurodisruptors](${ND.es}) y [My Spiky Profile](${M})`, note: 'Iniciativas empresariales y de investigación centradas en la diversidad cognitiva, la neurodivergencia, el liderazgo y el pensamiento no lineal. Desarrollo de herramientas digitales y marcos prácticos para personas, líderes y organizaciones.' },
      { when: 'Desde diciembre de 2026', role: 'Coach empresarial del Consejo Europeo de Innovación (EIC)', note: 'Seleccionado para formar parte de la red de coaches empresariales del EIC, que apoya a innovadores y emprendedores europeos.' },
    ],
    experience: {
      note: 'Experiencia directiva', heading: 'Años de trabajo junto a quienes dirigen.',
      paras: [
        'Empecé a asesorar a fundadores y CEOs en 2017 y, en 2023, convertí el asesoramiento y el coaching de directivos en el centro de mi trabajo.',
        `Como Chair de un grupo internacional de CEOs de Vistage en Barcelona, hoy como facilitador principal de [The Round](${R}) y como socio fundador de [Kuma Partners](${K}), he trabajado con fundadores, CEOs, consejos y equipos directivos: de forma individual, en grupos de pares y en [encuentros estratégicos fuera de la oficina](${O}) (páginas en inglés).`,
      ],
      alt: 'Equipo directivo debatiendo prioridades estratégicas alrededor de una mesa con rotafolios.',
      caption: 'Un equipo directivo trabajando en sus prioridades estratégicas durante un encuentro de trabajo.',
      more: [
        'Trabajar con un CEO a solas es muy distinto de facilitar una sala llena de directivos con experiencia. En ambos casos, la calidad de una decisión depende en parte de la calidad de la conversación que la precede.',
        'A veces la aportación más útil es una pregunta incómoda. Otras, ayudar a un grupo a reconocer algo que todos intuyen pero que nadie ha formulado todavía.',
      ],
      training: 'Formación en coaching con Vistage y AQai (Adaptability), además de Exponential Organizations. Trabajo con DISC, Insight y Leadership Circle como herramientas.',
    },
    academic: {
      note: 'Trayectoria académica', heading: 'Curiosidad más allá del consejo de administración.',
      paras: [
        `Desde 2014 soy ponente invitado en IESE Business School. Un caso de emprendimiento elaborado con el [Prof. Thomas Klueter](${KLUETER}) analiza las decisiones que tomé antes de fundar trnd y se debate cada año en los programas MBA y Executive MBA. El caso del Prof. Iñigo Gallo sobre la campaña de boca a boca de Royco Minute Soup, un proyecto que dirigí en trnd, se distribuye a través de [Harvard Business Publishing](${HBP}).`,
        `Con el Prof. Klueter y el Prof. Nicolas Deuschel, de IE Business School, mi investigación explora hoy la diversidad cognitiva, el pensamiento no lineal y sus implicaciones para el liderazgo y la gobernanza. [Neurodisruptors](${ND.es}) reúne esta investigación y el libro basado en ella, The Non-Linear Operating System.`,
      ],
    },
    foundations: {
      note: 'Perspectiva personal', heading: 'Lo que puedes esperar de mí.',
      intro: 'Mi formación en ciencia, comportamiento organizativo y gobernanza determina cómo abordo el trabajo con directivos. Miro más allá de los síntomas inmediatos y tengo en cuenta las condiciones que pueden estar provocándolos.',
      items: [
        ['Co-creación', 'Tú conoces tu empresa. Yo aporto los patrones que he visto en muchas otras. La respuesta se construye en común y es tuya.'],
        ['Valentía', 'Diré lo que otros en la sala no pueden o no quieren decir. Eso incluye la parte del problema que depende de ti.'],
        ['Tensión con criterio', 'Algunas tensiones no deben resolverse deprisa. Las mantengo abiertas el tiempo suficiente para que surja una decisión mejor.'],
        ['Integridad absoluta', 'La confidencialidad es total. No acepto encargos en los que tus intereses y los míos puedan separarse, y te lo digo cuando algo queda fuera de mi competencia.'],
      ],
    },
    updated: 'Última actualización', updatedLabel: '9 de diciembre de 2026',
    invite: { heading: 'Trae la decisión a la que llevas tiempo dando vueltas.', body: 'Una primera conversación es confidencial y exploratoria. Si no soy la persona adecuada para lo que describes, te lo diré.' },
    newTab: ' (se abre en una pestaña nueva)',
  },

  de: {
    title: 'Dr. Sven Mulfinger | Werdegang und Führungserfahrung',
    description: 'Von der Molekulargenetik und der Promotion an der TUM zum Gründer, CEO und Berater von Führungskräften: Werdegang und Erfahrung von Dr. Sven Mulfinger.',
    kicker: 'Werdegang und Perspektive',
    h1: 'Ich kenne beide Seiten des Tisches.',
    lead: 'Dr. Sven Mulfinger berät Führungskräfte und ist Gründungspartner von Kuma Partners mit Sitz in Barcelona.',
    intro: 'Mein beruflicher Weg führte mich von der Molekulargenetik und den Ingenieurwissenschaften zum Unternehmertum, in die Unternehmensführung und in die Beratung von Führungskräften. Ich habe Unternehmen gegründet und internationale Geschäfte geleitet. Diese Erfahrungen haben mein Verständnis dafür geprägt, welche Verantwortung trägt, wer am Ende die Entscheidung treffen muss.',
    portraitAlt: 'Dr. Sven Mulfinger mit verschränkten Armen, in dunklem Hemd und mit Brille, lächelt in die Kamera',
    journey: { note: 'Beruflicher Werdegang', heading: 'Von der Genetik in die Unternehmensführung.', intro: 'Ich bin in Brüssel in einem europäischen Umfeld aufgewachsen, denn meine Eltern arbeiteten beide für die EU-Institutionen. Das hat meinen internationalen Blick geprägt und mir früh eine Lehre mitgegeben: Die meisten Konflikte zwischen fähigen Menschen entstehen aus unterschiedlichen Annahmen über die Arbeit, nicht aus bösem Willen. Danach führte mich mein Weg durch Wissenschaft, Industrie und Unternehmertum.' },
    career: [
      { when: '1996–1999', role: 'Promotion zum Dr.-Ing.', org: 'Technische Universität München, Weihenstephan', note: 'Nach einer Ausbildung in Molekulargenetik: PCR-gestützter Nachweis von Pilzinfektionen in Malz und Getreide.' },
      { when: '2000–2004', role: 'Internationaler Vertrieb', org: 'Wacker Chemie', note: 'Management-Trainee, danach International Sales Manager für Frankreich, Spanien und Benelux.' },
      { when: '2005–2009', role: 'Mitgründer und CEO', org: 'Diana Media Group' },
      { when: '2009–2018', role: 'Mitgründer und CEO', org: 'trnd Südeuropa sowie trnd Frankreich von 2010 bis 2014', note: 'Gruner + Jahr, Teil von Bertelsmann, übernahm 2014 50 % und 2016 75 % von trnd.' },
      { when: '2018–2020', role: 'CEO West- und Südeuropa', org: 'TERRITORY Influence, Bertelsmann' },
      { when: '2020–2023', role: 'Mitgründer, CXO und CSO', org: 'Dana, mentale Gesundheit von Frauen' },
      { when: 'Seit 2017', role: 'Berater von Gründern und CEOs', note: 'Unabhängige Beratung und Coaching von Führungskräften, seit 2023 der Schwerpunkt meiner beruflichen Tätigkeit.' },
      { when: '2023–2026', role: 'Vistage Chair und Executive Coach', org: 'Vistage', note: 'Leitung einer internationalen CEO-Gruppe in Barcelona mit strategischem Erfahrungsaustausch, kollegialer Beratung und individuellem Executive Coaching.' },
      { when: 'Seit 2023', role: 'Gründungspartner', org: `[Kuma Partners](${K})`, note: `Executive Advisory, Führungskräfte-Offsites, Strategieworkshops, Vorträge und Führungskräfteentwicklung. Leitender Moderator von [The Round](${R}), einem Austauschforum für Gründer und CEOs.` },
      { when: 'Seit 2023', role: `[Neurodisruptors](${ND.de}) und [My Spiky Profile](${M})`, note: 'Unternehmerische Initiativen und Forschungsarbeit zu kognitiver Vielfalt, Neurodivergenz, Führung und nichtlinearem Denken. Entwicklung digitaler Werkzeuge und praxisorientierter Konzepte für Einzelpersonen, Führungskräfte und Organisationen.' },
      { when: 'Seit Dezember 2026', role: 'Business Coach des Europäischen Innovationsrats (EIC)', note: 'Aufnahme in das Netzwerk der Business Coaches des EIC zur Unterstützung europäischer Innovatoren und Unternehmer.' },
    ],
    experience: {
      note: 'Erfahrung mit Führungskräften', heading: 'Viele Jahre an der Seite von Führungskräften.',
      paras: [
        'Seit 2017 berate ich Gründer und CEOs. 2023 habe ich die Beratung und das Coaching von Führungskräften zum Schwerpunkt meiner Arbeit gemacht.',
        `Als Chair einer internationalen Vistage-CEO-Gruppe in Barcelona, heute als Lead Facilitator von [The Round](${R}) und als Gründungspartner von [Kuma Partners](${K}) habe ich mit Gründern, CEOs, Aufsichtsgremien und Führungsteams gearbeitet: im Einzelgespräch, in Peer-Gruppen und bei [Executive Offsites](${O}) (Seiten auf Englisch).`,
      ],
      alt: 'Führungsteam bei der Diskussion strategischer Prioritäten an einem Tisch mit Flipcharts.',
      caption: 'Ein Führungsteam erarbeitet strategische Prioritäten im Rahmen eines Offsites.',
      more: [
        'Die Arbeit mit einem einzelnen CEO unterscheidet sich stark von der Moderation eines Raums voller erfahrener Führungskräfte. In beiden Fällen hängt die Qualität einer Entscheidung zum Teil von der Qualität des Gesprächs ab, das ihr vorausgeht.',
        'Manchmal ist der nützlichste Beitrag eine unbequeme Frage. Manchmal geht es darum, einer Gruppe zu helfen, etwas zu erkennen, das alle spüren, aber noch niemand ausgesprochen hat.',
      ],
      training: 'Coaching-Ausbildung bei Vistage und AQai (Adaptability), dazu Exponential Organizations. Als Werkzeuge nutze ich DISC, Insight und Leadership Circle.',
    },
    academic: {
      note: 'Akademischer Hintergrund', heading: 'Neugier über den Vorstandsraum hinaus.',
      paras: [
        `Seit 2014 bin ich Gastreferent an der IESE Business School. Eine mit [Prof. Thomas Klueter](${KLUETER}) entwickelte Fallstudie zum Unternehmertum behandelt die Entscheidungen, vor denen ich vor der Gründung von trnd stand, und wird jedes Jahr in MBA- und Executive-MBA-Kursen diskutiert. Die IESE-Fallstudie von Prof. Iñigo Gallo über die Mundpropaganda-Kampagne für Royco Minute Soup, ein Projekt, das ich bei trnd geleitet habe, wird über [Harvard Business Publishing](${HBP}) vertrieben.`,
        `Gemeinsam mit Prof. Klueter und Prof. Nicolas Deuschel von der IE Business School untersuche ich heute kognitive Vielfalt, nichtlineares Denken und ihre Bedeutung für Führung und Governance. [Neurodisruptors](${ND.de}) bündelt diese Forschung und das darauf aufbauende Buch The Non-Linear Operating System.`,
      ],
    },
    foundations: {
      note: 'Persönliche Haltung', heading: 'Worauf Sie sich verlassen können.',
      intro: 'Mein Hintergrund in Naturwissenschaft, Organisationsverhalten und Governance prägt meine Arbeit mit Führungskräften. Ich schaue über die unmittelbaren Symptome hinaus und betrachte die Bedingungen, die sie hervorbringen könnten.',
      items: [
        ['Gemeinsame Gestaltung', 'Sie kennen Ihr Unternehmen. Ich bringe Muster aus vielen anderen mit. Die Antwort entsteht gemeinsam, und sie gehört Ihnen.'],
        ['Mut', 'Ich spreche aus, was andere im Raum nicht sagen können oder wollen. Dazu gehört auch der Teil des Problems, der bei Ihnen liegt.'],
        ['Ausgehaltene Spannung', 'Manche Spannungen sollte man nicht schnell auflösen. Ich halte sie lange genug offen, damit eine bessere Entscheidung entstehen kann.'],
        ['Absolute Integrität', 'Vertraulichkeit gilt ohne Ausnahme. Ich übernehme keine Aufträge, bei denen meine und Ihre Interessen auseinanderlaufen könnten, und ich sage es offen, wenn etwas außerhalb meiner Kompetenz liegt.'],
      ],
    },
    updated: 'Zuletzt aktualisiert', updatedLabel: '9. Dezember 2026',
    invite: { heading: 'Bringen Sie die Entscheidung mit, die Sie schon länger beschäftigt.', body: 'Ein erstes Gespräch ist vertraulich und unverbindlich. Wenn ich nicht der Richtige für Ihr Anliegen bin, sage ich es Ihnen.' },
    newTab: ' (öffnet in einem neuen Tab)',
  },

  fr: {
    title: 'Dr. Sven Mulfinger | Parcours et expérience de direction',
    description: 'De la génétique moléculaire et d’un doctorat à la TUM à fondateur, CEO et conseiller de dirigeants : le parcours et l’expérience de Dr. Sven Mulfinger.',
    kicker: 'Parcours et perspective',
    h1: 'Des deux côtés de la table.',
    lead: 'Dr. Sven Mulfinger conseille des dirigeants et est associé fondateur de Kuma Partners, basé à Barcelone.',
    intro: 'Mon parcours m’a mené de la génétique moléculaire et de l’ingénierie à l’entrepreneuriat, à la direction d’entreprises et au conseil auprès de dirigeants. J’ai fondé des entreprises et dirigé des activités internationales. Ces expériences ont façonné ma compréhension de la responsabilité qui pèse sur celui ou celle qui doit, au bout du compte, prendre la décision.',
    portraitAlt: 'Dr. Sven Mulfinger, bras croisés, chemise sombre et lunettes, souriant à l’objectif',
    journey: { note: 'Parcours professionnel', heading: 'De la génétique à la direction générale.', intro: 'J’ai grandi à Bruxelles dans un environnement européen : mes deux parents travaillaient pour les institutions de l’UE. Cela a forgé mon regard international et m’a appris très tôt que la plupart des conflits entre personnes compétentes naissent d’hypothèses de travail différentes, et non de mauvaises intentions. Mon parcours m’a ensuite conduit de la science à l’industrie, puis à l’entrepreneuriat.' },
    career: [
      { when: '1996–1999', role: 'Doctorat en ingénierie (Dr.-Ing.)', org: 'Université technique de Munich (TUM), Weihenstephan', note: 'Après une formation en génétique moléculaire : détection par PCR d’infections fongiques dans le malt et les céréales.' },
      { when: '2000–2004', role: 'Ventes internationales', org: 'Wacker Chemie', note: 'Management trainee, puis International Sales Manager pour la France, l’Espagne et le Benelux.' },
      { when: '2005–2009', role: 'Cofondateur et CEO', org: 'Diana Media Group' },
      { when: '2009–2018', role: 'Cofondateur et CEO', org: 'trnd Europe du Sud, et trnd France de 2010 à 2014', note: 'Gruner + Jahr, filiale de Bertelsmann, a pris 50 % de trnd en 2014, puis 75 % en 2016.' },
      { when: '2018–2020', role: 'CEO Europe de l’Ouest et du Sud', org: 'TERRITORY Influence, Bertelsmann' },
      { when: '2020–2023', role: 'Cofondateur, CXO et CSO', org: 'Dana, santé mentale des femmes' },
      { when: 'Depuis 2017', role: 'Conseil auprès de fondateurs et de dirigeants', note: 'Conseil indépendant et coaching de dirigeants, au cœur de mon activité professionnelle depuis 2023.' },
      { when: '2023–2026', role: 'Chair Vistage et coach de dirigeants', org: 'Vistage', note: 'Animation d’un groupe international de dirigeants à Barcelone, favorisant les échanges stratégiques, l’apprentissage entre pairs et le coaching individuel.' },
      { when: 'Depuis 2023', role: 'Associé fondateur', org: `[Kuma Partners](${K})`, note: `Conseil aux dirigeants, séminaires d’équipes de direction, ateliers stratégiques, conférences et développement du leadership. Facilitateur principal de [The Round](${R}), un cercle d’échange entre fondateurs et dirigeants.` },
      { when: 'Depuis 2023', role: `[Neurodisruptors](${ND.fr}) et [My Spiky Profile](${M})`, note: 'Initiatives entrepreneuriales et travaux de recherche consacrés à la diversité cognitive, à la neurodivergence, au leadership et à la pensée non linéaire. Développement d’outils numériques et de cadres pratiques pour les individus, les dirigeants et les organisations.' },
      { when: 'Depuis décembre 2026', role: 'Coach d’entreprise auprès du Conseil européen de l’innovation (EIC)', note: 'Sélectionné pour rejoindre le réseau de coachs d’entreprise de l’EIC, qui accompagne les innovateurs et entrepreneurs européens.' },
    ],
    experience: {
      note: 'Expérience auprès des dirigeants', heading: 'Des années aux côtés des dirigeants.',
      paras: [
        'J’ai commencé à conseiller des fondateurs et des dirigeants en 2017 et, depuis 2023, le conseil et le coaching de dirigeants sont au cœur de mon activité.',
        `En présidant un groupe international de dirigeants Vistage à Barcelone, aujourd’hui comme facilitateur principal de [The Round](${R}) et comme associé fondateur de [Kuma Partners](${K}), j’ai travaillé avec des fondateurs, des dirigeants, des conseils d’administration et des équipes de direction : en tête-à-tête, en groupes de pairs et lors de [séminaires de direction](${O}) (pages en anglais).`,
      ],
      alt: 'Équipe de direction échangeant sur ses priorités stratégiques autour d’une table avec des paperboards.',
      caption: 'Une équipe de direction travaille sur ses priorités stratégiques lors d’un séminaire.',
      more: [
        'Accompagner un dirigeant seul n’a rien à voir avec l’animation d’une salle de dirigeants expérimentés. Dans les deux cas, la qualité d’une décision dépend en partie de la qualité de la conversation qui la précède.',
        'Parfois, la contribution la plus utile est une question difficile. Parfois, il s’agit d’aider un groupe à reconnaître ce que chacun pressent sans que personne ne l’ait encore formulé.',
      ],
      training: 'Formation au coaching avec Vistage et AQai (Adaptability), complétée par Exponential Organizations. J’utilise DISC, Insight et Leadership Circle comme outils.',
    },
    academic: {
      note: 'Parcours académique', heading: 'Une curiosité qui dépasse la salle du conseil.',
      paras: [
        `Je suis intervenant invité à l’IESE Business School depuis 2014. Une étude de cas en entrepreneuriat élaborée avec le [Prof. Thomas Klueter](${KLUETER}) examine les choix auxquels j’ai été confronté avant de fonder trnd ; elle est discutée chaque année dans les programmes MBA et Executive MBA. Le cas IESE du Prof. Iñigo Gallo sur la campagne de bouche-à-oreille de Royco Minute Soup, un projet que j’ai dirigé chez trnd, est diffusé par [Harvard Business Publishing](${HBP}).`,
        `Avec le Prof. Klueter et le Prof. Nicolas Deuschel de l’IE Business School, mes recherches portent aujourd’hui sur la diversité cognitive, la pensée non linéaire et leurs implications pour le leadership et la gouvernance. [Neurodisruptors](${ND.fr}) réunit ces travaux et le livre qui s’en inspire, The Non-Linear Operating System.`,
      ],
    },
    foundations: {
      note: 'Perspective personnelle', heading: 'Ce sur quoi vous pouvez compter.',
      intro: 'Ma formation scientifique et mon expérience du comportement organisationnel et de la gouvernance guident ma manière de travailler avec les dirigeants. Je regarde au-delà des symptômes immédiats pour considérer les conditions qui peuvent les produire.',
      items: [
        ['Co-construction', 'Vous connaissez votre entreprise. J’apporte des repères tirés de nombreuses autres. La réponse se construit ensemble, et elle vous appartient.'],
        ['Courage', 'Je dirai ce que d’autres dans la salle ne peuvent pas ou ne veulent pas dire, y compris la part du problème qui vous concerne.'],
        ['Tension assumée', 'Certaines tensions ne doivent pas être résolues trop vite. Je les maintiens ouvertes assez longtemps pour qu’une meilleure décision puisse émerger.'],
        ['Intégrité absolue', 'La confidentialité est totale. Je n’accepte pas de mission où mes intérêts et les vôtres pourraient diverger, et je vous le dis quand un sujet dépasse mes compétences.'],
      ],
    },
    updated: 'Dernière mise à jour', updatedLabel: '9 décembre 2026',
    invite: { heading: 'Venez avec la décision qui vous occupe depuis un moment.', body: 'Un premier échange est confidentiel et exploratoire. Si je ne suis pas la bonne personne pour ce que vous décrivez, je vous le dirai.' },
    newTab: ' (s’ouvre dans un nouvel onglet)',
  },
};
