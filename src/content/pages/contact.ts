import type { Locale } from '@/content/schema';

/**
 * Textes et données de la page Contact (maquette desktop 07).
 *
 * Les libellés d'interface du formulaire (champs, placeholders, options,
 * états, erreurs) et les libellés des encarts proviennent du namespace i18n
 * `contact` déjà fourni par le socle. Ce module apporte les textes de page
 * (hero, titres/intros de sections, CTA final), les **coordonnées de
 * démonstration** — signalées dans l'interface — et la structure des encarts
 * (icônes des modes d'échange, du processus et des raisons de nous contacter).
 *
 * Les valeurs ci-dessous sont fictives (CDC §18 / AC-11) et doivent être
 * remplacées par les coordonnées vérifiées avant la mise en production.
 */
export type ContactPageCopy = {
  meta: { title: string; description: string };
  hero: {
    eyebrow: string;
    title: string;
    accent: string;
    lead: string;
    primary: string;
    secondary: string;
  };
  form: { title: string; intro: string };
  coords: {
    title: string;
    intro: string;
    phone: string;
    phoneHref: string;
    whatsapp: string;
    whatsappHref: string;
    email: string;
    emailHref: string;
    addressLine: string;
  };
  mode: { title: string; intro: string; items: { icon: string }[] };
  process: { title: string; intro: string; items: { icon: string }[] };
  why: { title: string; items: { icon: string }[] };
  faq: { eyebrow: string; title: string; intro: string; ids: string[] };
  cta: { title: string; accent: string; body: string };
};

export const contactPageCopy: Record<Locale, ContactPageCopy> = {
  fr: {
    meta: {
      title: 'Contact : parlons de votre projet digital',
      description:
        'Échangeons sur votre projet de transformation digitale : formulaire, coordonnées, questions fréquentes et rendez-vous avec les experts BANTU-TEK.',
    },
    hero: {
      eyebrow: 'Contact',
      title: 'Parlons de',
      accent: 'votre projet',
      lead: "Vous avez un projet de transformation digitale, d’automatisation, d’innovation ou de développement de solution ? Échangeons ensemble pour transformer vos ambitions en solutions concrètes, durables et à fort impact.",
      primary: 'Remplir le formulaire',
      secondary: 'Prendre un rendez-vous',
    },
    form: {
      title: 'Envoyez-nous votre demande',
      intro:
        'Décrivez votre projet et nos experts vous recontacteront rapidement avec une proposition adaptée.',
    },
    coords: {
      title: 'Nos coordonnées',
      intro: 'Plusieurs façons simples et rapides de nous contacter.',
      phone: '+212774163585',
      phoneHref: 'tel:+212774163585',
      whatsapp: '+212774163585',
      whatsappHref: 'https://wa.me/212774163585',
      email: 'bantutekk@gmail.com',
      emailHref: 'mailto:bantutekk@gmail.com',
      addressLine: 'Imm7 Rue Moulay Rachid App 10 4 eme Etage, Hassan, Rabat, Maroc',
    },
    mode: {
      title: 'Choisissez votre mode d’échange',
      intro: 'Échangeons de la manière qui vous convient le mieux.',
      items: [{ icon: 'monitor' }, { icon: 'phone' }, { icon: 'map-pin' }],
    },
    process: {
      title: 'Notre processus d’accompagnement',
      intro: 'Un parcours clair, agile et orienté résultats.',
      items: [
        { icon: 'message-circle' },
        { icon: 'target' },
        { icon: 'code-2' },
        { icon: 'trending-up' },
      ],
    },
    why: {
      title: 'Pourquoi nous contacter ?',
      items: [{ icon: 'shield-check' }, { icon: 'zap' }, { icon: 'rocket' }],
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Questions fréquentes',
      intro: 'Retrouvez les réponses aux questions les plus courantes avant de nous contacter.',
      ids: ['q1', 'q2', 'q3', 'q4', 'q5'],
    },
    cta: {
      title: 'Réservez un appel de',
      accent: 'découverte',
      body: "Un échange de 30 minutes avec l’un de nos experts pour discuter de vos objectifs, explorer des pistes de solutions et identifier les prochaines étapes.",
    },
  },
  en: {
    meta: {
      title: 'Contact: let’s talk about your digital project',
      description:
        'Discuss your digital transformation project: request form, contact details, frequently asked questions and a conversation with BANTU-TEK experts.',
    },
    hero: {
      eyebrow: 'Contact',
      title: 'Let’s discuss',
      accent: 'your project',
      lead: 'Do you have a digital transformation, automation, innovation or product project? Let’s talk and turn your ambitions into concrete, durable, high-impact solutions.',
      primary: 'Fill in the form',
      secondary: 'Book a meeting',
    },
    form: {
      title: 'Send us your request',
      intro: 'Describe your project and our experts will get back to you quickly with a tailored proposal.',
    },
    coords: {
      title: 'Our contact details',
      intro: 'Several simple and fast ways to reach us.',
      phone: '+212774163585',
      phoneHref: 'tel:+212774163585',
      whatsapp: '+212774163585',
      whatsappHref: 'https://wa.me/212774163585',
      email: 'bantutekk@gmail.com',
      emailHref: 'mailto:bantutekk@gmail.com',
      addressLine: 'Imm7 Rue Moulay Rachid App 10 4 eme Etage, Hassan, Rabat, Morocco',
    },
    mode: {
      title: 'Choose how to talk',
      intro: 'Let’s talk in the way that suits you best.',
      items: [{ icon: 'monitor' }, { icon: 'phone' }, { icon: 'map-pin' }],
    },
    process: {
      title: 'How we work with you',
      intro: 'A clear, agile, results-driven path.',
      items: [
        { icon: 'message-circle' },
        { icon: 'target' },
        { icon: 'code-2' },
        { icon: 'trending-up' },
      ],
    },
    why: {
      title: 'Why contact us?',
      items: [{ icon: 'shield-check' }, { icon: 'zap' }, { icon: 'rocket' }],
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Frequently asked questions',
      intro: 'Answers to the most common questions before you contact us.',
      ids: ['q1', 'q2', 'q3', 'q4', 'q5'],
    },
    cta: {
      title: 'Book a',
      accent: 'discovery call',
      body: 'A 30-minute conversation with one of our experts to discuss your goals, explore solution options and identify next steps.',
    },
  },
};
