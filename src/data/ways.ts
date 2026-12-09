// Ways to work together on the four homepages (WP11, 9 Dec 2026). Heading and introduction as supplied in the
// WP11 brief. English offering texts are the approved ones; Spanish, German and French are native drafts of them
// for Sven's review. The fourth offering's words come from speakingPages.ts (WP10).
import { site } from './site';
import { speaking, speakingPaths } from './speakingPages';
import type { Lang } from './i18n';

export type Way = { title: string; alt: string; body: string; links: { href: string; label: string; external: boolean }[] };
export type WaysText = { note: string; heading: string; intro: string; rows: [Way, Way, Way]; offer: { title: string; body: string; href: string; link: string; alt: string }; newTab: string; enOnly?: string };

const K = site.links.kuma;
const R = site.links.round;
const O = site.links.offsite;
const offer = (l: Lang, alt: string) => ({ title: speaking[l].offer.t, body: speaking[l].offer.b, href: speakingPaths[l], link: speaking[l].offer.link, alt });

export const ways: Record<Lang, WaysText> = {
  en: {
    note: 'Ways to work together',
    heading: 'Ways to work together.',
    intro: 'Different challenges call for different ways of working together. The right format depends on what you and your organisation need.',
    rows: [
      { title: '1:1 Executive Advisory', alt: 'Dr. Sven Mulfinger in a 1:1 advisory session', body: 'Confidential counsel for the founder or CEO carrying the final call. Two sessions a month for six or twelve months, in Barcelona, Madrid, Munich, Brussels or online, with direct access in between when a decision cannot wait.', links: [{ href: '/advisory/', label: 'How 1:1 advisory works', external: false }] },
      { title: 'The Round', alt: 'Dr. Sven Mulfinger facilitating The Round executive peer session in Barcelona.', body: 'A confidential CEO peer board in Barcelona, run by Kuma Partners: twelve to fifteen founders and CEOs meet for a monthly half-day board on live issues, with 1:1 sparring with me in between. By candidate review.', links: [{ href: R, label: 'The Round at Kuma Partners', external: true }] },
      { title: 'Executive offsites & leadership teams', alt: 'Dr. Sven Mulfinger and Vincent Azé facilitating an executive leadership team offsite in Berlin', body: 'When the friction sits between executives, the work moves to Kuma Partners, my practice for leadership team offsites, operating models and the 14-Day Leadership Friction Diagnostic, run with partners who have led companies themselves.', links: [{ href: K, label: 'Kuma Partners', external: true }, { href: O, label: 'Executive offsites at Kuma Partners', external: true }] },
    ],
    offer: offer('en', 'Dr. Sven Mulfinger speaking to a group of executives in Barcelona'),
    newTab: ' (opens in a new tab)',
  },
  es: {
    note: 'Formas de colaborar',
    heading: 'Formas de trabajar juntos.',
    intro: 'Cada reto requiere una forma de colaboración diferente. El formato adecuado depende de lo que necesitéis tú y tu organización.',
    rows: [
      { title: 'Asesoramiento individual', alt: 'Dr. Sven Mulfinger en una sesión de asesoramiento individual', body: 'Acompañamiento confidencial para el fundador o CEO que tiene la última palabra. Dos sesiones al mes durante seis o doce meses, en Barcelona, Madrid, Múnich, Bruselas u online, con acceso directo entre sesiones cuando una decisión no puede esperar.', links: [{ href: '/es/advisory/', label: 'Cómo funciona el asesoramiento individual', external: false }] },
      { title: 'The Round', alt: 'Dr. Sven Mulfinger facilitando una sesión de The Round con CEOs en Barcelona', body: 'Un consejo confidencial de CEOs en Barcelona, gestionado por Kuma Partners: entre doce y quince fundadores y CEOs se reúnen media jornada al mes para tratar asuntos reales, con sesiones individuales conmigo entre reuniones. Acceso mediante selección de candidatos.', links: [{ href: R, label: 'The Round en Kuma Partners', external: true }] },
      { title: 'Offsites y equipos directivos', alt: 'Dr. Sven Mulfinger y Vincent Azé facilitando un offsite de un equipo directivo en Berlín', body: 'Cuando la fricción está entre directivos, el trabajo pasa a Kuma Partners, mi firma para offsites de equipos directivos, modelos operativos y el 14-Day Leadership Friction Diagnostic, junto a socios que también han dirigido empresas.', links: [{ href: K, label: 'Kuma Partners', external: true }, { href: O, label: 'Offsites en Kuma Partners', external: true }] },
    ],
    offer: offer('es', 'Dr. Sven Mulfinger hablando ante un grupo de directivos en Barcelona'),
    newTab: ' (se abre en una pestaña nueva)', enOnly: '(en inglés)',
  },
  de: {
    note: 'Formen der Zusammenarbeit',
    heading: 'Möglichkeiten der Zusammenarbeit.',
    intro: 'Unterschiedliche Herausforderungen erfordern unterschiedliche Formen der Zusammenarbeit. Welches Format sinnvoll ist, hängt davon ab, was Sie und Ihre Organisation benötigen.',
    rows: [
      { title: 'Executive Advisory im Einzelgespräch', alt: 'Dr. Sven Mulfinger in einem Beratungsgespräch unter vier Augen', body: 'Vertrauliche Begleitung für Gründer und CEOs, die die letzte Entscheidung tragen. Zwei Sitzungen pro Monat über sechs oder zwölf Monate, in Barcelona, Madrid, München, Brüssel oder online, mit direktem Kontakt dazwischen, wenn eine Entscheidung nicht warten kann.', links: [{ href: '/de/advisory/', label: 'So funktioniert Executive Advisory im Einzelgespräch', external: false }] },
      { title: 'The Round', alt: 'Dr. Sven Mulfinger moderiert eine Sitzung von The Round mit CEOs in Barcelona', body: 'Ein vertraulicher CEO-Kreis in Barcelona, organisiert von Kuma Partners: Zwölf bis fünfzehn Gründer und CEOs treffen sich einmal im Monat einen halben Tag zu aktuellen Themen, dazwischen gibt es Einzelgespräche mit mir. Aufnahme nach Prüfung der Kandidaten.', links: [{ href: R, label: 'The Round bei Kuma Partners', external: true }] },
      { title: 'Executive Offsites und Führungsteams', alt: 'Dr. Sven Mulfinger und Vincent Azé moderieren ein Offsite eines Führungsteams in Berlin', body: 'Liegt die Reibung zwischen den Führungskräften, übernimmt Kuma Partners: die Partnerschaft, mit der ich Offsites für Führungsteams, Betriebsmodelle und die 14-Day Leadership Friction Diagnostic umsetze, gemeinsam mit Partnern, die selbst Unternehmen geführt haben.', links: [{ href: K, label: 'Kuma Partners', external: true }, { href: O, label: 'Executive Offsites bei Kuma Partners', external: true }] },
    ],
    offer: offer('de', 'Dr. Sven Mulfinger spricht vor einer Gruppe von Führungskräften in Barcelona'),
    newTab: ' (öffnet in einem neuen Tab)', enOnly: '(auf Englisch)',
  },
  fr: {
    note: 'Formes de collaboration',
    heading: 'Les différentes formes de collaboration.',
    intro: 'Chaque défi appelle une forme de collaboration différente. Le format le plus adapté dépend de vos besoins et de ceux de votre organisation.',
    rows: [
      { title: 'Conseil stratégique individuel', alt: 'Dr. Sven Mulfinger lors d’une séance de conseil individuel', body: 'Un accompagnement confidentiel pour le fondateur ou le dirigeant qui tranche en dernier ressort. Deux séances par mois pendant six ou douze mois, à Barcelone, Madrid, Munich, Bruxelles ou à distance, avec un accès direct entre les séances lorsqu’une décision ne peut pas attendre.', links: [{ href: '/fr/advisory/', label: 'Comment se déroule l’accompagnement individuel', external: false }] },
      { title: 'The Round', alt: 'Dr. Sven Mulfinger anime une séance de The Round avec des dirigeants à Barcelone', body: 'Un cercle confidentiel de dirigeants à Barcelone, animé par Kuma Partners : douze à quinze fondateurs et dirigeants se réunissent une demi-journée par mois autour de sujets concrets, avec des échanges individuels avec moi entre les séances. Admission sur dossier.', links: [{ href: R, label: 'The Round chez Kuma Partners', external: true }] },
      { title: 'Séminaires de direction et équipes dirigeantes', alt: 'Dr. Sven Mulfinger et Vincent Azé animent un séminaire d’équipe de direction à Berlin', body: 'Lorsque la friction se situe entre dirigeants, le travail passe par Kuma Partners, la structure avec laquelle j’anime des séminaires d’équipes de direction, travaille sur les modèles opérationnels et mène le 14-Day Leadership Friction Diagnostic, avec des associés qui ont eux-mêmes dirigé des entreprises.', links: [{ href: K, label: 'Kuma Partners', external: true }, { href: O, label: 'Séminaires chez Kuma Partners', external: true }] },
    ],
    offer: offer('fr', 'Dr. Sven Mulfinger s’adresse à un groupe de dirigeants à Barcelone'),
    newTab: ' (s’ouvre dans un nouvel onglet)', enOnly: '(en anglais)',
  },
};
