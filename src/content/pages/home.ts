import type { Locale } from '@/content/schema';

/**
 * Textes de la page d'accueil — registre « cabinet de conseil et d'ingénierie »
 * (positionnement : expertise, confiance, innovation ; de l'identification du
 * problème à la mise en production ; ancrage africain et portée internationale).
 *
 * Les chiffres et références issus des maquettes restent des contenus de
 * démonstration (CDC §18 / AC-11).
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
    credentials: string[];
  };
  value: {
    eyebrow: string;
    title: string;
    accent: string;
    items: { icon: string; title: string; description: string }[];
  };
  journey: {
    eyebrow: string;
    title: string;
    accent: string;
    intro: string;
    steps: {
      icon: string;
      phase: string;
      title: string;
      description: string;
      deliverables: string;
    }[];
    cta: string;
    ctaHref: string;
  };
  expertises: {
    eyebrow: string;
    title: string;
    accent: string;
    intro: string;
    all: string;
  };
  staffing: {
    eyebrow: string;
    title: string;
    accent: string;
    body: string;
    points: string[];
    cta: { label: string; href: string };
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
  engagements: {
    eyebrow: string;
    title: string;
    accent: string;
    intro: string;
    items: { icon: string; title: string; description: string }[];
    note: string;
  };
  africa: {
    eyebrow: string;
    title: string;
    accent: string;
    paragraphs: string[];
    axes: { title: string; description: string }[];
    cta: string;
  };
  pov: {
    eyebrow: string;
    title: string;
    accent: string;
    intro: string;
    items: { icon: string; title: string; description: string; href: string; linkLabel: string }[];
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
      eyebrow: 'Cabinet de conseil et d’ingénierie · Afrique et international',
      title: 'Le conseil qui décide,',
      accent: 'l’ingénierie qui livre.',
      promise:
        'Un cabinet de conseil et d’ingénierie logicielle, ancré en Afrique, tourné vers l’international.',
      lead: 'Nous accompagnons les dirigeants, les DSI et les fondateurs de l’identification d’un problème jusqu’à la mise en production : cadrage et arbitrage, architecture, développement, automatisation, transfert de compétences.',
      primary: { label: 'Demander un cadrage', href: '/contact' },
      secondary: { label: 'Notre modèle d’engagement', href: '/approche' },
      credentials: [
        'Conseil et ingénierie intégrés',
        'Une seule équipe responsable de bout en bout',
        'Ancrage africain, standards internationaux',
      ],
    },
    value: {
      eyebrow: 'Ce que nous portons',
      title: 'Trois exigences, tenues sur',
      accent: 'chaque engagement.',
      items: [
        {
          icon: 'compass',
          title: 'Un conseil qui engage',
          description:
            'Nous prenons position sur la trajectoire, les risques et les coûts. Pas un rapport de plus : une décision claire pour avancer.',
        },
        {
          icon: 'code-2',
          title: 'Une ingénierie qui livre',
          description:
            'Des équipes seniors qui conçoivent, développent et mettent en production avec vos équipes, jusqu’au transfert.',
        },
        {
          icon: 'trending-up',
          title: 'Un impact qui se mesure',
          description:
            'Des indicateurs définis avant le projet et suivis après la mise en production, sur les opérations et sur les équipes.',
        },
      ],
    },
    journey: {
      eyebrow: 'Notre parcours d’accompagnement',
      title: 'De l’identification du problème à la',
      accent: 'mise en production.',
      intro:
        'Quatre jalons, des livrables explicites à chaque étape, et une même équipe responsable du début à la fin.',
      steps: [
        {
          icon: 'compass',
          phase: '01',
          title: 'Identifier le problème',
          description:
            'Diagnostic, cadrage, arbitrage : périmètre, risques, trajectoire et décision d’engagement.',
          deliverables: 'Note de cadrage · Cartographie des risques · Décision go/no-go',
        },
        {
          icon: 'target',
          phase: '02',
          title: 'Concevoir la solution',
          description:
            'Architecture, parcours utilisateurs, modèle de livraison et plan budgétaire.',
          deliverables: 'Architecture cible · Prototype testé · Plan de livraison',
        },
        {
          icon: 'code-2',
          phase: '03',
          title: 'Construire et intégrer',
          description:
            'Itérations courtes, qualité et sécurité intégrées, intégration aux systèmes existants.',
          deliverables: 'Incréments livrés · Tests automatisés · Documentation',
        },
        {
          icon: 'rocket',
          phase: '04',
          title: 'Mettre en production et transférer',
          description:
            'Déploiement, supervision, formation, transfert de compétences et prise en charge du run.',
          deliverables: 'Mise en production · Formation · Plan de reprise et de transfert',
        },
      ],
      cta: 'Découvrir notre modèle d’engagement',
      ctaHref: '/approche',
    },
    expertises: {
      eyebrow: 'Nos expertises',
      title: 'Du diagnostic à la mise en production,',
      accent: 'une même équipe.',
      intro:
        'Conseil, ingénierie logicielle, données, automatisation et cybersécurité : nous couvrons la chaîne complète, sans rupture de responsabilité.',
      all: 'Voir les sept expertises',
    },
    staffing: {
      eyebrow: 'Offre complémentaire',
      title: 'Un besoin de profils',
      accent: 'pour une mission ?',
      body: 'En complément de nos missions de conseil et d’ingénierie, nous mettons à disposition des développeurs seniors et des leads techniques, à distance ou sur site, pour couvrir un pic de charge ou une compétence manquante.',
      points: [
        'Premiers profils proposés sous 5 jours ouvrés, selon disponibilité',
        'Régie encadrée, forfait par lot ou équipe dédiée',
        'Mêmes engagements que sur nos projets',
      ],
      cta: { label: 'Voir l’offre renfort', href: '/renfort-ingenierie' },
    },
    secteurs: {
      eyebrow: 'Nos secteurs',
      title: 'Une connaissance fine des',
      accent: 'réalités sectorielles africaines.',
      intro:
        'Chaque secteur a ses contraintes : réglementation, connectivité, paiement, talents. Nous concevons pour ces réalités, pas contre elles.',
      all: 'Voir tous les secteurs',
    },
    solutions: {
      eyebrow: 'Nos produits',
      title: 'Des produits éprouvés pour',
      accent: 'accélérer le passage en production.',
      intro:
        'Des solutions métiers et des accélérateurs issus de nos projets. Ils réduisent les délais et les risques, sans enfermer votre architecture.',
      all: 'Voir toutes les solutions',
    },
    realisations: {
      eyebrow: 'Nos réalisations',
      title: 'Des projets livrés,',
      accent: 'des résultats documentés.',
      intro:
        'Contexte, rôle exact, décisions et résultats : nos études de cas montrent comment nous travaillons, y compris sur les compromis.',
      all: 'Voir toutes les études de cas',
    },
    engagements: {
      eyebrow: 'Nos engagements',
      title: 'Des engagements vérifiables,',
      accent: 'pas des promesses.',
      intro:
        'Ils figurent au contrat et se contrôlent à chaque étape. C’est notre définition de la confiance.',
      items: [
        {
          icon: 'lock',
          title: 'Votre code, vos données',
          description:
            'Propriété intellectuelle, données et environnements vous appartiennent dès le premier jour. Aucun enfermement technologique.',
        },
        {
          icon: 'zap',
          title: 'Transparence des coûts et des délais',
          description:
            'Estimation détaillée avant engagement, suivi hebdomadaire, alerte dès qu’un écart apparaît.',
        },
        {
          icon: 'users',
          title: 'Transfert de compétences',
          description:
            'Vos équipes reprennent la main : documentation, formation et travail en binôme dès la conception.',
        },
        {
          icon: 'shield-check',
          title: 'Sécurité et confidentialité',
          description:
            'Cadre de sécurité explicite, minimisation des données et engagements contractuels de confidentialité.',
        },
        {
          icon: 'plug',
          title: 'Droit de sortie préparé',
          description:
            'Reprise par un autre prestataire préparée en amont : code, documentation et environnements livrés.',
        },
      ],
      note: 'Ces engagements sont des principes de travail. Ils sont à formaliser dans le contrat de chaque mission.',
    },
    africa: {
      eyebrow: 'Ancrage et portée',
      title: 'Ancrés en Afrique,',
      accent: 'tournés vers le monde.',
      paragraphs: [
        'Nous travaillons au Maroc et en Afrique francophone, avec des organisations internationales et des partenaires techniques sur plusieurs continents. Notre connaissance du terrain — connectivité, moyens de paiement, réglementation, langues, disponibilité des talents — change la façon de concevoir un produit.',
        'Cette exigence africaine n’est pas une limite : c’est un avantage de conception. Elle nous oblige à la sobriété, à la robustesse et à la transférabilité — trois qualités qui servent aussi nos clients internationaux.',
      ],
      axes: [
        {
          title: 'Réalités de terrain',
          description:
            'Concevoir pour des contextes réels : bande passante contrainte, mobile d’abord, interopérabilité et modes de paiement locaux.',
        },
        {
          title: 'Talents et souveraineté',
          description:
            'Faire monter en compétences les équipes locales et transférer la propriété technique, plutôt que créer une dépendance.',
        },
        {
          title: 'Standards internationaux',
          description:
            'Appliquer les exigences de qualité, de sécurité et de gouvernance attendues par les organisations internationales.',
        },
      ],
      cta: 'Découvrir le cabinet',
    },
    pov: {
      eyebrow: 'Point de vue et innovation',
      title: 'L’innovation se démontre,',
      accent: 'elle ne se déclare pas.',
      intro:
        'Nous publions nos positions, nous expérimentons dans nos produits et nous documentons ce qui marche — y compris ce qui ne marche pas.',
      items: [
        {
          icon: 'sparkles',
          title: 'IA responsable',
          description:
            'Des cas d’usage utiles, des garde-fous explicites et une gouvernance des données avant tout déploiement.',
          href: '/expertises/ia-innovation',
          linkLabel: 'Notre approche de l’IA',
        },
        {
          icon: 'database',
          title: 'Ingénierie frugale',
          description:
            'Des architectures sobres, maintenables et mesurables, pensées pour durer malgré des contraintes fortes.',
          href: '/expertises/cloud-architecture',
          linkLabel: 'Architecture et sobriété',
        },
        {
          icon: 'layers',
          title: 'Produits et laboratoire',
          description:
            'Nos produits sont nos premiers terrains d’expérimentation, avant d’être proposés à nos clients.',
          href: '/solutions',
          linkLabel: 'Voir les produits',
        },
      ],
    },
    insights: {
      eyebrow: 'Points de vue',
      title: 'Analyses et retours de terrain sur la',
      accent: 'transformation en Afrique.',
      intro:
        'Des textes courts, argumentés, écrits par ceux qui conduisent les projets : décisions, arbitrages, erreurs à éviter.',
      all: 'Voir tous les points de vue',
    },
    cta: {
      title: 'Passons de la décision à',
      accent: 'la mise en production.',
      body: 'Un échange de 30 minutes suffit pour qualifier votre enjeu, les risques et la prochaine étape utile.',
      label: 'Demander un cadrage',
      secondary: { label: 'Notre modèle d’engagement', href: '/approche' },
    },
  },
  en: {
    hero: {
      eyebrow: 'Consulting and engineering firm · Africa and beyond',
      title: 'Consulting that decides.',
      accent: 'Engineering that delivers.',
      promise:
        'A consulting and software engineering firm rooted in Africa, built for international reach.',
      lead: 'We support executives, CIOs and founders from problem identification to production: scoping and decision-making, architecture, delivery, automation and capability transfer.',
      primary: { label: 'Request a scoping', href: '/contact' },
      secondary: { label: 'How we engage', href: '/approach' },
      credentials: [
        'Consulting and engineering under one roof',
        'One team accountable end to end',
        'African roots, international standards',
      ],
    },
    value: {
      eyebrow: 'What we stand for',
      title: 'Three standards, held on',
      accent: 'every engagement.',
      items: [
        {
          icon: 'compass',
          title: 'Consulting that decides',
          description:
            'We take a position on direction, risks and costs. Not another report: a clear decision to move.',
        },
        {
          icon: 'code-2',
          title: 'Engineering that delivers',
          description:
            'Senior teams who design, build and ship alongside your people, through to handover.',
        },
        {
          icon: 'trending-up',
          title: 'Impact we can measure',
          description:
            'Indicators agreed before the project and tracked after release, on operations and on teams.',
        },
      ],
    },
    journey: {
      eyebrow: 'How we accompany you',
      title: 'From problem identification to',
      accent: 'production.',
      intro:
        'Four stages, explicit deliverables at every step, and one team accountable from start to finish.',
      steps: [
        {
          icon: 'compass',
          phase: '01',
          title: 'Identify the problem',
          description: 'Diagnosis, scoping and trade-offs: perimeter, risks, direction and go/no-go.',
          deliverables: 'Scoping note · Risk map · Go/no-go decision',
        },
        {
          icon: 'target',
          phase: '02',
          title: 'Design the solution',
          description: 'Architecture, user journeys, delivery model and budget plan.',
          deliverables: 'Target architecture · Tested prototype · Delivery plan',
        },
        {
          icon: 'code-2',
          phase: '03',
          title: 'Build and integrate',
          description:
            'Short iterations, quality and security built in, integration with your existing systems.',
          deliverables: 'Delivered increments · Automated tests · Documentation',
        },
        {
          icon: 'rocket',
          phase: '04',
          title: 'Ship and hand over',
          description:
            'Release, monitoring, training, capability transfer and run-stage support.',
          deliverables: 'Production release · Training · Handover and rollback plan',
        },
      ],
      cta: 'Explore how we engage',
      ctaHref: '/approach',
    },
    expertises: {
      eyebrow: 'Our expertise',
      title: 'From diagnosis to production,',
      accent: 'one team.',
      intro:
        'Consulting, software engineering, data, automation and cybersecurity: we cover the full chain without breaking accountability.',
      all: 'See all seven capabilities',
    },
    staffing: {
      eyebrow: 'Complementary offer',
      title: 'Need profiles',
      accent: 'for a mission?',
      body: 'Alongside our consulting and engineering engagements, we provide senior developers and tech leads, remote or on-site, to cover a peak in demand or a missing skill.',
      points: [
        'First profiles proposed within 5 business days, subject to availability',
        'Managed staff augmentation, fixed-price workstream or dedicated team',
        'The same commitments as on our projects',
      ],
      cta: { label: 'See the staffing offer', href: '/engineering-staffing' },
    },
    secteurs: {
      eyebrow: 'Industries',
      title: 'A close understanding of',
      accent: 'African sector realities.',
      intro:
        'Every sector has its constraints: regulation, connectivity, payments, talent. We design for those realities, not against them.',
      all: 'View all industries',
    },
    solutions: {
      eyebrow: 'Our products',
      title: 'Proven products to',
      accent: 'shorten time to production.',
      intro:
        'Business solutions and accelerators drawn from our projects. They cut lead time and risk without locking your architecture.',
      all: 'View all solutions',
    },
    realisations: {
      eyebrow: 'Our work',
      title: 'Delivered projects,',
      accent: 'documented results.',
      intro:
        'Context, exact role, decisions and outcomes: our case studies show how we work, trade-offs included.',
      all: 'View all case studies',
    },
    engagements: {
      eyebrow: 'Our commitments',
      title: 'Verifiable commitments,',
      accent: 'not promises.',
      intro: 'They are written into the contract and checked at every stage. That is our definition of trust.',
      items: [
        {
          icon: 'lock',
          title: 'Your code, your data',
          description:
            'Intellectual property, data and environments are yours from day one. No technical lock-in.',
        },
        {
          icon: 'zap',
          title: 'Transparent cost and schedule',
          description:
            'Detailed estimate before commitment, weekly tracking and an alert as soon as a gap appears.',
        },
        {
          icon: 'users',
          title: 'Capability transfer',
          description:
            'Your teams take over: documentation, training and pair working from day one.',
        },
        {
          icon: 'shield-check',
          title: 'Security and confidentiality',
          description:
            'An explicit security frame, data minimisation and contractual confidentiality commitments.',
        },
        {
          icon: 'plug',
          title: 'A prepared exit',
          description:
            'Transition to another provider prepared upfront: code, documentation and environments handed over.',
        },
      ],
      note: 'These commitments are working principles. They must be formalised in each engagement contract.',
    },
    africa: {
      eyebrow: 'Roots and reach',
      title: 'Rooted in Africa,',
      accent: 'built for the world.',
      paragraphs: [
        'We work in Morocco and French-speaking Africa with international organisations and technical partners across several continents. Our understanding of the ground — connectivity, payment methods, regulation, languages, talent availability — changes how we design a product.',
        'That African discipline is not a limit: it is a design advantage. It forces frugality, robustness and transferability — three qualities that also serve our international clients.',
      ],
      axes: [
        {
          title: 'Real-world constraints',
          description:
            'Designing for real contexts: constrained bandwidth, mobile first, interoperability and local payment methods.',
        },
        {
          title: 'Talent and sovereignty',
          description:
            'Upskilling local teams and transferring technical ownership rather than creating dependency.',
        },
        {
          title: 'International standards',
          description:
            'Applying the quality, security and governance requirements expected by international organisations.',
        },
      ],
      cta: 'Discover the firm',
    },
    pov: {
      eyebrow: 'Point of view and innovation',
      title: 'Innovation is demonstrated,',
      accent: 'not declared.',
      intro:
        'We publish our positions, experiment in our own products and document what works — including what does not.',
      items: [
        {
          icon: 'sparkles',
          title: 'Responsible AI',
          description:
            'Useful use cases, explicit guardrails and data governance before any deployment.',
          href: '/expertises/ai-innovation',
          linkLabel: 'Our approach to AI',
        },
        {
          icon: 'database',
          title: 'Frugal engineering',
          description:
            'Sober, maintainable and measurable architectures designed to last under real constraints.',
          href: '/expertises/cloud-architecture',
          linkLabel: 'Architecture and frugality',
        },
        {
          icon: 'layers',
          title: 'Products and lab',
          description:
            'Our products are our first testing grounds before we offer them to clients.',
          href: '/solutions',
          linkLabel: 'See the products',
        },
      ],
    },
    insights: {
      eyebrow: 'Points of view',
      title: 'Analysis and field notes on',
      accent: 'transformation in Africa.',
      intro:
        'Short, argued pieces written by the people running the projects: decisions, trade-offs and mistakes to avoid.',
      all: 'View all points of view',
    },
    cta: {
      title: 'From decision to',
      accent: 'production.',
      body: 'A 30-minute conversation is enough to qualify your challenge, its risks and the next useful step.',
      label: 'Request a scoping',
      secondary: { label: 'How we engage', href: '/approach' },
    },
  },
};
