import type { Locale } from '@/content/schema';

/**
 * Textes de l'offre « Renfort d'ingénierie » — mise à disposition de profils
 * techniques (développeurs seniors, leads, data/IA) pour une mission ou un
 * programme. L'offre reste dans le registre du cabinet : renfort senior,
 * encadré, avec les mêmes engagements que les projets.
 */
export type RenfortCopy = {
  meta: { title: string; description: string };
  hero: {
    eyebrow: string;
    title: string;
    accent: string;
    lead: string;
    primary: { label: string; href: string };
    secondary: { label: string; href: string };
    highlights: { icon: string; label: string; description: string }[];
  };
  useCases: {
    eyebrow: string;
    title: string;
    accent: string;
    intro: string;
    items: { icon: string; title: string; description: string }[];
  };
  profiles: {
    eyebrow: string;
    title: string;
    accent: string;
    intro: string;
    items: { title: string; description: string; skills: string[] }[];
    note: string;
  };
  modes: {
    eyebrow: string;
    title: string;
    accent: string;
    intro: string;
    items: { title: string; description: string; bestFor: string }[];
    note: string;
  };
  process: {
    eyebrow: string;
    title: string;
    accent: string;
    intro: string;
    steps: { step: string; title: string; description: string; detail: string }[];
  };
  guarantees: {
    eyebrow: string;
    title: string;
    accent: string;
    intro: string;
    items: { icon: string; title: string; description: string }[];
  };
  faq: {
    eyebrow: string;
    title: string;
    accent: string;
    items: { question: string; answer: string }[];
  };
  cta: {
    title: string;
    accent: string;
    body: string;
    label: string;
    secondary: { label: string; href: string };
  };
};

