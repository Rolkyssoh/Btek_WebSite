import type { Locale } from '@/content/schema';

/**
 * Textes de la page d'accueil (CDC §04), repris des maquettes desktop.
 * Chaque libellé est validé par le maître d'ouvrage ; les chiffres et
 * références issus des maquettes restent des contenus de démonstration.
 */
export type HomeCopy = {
  hero: {
    eyebrow: string;
    title: string;
    accent: string;
    promise: string;
    lead: string;
    primary: { label: string; href: string };
    secondary: { label: string; href: string };
  };
  value: {
    eyebrow: string;
    title: string;
    accent: string;
    items: { icon: string; title: string; description: string }[];
  };
  expertises: {
    eyebrow: string;
    title: string;
    accent: string;
    intro: string;
    all: string;
  };
  secteurs: {
    eyebrow: string;
    title: string;
    accent: string;
    intro: string;
    all: string;
  };
  solutions: {
    eyebrow: string;
    title: string;
    accent: string;
    intro: string;
    all: string;
  };
  realisations: {
    eyebrow: string;
    title: string;
    accent: string;
    intro: string;
    all: string;
  };
  method: {
    eyebrow: string;
    title: string;
    accent: string;
    intro: string;
    steps: { icon: string; title: string; description: string }[];
  };
  insights: {
    eyebrow: string;
    title: string;
    accent: string;
    intro: string;
    all: string;
  };
  cta: {
    title: string;
    accent: string;
    body: string;
    label: string;
    secondary: { label: string; href: string };
  };
};

