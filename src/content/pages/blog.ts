import type { Locale } from '@/content/schema';

export type BlogCopy = {
  meta: { title: string; description: string };
  hero: { title: string };
  featuredLabel: string;
  readingTime: string;
  readArticle: string;
  breadcrumbHome: string;
  allCategory: (label: string) => string;
  breadcrumb: string;
  sidebar: {
    themes: string;
    newsletterTitle: string;
    newsletterBody: string;
    newsletterCta: string;
    social: string;
    closeUp: string;
  };
  category: {
    eyebrow: string;
    back: string;
    empty: string;
    count: (count: number) => string;
  };
  cta: {
    title: string;
    accent: string;
    body: string;
    label: string;
    secondary: { label: string; href: string };
  };
};

export const blogCopy: Record<Locale, BlogCopy> = {
  fr: {
    meta: {
      title: 'Blog : analyses et retours de terrain',
      description:
        'Analyses du cabinet sur la transformation digitale, la cybersécurité et l’IA en Afrique : décisions, risques, gouvernance et retours de terrain.',
    },
    hero: { title: 'Blog' },
    featuredLabel: 'Article à la une',
    readingTime: 'min de lecture',
    readArticle: 'Lire l’article',
    breadcrumbHome: 'Accueil',
    allCategory: (label) => `Voir tous les articles de la catégorie ${label.toLowerCase()}`,
    breadcrumb: 'Blog',
    sidebar: {
      themes: 'Toutes nos thématiques',
      newsletterTitle: 'Recevoir nos analyses',
      newsletterBody:
        'Une synthèse mensuelle, sans bruit : ce que nous observons sur le terrain, côté décision et exécution.',
      newsletterCta: 'Nous écrire',
      social: 'Retrouvez-nous sur les réseaux sociaux',
      closeUp: 'Gros plan sur…',
    },
    category: {
      eyebrow: 'Thématique',
      back: 'Tous les articles du blog',
      empty: 'Aucun article dans cette thématique pour le moment.',
      count: (count) => `${count} article${count > 1 ? 's' : ''}`,
    },
    cta: {
      title: 'Un enjeu qui mérite',
      accent: 'une analyse ?',
      body: 'Parlons de votre contexte, des décisions à prendre et de ce qui peut être engagé sans mettre l’organisation en risque.',
      label: 'Demander un cadrage',
      secondary: { label: 'Voir nos expertises', href: '/expertises' },
    },
  },
  en: {
    meta: {
      title: 'Blog: analysis and field notes',
      description:
        'The firm’s analysis of digital transformation, cybersecurity and AI in Africa: decisions, risks, governance and field experience.',
    },
    hero: { title: 'Blog' },
    featuredLabel: 'Featured article',
    readingTime: 'min read',
    readArticle: 'Read article',
    breadcrumbHome: 'Home',
    allCategory: (label) => `See all articles in the ${label} category`,
    breadcrumb: 'Blog',
    sidebar: {
      themes: 'All topics',
      newsletterTitle: 'Get our analysis',
      newsletterBody:
        'A monthly digest, without noise: what we observe in the field, from decision to delivery.',
      newsletterCta: 'Contact us',
      social: 'Find us on social media',
      closeUp: 'In focus',
    },
    category: {
      eyebrow: 'Topic',
      back: 'All blog articles',
      empty: 'No article in this topic yet.',
      count: (count) => `${count} article${count > 1 ? 's' : ''}`,
    },
    cta: {
      title: 'A challenge that deserves',
      accent: 'a closer look?',
      body: 'Let’s discuss your context, the decisions to make and what can be started without putting the organisation at risk.',
      label: 'Request a framing session',
      secondary: { label: 'See our expertise', href: '/expertises' },
    },
  },
};
