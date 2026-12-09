// Research page in every language (WP9, 9 Dec 2026): /research/, /es/investigacion/, /de/forschung/, /fr/recherche/.
// Words from WP9-research-mulfinger-implementation.pdf, after the evidence gate (see README, WP9); hero, section 06
// and metadata replaced from the WP9 + WP10 brief (practical AI use and three levels of impact):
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
  s1: Section; s2: Section & { collab: string }; s3: Section; s4: Section; s5: Section; s7: Section;
  /** WP10: section 06, practical AI use and three levels of impact */
  s6: { label: string; heading: string; practiceH: string; practice: string; levels: { t: string; b: string }[]; question: string };
  bookLine: string; bookAlt: string; kindle: string; paperback: string; onAmazon: string;
  ndLink: string; ndHref: string; mspLink: string;
  pubLabel: string; pubNote: string;
  cta: string; contactHref: string;
  newTab: string; enOnly?: string;
  homeLink: string;
};

export const research: Record<Lang, ResearchText> = {
  en: {
    title: 'Research, AI & cognitive diversity | Dr. Sven Mulfinger',
    description: 'Explore Sven Mulfinger’s work on cognitive diversity, practical AI use, human judgement and executive decision-making.',
    ogAlt: 'Dr. Sven Mulfinger, research on cognitive diversity and leadership',
    kicker: 'Research and perspective',
    h1: 'How we think shapes how we lead.',
    lead: 'I explore how cognitive diversity and artificial intelligence influence entrepreneurship, executive decisions and organisational performance. My approach combines scientific training, experience building companies and work with founders and CEOs.',
    s1: { label: 'Scientific foundations', heading: 'Looking beneath the obvious.', body: ['My training in molecular genetics and my doctorate in engineering at the Technical University of Munich taught me to question assumptions and distinguish evidence from interpretation. Today I bring that same curiosity to the way leaders think, decide and work.'] },
    s2: { label: 'Research collaborations', heading: 'Connecting practice and research.', body: ['My current interests include cognitive diversity and leadership, informed by conversations and exchanges with academics and entrepreneurs. I am particularly interested in how different cognitive profiles interact with the demands of executive roles.'], collab: 'Research collaboration with Prof. Dr. Thomas Klueter (IESE Business School) and Prof. Dr. Nicolas Deuschel (IE Business School).' },
    s3: { label: 'Cognitive diversity', heading: 'Different minds. Different operating conditions.', body: ['A leader may excel at complex strategic problems while finding routine tasks unexpectedly demanding. Rather than treating every difference as a deficit, I explore how strengths, difficulties and working environments interact. These questions matter for entrepreneurship, team design and decision-making.'] },
    s4: { label: 'Intellectual frameworks', heading: 'The Non-Linear Operating System', body: ['The Non-Linear Operating System is a framework for reflecting on how people think, work and lead. It considers the relationship between cognitive strengths, friction and the conditions in which people operate. It is not a clinical or diagnostic model.'] },
    s5: { label: 'From research to application', heading: 'Making ideas useful.', body: ['Neurodisruptors explores cognitive diversity and non-linear leadership. My Spiky Profile offers a structured way to reflect on perceived cognitive strengths and difficulties. It is a self-reflection tool, not a diagnostic or clinically validated assessment.'] },
    s6: {
      label: 'Artificial intelligence', heading: 'Human judgement.',
      practiceH: 'From strategy to execution',
      practice: 'AI is an integral part of my professional practice. I use it with CEOs to explore strategic alternatives, challenge assumptions and translate strategy into execution. I also use it to support research, evaluate sources, develop digital products and iterate on prototypes, including Neurodisruptors and My Spiky Profile. Human judgement remains essential: outputs need verification, confidential information needs protection and responsibility stays with people.',
      levels: [
        { t: 'AI and the individual', b: 'AI can support learning, creativity and analysis, but may also encourage dependency, superficial thinking or false confidence. How can we strengthen independent judgement rather than outsource it?' },
        { t: 'AI and the team', b: 'AI can improve knowledge sharing and collaboration, but differences in proficiency may create new inequalities. How do teams preserve trust, accountability, collective learning and diversity of thought?' },
        { t: 'AI and the organisation', b: 'AI readiness involves identifying valuable applications, adapting workflows, developing capabilities and establishing responsible governance. The aim is to connect strategy with execution without confusing speed with quality.' },
      ],
      question: 'Does AI amplify cognitive diversity or standardise the way we think? These are questions I explore, not conclusions from a completed study.',
    },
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
    title: 'Investigación, IA y diversidad cognitiva | Dr. Sven Mulfinger',
    description: 'Descubre el trabajo de Sven Mulfinger sobre diversidad cognitiva, uso práctico de la IA, criterio humano y decisiones directivas.',
    ogAlt: 'Dr. Sven Mulfinger, investigación sobre diversidad cognitiva y liderazgo',
    kicker: 'Investigación y perspectiva',
    h1: 'Nuestra forma de pensar determina cómo lideramos.',
    lead: 'Exploro cómo la diversidad cognitiva y la inteligencia artificial influyen en el emprendimiento, las decisiones directivas y el rendimiento de las organizaciones. Mi enfoque combina formación científica, experiencia empresarial y trabajo con fundadores y directivos.',
    s1: { label: 'Fundamentos científicos', heading: 'Mirar más allá de lo evidente.', body: ['Mi formación en genética molecular y mi doctorado en ingeniería en la Universidad Técnica de Múnich me enseñaron a cuestionar las premisas y distinguir la evidencia de la interpretación. Hoy aplico esa misma curiosidad a cómo piensan, deciden y trabajan los líderes.'] },
    s2: { label: 'Colaboración investigadora', heading: 'Conectar la práctica con la investigación.', body: ['Mis intereses actuales incluyen la diversidad cognitiva y el liderazgo, a partir del intercambio con académicos y emprendedores. Me interesa especialmente cómo interactúan los distintos perfiles cognitivos con las exigencias de los puestos directivos.'], collab: 'Colaboración en investigación con el Prof. Dr. Thomas Klueter (IESE Business School) y el Prof. Dr. Nicolas Deuschel (IE Business School).' },
    s3: { label: 'Diversidad cognitiva', heading: 'Mentes distintas, condiciones de trabajo distintas.', body: ['Una persona puede destacar ante problemas estratégicos complejos y encontrar sorprendentemente difíciles las tareas rutinarias. En lugar de considerar cada diferencia una carencia, exploro la interacción entre fortalezas, dificultades y entornos de trabajo. Son cuestiones relevantes para el emprendimiento, la configuración de equipos y la toma de decisiones.'] },
    s4: { label: 'Marcos conceptuales', heading: 'The Non-Linear Operating System', body: ['The Non-Linear Operating System es un marco para reflexionar sobre cómo pensamos, trabajamos y lideramos. Examina la relación entre fortalezas cognitivas, dificultades y condiciones de trabajo. No es un modelo clínico ni diagnóstico.'] },
    s5: { label: 'De la investigación a la práctica', heading: 'Convertir las ideas en herramientas útiles.', body: ['Neurodisruptors explora la diversidad cognitiva y el liderazgo no lineal. My Spiky Profile ofrece una forma estructurada de reflexionar sobre las fortalezas y dificultades cognitivas percibidas. Es una herramienta de autorreflexión, no una evaluación diagnóstica ni validada clínicamente.'] },
    s6: {
      label: 'Inteligencia artificial', heading: 'Criterio humano.',
      practiceH: 'De la estrategia a la ejecución',
      practice: 'La IA forma parte de mi práctica profesional. La utilizo con directivos para explorar alternativas estratégicas, cuestionar supuestos y llevar la estrategia a la práctica. También la empleo para investigar, contrastar fuentes, desarrollar productos digitales y mejorar prototipos, entre ellos Neurodisruptors y My Spiky Profile. El criterio humano sigue siendo esencial: hay que verificar los resultados, proteger la información confidencial y asumir la responsabilidad de las decisiones.',
      levels: [
        { t: 'La IA y las personas', b: 'La IA puede facilitar el aprendizaje, la creatividad y el análisis, pero también fomentar la dependencia, el pensamiento superficial o el exceso de confianza. ¿Cómo reforzar el criterio propio sin delegarlo?' },
        { t: 'La IA y los equipos', b: 'La IA puede facilitar la colaboración y el intercambio de conocimientos, pero las diferencias en su dominio pueden generar nuevas desigualdades. ¿Cómo preservar la confianza, la responsabilidad, el aprendizaje colectivo y la diversidad de pensamiento?' },
        { t: 'La IA y las organizaciones', b: 'Prepararse para la IA implica identificar usos valiosos, adaptar procesos, desarrollar competencias y establecer pautas de uso responsable. Se trata de conectar estrategia y ejecución sin confundir rapidez con calidad.' },
      ],
      question: '¿La IA potencia la diversidad cognitiva o uniformiza nuestra forma de pensar? Son preguntas que exploro, no conclusiones de un estudio finalizado.',
    },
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
    title: 'Forschung, KI und kognitive Vielfalt | Dr. Sven Mulfinger',
    description: 'Sven Mulfingers Arbeit zu kognitiver Vielfalt, praktischer KI-Nutzung, menschlichem Urteilsvermögen und Führungsentscheidungen.',
    ogAlt: 'Dr. Sven Mulfinger, Forschung zu kognitiver Vielfalt und Führung',
    kicker: 'Forschung und Perspektive',
    h1: 'Wie wir denken, prägt unser Handeln als Führungskraft.',
    lead: 'Ich beschäftige mich damit, wie kognitive Vielfalt und künstliche Intelligenz Unternehmertum, Führungsentscheidungen und die Leistungsfähigkeit von Organisationen beeinflussen. Dabei verbinde ich wissenschaftliche Ausbildung, unternehmerische Erfahrung und die Beratung von Gründern und Führungskräften.',
    s1: { label: 'Wissenschaftliche Grundlagen', heading: 'Hinter das Offensichtliche blicken.', body: ['Meine Ausbildung in Molekulargenetik und meine Promotion zum Dr.-Ing. an der Technischen Universität München haben mich gelehrt, Annahmen zu hinterfragen und Erkenntnisse von Interpretationen zu unterscheiden. Mit derselben Neugier beschäftige ich mich heute damit, wie Führungskräfte denken, entscheiden und arbeiten.'] },
    s2: { label: 'Wissenschaftlicher Austausch', heading: 'Praxis und Forschung verbinden.', body: ['Mein Interesse gilt der kognitiven Vielfalt und Führung, auch im Austausch mit Wissenschaftlern und Unternehmern. Besonders interessiert mich, wie unterschiedliche kognitive Profile mit den Anforderungen von Führungspositionen zusammenspielen.'], collab: 'Forschungskooperation mit Prof. Dr. Thomas Klueter (IESE Business School) und Prof. Dr. Nicolas Deuschel (IE Business School).' },
    s3: { label: 'Kognitive Vielfalt', heading: 'Unterschiedliche Denkweisen brauchen unterschiedliche Bedingungen.', body: ['Eine Führungskraft kann komplexe strategische Probleme hervorragend lösen und zugleich unerwartete Schwierigkeiten mit Routineaufgaben haben. Statt jede Abweichung als Defizit zu betrachten, untersuche ich das Zusammenspiel von Stärken, Schwierigkeiten und Arbeitsumfeld. Das ist für Unternehmertum, Teamgestaltung und Entscheidungen relevant.'] },
    s4: { label: 'Denkmodelle', heading: 'The Non-Linear Operating System', body: ['The Non-Linear Operating System ist ein Rahmen zur Reflexion darüber, wie Menschen denken, arbeiten und führen. Im Mittelpunkt stehen kognitive Stärken, Reibungsverluste und die jeweiligen Arbeitsbedingungen. Es handelt sich nicht um ein klinisches oder diagnostisches Modell.'] },
    s5: { label: 'Von der Forschung zur Anwendung', heading: 'Ideen praktisch nutzbar machen.', body: ['Neurodisruptors beschäftigt sich mit kognitiver Vielfalt und nichtlinearer Führung. My Spiky Profile bietet eine strukturierte Möglichkeit, selbst wahrgenommene kognitive Stärken und Schwierigkeiten zu reflektieren. Das Angebot dient der Selbstreflexion und ist kein diagnostisches oder klinisch validiertes Verfahren.'] },
    s6: {
      label: 'Künstliche Intelligenz', heading: 'Menschliches Urteilsvermögen.',
      practiceH: 'Von der Strategie zur Umsetzung',
      practice: 'KI ist ein fester Bestandteil meiner beruflichen Praxis. Gemeinsam mit Führungskräften nutze ich sie, um strategische Alternativen zu prüfen, Annahmen zu hinterfragen und Strategien umzusetzen. Auch bei Recherchen, der Quellenprüfung, der Entwicklung digitaler Produkte und der Weiterentwicklung von Prototypen wie Neurodisruptors und My Spiky Profile setze ich KI ein. Menschliches Urteilsvermögen bleibt entscheidend: Ergebnisse müssen überprüft, vertrauliche Informationen geschützt und Entscheidungen verantwortet werden.',
      levels: [
        { t: 'KI und der Einzelne', b: 'KI kann Lernen, Kreativität und Analyse unterstützen, aber auch Abhängigkeit, oberflächliches Denken und falsche Sicherheit fördern. Wie stärken wir das eigene Urteilsvermögen, statt es auszulagern?' },
        { t: 'KI und das Team', b: 'KI kann Zusammenarbeit und Wissensaustausch erleichtern. Unterschiedliche Kompetenzen im Umgang mit KI können jedoch neue Ungleichheiten schaffen. Wie erhalten Teams Vertrauen, Verantwortlichkeit, gemeinsames Lernen und Denkvielfalt?' },
        { t: 'KI und die Organisation', b: 'KI-Bereitschaft bedeutet, sinnvolle Anwendungen zu erkennen, Arbeitsabläufe anzupassen, Kompetenzen aufzubauen und Regeln für den verantwortungsvollen Einsatz zu etablieren. Es geht darum, Strategie und Umsetzung zu verbinden, ohne Geschwindigkeit mit Qualität zu verwechseln.' },
      ],
      question: 'Verstärkt KI die kognitive Vielfalt oder vereinheitlicht sie unser Denken? Das sind Fragen, denen ich nachgehe, keine Ergebnisse einer abgeschlossenen Studie.',
    },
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
    title: 'Recherche, IA et diversité cognitive | Dr. Sven Mulfinger',
    description: 'Découvrez les travaux de Sven Mulfinger sur la diversité cognitive, les usages de l’IA, le discernement humain et les décisions des dirigeants.',
    ogAlt: 'Dr. Sven Mulfinger, recherche sur la diversité cognitive et le leadership',
    kicker: 'Recherche et perspectives',
    h1: 'Notre façon de penser façonne notre manière de diriger.',
    lead: 'J’explore l’influence de la diversité cognitive et de l’intelligence artificielle sur l’entrepreneuriat, les décisions des dirigeants et la performance des organisations. Mon approche associe formation scientifique, expérience entrepreneuriale et accompagnement de fondateurs et de dirigeants.',
    s1: { label: 'Fondements scientifiques', heading: 'Aller au-delà des évidences.', body: ['Ma formation en génétique moléculaire et mon doctorat en ingénierie à l’Université technique de Munich m’ont appris à remettre en question les hypothèses et à distinguer les faits de leur interprétation. Cette même curiosité guide aujourd’hui ma réflexion sur la manière dont les dirigeants pensent, décident et travaillent.'] },
    s2: { label: 'Échanges scientifiques', heading: 'Relier la pratique à la recherche.', body: ['Je m’intéresse à la diversité cognitive et au leadership, notamment à travers mes échanges avec des chercheurs et des entrepreneurs. Je cherche à mieux comprendre comment les différents profils cognitifs interagissent avec les exigences des fonctions de direction.'], collab: 'Collaboration de recherche avec le Prof. Dr. Thomas Klueter (IESE Business School) et le Prof. Dr. Nicolas Deuschel (IE Business School).' },
    s3: { label: 'Diversité cognitive', heading: 'Des façons de penser différentes, des conditions de travail différentes.', body: ['Un dirigeant peut exceller face à des problèmes stratégiques complexes tout en éprouvant des difficultés inattendues dans des tâches routinières. Plutôt que de considérer chaque différence comme un déficit, j’explore les interactions entre les points forts, les difficultés et l’environnement de travail. Ces questions concernent l’entrepreneuriat, la composition des équipes et la prise de décision.'] },
    s4: { label: 'Cadres de réflexion', heading: 'The Non-Linear Operating System', body: ['The Non-Linear Operating System propose un cadre de réflexion sur nos façons de penser, de travailler et de diriger. Il examine les liens entre les points forts cognitifs, les difficultés rencontrées et les conditions de travail. Il ne constitue pas un modèle clinique ou diagnostique.'] },
    s5: { label: 'De la recherche à la pratique', heading: 'Donner une application concrète aux idées.', body: ['Neurodisruptors explore la diversité cognitive et le leadership non linéaire. My Spiky Profile permet de réfléchir de manière structurée aux points forts et aux difficultés cognitives que chacun perçoit chez soi. C’est un outil de réflexion personnelle, et non une évaluation diagnostique ou validée cliniquement.'] },
    s6: {
      label: 'Intelligence artificielle', heading: 'Discernement humain.',
      practiceH: 'De la stratégie à sa mise en œuvre',
      practice: 'L’IA fait partie intégrante de ma pratique professionnelle. Je l’utilise avec des dirigeants pour explorer des options stratégiques, remettre en question les hypothèses et passer à l’action. Je m’en sers également pour effectuer des recherches, vérifier des sources, développer des produits numériques et faire évoluer des prototypes, notamment Neurodisruptors et My Spiky Profile. Le discernement humain reste essentiel\u00a0: il faut vérifier les résultats, protéger les informations confidentielles et assumer la responsabilité des décisions.',
      levels: [
        { t: 'L’IA et l’individu', b: 'L’IA peut favoriser l’apprentissage, la créativité et l’analyse, mais aussi entraîner une dépendance, une réflexion superficielle ou un excès de confiance. Comment renforcer notre capacité de jugement sans la déléguer\u00a0?' },
        { t: 'L’IA et les équipes', b: 'L’IA peut faciliter la collaboration et le partage des connaissances, mais les écarts de maîtrise peuvent créer de nouvelles inégalités. Comment préserver la confiance, la responsabilité, l’apprentissage collectif et la diversité des points de vue\u00a0?' },
        { t: 'L’IA et les organisations', b: 'Se préparer à l’IA suppose d’identifier les usages pertinents, d’adapter les méthodes de travail, de développer les compétences et de définir des règles d’utilisation responsable. Il s’agit de relier stratégie et exécution sans confondre rapidité et qualité.' },
      ],
      question: 'L’IA renforce-t-elle la diversité cognitive ou uniformise-t-elle nos façons de penser\u00a0? Ce sont des questions que j’explore, et non les conclusions d’une étude achevée.',
    },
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