export const renfortCopy: Record<Locale, RenfortCopy> = {
  fr: {
    meta: {
      title: 'Renfort d’ingénierie : développeurs seniors et leads à la mission',
      description:
        'Renforcez votre équipe avec des développeurs seniors, leads techniques et profils data/IA. Mise à disposition à distance ou sur site, régie encadrée ou forfait par lot, engagement senior.',
    },
    hero: {
      eyebrow: 'Renfort d’ingénierie · Développeurs seniors et leads',
      title: 'Renforcez votre équipe,',
      accent: 'sans baisser le niveau.',
      lead: 'Un pic de charge, une compétence manquante, un poste à couvrir rapidement : nous mettons à disposition des développeurs seniors, des leads techniques et des profils data/IA qui s’intègrent à vos équipes et à vos rituels. À distance, sur site ponctuellement, pour une mission ou un programme.',
      primary: { label: 'Décrire votre besoin', href: '/contact?service=renfort' },
      secondary: { label: 'Voir les expertises', href: '/expertises' },
      highlights: [
        {
          icon: 'users',
          label: 'Profils seniors',
          description: 'Des ingénieurs expérimentés qui livrent seuls, pas des profils juniors encadrés à distance.',
        },
        {
          icon: 'clock',
          label: 'Démarrage rapide',
          description: 'Premiers profils proposés sous 5 jours ouvrés, selon disponibilité.',
        },
        {
          icon: 'globe',
          label: 'À distance ou sur site',
          description: 'Intégration à vos outils et rituels, en français et en anglais.',
        },
      ],
    },
    useCases: {
      eyebrow: 'Quand nous appeler',
      title: 'Quatre situations où un renfort',
      accent: 'change la trajectoire.',
      intro:
        'Le renfort d’ingénierie n’est pas un pis-aller : c’est un levier quand le temps, la compétence ou la continuité manquent.',
      items: [
        {
          icon: 'trending-up',
          title: 'Pic de charge',
          description:
            'Une mise en production à tenir, un backlog qui s’accumule : renforcer sans recruter dans l’urgence.',
        },
        {
          icon: 'target',
          title: 'Compétence manquante',
          description:
            'Mobile, data, cloud, intégration : une expertise ponctuelle que votre équipe ne couvre pas encore.',
        },
        {
          icon: 'users',
          title: 'Remplacement ou continuité',
          description:
            'Un départ à couvrir, une passation à sécuriser sans interrompre la livraison.',
        },
        {
          icon: 'rocket',
          title: 'Démarrage d’un produit',
          description:
            'Constituer un noyau senior le temps de recruter, puis transférer aux équipes internes.',
        },
      ],
    },
    profiles: {
      eyebrow: 'Profils disponibles',
      title: 'Des profils qui livrent,',
      accent: 'pas seulement qui codent.',
      intro:
        'Nous proposons des profils que nous encadrons ou avons déjà encadrés. Chaque mise à disposition est précédée d’un échange technique avec vous.',
      items: [
        {
          title: 'Développeur senior full-stack',
          description:
            'Applications web et mobiles, API, bases de données. Autonome sur un périmètre complet, à l’aise avec la revue de code et les tests.',
          skills: ['TypeScript', 'React / Next.js', 'Node.js', 'PostgreSQL'],
        },
        {
          title: 'Lead technique / architecte',
          description:
            'Cadre les choix techniques, structure l’équipe et garantit la qualité de livraison. Peut prendre la responsabilité technique d’un lot.',
          skills: ['Architecture', 'Revue de code', 'DevOps', 'Sécurité'],
        },
        {
          title: 'Ingénieur data / IA',
          description:
            'Pipelines de données, intégration d’API, cas d’usage IA avec garde-fous et gouvernance des données.',
          skills: ['Python', 'SQL', 'ETL', 'IA appliquée'],
        },
        {
          title: 'Développeur mobile / intégration',
          description:
            'Applications mobiles et intégrations aux systèmes existants : paiement, ERP, API tierces.',
          skills: ['Flutter / React Native', 'API', 'Paiement', 'ERP'],
        },
      ],
      note: 'Les technologies listées sont des exemples : le profil exact est validé avec vous lors du brief technique.',
    },
    modes: {
      eyebrow: 'Modalités',
      title: 'Un cadre contractuel',
      accent: 'clair.',
      intro:
        'Vous choisissez le mode de collaboration ; les engagements, eux, ne changent pas.',
      items: [
        {
          title: 'Régie encadrée',
          description:
            'Le profil travaille sous votre pilotage, avec un référent technique de notre côté et un reporting hebdomadaire.',
          bestFor: 'Équipes qui ont déjà un lead et veulent des renforts autonomes.',
        },
        {
          title: 'Forfait par lot',
          description:
            'Périmètre et livrables engageants pour un lot défini, prix fixé après brief, suivi partagé.',
          bestFor: 'Besoins cadrés où le résultat compte plus que le temps passé.',
        },
        {
          title: 'Équipe dédiée',
          description:
            'Plusieurs profils coordonnés par un chef de mission, avec engagement de continuité et transfert.',
          bestFor: 'Programmes longs, démarrage de produit ou remplacement d’une équipe.',
        },
      ],
      note: 'Facturation au jour-homme ou au forfait, selon le mode. Devis détaillé après le brief technique, sans engagement.',
    },
    process: {
      eyebrow: 'Comment ça se passe',
      title: 'Trois étapes,',
      accent: 'deux semaines maximum.',
      intro:
        'Un brief technique, des profils rencontrés par votre équipe, un démarrage encadré.',
      steps: [
        {
          step: '01',
          title: 'Brief technique',
          description:
            'Cadrage du besoin réel : périmètre, compétences, durée, mode de collaboration, contraintes de sécurité.',
          detail: '30 à 45 minutes avec un lead technique',
        },
        {
          step: '02',
          title: 'Profils proposés',
          description:
            'Nous proposons des profils disponibles et organisons les entretiens techniques avec votre équipe.',
          detail: 'Sous 5 jours ouvrés, selon disponibilité',
        },
        {
          step: '03',
          title: 'Démarrage encadré',
          description:
            'Intégration à vos outils et rituels, point de suivi hebdomadaire, référent technique dédié.',
          detail: 'Contrat, accès et onboarding formalisés',
        },
      ],
    },
    guarantees: {
      eyebrow: 'Les mêmes engagements',
      title: 'Le renfort n’est pas',
      accent: 'une exception.',
      intro:
        'Les engagements appliqués aux projets s’appliquent aussi aux mises à disposition.',
      items: [
        {
          icon: 'lock',
          title: 'Votre code, vos données, vos outils',
          description:
            'Aucune dépendance à nos environnements : le profil travaille dans les vôtres, avec vos accès et vos règles.',
        },
        {
          icon: 'shield-check',
          title: 'Confidentialité contractuelle',
          description:
            'Accord de confidentialité et clauses de sécurité adaptés à votre secteur avant le démarrage.',
        },
        {
          icon: 'zap',
          title: 'Transparence sur les coûts',
          description:
            'Tarif au jour-homme ou forfait annoncé, sans frais cachés ; toute évolution de périmètre est validée avant exécution.',
        },
        {
          icon: 'users',
          title: 'Continuité et transfert',
          description:
            'Anticipation des fins de mission, documentation et passation aux équipes internes.',
        },
        {
          icon: 'plug',
          title: 'Sortie préparée',
          description:
            'Reprise par un autre prestataire ou internalisation préparée : code, documentation et environnements livrés.',
        },
      ],
    },
    faq: {
      eyebrow: 'Questions fréquentes',
      title: 'Ce qu’on nous demande',
      accent: 'avant de démarrer.',
      items: [
        {
          question: 'Travaillez-vous à distance avec l’international ?',
          answer:
            'Oui. Nous intervenons à distance au quotidien, avec une présence ponctuelle sur site si nécessaire. Nos équipes travaillent en français et en anglais, sur les fuseaux de l’Europe et de l’Afrique.',
        },
        {
          question: 'Pouvez-vous remplacer un développeur parti rapidement ?',
          answer:
            'C’est l’un des cas d’usage les plus fréquents. Nous proposons des profils seniors capables de reprendre un code existant, avec un temps de passation documenté au contrat.',
        },
        {
          question: 'Proposez-vous des juniors moins chers ?',
          answer:
            'Non pour les missions de renfort : nous positionnons uniquement des profils seniors ou des leads. C’est ce qui garantit l’autonomie et la qualité de livraison.',
        },
        {
          question: 'Comment gérez-vous la confidentialité et les accès ?',
          answer:
            'Accord de confidentialité, clauses de sécurité et liste d’accès restreinte avant démarrage. Les profils travaillent dans vos environnements, jamais dans les nôtres.',
        },
      ],
    },
    cta: {
      title: 'Un besoin de profils',
      accent: 'à couvrir ?',
      body: 'Décrivez le périmètre, la durée et les compétences recherchées : un lead technique vous répond sous deux jours ouvrés avec des profils.',
      label: 'Décrire votre besoin',
      secondary: { label: 'Voir notre modèle d’engagement', href: '/approche' },
    },
  },
  en: {
    meta: {
      title: 'Engineering staffing: senior developers and tech leads on mission',
      description:
        'Strengthen your team with senior developers, tech leads and data/AI profiles. Remote or on-site, managed staff augmentation or fixed-price workstreams, with senior-level commitments.',
    },
    hero: {
      eyebrow: 'Engineering staffing · Senior developers and tech leads',
      title: 'Strengthen your team,',
      accent: 'without lowering the bar.',
      lead: 'A peak in demand, a missing skill, a role to cover quickly: we provide senior developers, tech leads and data/AI profiles who integrate with your teams and rituals. Remote, with occasional on-site presence, for a single mission or a programme.',
      primary: { label: 'Describe your need', href: '/contact?service=renfort' },
      secondary: { label: 'See our expertise', href: '/expertises' },
      highlights: [
        {
          icon: 'users',
          label: 'Senior profiles',
          description: 'Experienced engineers who deliver on their own — not juniors managed from a distance.',
        },
        {
          icon: 'clock',
          label: 'Fast start',
          description: 'First profiles proposed within 5 business days, subject to availability.',
        },
        {
          icon: 'globe',
          label: 'Remote or on-site',
          description: 'Embedded in your tools and rituals, in French and English.',
        },
      ],
    },
    useCases: {
      eyebrow: 'When to call us',
      title: 'Four situations where reinforcement',
      accent: 'changes the outcome.',
      intro:
        'Staff augmentation is not a fallback: it is leverage when time, skills or continuity are missing.',
      items: [
        {
          icon: 'trending-up',
          title: 'Peak in demand',
          description:
            'A release to hit, a growing backlog: reinforce without hiring under pressure.',
        },
        {
          icon: 'target',
          title: 'Missing skill',
          description:
            'Mobile, data, cloud, integration: a specific expertise your team does not cover yet.',
        },
        {
          icon: 'users',
          title: 'Replacement or continuity',
          description: 'A departure to cover, a handover to secure without pausing delivery.',
        },
        {
          icon: 'rocket',
          title: 'Product kick-off',
          description:
            'Build a senior core while you recruit, then hand over to internal teams.',
        },
      ],
    },
    profiles: {
      eyebrow: 'Available profiles',
      title: 'Profiles who deliver,',
      accent: 'not just who code.',
      intro:
        'We propose profiles we manage or have managed. Every assignment starts with a technical conversation with you.',
      items: [
        {
          title: 'Senior full-stack developer',
          description:
            'Web and mobile applications, APIs, databases. Autonomous on a full scope, comfortable with code review and testing.',
          skills: ['TypeScript', 'React / Next.js', 'Node.js', 'PostgreSQL'],
        },
        {
          title: 'Tech lead / architect',
          description:
            'Owns technical decisions, structures the team and guarantees delivery quality. Can take technical responsibility for a workstream.',
          skills: ['Architecture', 'Code review', 'DevOps', 'Security'],
        },
        {
          title: 'Data / AI engineer',
          description:
            'Data pipelines, API integration and AI use cases with guardrails and data governance.',
          skills: ['Python', 'SQL', 'ETL', 'Applied AI'],
        },
        {
          title: 'Mobile / integration developer',
          description:
            'Mobile applications and integration with existing systems: payments, ERP, third-party APIs.',
          skills: ['Flutter / React Native', 'APIs', 'Payments', 'ERP'],
        },
      ],
      note: 'Listed technologies are examples: the exact profile is agreed with you during the technical brief.',
    },
    modes: {
      eyebrow: 'Engagement models',
      title: 'A clear',
      accent: 'contractual frame.',
      intro: 'You choose the way we work together; the commitments do not change.',
      items: [
        {
          title: 'Managed staff augmentation',
          description:
            'The profile works under your direction, with a technical referent on our side and weekly reporting.',
          bestFor: 'Teams that already have a lead and want autonomous reinforcement.',
        },
        {
          title: 'Fixed-price workstream',
          description:
            'Committed scope and deliverables for a defined workstream, fixed price after briefing, shared steering.',
          bestFor: 'Scoped needs where the outcome matters more than time spent.',
        },
        {
          title: 'Dedicated team',
          description:
            'Several profiles coordinated by an engagement manager, with continuity and handover commitments.',
          bestFor: 'Long programmes, product kick-offs or replacing a team.',
        },
      ],
      note: 'Billed per person-day or fixed price depending on the model. Detailed quote after the technical brief, no commitment.',
    },
    process: {
      eyebrow: 'How it works',
      title: 'Three steps,',
      accent: 'two weeks at most.',
      intro: 'A technical brief, profiles interviewed by your team, a managed start.',
      steps: [
        {
          step: '01',
          title: 'Technical brief',
          description:
            'Scoping the real need: perimeter, skills, duration, way of working, security constraints.',
          detail: '30 to 45 minutes with a tech lead',
        },
        {
          step: '02',
          title: 'Profiles proposed',
          description:
            'We propose available profiles and organise technical interviews with your team.',
          detail: 'Within 5 business days, subject to availability',
        },
        {
          step: '03',
          title: 'Managed start',
          description:
            'Onboarding into your tools and rituals, weekly review, dedicated technical referent.',
          detail: 'Contract, access and onboarding formalised',
        },
      ],
    },
    guarantees: {
      eyebrow: 'The same commitments',
      title: 'Staffing is not',
      accent: 'an exception.',
      intro: 'The commitments we apply to projects also apply to assignments.',
      items: [
        {
          icon: 'lock',
          title: 'Your code, data and tools',
          description:
            'No dependency on our environments: the profile works in yours, with your access and rules.',
        },
        {
          icon: 'shield-check',
          title: 'Contractual confidentiality',
          description:
            'NDA and security clauses tailored to your sector before the start date.',
        },
        {
          icon: 'zap',
          title: 'Cost transparency',
          description:
            'Stated person-day rate or fixed price, no hidden fees; any scope change is approved before execution.',
        },
        {
          icon: 'users',
          title: 'Continuity and handover',
          description:
            'End-of-mission anticipation, documentation and handover to internal teams.',
        },
        {
          icon: 'plug',
          title: 'Prepared exit',
          description:
            'Transition to another provider or internalisation prepared: code, documentation and environments delivered.',
        },
      ],
    },
    faq: {
      eyebrow: 'Frequently asked',
      title: 'What clients ask',
      accent: 'before starting.',
      items: [
        {
          question: 'Do you work remotely with international clients?',
          answer:
            'Yes. We work remotely day to day, with occasional on-site presence when needed. Our teams work in French and English, across European and African time zones.',
        },
        {
          question: 'Can you replace a developer who left quickly?',
          answer:
            'It is one of the most common cases. We propose senior profiles able to take over existing code, with a documented handover period written into the contract.',
        },
        {
          question: 'Do you offer cheaper junior profiles?',
          answer:
            'Not for staffing assignments: we only position senior profiles or leads. That is what guarantees autonomy and delivery quality.',
        },
        {
          question: 'How do you handle confidentiality and access?',
          answer:
            'NDA, security clauses and a restricted access list before the start date. Profiles work in your environments, never in ours.',
        },
      ],
    },
    cta: {
      title: 'Profiles to cover',
      accent: 'a need?',
      body: 'Describe the scope, duration and skills required: a tech lead gets back to you within two business days with profiles.',
      label: 'Describe your need',
      secondary: { label: 'How we engage', href: '/approach' },
    },
  },
};
