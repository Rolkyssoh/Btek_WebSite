import type { Locale } from '@/content/schema';

/**
 * Textes des pages Insights (liste et article), alignés sur le bandeau
 * « Nos insights » de la maquette desktop-01. Les articles sont des contenus
 * éditoriaux de démonstration (`demo: true`).
 */
export type InsightsCopy = {
  meta: { title: string; description: string };
  breadcrumbHome: string;
  hero: {
    eyebrow: string;
    title: string;
    accent: string;
    lead: string;
    primary: { label: string; href: string };
    secondary: { label: string; href: string };
  };
  list: {
    featuredEyebrow: string;
    featuredTitle: string;
    allEyebrow: string;
    allTitle: string;
    allAccent: string;
    allIntro: string;
    readArticle: string;
  };
  detail: {
    bylineAuthor: string;
    bylineDate: string;
    bylineReading: string;
    readingUnit: string;
    readingSuffix: string;
    relatedTitle: string;
    relatedIntro: string;
    relatedAll: string;
  };
  cta: {
    title: string;
    accent: string;
    body: string;
    label: string;
    secondary: { label: string; href: string };
  };
};

export const insightsCopy: Record<Locale, InsightsCopy> = {
  fr: {
    meta: {
      title: 'Insights : analyses et tendances tech',
      description:
        "Analyses, retours d'expérience et tendances technologiques : nos experts partagent des clés concrètes pour accélérer la transformation digitale en Afrique.",
    },
    breadcrumbHome: 'Accueil',
    hero: {
      eyebrow: 'Insights',
      title: 'Analyses, retours d’expérience',
      accent: 'et tendances tech',
      lead: "Nos experts partagent leurs points de vue, décryptent les tendances et vous donnent des clés concrètes pour accélérer votre transformation.",
      primary: { label: 'Discutons de votre projet', href: '/contact' },
      secondary: { label: 'Découvrir nos expertises', href: '/expertises' },
    },
    list: {
      featuredEyebrow: 'À la une',
      featuredTitle: 'Le dernier article',
      allEyebrow: 'Nos publications',
      allTitle: 'Autres',
      allAccent: 'articles',
      allIntro:
        'Des analyses courtes, issues du terrain, à lire en quelques minutes.',
      readArticle: "Lire l'article",
    },
    detail: {
      bylineAuthor: 'Auteur',
      bylineDate: 'Publié le',
      bylineReading: 'Temps de lecture',
      readingUnit: 'min',
      readingSuffix: 'min de lecture',
      relatedTitle: 'Articles associés',
      relatedIntro: 'Poursuivez la lecture sur des sujets proches.',
      relatedAll: 'Tous les articles',
    },
    cta: {
      title: 'Une question sur',
      accent: 'ces sujets ?',
      body: "Nos experts peuvent vous aider à traduire ces analyses en décisions concrètes pour votre organisation.",
      label: 'Parlons de votre projet',
      secondary: { label: 'Voir nos réalisations', href: '/realisations' },
    },
  },
  en: {
    meta: {
      title: 'Insights: analysis and tech trends',
      description:
        'Analysis, field experience and technology trends: our experts share concrete ways to accelerate digital transformation in Africa.',
    },
    breadcrumbHome: 'Home',
    hero: {
      eyebrow: 'Insights',
      title: 'Analysis, field experience',
      accent: 'and tech trends',
      lead: 'Our experts share their views, decode trends and give you concrete ways to accelerate your transformation.',
      primary: { label: "Let's talk about your project", href: '/contact' },
      secondary: { label: 'Discover our expertise', href: '/expertises' },
    },
    list: {
      featuredEyebrow: 'Featured',
      featuredTitle: 'Latest article',
      allEyebrow: 'Our publications',
      allTitle: 'More',
      allAccent: 'articles',
      allIntro: 'Short, field-based analysis you can read in a few minutes.',
      readArticle: 'Read the article',
    },
    detail: {
      bylineAuthor: 'Author',
      bylineDate: 'Published on',
      bylineReading: 'Reading time',
      readingUnit: 'min',
      readingSuffix: 'min read',
      relatedTitle: 'Related articles',
      relatedIntro: 'Keep reading on related topics.',
      relatedAll: 'All articles',
    },
    cta: {
      title: 'A question about',
      accent: 'these topics?',
      body: 'Our experts can help you turn this analysis into concrete decisions for your organisation.',
      label: "Let's talk about your project",
      secondary: { label: 'View our case studies', href: '/case-studies' },
    },
  },
};