export const homeCopy: Record<Locale, HomeCopy> = {
  fr: {
    hero: {
      eyebrow: 'Conseil technologique & transformation digitale',
      title: 'Nous conseillons. Nous construisons.',
      accent: 'Nous transformons.',
      promise: 'Transformez vos ambitions en solutions technologiques à fort impact.',
      lead: "Nous accompagnons les entreprises dans leur transformation digitale en combinant conseil stratégique, ingénierie logicielle et innovation technologique pour construire des solutions durables, performantes et évolutives.",
      primary: { label: 'Discutons de votre projet', href: '/contact' },
      secondary: { label: 'Découvrir notre approche', href: '/a-propos' },
    },
    value: {
      eyebrow: 'Notre valeur ajoutée',
      title: 'Un partenaire de confiance pour une',
      accent: 'transformation digitale à fort impact.',
      items: [
        {
          icon: 'target',
          title: 'Vision & stratégie',
          description: 'Définir la bonne trajectoire digitale, alignée sur vos ambitions métier.',
        },
        {
          icon: 'layers',
          title: 'Exécution & performance',
          description: 'Concevoir, construire et déployer des solutions robustes, sécurisées et scalables.',
        },
        {
          icon: 'globe',
          title: 'Impact durable',
          description: 'Créer de la valeur mesurable pour vos équipes, vos clients et vos écosystèmes.',
        },
      ],
    },
    expertises: {
      eyebrow: 'Nos expertises',
      title: 'Une expertise de bout en bout pour vos',
      accent: 'enjeux digitaux.',
      intro: "De la stratégie à l'industrialisation, nous couvrons l'ensemble de la chaîne de valeur de vos systèmes d'information.",
      all: 'Découvrir toutes nos expertises',
    },
    secteurs: {
      eyebrow: 'Nos secteurs',
      title: 'Une expertise sectorielle des',
      accent: 'enjeux africains.',
      intro: 'Nous comprenons les spécificités de chaque métier pour proposer des solutions adaptées, concrètes et à fort impact.',
      all: 'Tous nos secteurs',
    },
    solutions: {
      eyebrow: 'Nos solutions',
      title: 'Des produits et solutions pour',
      accent: 'accélérer votre impact.',
      intro: 'Des plateformes et accélérateurs conçus pour répondre aux enjeux métiers concrets et soutenir votre transformation à grande échelle.',
      all: 'Toutes nos solutions',
    },
    realisations: {
      eyebrow: 'Nos réalisations',
      title: 'Des projets concrets, un',
      accent: 'impact mesurable.',
      intro: "Découvrez comment nous aidons nos clients à relever leurs défis et à créer de la valeur durable.",
      all: 'Voir toutes nos réalisations',
    },
    method: {
      eyebrow: 'Notre approche',
      title: 'Une méthodologie agile, collaborative et',
      accent: 'orientée résultats.',
      intro: "Un cadre éprouvé pour transformer vos idées en solutions durables, avec un focus constant sur la valeur métier.",
      steps: [
        { icon: 'compass', title: 'Discover', description: 'Comprendre vos enjeux, votre contexte et vos contraintes.' },
        { icon: 'target', title: 'Design', description: 'Concevoir la solution cible et le parcours utilisateur.' },
        { icon: 'code-2', title: 'Build', description: 'Développer, intégrer et tester de manière itérative.' },
        { icon: 'rocket', title: 'Deploy', description: 'Déployer, accompagner et faciliter l’adoption.' },
        { icon: 'trending-up', title: 'Evolve', description: 'Mesurer, optimiser et faire évoluer la solution dans la durée.' },
      ],
    },
    insights: {
      eyebrow: 'Nos insights',
      title: 'Analyses, retours d’expérience et',
      accent: 'tendances tech en Afrique.',
      intro: "Nos experts partagent leurs points de vue, décryptent les tendances et vous donnent des clés concrètes pour accélérer votre transformation.",
      all: 'Voir tous les articles',
    },
    cta: {
      title: 'Prêt à accélérer votre',
      accent: 'transformation digitale ?',
      body: 'Échangeons sur vos enjeux et construisons ensemble une solution à fort impact pour votre organisation.',
      label: 'Parlons de votre projet',
      secondary: { label: 'Voir toutes nos réalisations', href: '/realisations' },
    },
  },
  en: {
    hero: {
      eyebrow: 'Technology consulting & digital transformation',
      title: 'We advise. We build.',
      accent: 'We transform.',
      promise: 'Turn your ambitions into high-impact technology solutions.',
      lead: 'We support organisations through digital transformation by combining strategic consulting, software engineering and technology innovation to build durable, high-performing and scalable solutions.',
      primary: { label: 'Let’s talk about your project', href: '/contact' },
      secondary: { label: 'Discover our approach', href: '/about' },
    },
    value: {
      eyebrow: 'Our added value',
      title: 'A trusted partner for',
      accent: 'high-impact digital transformation.',
      items: [
        {
          icon: 'target',
          title: 'Vision & strategy',
          description: 'Set the right digital path, aligned with your business ambitions.',
        },
        {
          icon: 'layers',
          title: 'Delivery & performance',
          description: 'Design, build and ship robust, secure and scalable solutions.',
        },
        {
          icon: 'globe',
          title: 'Lasting impact',
          description: 'Create measurable value for your teams, customers and ecosystems.',
        },
      ],
    },
    expertises: {
      eyebrow: 'Our expertise',
      title: 'End-to-end expertise for your',
      accent: 'digital challenges.',
      intro: 'From strategy to industrialisation, we cover the full value chain of your information systems.',
      all: 'Explore all our expertise',
    },
    secteurs: {
      eyebrow: 'Industries',
      title: 'Sector expertise built for',
      accent: 'African realities.',
      intro: 'We understand each industry’s specifics and design concrete, high-impact solutions that fit.',
      all: 'All industries',
    },
    solutions: {
      eyebrow: 'Our solutions',
      title: 'Products and solutions to',
      accent: 'accelerate your impact.',
      intro: 'Platforms and accelerators built for concrete business needs, ready to support transformation at scale.',
      all: 'All solutions',
    },
    realisations: {
      eyebrow: 'Our work',
      title: 'Concrete projects,',
      accent: 'measurable impact.',
      intro: 'See how we help clients tackle their challenges and create lasting value.',
      all: 'View all case studies',
    },
    method: {
      eyebrow: 'Our approach',
      title: 'An agile, collaborative,',
      accent: 'results-driven method.',
      intro: 'A proven framework to turn ideas into durable solutions, always focused on business value.',
      steps: [
        { icon: 'compass', title: 'Discover', description: 'Understand your challenges, context and constraints.' },
        { icon: 'target', title: 'Design', description: 'Shape the target solution and user journey.' },
        { icon: 'code-2', title: 'Build', description: 'Develop, integrate and test iteratively.' },
        { icon: 'rocket', title: 'Deploy', description: 'Roll out, support and drive adoption.' },
        { icon: 'trending-up', title: 'Evolve', description: 'Measure, optimise and evolve the solution over time.' },
      ],
    },
    insights: {
      eyebrow: 'Insights',
      title: 'Analysis, field experience and',
      accent: 'tech trends in Africa.',
      intro: 'Our experts share their views, decode trends and give you concrete ways to accelerate your transformation.',
      all: 'View all articles',
    },
    cta: {
      title: 'Ready to accelerate your',
      accent: 'digital transformation?',
      body: 'Let’s discuss your challenges and build a high-impact solution for your organisation.',
      label: 'Let’s talk about your project',
      secondary: { label: 'View all case studies', href: '/case-studies' },
    },
  },
};
