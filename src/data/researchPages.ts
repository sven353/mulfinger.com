// Research page in every language (WP9, 9 Dec 2026): /research/, /es/investigacion/, /de/forschung/, /fr/recherche/.
// Words from WP9-research-mulfinger-implementation.pdf, after the evidence gate (see README, WP9):
// - Section 01 follows the verified wording of the doctorate (Dr.-Ing., TUM, after training in molecular genetics).
// - Section 02 names the two research collaborators as on the homepage and About page.
// - The "more than 50 entrepreneurs and CEOs" fieldwork figure is not used on this page.
// - The only verified publication is the book; it is listed once more under 07 as a citation.
import { site } from './site';
import { ND } from './advisoryPages';
import type { Lang } from './i18n';

export const researchPaths: Record<Lang, string> = { en: '/research/', es: '/es/investigacion/', de: '/de/forschung/', fr: '/fr/recherche/' };

export type Section = { label: string; heading: string; body: string[] };
export type ResearchText = {
  title: string; description: string; ogAlt: string;
  kicker: string; h1: string; lead: string;
  s1: Section; s2: Section & { collab: string }; s3: Section; s4: Section; s5: Section; s6: Section; s7: Section;
  bookLine: string; bookAlt: string; kindle: string; paperback: string; onAmazon: string;
  ndLink: string; ndHref: string; mspLink: string;
  pubLabel: string; pubNote: string;
  cta: string; contactHref: string;
  newTab: string; enOnly?: string;
  homeLink: string;
};

