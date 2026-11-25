import type { Locale } from '@/content/schema';

/**
 * Textes des pages Réalisations (liste, étude à la une et fiche étude de cas),
 * repris des maquettes desktop-05. Les résultats chiffrés des études de cas sont
 * des contenus de démonstration : ils portent toujours un `DemoBadge`.
 */
export type RealisationsCopy = {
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
  cases: {
    eyebrow: string;
    title: string;
    accent: string;
    intro: string;
    demoNote: string;
    filterLabel: string;
    allSectors: string;
    empty: string;
    emptyCta: string;
  };
  featured: {
    eyebrow: string;
    contextTitle: string;
    solutionTitle: string;
    resultsTitle: string;
    cta: string;
  };
  metaLabels: { sector: string; duration: string; team: string; technologies: string };
  results: {
    eyebrow: string;
    title: string;
    accent: string;
    body: string;
    stats: { icon: string; value: string; label: string }[];
  };
  method: {
    eyebrow: string;
    title: string;
    accent: string;
    intro: string;
    steps: { icon: string; title: string; description: string }[];
  };
  detail: {
    storyEyebrow: string;
    contextTitle: string;
    roleTitle: string;
    approachTitle: string;
    resultTitle: string;
    resultsEyebrow: string;
    resultsTitle: string;
    resultsAccent: string;
    resultsBody: string;
    techTitle: string;
    techIntro: string;
    sectorTitle: string;
    sectorIntro: string;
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

export const realisationsCopy: Record<Locale, RealisationsCopy> = {
  fr: {
    meta: {
      title: 'Réalisations et études de cas',
      description:
        "Des projets concrets menés avec des entreprises et institutions africaines : contexte, démarche, technologies et résultats chiffrés, avec leur statut de démonstration.",
    },
    breadcrumbHome: 'Accueil',
    hero: {
      eyebrow: 'Nos réalisations',
      title: 'Réalisations &',
      accent: 'études de cas',
      lead: "Découvrez des projets concrets menés aux côtés d'entreprises et d'institutions africaines : de la digitalisation des services à l'optimisation des opérations, des solutions sur mesure qui génèrent des résultats mesurables.",
      primary: { label: 'Discutons de votre projet', href: '/contact' },
      secondary: { label: 'Voir notre approche', href: '/a-propos' },
    },
    cases: {
      eyebrow: 'Études de cas',
      title: 'Nos études',
      accent: 'de cas',
      intro:
        'Des problèmes métier réels, des réponses simples et robustes, un impact mesurable sur les opérations.',
      demoNote:
        'Résultats et références de démonstration, à confirmer avant publication.',
      filterLabel: 'Filtrer les études de cas par secteur',
      allSectors: 'Tous les secteurs',
      empty: 'Aucune étude de cas ne correspond à ce secteur pour le moment.',
      emptyCta: 'Voir toutes les études de cas',
    },
    featured: {
      eyebrow: 'Étude de cas à la une',
      contextTitle: 'Le contexte',
      solutionTitle: 'Notre solution',
      resultsTitle: 'Résultats clés',
      cta: "Découvrir l'étude complète",
    },
    metaLabels: {
      sector: 'Secteur',
      duration: 'Durée',
      team: 'Équipe',
      technologies: 'Technologies',
    },
    results: {
      eyebrow: 'Résultats',
      title: 'Des résultats concrets',
      accent: 'pour nos clients',
      body: "Des projets livrés, des équipes accompagnées et des gains mesurés sur les opérations. Les valeurs affichées relèvent d'un scénario de démonstration.",
      stats: [
        { icon: 'rocket', value: '+50', label: 'projets réalisés' },
        { icon: 'heart-pulse', value: '95 %', label: 'de clients satisfaits' },
        { icon: 'trending-up', value: '+40 %', label: "de gain d'efficacité moyen" },
        { icon: 'clock', value: '−55 %', label: 'de temps de traitement moyen' },
      ],
    },
    method: {
      eyebrow: 'Notre approche',
      title: 'Une démarche structurée,',
      accent: 'orientée résultats',
      intro:
        'Une démarche structurée, orientée résultats, pour transformer vos enjeux métier en solutions numériques à fort impact.',
      steps: [
        {
          icon: 'compass',
          title: 'Comprendre vos enjeux',
          description: 'Observer le terrain, les usages et les contraintes réelles.',
        },
        {
          icon: 'target',
          title: 'Concevoir la solution',
          description: 'Définir le périmètre utile et le parcours utilisateur.',
        },
        {
          icon: 'code-2',
          title: 'Développer et intégrer',
          description: 'Construire par étapes, avec des livraisons régulières.',
        },
        {
          icon: 'rocket',
          title: 'Déployer et accompagner',
          description: 'Mettre en service, former et faciliter l’adoption.',
        },
        {
          icon: 'trending-up',
          title: 'Mesurer et optimiser',
          description: 'Suivre les résultats et faire évoluer la solution.',
        },
      ],
    },
    detail: {
      storyEyebrow: "L'étude de cas",
      contextTitle: 'Le contexte',
      roleTitle: 'Notre rôle',
      approachTitle: 'Notre démarche',
      resultTitle: 'Le résultat',
      resultsEyebrow: 'Résultats chiffrés',
      resultsTitle: 'Des résultats',
      resultsAccent: 'mesurés',
      resultsBody:
        "Les valeurs ci-dessous relèvent d'un scénario de démonstration et seront remplacées par des mesures vérifiées avant publication.",
      techTitle: 'Technologies',
      techIntro: 'Les briques techniques mobilisées sur ce projet.',
      sectorTitle: 'Secteur lié',
      sectorIntro: 'Le secteur dans lequel cette étude de cas a été menée.',
      relatedTitle: 'Autres études de cas',
      relatedIntro: 'Des projets comparables, sur d’autres métiers.',
      relatedAll: 'Voir toutes les études de cas',
    },
    cta: {
      title: 'Et si votre projet était notre',
      accent: 'prochaine réussite ?',
      body: "Discutons de vos enjeux et imaginons ensemble une solution technologique adaptée à vos objectifs métier.",
      label: 'Discutons de votre projet',
      secondary: { label: 'Voir nos solutions', href: '/solutions' },
    },
  },
  en: {
    meta: {
      title: 'Case studies and client work',
      description:
        'Concrete projects delivered with African businesses and institutions: context, approach, technologies and measured results, with their demonstration status.',
    },
    breadcrumbHome: 'Home',
    hero: {
      eyebrow: 'Our work',
      title: 'Projects &',
      accent: 'case studies',
      lead: 'Discover concrete projects delivered alongside African businesses and institutions: from service digitalisation to operational optimisation, custom solutions that generate measurable results.',
      primary: { label: "Let's talk about your project", href: '/contact' },
      secondary: { label: 'Discover our approach', href: '/about' },
    },
    cases: {
      eyebrow: 'Case studies',
      title: 'Our',
      accent: 'case studies',
      intro:
        'Real business problems, simple and robust answers, measurable impact on operations.',
      demoNote: 'Demo results and references, to be confirmed before publication.',
      filterLabel: 'Filter case studies by industry',
      allSectors: 'All industries',
      empty: 'No case study matches this industry yet.',
      emptyCta: 'View all case studies',
    },
    featured: {
      eyebrow: 'Featured case study',
      contextTitle: 'The context',
      solutionTitle: 'Our solution',
      resultsTitle: 'Key results',
      cta: 'Read the full case study',
    },
    metaLabels: {
      sector: 'Industry',
      duration: 'Duration',
      team: 'Team',
      technologies: 'Technologies',
    },
    results: {
      eyebrow: 'Results',
      title: 'Concrete results',
      accent: 'for our clients',
      body: 'Projects delivered, teams supported and gains measured on operations. The figures shown come from a demonstration scenario.',
      stats: [
        { icon: 'rocket', value: '+50', label: 'projects delivered' },
        { icon: 'heart-pulse', value: '95 %', label: 'client satisfaction' },
        { icon: 'trending-up', value: '+40 %', label: 'average efficiency gain' },
        { icon: 'clock', value: '−55 %', label: 'average handling time' },
      ],
    },
    method: {
      eyebrow: 'Our approach',
      title: 'A structured,',
      accent: 'results-driven method',
      intro:
        'A structured, results-driven method to turn your business challenges into high-impact digital solutions.',
      steps: [
        {
          icon: 'compass',
          title: 'Understand your challenges',
          description: 'Observe the field, the actual usage and the real constraints.',
        },
        {
          icon: 'target',
          title: 'Design the solution',
          description: 'Define the useful scope and the user journey.',
        },
        {
          icon: 'code-2',
          title: 'Build and integrate',
          description: 'Deliver in stages, with regular releases.',
        },
        {
          icon: 'rocket',
          title: 'Deploy and support',
          description: 'Roll out, train and drive adoption.',
        },
        {
          icon: 'trending-up',
          title: 'Measure and improve',
          description: 'Track results and evolve the solution.',
        },
      ],
    },
    detail: {
      storyEyebrow: 'The case study',
      contextTitle: 'The context',
      roleTitle: 'Our role',
      approachTitle: 'Our approach',
      resultTitle: 'The outcome',
      resultsEyebrow: 'Measured results',
      resultsTitle: 'Measured',
      resultsAccent: 'results',
      resultsBody:
        'The figures below come from a demonstration scenario and will be replaced by verified measurements before publication.',
      techTitle: 'Technologies',
      techIntro: 'The technical building blocks used on this project.',
      sectorTitle: 'Related industry',
      sectorIntro: 'The industry in which this case study was delivered.',
      relatedTitle: 'Other case studies',
      relatedIntro: 'Comparable projects in other industries.',
      relatedAll: 'View all case studies',
    },
    cta: {
      title: 'What if your project was our',
      accent: 'next success?',
      body: "Let's discuss your challenges and design a technology solution that fits your business objectives.",
      label: "Let's talk about your project",
      secondary: { label: 'View our solutions', href: '/solutions' },
    },
  },
};
