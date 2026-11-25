import type { Locale } from '@/content/schema';

/**
 * Textes de la page « Notre approche » — modèle d'engagement de bout en bout :
 * phases, livrables, modes de collaboration, engagements contractuels et
 * gouvernance (positionnement cabinet de conseil et d'ingénierie).
 */
export type ApprocheCopy = {
  meta: { title: string; description: string };
  hero: {
    eyebrow: string;
    title: string;
    accent: string;
    lead: string;
    primary: { label: string; href: string };
    secondary: { label: string; href: string };
  };
  promise: {
    eyebrow: string;
    title: string;
    accent: string;
    intro: string;
    items: { icon: string; title: string; description: string }[];
  };
  phases: {
    eyebrow: string;
    title: string;
    accent: string;
    intro: string;
    items: {
      phase: string;
      icon: string;
      title: string;
      objective: string;
      activities: string[];
      deliverables: string[];
    }[];
  };
  modes: {
    eyebrow: string;
    title: string;
    accent: string;
    intro: string;
    columns: string[];
    items: { title: string; description: string; duration: string; ideal: string }[];
    note: string;
  };
  commitments: {
    eyebrow: string;
    title: string;
    accent: string;
    intro: string;
    items: { icon: string; title: string; description: string }[];
  };
  governance: {
    eyebrow: string;
    title: string;
    accent: string;
    intro: string;
    rituals: { cadence: string; title: string; description: string }[];
    artifactsTitle: string;
    artifacts: string[];
  };
  cta: {
    title: string;
    accent: string;
    body: string;
    label: string;
    secondary: { label: string; href: string };
  };
};

