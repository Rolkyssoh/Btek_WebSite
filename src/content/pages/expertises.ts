import type { Locale } from '@/content/schema';

/**
 * Textes des pages « Expertises » (liste + fiches), repris des maquettes
 * desktop-pages-02. Les chemins internes sont stockés sans préfixe de langue,
 * comme dans `home.ts` ; les pages les préfixent avec la locale courante.
 */

type SectionIntro = {
  eyebrow: string;
  title: string;
  accent: string;
  intro: string;
};

type SectionTitle = {
  eyebrow: string;
  title: string;
  accent: string;
};

type CtaCopy = {
  title: string;
  accent: string;
  body: string;
  label: string;
  secondary: { label: string; href: string };
};

export type ExpertisesCopy = {
  meta: {
    title: string;
    description: string;
  };
  /** Libellé du premier niveau du fil d'Ariane et du JSON-LD. */
  breadcrumbHome: string;
  hero: {
    eyebrow: string;
    title: string;
    accent: string;
    lead: string;
    primary: { label: string; href: string };
    secondary: { label: string; href: string };
  };
  list: SectionIntro;
  value: {
    eyebrow: string;
    title: string;
    accent: string;
    items: { icon: string; title: string; description: string }[];
  };
  method: SectionIntro & {
    steps: { icon: string; title: string; description: string }[];
  };
  cta: CtaCopy;
  detail: {
    eyebrow: string;
    breadcrumbCollection: string;
    primary: { label: string; href: string };
    secondary: { label: string; href: string };
    meta: {
      secteurs: string;
      updated: string;
    };
    problem: SectionTitle;
    services: SectionIntro;
    benefits: SectionIntro;
    deliverables: SectionIntro;
    body: SectionIntro;
    relatedSecteurs: SectionIntro;
    relatedRealisations: SectionIntro;
    cta: CtaCopy;
  };
};

