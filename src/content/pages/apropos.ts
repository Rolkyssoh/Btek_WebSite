import type { Locale } from '@/content/schema';

/**
 * Textes de la page « À propos » (CDC §05 : mission, vision, valeurs,
 * méthodologie, profil fondateur). Repris de la maquette desktop 06.
 *
 * Les éléments biographiques et les jalons de la trajectoire sont des contenus
 * de démonstration (CDC §18 / AC-11) : ils sont signalés à l'écran et doivent
 * être remplacés par les informations réelles avant publication.
 */
export type AproposCopy = {
  meta: { title: string; description: string };
  hero: {
    eyebrow: string;
    title: string;
    accent: string;
    lead: string;
    secondary: { label: string };
  };
  axes: { icon: string; label: string; description: string }[];
  cards: {
    mission: { title: string; body: string };
    vision: { title: string; body: string };
    values: { title: string; items: string[] };
    approach: { title: string; body: string };
  };
  history: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    // founderLabel: string;
    // founderRole: string;
    imageAlt: string;
  };
  positioning: { eyebrow: string; title: string; accent: string; body: string };
  trajectory: {
    eyebrow: string;
    title: string;
    accent: string;
    intro: string;
    steps: { period: string; icon: string; title: string; body: string }[];
  };
  reasons: {
    eyebrow: string;
    title: string;
    accent: string;
    items: { icon: string; title: string; body: string }[];
  };
  team: {
    eyebrow: string;
    title: string;
    accent: string;
    intro: string;
    photoAlt: string;
    members: { initials: string; name: string; role: string; focus: string; photo?: string }[];
    note: string;
  };
  cta: {
    title: string;
    accent: string;
    body: string;
    label: string;
    secondary: { label: string };
  };
};