export const approcheCopy: Record<Locale, ApprocheCopy> = {
  fr: {
    meta: {
      title: 'Notre approche : un modèle d’engagement de bout en bout',
      description:
        'De l’identification du problème à la mise en production : phases, livrables, modes de collaboration, engagements contractuels et gouvernance d’Af-consulting.',
    },
    hero: {
      eyebrow: 'Notre approche',
      title: 'Un modèle d’engagement',
      accent: 'de bout en bout.',
      lead: 'Un projet réussi se joue autant sur la décision que sur le code. Nous formalisons les phases, les livrables, les rituels et les engagements pour que vous sachiez exactement ce qui se passe, quand, et sous quelle responsabilité.',
      primary: { label: 'Demander un cadrage', href: '/contact' },
      secondary: { label: 'Voir nos expertises', href: '/expertises' },
    },
    promise: {
      eyebrow: 'Nos principes',
      title: 'Trois principes',
      accent: 'non négociables.',
      intro:
        'Ils structurent chaque mission, du premier échange à la sortie du dispositif.',
      items: [
        {
          icon: 'compass',
          title: 'Décider avant de construire',
          description:
            'Un projet mal cadré coûte plus cher qu’un projet retardé. Nous refusons de démarrer sans périmètre, risques et critères de réussite explicites.',
        },
        {
          icon: 'users',
          title: 'Construire avec vos équipes',
          description:
            'Nous travaillons en binôme avec les équipes métiers et techniques : le transfert de compétences commence à la conception, pas à la livraison.',
        },
        {
          icon: 'trending-up',
          title: 'Mesurer après la mise en production',
          description:
            'La valeur se constate à l’usage. Nous fixons les indicateurs avant le projet et les suivons après le déploiement.',
        },
      ],
    },
    phases: {
      eyebrow: 'Le parcours',
      title: 'Quatre phases,',
      accent: 'des livrables explicites.',
      intro:
        'Chaque phase se termine par un livrable utilisable et une décision : continuer, ajuster ou arrêter.',
      items: [
        {
          phase: '01',
          icon: 'compass',
          title: 'Identifier le problème',
          objective:
            'Comprendre le besoin réel, les contraintes et les arbitrages avant toute dépense de construction.',
          activities: [
            'Entretiens avec les parties prenantes et les équipes opérationnelles',
            'Analyse du système existant, des données et des dépendances',
            'Cartographie des risques, des coûts et des scénarios possibles',
          ],
          deliverables: [
            'Note de cadrage et périmètre',
            'Cartographie des risques',
            'Recommandation et décision go/no-go',
          ],
        },
        {
          phase: '02',
          icon: 'target',
          title: 'Concevoir la solution',
          objective:
            'Transformer la décision en solution réaliste : architecture, parcours, plan de livraison et budget.',
          activities: [
            'Architecture cible et choix technologiques argumentés',
            'Prototype ou maquette testé avec les utilisateurs',
            'Découpage en lots, estimation et plan de livraison',
          ],
          deliverables: [
            'Architecture cible et dossier de décisions',
            'Prototype testé',
            'Plan de livraison et budget',
          ],
        },
        {
          phase: '03',
          icon: 'code-2',
          title: 'Construire et intégrer',
          objective:
            'Livrer par itérations courtes, en intégrant qualité, sécurité et systèmes existants.',
          activities: [
            'Développement itératif avec revue de code et tests automatisés',
            'Intégration aux API, aux données et aux outils existants',
            'Points hebdomadaires et démonstrations régulières',
          ],
          deliverables: [
            'Incréments livrés et démontrés',
            'Tests automatisés et documentation',
            'Suivi des risques et des écarts',
          ],
        },
        {
          phase: '04',
          icon: 'rocket',
          title: 'Mettre en production et transférer',
          objective:
            'Rendre la solution exploitable, la confier à vos équipes et sécuriser la suite.',
          activities: [
            'Déploiement, supervision et plan de retour arrière',
            'Formation, documentation et travail en binôme',
            'Définition du run, des indicateurs et des évolutions',
          ],
          deliverables: [
            'Mise en production et supervision',
            'Formation et documentation de transfert',
            'Plan de reprise, de run et d’évolution',
          ],
        },
      ],
    },
    modes: {
      eyebrow: 'Modes de collaboration',
      title: 'Un cadre adapté à',
      accent: 'votre maturité.',
      intro:
        'Selon l’état de votre réflexion et de vos équipes, nous intervenons différemment — toujours avec le même niveau d’exigence.',
      columns: ['Mode', 'Pour qui', 'Durée', 'Ce que vous obtenez'],
      items: [
        {
          title: 'Cadrage et conseil',
          description:
            'Diagnostic, arbitrage et feuille de route ; nous nous arrêtons au livrable décisionnel.',
          duration: '2 à 4 semaines',
          ideal: 'Dirigeants, DSI et fondateurs qui ont besoin d’y voir clair avant d’investir.',
        },
        {
          title: 'Forfait par livrable',
          description:
            'Périmètre et livrables engageants, prix fixé après cadrage, pilotage partagé.',
          duration: '1 à 6 mois',
          ideal: 'Organisations qui doivent sécuriser leur budget et leur calendrier.',
        },
        {
          title: 'Équipe dédiée encadrée',
          description:
            'Un noyau senior qui travaille avec vos équipes, avec un chef de mission responsable devant vous.',
          duration: 'Mission longue',
          ideal: 'Programmes de transformation et produits qui évoluent en continu.',
        },
        {
          title: 'Co-construction',
          description:
            'Nous concevons et développons avec vos équipes pour transférer immédiatement les compétences.',
          duration: 'Sur mesure',
          ideal: 'Organisations qui veulent internaliser la compétence à court terme.',
        },
      ],
      note: 'Chaque mode fait l’objet d’un contrat de mission et d’une estimation détaillée après cadrage.',
    },
    commitments: {
      eyebrow: 'Engagements contractuels',
      title: 'Ce que nous garantissons,',
      accent: 'noir sur blanc.',
      intro:
        'Ces engagements figurent au contrat et se vérifient. Ils sont notre définition de la confiance, et nous les assumons devant vous.',
      items: [
        {
          icon: 'lock',
          title: 'Votre code, vos données',
          description:
            'Propriété intellectuelle, données et environnements vous appartiennent dès le premier jour ; aucun enfermement technologique.',
        },
        {
          icon: 'zap',
          title: 'Transparence des coûts et des délais',
          description:
            'Estimation détaillée avant engagement, suivi hebdomadaire et alerte immédiate en cas d’écart.',
        },
        {
          icon: 'users',
          title: 'Transfert de compétences',
          description:
            'Documentation, formation et binôme dès la conception : vos équipes doivent pouvoir reprendre la main.',
        },
        {
          icon: 'shield-check',
          title: 'Sécurité et confidentialité',
          description:
            'Cadre de sécurité explicite, minimisation des données et engagements de confidentialité contractuels.',
        },
        {
          icon: 'plug',
          title: 'Droit de sortie préparé',
          description:
            'Code, documentation et environnements livrés pour qu’un autre prestataire puisse prendre le relais.',
        },
      ],
    },
    governance: {
      eyebrow: 'Gouvernance et rituels',
      title: 'Un pilotage qui ne vous',
      accent: 'surprend pas.',
      intro:
        'Vous savez qui décide, quand, et sur quelles informations. Rien de ce qui compte ne se découvre en fin de projet.',
      rituals: [
        {
          cadence: 'Hebdomadaire',
          title: 'Point de livraison',
          description:
            'Compte rendu de l’avancement, état des risques et prochaines décisions à prendre.',
        },
        {
          cadence: 'Mensuel',
          title: 'Comité de pilotage',
          description:
            'Bilan du lot en cours, arbitrages budgétaires et validation de la suite.',
        },
        {
          cadence: 'À chaque lot',
          title: 'Décision go/no-go',
          description:
            'Chaque phase se clôt par un livrable et une décision formalisée, y compris l’arrêt.',
        },
      ],
      artifactsTitle: 'Artefacts remis au fil du projet',
      artifacts: [
        'Note de cadrage et périmètre',
        'Architecture cible et dossier de décisions',
        'Backlog priorisé et plan de livraison',
        'Environnements, code et documentation',
        'Plan de tests et rapports de recette',
        'Plan de transfert, de run et d’évolution',
      ],
    },
    cta: {
      title: 'Commençons par',
      accent: 'un cadrage.',
      body: 'Un échange de 30 minutes pour qualifier votre enjeu, les risques et la prochaine étape utile — sans engagement.',
      label: 'Demander un cadrage',
      secondary: { label: 'Voir les expertises', href: '/expertises' },
    },
  },
  en: {
    meta: {
      title: 'How we engage: an end-to-end engagement model',
      description:
        'From problem identification to production: phases, deliverables, ways of working, contractual commitments and governance at Af-consulting.',
    },
    hero: {
      eyebrow: 'How we engage',
      title: 'An end-to-end',
      accent: 'engagement model.',
      lead: 'A successful project is decided as much as it is coded. We formalise phases, deliverables, rituals and commitments so you know exactly what happens, when, and who is accountable.',
      primary: { label: 'Request a scoping', href: '/contact' },
      secondary: { label: 'See our expertise', href: '/expertises' },
    },
    promise: {
      eyebrow: 'Our principles',
      title: 'Three non-negotiable',
      accent: 'principles.',
      intro: 'They shape every engagement, from the first conversation to handover.',
      items: [
        {
          icon: 'compass',
          title: 'Decide before building',
          description:
            'A poorly scoped project costs more than a delayed one. We do not start without an explicit perimeter, risks and success criteria.',
        },
        {
          icon: 'users',
          title: 'Build with your teams',
          description:
            'We work side by side with business and technical teams: capability transfer starts at design, not at delivery.',
        },
        {
          icon: 'trending-up',
          title: 'Measure after release',
          description:
            'Value shows up in use. We agree indicators before the project and track them after deployment.',
        },
      ],
    },
    phases: {
      eyebrow: 'The journey',
      title: 'Four phases,',
      accent: 'explicit deliverables.',
      intro:
        'Each phase ends with a usable deliverable and a decision: continue, adjust or stop.',
      items: [
        {
          phase: '01',
          icon: 'compass',
          title: 'Identify the problem',
          objective:
            'Understand the real need, constraints and trade-offs before any construction spend.',
          activities: [
            'Interviews with stakeholders and operational teams',
            'Analysis of the existing system, data and dependencies',
            'Risk map, cost scenarios and possible directions',
          ],
          deliverables: ['Scoping note and perimeter', 'Risk map', 'Recommendation and go/no-go decision'],
        },
        {
          phase: '02',
          icon: 'target',
          title: 'Design the solution',
          objective:
            'Turn the decision into a realistic solution: architecture, journeys, delivery plan and budget.',
          activities: [
            'Target architecture and argued technology choices',
            'Prototype or mock-up tested with users',
            'Work breakdown, estimate and delivery plan',
          ],
          deliverables: [
            'Target architecture and decision record',
            'Tested prototype',
            'Delivery plan and budget',
          ],
        },
        {
          phase: '03',
          icon: 'code-2',
          title: 'Build and integrate',
          objective:
            'Deliver in short iterations, embedding quality, security and existing systems.',
          activities: [
            'Iterative development with code review and automated tests',
            'Integration with APIs, data and existing tools',
            'Weekly check-ins and regular demonstrations',
          ],
          deliverables: [
            'Delivered and demonstrated increments',
            'Automated tests and documentation',
            'Risk and gap tracking',
          ],
        },
        {
          phase: '04',
          icon: 'rocket',
          title: 'Ship and hand over',
          objective: 'Make the solution operable, hand it to your teams and secure what comes next.',
          activities: [
            'Release, monitoring and rollback plan',
            'Training, documentation and pair working',
            'Run model, indicators and roadmap',
          ],
          deliverables: [
            'Production release and monitoring',
            'Training and handover documentation',
            'Run, rollback and evolution plan',
          ],
        },
      ],
    },
    modes: {
      eyebrow: 'Ways of working',
      title: 'A frame that fits',
      accent: 'your maturity.',
      intro:
        'Depending on where your thinking and your teams stand, we engage differently — with the same standard of rigour.',
      columns: ['Mode', 'Best for', 'Duration', 'What you get'],
      items: [
        {
          title: 'Scoping and advisory',
          description:
            'Diagnosis, trade-offs and roadmap; we stop at the decision deliverable.',
          duration: '2 to 4 weeks',
          ideal: 'Executives, CIOs and founders who need clarity before investing.',
        },
        {
          title: 'Fixed-price deliverable',
          description:
            'Committed perimeter and deliverables, fixed price after scoping, shared steering.',
          duration: '1 to 6 months',
          ideal: 'Organisations that need to secure budget and timeline.',
        },
        {
          title: 'Dedicated senior team',
          description:
            'A senior core working with your teams, led by an engagement manager accountable to you.',
          duration: 'Long-running',
          ideal: 'Transformation programmes and products that evolve continuously.',
        },
        {
          title: 'Co-construction',
          description:
            'We design and build with your teams to transfer capability immediately.',
          duration: 'Tailored',
          ideal: 'Organisations that want to internalise the capability quickly.',
        },
      ],
      note: 'Every mode is covered by an engagement contract and a detailed estimate after scoping.',
    },
    commitments: {
      eyebrow: 'Contractual commitments',
      title: 'What we guarantee,',
      accent: 'in writing.',
      intro:
        'These commitments sit in the contract and are verifiable. They are our definition of trust, and we stand behind them.',
      items: [
        {
          icon: 'lock',
          title: 'Your code, your data',
          description:
            'Intellectual property, data and environments are yours from day one; no technical lock-in.',
        },
        {
          icon: 'zap',
          title: 'Transparent cost and schedule',
          description:
            'Detailed estimate before commitment, weekly tracking and immediate alert on any gap.',
        },
        {
          icon: 'users',
          title: 'Capability transfer',
          description:
            'Documentation, training and pair working from design: your teams must be able to take over.',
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
            'Code, documentation and environments handed over so another provider can take over.',
        },
      ],
    },
    governance: {
      eyebrow: 'Governance and rituals',
      title: 'Steering that never',
      accent: 'surprises you.',
      intro:
        'You know who decides, when, and on what information. Nothing that matters is discovered at the end.',
      rituals: [
        {
          cadence: 'Weekly',
          title: 'Delivery review',
          description: 'Progress report, risk status and the decisions to be taken next.',
        },
        {
          cadence: 'Monthly',
          title: 'Steering committee',
          description: 'Current workstream review, budget trade-offs and approval of the next step.',
        },
        {
          cadence: 'Each workstream',
          title: 'Go/no-go decision',
          description:
            'Every phase closes with a deliverable and a formal decision — including stopping.',
        },
      ],
      artifactsTitle: 'Artefacts handed over along the way',
      artifacts: [
        'Scoping note and perimeter',
        'Target architecture and decision record',
        'Prioritised backlog and delivery plan',
        'Environments, code and documentation',
        'Test plan and acceptance reports',
        'Handover, run and evolution plan',
      ],
    },
    cta: {
      title: 'Let’s start with',
      accent: 'a scoping.',
      body: 'A 30-minute conversation to qualify your challenge, the risks and the next useful step — no commitment.',
      label: 'Request a scoping',
      secondary: { label: 'See our expertise', href: '/expertises' },
    },
  },
};