export const expertisesCopy: Record<Locale, ExpertisesCopy> = {
  fr: {
    meta: {
      title: 'Expertises — conseil, ingénierie, automatisation',
      description:
        'Six expertises complémentaires pour concevoir, construire et moderniser vos systèmes numériques : conseil stratégique, ingénierie logicielle, cloud, intégration, automatisation et IA.',
    },
    breadcrumbHome: 'Accueil',
    hero: {
      eyebrow: 'Conseil technologique & transformation digitale',
      title: 'Nos',
      accent: 'expertises',
      lead: "Un accompagnement de bout en bout qui combine conseil stratégique, ingénierie logicielle, innovation et transformation des entreprises pour créer une valeur durable et mesurable.",
      primary: { label: 'Discutons de vos enjeux', href: '/contact' },
      secondary: { label: 'Découvrir nos expertises', href: '/expertises#expertises' },
    },
    list: {
      eyebrow: 'Notre savoir-faire',
      title: 'Six expertises complémentaires',
      accent: 'pour accélérer votre transformation',
      intro:
        'Des expertises intégrées et éprouvées pour concevoir, construire, automatiser et faire évoluer vos solutions numériques, en ligne avec vos objectifs métiers et les réalités de vos marchés.',
    },
    value: {
      eyebrow: 'La valeur pour nos clients',
      title: 'Des bénéfices concrets',
      accent: 'et durables',
      items: [
        {
          icon: 'trending-up',
          title: 'Performance',
          description: 'Des opérations plus efficaces et une meilleure productivité.',
        },
        {
          icon: 'layers',
          title: 'Scalabilité',
          description: 'Des solutions évolutives qui grandissent avec vos besoins.',
        },
        {
          icon: 'shield-check',
          title: 'Sécurité',
          description: 'Des systèmes fiables, résilients et conformes aux standards.',
        },
        {
          icon: 'target',
          title: 'Impact business',
          description: 'Une création de valeur mesurable et un avantage concurrentiel durable.',
        },
      ],
    },
    method: {
      eyebrow: 'Notre approche',
      title: 'Un accompagnement structuré,',
      accent: "de l'audit à la livraison",
      intro:
        'Une démarche pragmatique et itérative, qui sécurise vos décisions, accélère la mise en œuvre et garantit des résultats concrets et mesurables.',
      steps: [
        {
          icon: 'compass',
          title: 'Audit & Diagnostic',
          description: 'Comprendre votre contexte, vos enjeux et votre maturité digitale.',
        },
        {
          icon: 'target',
          title: 'Stratégie & Conception',
          description: 'Définir la vision, la solution cible et la feuille de route priorisée.',
        },
        {
          icon: 'code-2',
          title: 'Développement & Mise en œuvre',
          description: 'Concevoir, développer et intégrer des solutions robustes et évolutives.',
        },
        {
          icon: 'rocket',
          title: 'Déploiement & Adoption',
          description: 'Mettre en production, accompagner les équipes et assurer la prise en main.',
        },
        {
          icon: 'trending-up',
          title: 'Suivi & Amélioration',
          description: 'Mesurer la valeur, optimiser et faire évoluer la solution dans la durée.',
        },
      ],
    },
    cta: {
      title: 'Prêts à concrétiser',
      accent: 'vos ambitions digitales ?',
      body: 'Échangeons sur vos enjeux et construisons ensemble une solution sur mesure, performante et à fort impact.',
      label: 'Discutons de votre projet',
      secondary: { label: 'Voir toutes nos réalisations', href: '/realisations' },
    },
    detail: {
      eyebrow: 'Nos expertises',
      breadcrumbCollection: 'Expertises',
      primary: { label: 'Discuter de votre projet', href: '/contact' },
      secondary: { label: 'Toutes nos expertises', href: '/expertises' },
      meta: {
        secteurs: 'Secteurs concernés',
        updated: 'Dernière mise à jour',
      },
      problem: {
        eyebrow: 'Le contexte',
        title: 'Le problème',
        accent: 'métier',
      },
      services: {
        eyebrow: 'Nos prestations',
        title: 'Ce que nous',
        accent: 'faisons',
        intro: 'Des prestations cadrées, avec des livrables explicites à chaque étape.',
      },
      benefits: {
        eyebrow: 'Résultats attendus',
        title: 'Ce que vous',
        accent: 'gagnez',
        intro:
          'Des bénéfices opérationnels formulés comme des objectifs vérifiables, pas comme des promesses.',
      },
      deliverables: {
        eyebrow: 'Livrables types',
        title: 'Des livrables',
        accent: 'explicites',
        intro: 'Chaque mission produit des documents utilisables, pas une présentation de plus.',
      },
      body: {
        eyebrow: 'Aller plus loin',
        title: 'Notre approche,',
        accent: 'en détail',
        intro:
          'Le déroulé d’une mission, les points de vigilance et ce que vous obtenez concrètement.',
      },
      relatedSecteurs: {
        eyebrow: 'Secteurs liés',
        title: 'Ces enjeux dans',
        accent: 'votre secteur',
        intro:
          'Les contextes sectoriels dans lesquels cette expertise est le plus souvent mobilisée.',
      },
      relatedRealisations: {
        eyebrow: 'Réalisations liées',
        title: 'Des projets',
        accent: 'concrets',
        intro: 'Des missions comparables, avec le contexte, la démarche et les résultats.',
      },
      cta: {
        title: 'Un enjeu qui ressemble',
        accent: 'au vôtre ?',
        body: 'Parlons de votre contexte, de vos contraintes et de la trajectoire la plus utile pour votre organisation.',
        label: 'Discutons de votre projet',
        secondary: { label: 'Toutes nos expertises', href: '/expertises' },
      },
    },
  },
  en: {
    meta: {
      title: 'Expertise — consulting, engineering, automation',
      description:
        'Six complementary disciplines to design, build and modernise your digital systems: digital strategy, software engineering, cloud, integration, automation and AI.',
    },
    breadcrumbHome: 'Home',
    hero: {
      eyebrow: 'Technology consulting & digital transformation',
      title: 'Our',
      accent: 'expertise',
      lead: 'End-to-end support combining strategic consulting, software engineering, innovation and business transformation to create durable, measurable value.',
      primary: { label: "Let's talk about your challenges", href: '/contact' },
      secondary: { label: 'Explore our expertise', href: '/expertises#expertises' },
    },
    list: {
      eyebrow: 'Our know-how',
      title: 'Six complementary disciplines',
      accent: 'to accelerate your transformation',
      intro:
        'Integrated, proven expertise to design, build, automate and evolve your digital solutions, aligned with your business goals and the realities of your markets.',
    },
    value: {
      eyebrow: 'The value we deliver',
      title: 'Concrete, lasting',
      accent: 'benefits',
      items: [
        {
          icon: 'trending-up',
          title: 'Performance',
          description: 'More efficient operations and better productivity.',
        },
        {
          icon: 'layers',
          title: 'Scalability',
          description: 'Scalable solutions that grow with your needs.',
        },
        {
          icon: 'shield-check',
          title: 'Security',
          description: 'Reliable, resilient systems that meet the standards.',
        },
        {
          icon: 'target',
          title: 'Business impact',
          description: 'Measurable value creation and a lasting competitive edge.',
        },
      ],
    },
    method: {
      eyebrow: 'Our approach',
      title: 'A structured engagement,',
      accent: 'from audit to delivery',
      intro:
        'A pragmatic, iterative approach that de-risks your decisions, speeds up delivery and delivers concrete, measurable results.',
      steps: [
        {
          icon: 'compass',
          title: 'Audit & Diagnosis',
          description: 'Understand your context, challenges and digital maturity.',
        },
        {
          icon: 'target',
          title: 'Strategy & Design',
          description: 'Set the vision, the target solution and the prioritised roadmap.',
        },
        {
          icon: 'code-2',
          title: 'Build & Delivery',
          description: 'Design, develop and integrate robust, scalable solutions.',
        },
        {
          icon: 'rocket',
          title: 'Deployment & Adoption',
          description: 'Ship to production, support teams and drive adoption.',
        },
        {
          icon: 'trending-up',
          title: 'Monitoring & Improvement',
          description: 'Measure value, optimise and evolve the solution over time.',
        },
      ],
    },
    cta: {
      title: 'Ready to make your',
      accent: 'digital ambitions real?',
      body: "Let's discuss your challenges and build a tailored, high-performing solution with real impact.",
      label: "Let's talk about your project",
      secondary: { label: 'View all case studies', href: '/case-studies' },
    },
    detail: {
      eyebrow: 'Our expertise',
      breadcrumbCollection: 'Expertise',
      primary: { label: 'Discuss your project', href: '/contact' },
      secondary: { label: 'All our expertise', href: '/expertises' },
      meta: {
        secteurs: 'Related industries',
        updated: 'Last updated',
      },
      problem: {
        eyebrow: 'Context',
        title: 'The business',
        accent: 'problem',
      },
      services: {
        eyebrow: 'What we do',
        title: 'Our',
        accent: 'services',
        intro: 'Scoped services with explicit deliverables at every stage.',
      },
      benefits: {
        eyebrow: 'Expected outcomes',
        title: 'What you',
        accent: 'gain',
        intro:
          'Operational benefits stated as verifiable objectives, not as promises.',
      },
      deliverables: {
        eyebrow: 'Typical deliverables',
        title: 'Explicit',
        accent: 'deliverables',
        intro: 'Every engagement produces usable documents, not one more slide deck.',
      },
      body: {
        eyebrow: 'Go further',
        title: 'Our approach,',
        accent: 'in detail',
        intro:
          'How an engagement runs, the points to watch and what you get concretely.',
      },
      relatedSecteurs: {
        eyebrow: 'Related industries',
        title: 'These challenges in',
        accent: 'your industry',
        intro: 'The sector contexts where this expertise is most often mobilised.',
      },
      relatedRealisations: {
        eyebrow: 'Related work',
        title: 'Concrete',
        accent: 'projects',
        intro: 'Comparable engagements, with context, approach and results.',
      },
      cta: {
        title: 'A challenge that looks',
        accent: 'like yours?',
        body: "Let's discuss your context, your constraints and the most useful path forward for your organisation.",
        label: "Let's talk about your project",
        secondary: { label: 'All our expertise', href: '/expertises' },
      },
    },
  },
};
