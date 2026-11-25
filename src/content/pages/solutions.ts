import type { Locale } from '@/content/schema';

/**
 * Textes des pages Solutions (liste et fiche produit), repris des maquettes
 * desktop-04. Les chiffres d'impact restent des contenus de démonstration
 * (`demo: true` sur les fiches) : ils sont toujours affichés avec un
 * `DemoBadge`, conformément à l'AC-11 du CDC.
 */
export type SolutionStatusKey = 'disponible' | 'beta' | 'developpement' | 'prototype';

export type SolutionsCopy = {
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
  products: { eyebrow: string; title: string; accent: string; intro: string };
  impact: {
    eyebrow: string;
    title: string;
    accent: string;
    body: string;
    stats: { icon: string; value: string; label: string }[];
  };
  custom: {
    eyebrow: string;
    title: string;
    accent: string;
    body: string;
    items: string[];
    cta: { label: string; href: string };
  };
  cta: {
    title: string;
    accent: string;
    body: string;
    label: string;
    secondary: { label: string; href: string };
  };
  detail: {
    overviewEyebrow: string;
    featuresTitle: string;
    featuresIntro: string;
    benefitsTitle: string;
    benefitsIntro: string;
    maturityEyebrow: string;
    maturityTitle: string;
    demoTitle: string;
    metaStatus: string;
    relatedTitle: string;
    relatedIntro: string;
    relatedAll: string;
    status: Record<
      SolutionStatusKey,
      { label: string; description: string; demo: string }
    >;
  };
};

