// The site's languages. English is the full site; /es, /de and /fr are single landing pages
// for local search, written from the same confirmed facts (v66). Keep them in step with the English pages.
export type Lang = 'en' | 'es' | 'de' | 'fr';

export const langs: Record<Lang, { tag: string; og: string; path: string; name: string; skip: string }> = {
  en: { tag: 'en-GB', og: 'en_GB', path: '/', name: 'English', skip: 'Skip to content' },
  es: { tag: 'es-ES', og: 'es_ES', path: '/es/', name: 'Español', skip: 'Ir al contenido' },
  de: { tag: 'de-DE', og: 'de_DE', path: '/de/', name: 'Deutsch', skip: 'Zum Inhalt springen' },
  fr: { tag: 'fr-FR', og: 'fr_FR', path: '/fr/', name: 'Français', skip: 'Aller au contenu' },
};

// Header and footer text per language (v67). On the language pages, the menu links still lead to the
// English pages; the footer says so plainly, and the logo and contact links stay on the language page.
export type Chrome = {
  nav: Record<'/about' | '/advisory' | '/research' | '/speaking' | '/recommendations' | '/contact', string>;
  home: string; touch: string; menuCta: string; openMenu: string; closeMenu: string; menu: string;
  brand: string; cred: [string, string, string]; loc: string;
  privacy: string; legal: string;
  /** WP13: accessible names of the navigation regions */
  aria: { main: string; mobile: string; footer: string; legal: string };
  /** WP13: marker for links whose destination exists only in English */
  enOnly: string;
  /** WP8: label of the language chooser (header and footer) */
  chooseLang: string;
};

export const chrome: Record<Lang, Chrome> = {
  en: {
    nav: { '/about': 'About', '/advisory': 'Advisory', '/research': 'Research', '/speaking': 'Speaking', '/recommendations': 'Recommendations', '/contact': 'Contact' },
    home: 'Home', touch: 'Get in touch', menuCta: 'Start a confidential conversation', openMenu: 'Open menu', closeMenu: 'Close menu', menu: 'Menu',
    brand: 'Executive advisory for founders and CEOs. Based in Barcelona.',
    cred: ['Serial entrepreneur and CEO', 'More than 100 founders, managing directors and C-suite leaders guided', 'Research collaborator with IESE and IE Business School'],
    loc: 'In person in Barcelona, Madrid, Munich and Brussels, online across the world, in English, Spanish, German and French.',
    privacy: 'Privacy policy', legal: 'Legal Notice', aria: { main: 'Main', mobile: 'Mobile', footer: 'Footer', legal: 'Legal' }, enOnly: '', chooseLang: 'Choose language',
  },
  es: {
    nav: { '/about': 'Sobre mí', '/advisory': 'Asesoramiento', '/research': 'Investigación', '/speaking': 'Conferencias', '/recommendations': 'Recomendaciones', '/contact': 'Contacto' },
    home: 'Inicio', touch: 'Contacto', menuCta: 'Hablemos en confianza', openMenu: 'Abrir el menú', closeMenu: 'Cerrar menú', menu: 'Menú',
    brand: 'Asesoramiento independiente para fundadores y CEOs. Desde Barcelona.',
    cred: ['Emprendedor en serie y CEO', 'Más de 100 fundadores, directores generales y altos directivos acompañados', 'Colaborador de investigación de IESE e IE Business School'],
    loc: 'En persona en Barcelona, Madrid, Múnich y Bruselas y online en todo el mundo, en español, inglés, alemán y francés.',
    privacy: 'Política de privacidad', legal: 'Aviso legal', aria: { main: 'Principal', mobile: 'Menú móvil', footer: 'Pie de página', legal: 'Información legal' }, enOnly: '(en inglés)', chooseLang: 'Elegir idioma',
  },
  de: {
    nav: { '/about': 'Über mich', '/advisory': 'Beratung', '/research': 'Forschung', '/speaking': 'Vorträge', '/recommendations': 'Empfehlungen', '/contact': 'Kontakt' },
    home: 'Startseite', touch: 'Kontakt', menuCta: 'Ein vertrauliches Gespräch beginnen', openMenu: 'Menü öffnen', closeMenu: 'Menü schließen', menu: 'Menü',
    brand: 'Unabhängiger Sparringspartner für Gründer, Geschäftsführer und CEOs.',
    cred: ['Seit zwanzig Jahren Unternehmer und CEO', 'Über 100 begleitete Gründer und Führungskräfte', 'Forschungspartner von IESE und IE Business School'],
    loc: 'Persönlich in Barcelona, Madrid, München und Brüssel, online weltweit. Beratung auf Deutsch, Englisch, Spanisch und Französisch.',
    privacy: 'Datenschutzerklärung', legal: 'Impressum', aria: { main: 'Hauptnavigation', mobile: 'Mobile Navigation', footer: 'Fußzeile', legal: 'Rechtliches' }, enOnly: '(auf Englisch)', chooseLang: 'Sprache auswählen',
  },
  fr: {
    nav: { '/about': 'À propos', '/advisory': 'Conseil', '/research': 'Recherche', '/speaking': 'Conférences', '/recommendations': 'Recommandations', '/contact': 'Contact' },
    home: 'Accueil', touch: 'Contact', menuCta: 'Engager un échange confidentiel', openMenu: 'Ouvrir le menu', closeMenu: 'Fermer le menu', menu: 'Menu',
    brand: 'Conseil indépendant auprès des fondateurs et dirigeants d’entreprise. Basé à Barcelone.',
    cred: ['Entrepreneur et CEO depuis vingt ans', 'Plus de 100 fondateurs et dirigeants accompagnés', 'Collaborateur de recherche de l’IESE et de l’IE Business School'],
    loc: 'Rendez-vous à Barcelone, Madrid, Munich et Bruxelles, et à distance partout dans le monde, en français, anglais, espagnol et allemand.',
    privacy: 'Politique de confidentialité', legal: 'Mentions légales', aria: { main: 'Navigation principale', mobile: 'Navigation mobile', footer: 'Pied de page', legal: 'Informations légales' }, enOnly: '(en anglais)', chooseLang: 'Choisir la langue',
  },
};