export const research: Record<Lang, ResearchText> = {
  en: {
    title: 'Research & cognitive diversity | Dr. Sven Mulfinger',
    description: 'Explore Sven Mulfinger’s work on cognitive diversity, executive decision-making, non-linear leadership and organisational AI readiness.',
    ogAlt: 'Dr. Sven Mulfinger, research on cognitive diversity and leadership',
    kicker: 'Research and perspective',
    h1: 'How we think shapes how we lead.',
    lead: 'I explore how differences in the way people think influence entrepreneurship, executive decision-making and organisational performance. My approach brings together scientific training, experience building companies and work with founders and CEOs.',
    s1: { label: 'Scientific foundations', heading: 'Looking beneath the obvious.', body: ['My training in molecular genetics and my doctorate in engineering at the Technical University of Munich taught me to question assumptions and distinguish evidence from interpretation. Today I bring that same curiosity to the way leaders think, decide and work.'] },
    s2: { label: 'Research collaborations', heading: 'Connecting practice and research.', body: ['My current interests include cognitive diversity and leadership, informed by conversations and exchanges with academics and entrepreneurs. I am particularly interested in how different cognitive profiles interact with the demands of executive roles.'], collab: 'Research collaboration with Prof. Dr. Thomas Klueter (IESE Business School) and Prof. Dr. Nicolas Deuschel (IE Business School).' },
    s3: { label: 'Cognitive diversity', heading: 'Different minds. Different operating conditions.', body: ['A leader may excel at complex strategic problems while finding routine tasks unexpectedly demanding. Rather than treating every difference as a deficit, I explore how strengths, difficulties and working environments interact. These questions matter for entrepreneurship, team design and decision-making.'] },
    s4: { label: 'Intellectual frameworks', heading: 'The Non-Linear Operating System', body: ['The Non-Linear Operating System is a framework for reflecting on how people think, work and lead. It considers the relationship between cognitive strengths, friction and the conditions in which people operate. It is not a clinical or diagnostic model.'] },
    s5: { label: 'From research to application', heading: 'Making ideas useful.', body: ['Neurodisruptors explores cognitive diversity and non-linear leadership. My Spiky Profile offers a structured way to reflect on perceived cognitive strengths and difficulties. It is a self-reflection tool, not a diagnostic or clinically validated assessment.'] },
    s6: { label: 'AI readiness', heading: 'Technology changes the work. People shape the outcome.', body: ['My interest in AI readiness is practical: how leaders identify useful applications, adapt workflows, develop capabilities and make responsible decisions about adoption. The challenge is not simply access to technology, but the organisational conditions that allow people to use it effectively.'] },
    s7: { label: 'Publications and conversations', heading: 'Continue the conversation.', body: ['I welcome exchanges with researchers, founders and leadership practitioners interested in cognitive diversity, decision-making and the future of work.'] },
    bookLine: 'Dr. Sven Mulfinger and the Neurodisruptors Research Team. Independently published, 25 May 2026.',
    bookAlt: 'Kindle cover of The Non-Linear Operating System by Dr. Sven Mulfinger',
    kindle: 'Kindle edition', paperback: 'Paperback', onAmazon: ' on Amazon',
    ndLink: 'Explore Neurodisruptors', ndHref: ND.en, mspLink: 'Discover My Spiky Profile',
    pubLabel: 'Publication', pubNote: 'Independently published. In English.',
    cta: 'Get in touch', contactHref: '/contact/',
    newTab: ' (opens in a new tab)',
    homeLink: 'Explore my research',
  },
  es: {
    title: 'Investigación y diversidad cognitiva | Dr. Sven Mulfinger',
    description: 'Conoce el trabajo de Sven Mulfinger sobre diversidad cognitiva, decisiones directivas, liderazgo no lineal y preparación organizativa para la IA.',
    ogAlt: 'Dr. Sven Mulfinger, investigación sobre diversidad cognitiva y liderazgo',
    kicker: 'Investigación y perspectiva',
    h1: 'Nuestra forma de pensar determina cómo lideramos.',
    lead: 'Exploro cómo las diferencias en nuestra forma de pensar influyen en el emprendimiento, la toma de decisiones directivas y el rendimiento de las organizaciones. Mi enfoque combina formación científica, experiencia creando empresas y trabajo con fundadores y directivos.',
    s1: { label: 'Fundamentos científicos', heading: 'Mirar más allá de lo evidente.', body: ['Mi formación en genética molecular y mi doctorado en ingeniería en la Universidad Técnica de Múnich me enseñaron a cuestionar las premisas y distinguir la evidencia de la interpretación. Hoy aplico esa misma curiosidad a cómo piensan, deciden y trabajan los líderes.'] },
    s2: { label: 'Colaboración investigadora', heading: 'Conectar la práctica con la investigación.', body: ['Mis intereses actuales incluyen la diversidad cognitiva y el liderazgo, a partir del intercambio con académicos y emprendedores. Me interesa especialmente cómo interactúan los distintos perfiles cognitivos con las exigencias de los puestos directivos.'], collab: 'Colaboración en investigación con el Prof. Dr. Thomas Klueter (IESE Business School) y el Prof. Dr. Nicolas Deuschel (IE Business School).' },
    s3: { label: 'Diversidad cognitiva', heading: 'Mentes distintas, condiciones de trabajo distintas.', body: ['Una persona puede destacar ante problemas estratégicos complejos y encontrar sorprendentemente difíciles las tareas rutinarias. En lugar de considerar cada diferencia una carencia, exploro la interacción entre fortalezas, dificultades y entornos de trabajo. Son cuestiones relevantes para el emprendimiento, la configuración de equipos y la toma de decisiones.'] },
    s4: { label: 'Marcos conceptuales', heading: 'The Non-Linear Operating System', body: ['The Non-Linear Operating System es un marco para reflexionar sobre cómo pensamos, trabajamos y lideramos. Examina la relación entre fortalezas cognitivas, dificultades y condiciones de trabajo. No es un modelo clínico ni diagnóstico.'] },
    s5: { label: 'De la investigación a la práctica', heading: 'Convertir las ideas en herramientas útiles.', body: ['Neurodisruptors explora la diversidad cognitiva y el liderazgo no lineal. My Spiky Profile ofrece una forma estructurada de reflexionar sobre las fortalezas y dificultades cognitivas percibidas. Es una herramienta de autorreflexión, no una evaluación diagnóstica ni validada clínicamente.'] },
    s6: { label: 'Preparación para la IA', heading: 'La tecnología cambia el trabajo. Las personas marcan la diferencia.', body: ['Mi interés por la preparación para la IA es práctico: cómo identificar aplicaciones útiles, adaptar procesos de trabajo, desarrollar capacidades y tomar decisiones responsables sobre su adopción. El reto no consiste solo en acceder a la tecnología, sino en crear las condiciones organizativas para aprovecharla.'] },
    s7: { label: 'Publicaciones y diálogo', heading: 'Sigamos conversando.', body: ['Me interesa intercambiar ideas con investigadores, emprendedores y profesionales del liderazgo que trabajan en diversidad cognitiva, toma de decisiones y futuro del trabajo.'] },
    bookLine: 'Dr. Sven Mulfinger y el Neurodisruptors Research Team. Publicación independiente, 25 de mayo de 2026. En inglés.',
    bookAlt: 'Portada de la edición Kindle de The Non-Linear Operating System, de Dr. Sven Mulfinger',
    kindle: 'Edición Kindle', paperback: 'Tapa blanda', onAmazon: ' en Amazon',
    ndLink: 'Explora Neurodisruptors', ndHref: ND.es, mspLink: 'Descubre My Spiky Profile',
    pubLabel: 'Publicación', pubNote: 'Publicación independiente. En inglés.',
    cta: 'Ponte en contacto conmigo', contactHref: '/es/#contact',
    newTab: ' (se abre en una pestaña nueva)', enOnly: '(en inglés)',
    homeLink: 'Explora mi investigación',
  },
  de: {
    title: 'Forschung und kognitive Vielfalt | Dr. Sven Mulfinger',
    description: 'Sven Mulfingers Arbeit zu kognitiver Vielfalt, Führungsentscheidungen, nichtlinearer Führung und KI-Bereitschaft in Organisationen.',
    ogAlt: 'Dr. Sven Mulfinger, Forschung zu kognitiver Vielfalt und Führung',
    kicker: 'Forschung und Perspektive',
    h1: 'Wie wir denken, prägt unser Handeln als Führungskraft.',
    lead: 'Ich beschäftige mich mit der Frage, wie unterschiedliche Denkweisen Unternehmertum, Führungsentscheidungen und die Leistungsfähigkeit von Organisationen beeinflussen. Dabei verbinde ich meine wissenschaftliche Ausbildung mit meiner Erfahrung als Unternehmer und Berater von Gründern und Geschäftsführern.',
    s1: { label: 'Wissenschaftliche Grundlagen', heading: 'Hinter das Offensichtliche blicken.', body: ['Meine Ausbildung in Molekulargenetik und meine Promotion zum Dr.-Ing. an der Technischen Universität München haben mich gelehrt, Annahmen zu hinterfragen und Erkenntnisse von Interpretationen zu unterscheiden. Mit derselben Neugier beschäftige ich mich heute damit, wie Führungskräfte denken, entscheiden und arbeiten.'] },
    s2: { label: 'Wissenschaftlicher Austausch', heading: 'Praxis und Forschung verbinden.', body: ['Mein Interesse gilt der kognitiven Vielfalt und Führung, auch im Austausch mit Wissenschaftlern und Unternehmern. Besonders interessiert mich, wie unterschiedliche kognitive Profile mit den Anforderungen von Führungspositionen zusammenspielen.'], collab: 'Forschungskooperation mit Prof. Dr. Thomas Klueter (IESE Business School) und Prof. Dr. Nicolas Deuschel (IE Business School).' },
    s3: { label: 'Kognitive Vielfalt', heading: 'Unterschiedliche Denkweisen brauchen unterschiedliche Bedingungen.', body: ['Eine Führungskraft kann komplexe strategische Probleme hervorragend lösen und zugleich unerwartete Schwierigkeiten mit Routineaufgaben haben. Statt jede Abweichung als Defizit zu betrachten, untersuche ich das Zusammenspiel von Stärken, Schwierigkeiten und Arbeitsumfeld. Das ist für Unternehmertum, Teamgestaltung und Entscheidungen relevant.'] },
    s4: { label: 'Denkmodelle', heading: 'The Non-Linear Operating System', body: ['The Non-Linear Operating System ist ein Rahmen zur Reflexion darüber, wie Menschen denken, arbeiten und führen. Im Mittelpunkt stehen kognitive Stärken, Reibungsverluste und die jeweiligen Arbeitsbedingungen. Es handelt sich nicht um ein klinisches oder diagnostisches Modell.'] },
    s5: { label: 'Von der Forschung zur Anwendung', heading: 'Ideen praktisch nutzbar machen.', body: ['Neurodisruptors beschäftigt sich mit kognitiver Vielfalt und nichtlinearer Führung. My Spiky Profile bietet eine strukturierte Möglichkeit, selbst wahrgenommene kognitive Stärken und Schwierigkeiten zu reflektieren. Das Angebot dient der Selbstreflexion und ist kein diagnostisches oder klinisch validiertes Verfahren.'] },
    s6: { label: 'KI-Bereitschaft', heading: 'Technologie verändert die Arbeit. Menschen gestalten das Ergebnis.', body: ['Mich interessiert, wie Führungskräfte sinnvolle Einsatzmöglichkeiten für KI erkennen, Arbeitsabläufe anpassen, Kompetenzen entwickeln und verantwortungsvoll über ihren Einsatz entscheiden. Entscheidend ist nicht allein der Zugang zur Technologie, sondern auch ein Arbeitsumfeld, in dem sie wirksam genutzt werden kann.'] },
    s7: { label: 'Publikationen und Austausch', heading: 'Den Dialog fortsetzen.', body: ['Ich freue mich über den Austausch mit Forschenden, Unternehmern und Führungsexperten, die sich mit kognitiver Vielfalt, Entscheidungsfindung und der Zukunft der Arbeit beschäftigen.'] },
    bookLine: 'Dr. Sven Mulfinger und das Neurodisruptors Research Team. Selbstverlag, 25. Mai 2026. Auf Englisch.',
    bookAlt: 'Kindle-Cover von The Non-Linear Operating System von Dr. Sven Mulfinger',
    kindle: 'Kindle-Ausgabe', paperback: 'Taschenbuch', onAmazon: ' bei Amazon',
    ndLink: 'Neurodisruptors entdecken', ndHref: ND.de, mspLink: 'My Spiky Profile entdecken',
    pubLabel: 'Publikation', pubNote: 'Selbstverlag. Auf Englisch.',
    cta: 'Kontakt aufnehmen', contactHref: '/de/#contact',
    newTab: ' (öffnet in einem neuen Tab)', enOnly: '(auf Englisch)',
    homeLink: 'Mehr über meine Forschung',
  },
  fr: {
    title: 'Recherche et diversité cognitive | Dr. Sven Mulfinger',
    description: 'Découvrez les travaux de Sven Mulfinger sur la diversité cognitive, les décisions des dirigeants, le leadership non linéaire et la préparation à l’IA.',
    ogAlt: 'Dr. Sven Mulfinger, recherche sur la diversité cognitive et le leadership',
    kicker: 'Recherche et perspectives',
    h1: 'Notre façon de penser façonne notre manière de diriger.',
    lead: 'J’explore la manière dont nos différences cognitives influencent l’entrepreneuriat, les décisions des dirigeants et la performance des organisations. Mon approche associe formation scientifique, expérience de la création d’entreprises et accompagnement de fondateurs et de dirigeants.',
    s1: { label: 'Fondements scientifiques', heading: 'Aller au-delà des évidences.', body: ['Ma formation en génétique moléculaire et mon doctorat en ingénierie à l’Université technique de Munich m’ont appris à remettre en question les hypothèses et à distinguer les faits de leur interprétation. Cette même curiosité guide aujourd’hui ma réflexion sur la manière dont les dirigeants pensent, décident et travaillent.'] },
    s2: { label: 'Échanges scientifiques', heading: 'Relier la pratique à la recherche.', body: ['Je m’intéresse à la diversité cognitive et au leadership, notamment à travers mes échanges avec des chercheurs et des entrepreneurs. Je cherche à mieux comprendre comment les différents profils cognitifs interagissent avec les exigences des fonctions de direction.'], collab: 'Collaboration de recherche avec le Prof. Dr. Thomas Klueter (IESE Business School) et le Prof. Dr. Nicolas Deuschel (IE Business School).' },
    s3: { label: 'Diversité cognitive', heading: 'Des façons de penser différentes, des conditions de travail différentes.', body: ['Un dirigeant peut exceller face à des problèmes stratégiques complexes tout en éprouvant des difficultés inattendues dans des tâches routinières. Plutôt que de considérer chaque différence comme un déficit, j’explore les interactions entre les points forts, les difficultés et l’environnement de travail. Ces questions concernent l’entrepreneuriat, la composition des équipes et la prise de décision.'] },
    s4: { label: 'Cadres de réflexion', heading: 'The Non-Linear Operating System', body: ['The Non-Linear Operating System propose un cadre de réflexion sur nos façons de penser, de travailler et de diriger. Il examine les liens entre les points forts cognitifs, les difficultés rencontrées et les conditions de travail. Il ne constitue pas un modèle clinique ou diagnostique.'] },
    s5: { label: 'De la recherche à la pratique', heading: 'Donner une application concrète aux idées.', body: ['Neurodisruptors explore la diversité cognitive et le leadership non linéaire. My Spiky Profile permet de réfléchir de manière structurée aux points forts et aux difficultés cognitives que chacun perçoit chez soi. C’est un outil de réflexion personnelle, et non une évaluation diagnostique ou validée cliniquement.'] },
    s6: { label: 'Préparation à l’IA', heading: 'La technologie transforme le travail. Les personnes en déterminent les résultats.', body: ['Mon intérêt pour la préparation à l’IA est concret : identifier les usages pertinents, adapter les méthodes de travail, développer les compétences et prendre des décisions responsables quant à son adoption. Au-delà de l’accès à la technologie, il s’agit de créer les conditions organisationnelles qui permettent de l’utiliser efficacement.'] },
    s7: { label: 'Publications et échanges', heading: 'Poursuivons le dialogue.', body: ['Je souhaite échanger avec des chercheurs, des entrepreneurs et des professionnels du leadership qui s’intéressent à la diversité cognitive, à la prise de décision et à l’avenir du travail.'] },
    bookLine: 'Dr. Sven Mulfinger et la Neurodisruptors Research Team. Auto-édition, 25 mai 2026. En anglais.',
    bookAlt: 'Couverture de l’édition Kindle de The Non-Linear Operating System, de Dr. Sven Mulfinger',
    kindle: 'Édition Kindle', paperback: 'Broché', onAmazon: ' sur Amazon',
    ndLink: 'Découvrir Neurodisruptors', ndHref: ND.fr, mspLink: 'Découvrir My Spiky Profile',
    pubLabel: 'Publication', pubNote: 'Auto-édition. En anglais.',
    cta: 'Prendre contact', contactHref: '/fr/#contact',
    newTab: ' (s’ouvre dans un nouvel onglet)', enOnly: '(en anglais)',
    homeLink: 'Découvrir mes travaux',
  },
};

export const mspHref = site.links.myspikyprofile;