export const aproposCopy: Record<Locale, AproposCopy> = {
  fr: {
    meta: {
      title: 'À propos de BANTU-TEK : mission et valeurs',
      description:
        'Découvrez la mission, la vision, les valeurs et la trajectoire de BANTU-TEK, cabinet de conseil et de réalisation technologique ancré en Afrique.',
    },
    hero: {
      eyebrow: 'À propos de BANTU-TEK',
      title: 'Ancrés en Afrique.',
      accent: 'Tournés vers le monde.',
      lead: "BANTU-TEK est un cabinet de conseil et de réalisation technologique qui accompagne les populations et les organisations africaines et internationales dans leur transformation digitale, en combinant une expertise de haut niveau, une compréhension fine des réalités africaines et une vision résolument tournée vers l’impact global.",
      secondary: { label: 'Découvrir nos expertises' },
    },
    axes: [
      { icon: 'compass', label: 'Conseil stratégique', description: 'De la vision à la valeur' },
      {
        icon: 'code-2',
        label: 'Expertise technologique',
        description: 'Conception, développement et intégration',
      },
      {
        icon: 'layers',
        label: 'Transformation durable',
        description: 'Performance, impact et inclusion',
      },
      {
        icon: 'globe',
        label: 'Portée internationale',
        description: 'Des racines africaines, une ambition globale',
      },
    ],
    cards: {
      mission: {
        title: 'Notre mission',
        body: "Accélérer la transformation digitale des entreprises et des institutions en concevant des solutions technologiques utiles, performantes, inclusives et durables.",
      },
      vision: {
        title: 'Notre vision',
        body: "Être un acteur de référence du conseil et de la technologie en Afrique, reconnu pour notre capacité à générer un impact économique, social et technologique à grande échelle, en Afrique et au-delà.",
      },
      values: {
        title: 'Nos valeurs',
        items: [
          'Impact : créer une valeur durable et mesurable pour nos clients et leurs écosystèmes.',
          'Excellence : viser les plus hauts standards de qualité et de sécurité.',
          'Partenariat : construire des relations de confiance sur le long terme.',
          'Inclusion : un numérique accessible et bénéfique pour tous.',
          'Intégrité : agir avec éthique et responsabilité.',
        ],
      },
      approach: {
        title: 'Notre approche',
        body: "Une démarche intégrée, de la stratégie à la mise en œuvre, alliant conseil, conception, développement et conduite du changement, pour des solutions sur mesure, pragmatiques et orientées résultats.",
      },
    },
    history: {
      eyebrow: 'Notre histoire',
      title: 'L’histoire de BANTU-TEK',
      paragraphs: [
        "BANTU-TEK est née d’une conviction simple : l’Afrique dispose d’un potentiel immense, et la technologie est l’un des leviers les plus puissants pour le libérer.",
        "Fondée par des experts passionnés de technologies avancées et d’innovations, l’entreprise a pour ambition de mettre une expertise de niveau international mais adaptée aux réalités locales, au service des défis et des opportunités du continent, tout en construisant des ponts durables avec le reste du monde.",
      ],
      // founderLabel: 'Le fondateur',
      // founderRole: 'Fondateur & Directeur Général, BANTU-TEK',
      imageAlt:
        'Le fondateur de BANTU-TEK devant une carte du monde connectée, en échange avec son équipe.',
    },
    positioning: {
      eyebrow: 'Notre positionnement',
      title: 'Ancrage africain,',
      accent: 'vision internationale',
      body: "Un cabinet né en Afrique, profondément ancré dans ses réalités, ses défis, ses talents et ses dynamiques de croissance, et résolument ouvert sur le monde pour apporter des standards, des partenariats et des opportunités globales à nos clients et à nos écosystèmes.",
    },
    trajectory: {
      eyebrow: 'Notre trajectoire',
      title: 'Une croissance au service d’une',
      accent: 'ambition durable',
      intro:
        'Les jalons d’une aventure construite pas à pas, au rythme des besoins de nos clients.',
      steps: [
        {
          period: '2018',
          icon: 'rocket',
          title: 'La fondation',
          body: "Acquisition de nouvelles compétences, formations et mise en pratique avec la volonté première d’accompagner la transformation digitale en Afrique.",
        },
        {
          period: '2020 – 2022',
          icon: 'layers',
          title: 'La consolidation',
          body: 'Renforcement de nos expertises, veille technologique et réalisation de multiples projets structurants aux standards internationaux.',
        },
        {
          period: '2023 – 2024',
          icon: 'trending-up',
          title: 'L’accélération',
          body: 'Montée en puissance, mise en application des acquis sur de multiples projets locaux et internationaux, en remote et en présentiel pour un impact plus large et diversifié.',
        },
        {
          period: '2025 et +',
          icon: 'target',
          title: 'Nos ambitions',
          body: 'Création de BANTU-TEK avec pour objectif de devenir un leader Africain de référence, étendre notre impact à l’international et contribuer à un numérique Africain souverain, compétitif et durable.',
        },
      ],
    },
    reasons: {
      eyebrow: 'Pourquoi nous faire confiance ?',
      title: 'Les bonnes raisons de choisir',
      accent: 'BANTU-TEK',
      items: [
        {
          icon: 'shield-check',
          title: 'Une expertise éprouvée',
          body: 'Des consultants et ingénieurs expérimentés, aux standards internationaux.',
        },
        {
          icon: 'globe',
          title: 'Une connaissance fine de l’Afrique',
          body: 'Une compréhension profonde des enjeux, des contextes et des opportunités du continent.',
        },
        {
          icon: 'rocket',
          title: 'Un impact mesurable',
          body: 'Des solutions concrètes, orientées résultats, performance et création de valeur durable.',
        },
        {
          icon: 'building-2',
          title: 'Un partenaire de long terme',
          body: 'Un engagement aux côtés de nos clients, de la stratégie à l’exécution, et au-delà.',
        },
      ],
    },
    team: {
      eyebrow: 'Notre équipe',
      title: 'Des profils seniors,',
      accent: 'impliqués sur le terrain.',
      intro:
        'Une équipe resserrée de consultants et d’ingénieurs qui intervient directement sur les missions, de la décision à la mise en production.',
      photoAlt: 'Portrait de {name}',
      members: [
        {
          initials: 'JD',
          name: 'John Doe',
          role: 'Fondateur & Directeur général',
          focus: 'Stratégie, gouvernance et relation avec les dirigeants.',
          photo: '/images/apropos/founder.jpg',
        },
        {
          initials: 'AD',
          name: 'Aminata Diallo',
          role: 'Directrice conseil',
          focus: 'Cadrage, priorisation des chantiers et conduite du changement.',
          photo: '/images/team/aminata-diallo-2.jpg',
        },
        {
          initials: 'YB',
          name: 'Youssef Benali',
          role: 'Directeur ingénierie',
          focus: 'Architecture, qualité logicielle et delivery des projets.',
          photo: '/images/team/youssef-benali-2.jpg',
        },
        {
          initials: 'SM',
          name: 'Sarah Mensah',
          role: 'Lead Data & IA',
          focus: 'Socles de données, cas d’usage d’IA et industrialisation.',
          photo: '/images/team/sarah-mensah-2.jpg',
        },
      ],
      note:
        'Profils de démonstration : noms, rôles et biographies à remplacer par l’équipe réelle avant publication.',
    },
    cta: {
      title: 'Construisons ensemble',
      accent: 'le futur numérique de l’Afrique.',
      body: 'Vous avez un projet de transformation, une opportunité d’innovation ou un défi technique ? Parlons-en.',
      label: 'Demander un cadrage',
      secondary: { label: 'Voir nos expertises' },
    },
  },
  en: {
    meta: {
      title: 'About BANTU-TEK: mission and values',
      description:
        'Discover the mission, vision, values and journey of BANTU-TEK, a technology consulting and delivery firm rooted in Africa and built for the world.',
    },
    hero: {
      eyebrow: 'About BANTU-TEK',
      title: 'Rooted in Africa.',
      accent: 'Built for the World.',
      lead: 'BANTU-TEK is a technology consulting and delivery firm supporting African and international communities and organisations through digital transformation, combining senior expertise, a deep understanding of African realities and a vision firmly focused on global impact.',
      secondary: { label: 'Explore our expertise' },
    },
    axes: [
      { icon: 'compass', label: 'Strategic consulting', description: 'From vision to value' },
      {
        icon: 'code-2',
        label: 'Technology expertise',
        description: 'Design, development and integration',
      },
      {
        icon: 'layers',
        label: 'Durable transformation',
        description: 'Performance, impact and inclusion',
      },
      {
        icon: 'globe',
        label: 'International reach',
        description: 'African roots, global ambition',
      },
    ],
    cards: {
      mission: {
        title: 'Our mission',
        body: 'Accelerate the digital transformation of companies and institutions by designing technology solutions that are useful, high-performing, inclusive and durable.',
      },
      vision: {
        title: 'Our vision',
        body: 'Be a reference player in consulting and technology in Africa, recognised for our ability to generate economic, social and technological impact at scale, in Africa and beyond.',
      },
      values: {
        title: 'Our values',
        items: [
          'Impact: create durable, measurable value for our clients and their ecosystems.',
          'Excellence: aim for the highest standards of quality and security.',
          'Partnership: build trusting relationships for the long term.',
          'Inclusion: digital technology that is accessible and beneficial to everyone.',
          'Integrity: act with ethics and responsibility.',
        ],
      },
      approach: {
        title: 'Our approach',
        body: 'An integrated journey from strategy to delivery, combining consulting, design, development and change management for tailored, pragmatic and results-driven solutions.',
      },
    },
    history: {
      eyebrow: 'Our story',
      title: 'The BANTU-TEK story',
      paragraphs: [
        'BANTU-TEK was born from a simple conviction: Africa holds immense potential, and technology is one of the most powerful levers to unlock it.',
        'Founded by experts passionate about advanced technologies and innovation, the company aims to apply world-class expertise—tailored to local realities—to address the continent’s challenges and seize its opportunities, while building lasting bridges with the rest of the world.',
      ],
      // founderLabel: 'The founder',
      // founderRole: 'Founder & Chief Executive Officer, BANTU-TEK',
      imageAlt: 'The BANTU-TEK founder in front of a connected world map, discussing with his team.',
    },
    positioning: {
      eyebrow: 'Our positioning',
      title: 'African roots,',
      accent: 'global vision',
      body: 'A firm born in Africa, deeply rooted in its realities, its challenges, its talents and its growth dynamics, and firmly open to the world in order to bring global standards, partnerships and opportunities to our clients and ecosystems.',
    },
    trajectory: {
      eyebrow: 'Our journey',
      title: 'Growth in service of a',
      accent: 'durable ambition',
      intro: 'The milestones of a journey built step by step, at the pace of our clients’ needs.',
      steps: [
        {
          period: '2018',
          icon: 'rocket',
          title: 'The foundation',
          body: 'Acquiring new skills, training, and putting them into practice, with the primary goal of supporting digital transformation in Africa.',
        },
        {
          period: '2020 – 2022',
          icon: 'layers',
          title: 'Consolidation',
          body: 'Strengthening our expertise, monitoring technological developments, and executing numerous foundational projects in line with international standards.',
        },
        {
          period: '2023 – 2024',
          icon: 'trending-up',
          title: 'Acceleration',
          body: 'Scaling up, applying acquired knowledge to multiple local and international projects, both remotely and in person, for a broader and more diverse impact.',
        },
        {
          period: '2025 and beyond',
          icon: 'target',
          title: 'Our ambitions',
          body: 'BANTU-TEK is created with the goal of becoming a leading African company, expanding our global impact, and contributing to a sovereign, competitive, and sustainable digital sector in Africa.',
        },
      ],
    },
    reasons: {
      eyebrow: 'Why trust us?',
      title: 'Good reasons to choose',
      accent: 'BANTU-TEK',
      items: [
        {
          icon: 'shield-check',
          title: 'Proven expertise',
          body: 'Experienced consultants and engineers working to international standards.',
        },
        {
          icon: 'globe',
          title: 'Deep knowledge of Africa',
          body: 'A profound understanding of the continent’s challenges, contexts and opportunities.',
        },
        {
          icon: 'rocket',
          title: 'Measurable impact',
          body: 'Concrete solutions focused on results, performance and lasting value creation.',
        },
        {
          icon: 'building-2',
          title: 'A long-term partner',
          body: 'Committed alongside our clients, from strategy to execution and beyond.',
        },
      ],
    },
    team: {
      eyebrow: 'Our team',
      title: 'Senior practitioners,',
      accent: 'involved on the ground.',
      intro:
        'A focused team of consultants and engineers who work directly on engagements, from decision to production.',
      photoAlt: 'Portrait of {name}',
      members: [
        {
          initials: 'JD',
          name: 'John Doe',
          role: 'Founder & Chief Executive Officer',
          focus: 'Strategy, governance and relationships with leadership teams.',
          photo: '/images/apropos/founder.jpg',
        },
        {
          initials: 'AD',
          name: 'Aminata Diallo',
          role: 'Consulting Director',
          focus: 'Scoping, prioritisation and change management.',
          photo: '/images/team/aminata-diallo-2.jpg',
        },
        {
          initials: 'YB',
          name: 'Youssef Benali',
          role: 'Engineering Director',
          focus: 'Architecture, software quality and project delivery.',
          photo: '/images/team/youssef-benali-2.jpg',
        },
        {
          initials: 'SM',
          name: 'Sarah Mensah',
          role: 'Data & AI Lead',
          focus: 'Data foundations, AI use cases and industrialisation.',
          photo: '/images/team/sarah-mensah-2.jpg',
        },
      ],
      note:
        'Demo profiles: names, roles and bios to be replaced with the real team before publication.',
    },
    cta: {
      title: 'Let’s build together',
      accent: 'Africa’s digital future.',
      body: 'Do you have a transformation project, an innovation opportunity or a technical challenge? Let’s talk.',
      label: 'Request a scoping',
      secondary: { label: 'See our expertise' },
    },
  },
};
