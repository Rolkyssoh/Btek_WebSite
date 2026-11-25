import type { Locale } from '@/content/schema';

/**
 * Textes des pages « Secteurs » (liste + fiches), repris des maquettes
 * desktop-pages-03. Les chemins internes sont stockés sans préfixe de langue,
 * comme dans `home.ts` ; les pages les préfixent avec la locale courante.
 *
 * Les chiffres du bandeau « opportunités par secteur » sont des ordres de
 * grandeur de démonstration : ils sont toujours affichés avec un DemoBadge.
 */

type SectionIntro = {
  eyebrow: string;
  title: string;
  accent: string;
  intro: string;
};

type CtaCopy = {
  title: string;
  accent: string;
  body: string;
  label: string;
  secondary: { label: string; href: string };
};

export type SecteursCopy = {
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
  list: SectionIntro & {
    /** Libellés de la carte secteur détaillée (composant partagé). */
    cardLabels: { painPoints: string; solutions: string; discoverPrefix: string };
  };
  opportunities: {
    eyebrow: string;
    title: string;
    accent: string;
    body: string;
    stats: {
      /** Clé de traduction du secteur concerné. */
      key: string;
      icon: string;
      label: string;
      value: string;
      description: string;
    }[];
  };
  approach: {
    eyebrow: string;
    title: string;
    accent: string;
    body: string;
    items: string[];
    ctaLabel: string;
    ctaHref: string;
  };
  cta: CtaCopy;
  detail: {
    eyebrow: string;
    breadcrumbCollection: string;
    primary: { label: string; href: string };
    secondary: { label: string; href: string };
    meta: {
      expertises: string;
      updated: string;
    };
    challenges: SectionIntro;
    useCases: SectionIntro;
    body: SectionIntro;
    relatedExpertises: SectionIntro;
    cta: CtaCopy;
  };
};