export const solutionsCopy: Record<Locale, SolutionsCopy> = {
  fr: {
    meta: {
      title: 'Solutions numériques pour vos opérations',
      description:
        "Gestion de files d'attente, facturation, restauration et transcription : découvrez les solutions numériques d'Af-consulting et leur statut de maturité.",
    },
    breadcrumbHome: 'Accueil',
    hero: {
      eyebrow: 'Solutions numériques Af-consulting',
      title: 'Nos solutions',
      accent: 'numériques',
      lead: "Af-consulting conçoit et produit également des solutions numériques prêtes à l'emploi, fiables, évolutives et adaptées aux réalités africaines. Des produits concrets qui digitalisent vos opérations, améliorent l'expérience utilisateur et accélèrent la performance de vos organisations.",
      primary: { label: 'Discutons de votre projet', href: '/contact' },
      secondary: { label: 'Voir nos réalisations', href: '/realisations' },
    },
    products: {
      eyebrow: 'Nos produits',
      title: 'Des solutions concrètes pour vos',
      accent: 'opérations',
      intro:
        "Une suite de solutions métiers conçues par Af-consulting pour répondre aux besoins réels des organisations africaines.",
    },
    impact: {
      eyebrow: 'Impact métier',
      title: 'Un impact opérationnel',
      accent: 'mesurable',
      body: "Nos solutions numériques transforment vos opérations au quotidien et génèrent des gains concrets, rapidement et durablement. Les valeurs ci-dessous relèvent d'un scénario de démonstration.",
      stats: [
        { icon: 'trending-up', value: '+50 %', label: 'de productivité opérationnelle' },
        { icon: 'clock', value: '−40 %', label: 'de temps de traitement des opérations' },
        { icon: 'sparkles', value: '+60 %', label: 'de satisfaction utilisateur' },
        { icon: 'target', value: '−30 %', label: 'de coûts opérationnels' },
      ],
    },
    custom: {
      eyebrow: 'Développement sur mesure',
      title: 'Développement de logiciels',
      accent: 'sur mesure',
      body: "Vous avez un besoin spécifique ? Au-delà de nos produits, Af-consulting conçoit, développe et déploie des solutions logicielles sur mesure, parfaitement alignées sur vos processus, vos objectifs et votre environnement métier.",
      items: [
        'Analyse de vos besoins et cadrage',
        'Conception, développement et intégration',
        'Déploiement, formation et accompagnement',
        'Support et évolution continue',
      ],
      cta: { label: 'Discuter de votre projet', href: '/contact' },
    },
    cta: {
      title: 'Prêt à digitaliser',
      accent: 'vos opérations ?',
      body: "Découvrez nos solutions, demandez une démo ou échangez avec nos experts pour identifier la meilleure approche pour votre organisation.",
      label: 'Demander une démo',
      secondary: { label: 'Voir toutes nos réalisations', href: '/realisations' },
    },
    detail: {
      overviewEyebrow: 'Présentation',
      featuresTitle: 'Fonctionnalités clés',
      featuresIntro: 'Ce que la solution permet de faire, concrètement, au quotidien.',
      benefitsTitle: 'Bénéfices',
      benefitsIntro: 'Ce que les équipes y gagnent une fois la solution en place.',
      maturityEyebrow: 'Maturité du produit',
      maturityTitle: 'Statut et démonstration',
      demoTitle: 'Modalités de démonstration',
      metaStatus: 'Statut',
      relatedTitle: 'Produits associés',
      relatedIntro: "Les autres solutions développées par Af-consulting.",
      relatedAll: 'Toutes nos solutions',
      status: {
        disponible: {
          label: 'Disponible',
          description:
            "Solution en production, déployée chez des clients : les fonctionnalités annoncées sont disponibles aujourd'hui.",
          demo: 'Démonstration sur vos propres données et vos règles, sans engagement.',
        },
        beta: {
          label: 'Bêta',
          description:
            'Solution utilisable en production mais encore en évolution : certaines fonctionnalités peuvent changer.',
          demo: "Démonstration accompagnée, avec un temps d'onboarding plus important pour les premières équipes.",
        },
        developpement: {
          label: 'En développement',
          description:
            "Solution en cours de développement : le périmètre fonctionnel n'est pas encore figé.",
          demo: "Pas de démonstration publique : les cas d'usage sont documentés avec des partenaires et une liste d'information est ouverte.",
        },
        prototype: {
          label: 'Prototype',
          description: 'Prototype en cours de validation, non disponible commercialement.',
          demo: 'Prototype présenté en atelier de validation, sur un périmètre restreint.',
        },
      },
    },
  },
  en: {
    meta: {
      title: 'Digital solutions for your operations',
      description:
        'Queue management, invoicing, restaurant operations and transcription: explore the Af-consulting digital solutions and their maturity status.',
    },
    breadcrumbHome: 'Home',
    hero: {
      eyebrow: 'Af-consulting digital solutions',
      title: 'Our digital',
      accent: 'solutions',
      lead: 'Af-consulting also designs and builds ready-to-use digital solutions: reliable, scalable and adapted to African realities. Concrete products that digitise your operations, improve the user experience and accelerate the performance of your organisation.',
      primary: { label: "Let's talk about your project", href: '/contact' },
      secondary: { label: 'View our case studies', href: '/case-studies' },
    },
    products: {
      eyebrow: 'Our products',
      title: 'Concrete solutions for your',
      accent: 'operations',
      intro:
        'A suite of business solutions designed by Af-consulting to answer the real needs of African organisations.',
    },
    impact: {
      eyebrow: 'Business impact',
      title: 'Operational impact you can',
      accent: 'measure',
      body: 'Our digital solutions transform day-to-day operations and generate concrete gains, quickly and sustainably. The figures below come from a demonstration scenario.',
      stats: [
        { icon: 'trending-up', value: '+50 %', label: 'operational productivity' },
        { icon: 'clock', value: '−40 %', label: 'process handling time' },
        { icon: 'sparkles', value: '+60 %', label: 'user satisfaction' },
        { icon: 'target', value: '−30 %', label: 'operating costs' },
      ],
    },
    custom: {
      eyebrow: 'Custom development',
      title: 'Software built',
      accent: 'for your needs',
      body: 'A specific requirement? Beyond our products, Af-consulting designs, builds and ships custom software, closely aligned with your processes, your objectives and your business environment.',
      items: [
        'Needs analysis and scoping',
        'Design, development and integration',
        'Deployment, training and support',
        'Ongoing support and continuous improvement',
      ],
      cta: { label: "Let's talk about your project", href: '/contact' },
    },
    cta: {
      title: 'Ready to digitise',
      accent: 'your operations?',
      body: 'Explore our solutions, request a demo or talk to our experts to identify the best approach for your organisation.',
      label: 'Request a demo',
      secondary: { label: 'View all case studies', href: '/case-studies' },
    },
    detail: {
      overviewEyebrow: 'Overview',
      featuresTitle: 'Key features',
      featuresIntro: 'What the solution lets teams do, concretely, day after day.',
      benefitsTitle: 'Benefits',
      benefitsIntro: 'What teams gain once the solution is in place.',
      maturityEyebrow: 'Product maturity',
      maturityTitle: 'Status and demo',
      demoTitle: 'Demo arrangements',
      metaStatus: 'Status',
      relatedTitle: 'Related products',
      relatedIntro: 'The other solutions built by Af-consulting.',
      relatedAll: 'All solutions',
      status: {
        disponible: {
          label: 'Available',
          description:
            'Solution in production with live clients: the listed features are available today.',
          demo: 'Demo on your own data and rules, with no commitment.',
        },
        beta: {
          label: 'Beta',
          description:
            'Solution usable in production but still evolving: some features may change.',
          demo: 'Guided demo, with more onboarding time for the first teams.',
        },
        developpement: {
          label: 'In development',
          description:
            'Solution under development: the functional scope is not fixed yet.',
          demo: 'No public demo yet: use cases are being documented with partners and an updates list is open.',
        },
        prototype: {
          label: 'Prototype',
          description: 'Prototype under validation, not commercially available.',
          demo: 'Prototype presented in a validation workshop, on a limited scope.',
        },
      },
    },
  },
};