export const secteursCopy: Record<Locale, SecteursCopy> = {
  fr: {
    meta: {
      title: 'Secteurs — santé, commerce, PME, startups',
      description:
        'Une expertise sectorielle des enjeux africains : santé, commerce et distribution, restauration et hôtellerie, PME et startups. Des solutions concrètes, adaptées à votre métier.',
    },
    breadcrumbHome: 'Accueil',
    hero: {
      eyebrow: "Secteurs d'activité",
      title: 'Secteurs que nous',
      accent: 'accompagnons',
      lead: "Une transformation digitale adaptée aux enjeux spécifiques de votre industrie. Nous combinons expertise technologique, connaissance sectorielle et vision business pour concevoir des solutions qui répondent aux réalités, aux contraintes et aux opportunités de votre secteur.",
      primary: { label: 'Discutons de votre secteur', href: '/contact' },
      secondary: { label: 'Voir nos réalisations sectorielles', href: '/realisations' },
    },
    list: {
      eyebrow: 'Nos secteurs',
      title: 'Nos secteurs',
      accent: "d'intervention",
      intro:
        'Des solutions digitales concrètes pour les secteurs qui font avancer les économies africaines.',
      cardLabels: {
        painPoints: 'Points de douleur',
        solutions: 'Nos solutions',
        discoverPrefix: 'Découvrir nos solutions',
      },
    },
    opportunities: {
      eyebrow: 'Opportunités par secteur',
      title: 'Les opportunités du digital',
      accent: 'par secteur',
      body: "Des leviers de croissance concrets et mesurables pour créer plus de valeur, d'efficacité et d'impact.",
      stats: [
        {
          key: 'sante',
          icon: 'heart-pulse',
          label: 'Santé',
          value: '+40 %',
          description: "d'efficacité opérationnelle grâce à la digitalisation du parcours de soins",
        },
        {
          key: 'commerce-distribution',
          icon: 'shopping-bag',
          label: 'Commerce et distribution',
          value: '+25 %',
          description: "de croissance du chiffre d'affaires via une expérience omnicanale",
        },
        {
          key: 'restauration-hospitality',
          icon: 'utensils',
          label: 'Restauration et hôtellerie',
          value: '+30 %',
          description: "de taux d'occupation et de fidélisation client en moyenne",
        },
        {
          key: 'pme-entreprises',
          icon: 'building-2',
          label: 'PME et entreprises',
          value: '+50 %',
          description: "de productivité grâce à l'automatisation des processus",
        },
        {
          key: 'startups-scaleups',
          icon: 'rocket',
          label: 'Startups et scaleups',
          value: '×3',
          description: 'plus de vitesse de mise sur le marché et de capacité de scalabilité',
        },
      ],
    },
    approach: {
      eyebrow: 'Développement sur mesure',
      title: 'Une solution adaptée à',
      accent: 'votre secteur',
      body: "Vos processus ne ressemblent à aucun autre. Nous partons de votre réalité terrain pour concevoir un outil qui s'y intègre, plutôt qu'un modèle standard à adapter.",
      items: [
        'Analyse de vos besoins et cadrage',
        'Conception, développement et intégration',
        'Déploiement, formation et accompagnement',
        'Support et évolution continue',
      ],
      ctaLabel: 'Discuter de votre projet',
      ctaHref: '/contact',
    },
    cta: {
      title: 'Parlons de vos',
      accent: 'enjeux sectoriels',
      body: "Un projet de transformation, un défi opérationnel ou une ambition de croissance ? Échangeons sur vos besoins et construisons la solution adaptée à votre secteur.",
      label: 'Discuter de mon secteur',
      secondary: { label: 'Voir nos réalisations', href: '/realisations' },
    },
    detail: {
      eyebrow: 'Nos secteurs',
      breadcrumbCollection: 'Secteurs',
      primary: { label: 'Discuter de votre projet', href: '/contact' },
      secondary: { label: 'Tous nos secteurs', href: '/secteurs' },
      meta: {
        expertises: 'Expertises mobilisées',
        updated: 'Dernière mise à jour',
      },
      challenges: {
        eyebrow: 'Les enjeux',
        title: 'Les enjeux',
        accent: 'que nous voyons',
        intro:
          'Des contraintes qui reviennent dans la plupart des organisations du secteur, et qui structurent nos priorités.',
      },
      useCases: {
        eyebrow: "Scénarios d'usage",
        title: 'Ce que nous',
        accent: 'mettons en place',
        intro:
          'Des scénarios concrets, construits avec les équipes concernées et testés en conditions réelles.',
      },
      body: {
        eyebrow: 'Accompagnement et garde-fous',
        title: 'Notre approche',
        accent: 'du secteur',
        intro:
          'Notre lecture des enjeux, la manière dont nous intervenons et les limites que nous posons explicitement.',
      },
      relatedExpertises: {
        eyebrow: 'Expertises liées',
        title: 'Les expertises',
        accent: 'mobilisées',
        intro: 'Les compétences que nous engageons le plus souvent pour ce secteur.',
      },
      cta: {
        title: 'Un enjeu qui ressemble',
        accent: 'au vôtre ?',
        body: "Parlons de votre secteur, de vos contraintes et de la trajectoire la plus utile pour votre organisation.",
        label: 'Discuter de mon secteur',
        secondary: { label: 'Tous nos secteurs', href: '/secteurs' },
      },
    },
  },
  en: {
    meta: {
      title: 'Industries — healthcare, retail, SMEs, startups',
      description:
        'Sector expertise built for African realities: healthcare, retail and distribution, hospitality, SMEs and startups. Concrete solutions that fit the way you work.',
    },
    breadcrumbHome: 'Home',
    hero: {
      eyebrow: 'Industries',
      title: 'Industries we',
      accent: 'support',
      lead: 'Digital transformation tailored to the specific challenges of your industry. We combine technology expertise, sector knowledge and business vision to design solutions that fit your realities, constraints and opportunities.',
      primary: { label: "Let's talk about your industry", href: '/contact' },
      secondary: { label: 'View our sector case studies', href: '/case-studies' },
    },
    list: {
      eyebrow: 'Our industries',
      title: 'Our areas',
      accent: 'of intervention',
      intro: 'Concrete digital solutions for the industries driving African economies.',
      cardLabels: {
        painPoints: 'Pain points',
        solutions: 'Our solutions',
        discoverPrefix: 'Explore our',
      },
    },
    opportunities: {
      eyebrow: 'Opportunity by industry',
      title: 'The digital opportunity',
      accent: 'by industry',
      body: 'Concrete, measurable growth levers to create more value, efficiency and impact.',
      stats: [
        {
          key: 'sante',
          icon: 'heart-pulse',
          label: 'Healthcare',
          value: '+40 %',
          description: 'operational efficiency through digitalising the care pathway',
        },
        {
          key: 'commerce-distribution',
          icon: 'shopping-bag',
          label: 'Retail & distribution',
          value: '+25 %',
          description: 'revenue growth through an omnichannel experience',
        },
        {
          key: 'restauration-hospitality',
          icon: 'utensils',
          label: 'Hospitality',
          value: '+30 %',
          description: 'average occupancy and customer retention',
        },
        {
          key: 'pme-entreprises',
          icon: 'building-2',
          label: 'SMEs',
          value: '+50 %',
          description: 'productivity through process automation',
        },
        {
          key: 'startups-scaleups',
          icon: 'rocket',
          label: 'Startups & scaleups',
          value: '×3',
          description: 'faster time to market and scalability',
        },
      ],
    },
    approach: {
      eyebrow: 'Tailored development',
      title: 'A solution built for',
      accent: 'your industry',
      body: 'Your processes look like no other. We start from your operational reality to design a tool that fits it, rather than a standard model to adapt.',
      items: [
        'Needs analysis and scoping',
        'Design, development and integration',
        'Deployment, training and support',
        'Ongoing support and improvement',
      ],
      ctaLabel: 'Discuss your project',
      ctaHref: '/contact',
    },
    cta: {
      title: "Let's talk about",
      accent: 'your industry challenges',
      body: "A transformation project, an operational challenge or a growth ambition? Let's discuss your needs and build the solution that fits your industry.",
      label: 'Discuss my industry',
      secondary: { label: 'View our case studies', href: '/case-studies' },
    },
    detail: {
      eyebrow: 'Our industries',
      breadcrumbCollection: 'Industries',
      primary: { label: 'Discuss your project', href: '/contact' },
      secondary: { label: 'All industries', href: '/industries' },
      meta: {
        expertises: 'Expertise involved',
        updated: 'Last updated',
      },
      challenges: {
        eyebrow: 'Challenges',
        title: 'The challenges',
        accent: 'we see',
        intro:
          'Constraints that come up in most organisations in the sector, and that shape our priorities.',
      },
      useCases: {
        eyebrow: 'Use cases',
        title: 'What we',
        accent: 'put in place',
        intro:
          'Concrete scenarios, built with the teams involved and tested under real conditions.',
      },
      body: {
        eyebrow: 'Support and guardrails',
        title: 'Our sector',
        accent: 'approach',
        intro:
          'How we read the challenges, how we intervene and the limits we state explicitly.',
      },
      relatedExpertises: {
        eyebrow: 'Related expertise',
        title: 'Expertise',
        accent: 'involved',
        intro: 'The capabilities we most often engage for this industry.',
      },
      cta: {
        title: 'A challenge that looks',
        accent: 'like yours?',
        body: "Let's discuss your industry, your constraints and the most useful path forward for your organisation.",
        label: 'Discuss my industry',
        secondary: { label: 'All industries', href: '/industries' },
      },
    },
  },
};
