import { z } from 'zod';

/**
 * Schémas de contenu — CDC §11 « Modèle éditorial ».
 *
 * Chaque entrée MDX porte un frontmatter validé au build : un contenu invalide
 * fait échouer `next build` avec le fichier fautif, conformément à
 * « Les liens entre collections sont validés au build » (§11).
 *
 * `demo: true` marque un contenu fictif ou non vérifié (CDC §18 / AC-11) :
 * les composants concernés affichent alors un badge « contenu de démonstration ».
 */

export const LOCALES = ['fr', 'en'] as const;
export type Locale = (typeof LOCALES)[number];
export const COLLECTIONS = [
  'expertises',
  'secteurs',
  'solutions',
  'realisations',
  'articles',
  'legal',
] as const;
export type CollectionName = (typeof COLLECTIONS)[number];

const isoDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'date attendue au format AAAA-MM-JJ');

const seo = z
  .object({
    title: z.string().min(10).max(70).optional(),
    description: z.string().min(50).max(170).optional(),
  })
  .default({});

const base = z.object({
  title: z.string().min(3),
  /** Slug propre à la langue : les slugs sont traduits (CDC §3). */
  slug: z
    .string()
    .min(2)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'slug en minuscules séparées par des tirets'),
  /** Identifiant de traduction partagé FR/EN (CDC §11). */
  translationKey: z.string().min(2),
  locale: z.enum(LOCALES),
  seo,
  /** Contenu fictif ou non vérifié, à remplacer avant publication. */
  demo: z.boolean().default(false),
  /** Masqué en production mais présent en préproduction (CDC §11). */
  draft: z.boolean().default(false),
  updatedAt: isoDate.optional(),
});

export const expertiseSchema = base.extend({
  order: z.number().int().nonnegative(),
  icon: z.string().min(2),
  summary: z.string().min(20).max(220),
  problem: z.string().min(40),
  services: z.array(z.string().min(3)).min(3),
  benefits: z.array(z.string().min(3)).min(3),
  deliverables: z.array(z.string().min(3)).min(2),
  relatedSecteurs: z.array(z.string()).default([]),
  relatedRealisations: z.array(z.string()).default([]),
});

export const secteurSchema = base.extend({
  order: z.number().int().nonnegative(),
  icon: z.string().min(2),
  image: z.string().startsWith('/images/'),
  imageAlt: z.string().min(5),
  summary: z.string().min(20).max(220),
  challenges: z.array(z.string().min(3)).min(2),
  useCases: z
    .array(z.object({ title: z.string().min(3), description: z.string().min(20) }))
    .min(2),
  relatedExpertises: z.array(z.string()).default([]),
});

export const solutionSchema = base.extend({
  order: z.number().int().nonnegative(),
  status: z.enum(['disponible', 'beta', 'developpement', 'prototype']),
  image: z.string().startsWith('/images/'),
  imageAlt: z.string().min(5),
  summary: z.string().min(20).max(220),
  features: z.array(z.string().min(3)).min(3),
  benefits: z.array(z.string().min(3)).min(2),
  ctaLabel: z.string().min(3).default('Demander une démo'),
});

export const realisationSchema = base.extend({
  order: z.number().int().nonnegative(),
  sector: z.string().min(2),
  image: z.string().startsWith('/images/'),
  imageAlt: z.string().min(5),
  summary: z.string().min(20).max(220),
  /** Contexte, problématique, rôle et démarche (§5 Réalisations). */
  context: z.string().min(40),
  role: z.string().min(20),
  approach: z.string().min(40),
  result: z.string().min(20),
  technologies: z.array(z.string().min(1)).min(2),
  duration: z.string().min(2),
  team: z.string().min(2),
  /** Résultats chiffrés : obligatoirement marqués `demo: true` tant qu'ils ne
   *  sont pas vérifiés (AC-11). */
  results: z
    .array(z.object({ value: z.string().min(1), label: z.string().min(3) }))
    .default([]),
  /** Publication soumise à l'autorisation du client (§5, §7.4). */
  authorized: z.boolean().default(false),
});

export const articleSchema = base.extend({
  date: isoDate,
  category: z.string().min(2),
  author: z.string().min(2),
  readingTime: z.number().int().positive(),
  image: z.string().startsWith('/images/'),
  imageAlt: z.string().min(5),
  summary: z.string().min(20).max(220),
});

export const legalSchema = base.extend({
  order: z.number().int().nonnegative().default(0),
});

export const schemas = {
  expertises: expertiseSchema,
  secteurs: secteurSchema,
  solutions: solutionSchema,
  realisations: realisationSchema,
  articles: articleSchema,
  legal: legalSchema,
} satisfies Record<CollectionName, z.ZodTypeAny>;

export type Expertise = z.infer<typeof expertiseSchema>;
export type Secteur = z.infer<typeof secteurSchema>;
export type Solution = z.infer<typeof solutionSchema>;
export type Realisation = z.infer<typeof realisationSchema>;
export type Article = z.infer<typeof articleSchema>;
export type Legal = z.infer<typeof legalSchema>;

export type EntryOf<C extends CollectionName> = {
  expertises: Expertise;
  secteurs: Secteur;
  solutions: Solution;
  realisations: Realisation;
  articles: Article;
  legal: Legal;
}[C];

export type ContentEntry<C extends CollectionName = CollectionName> = {
  collection: C;
  locale: Locale;
  /** Contenu Markdown/MDX du corps (hors frontmatter). */
  body: string;
  /** Chemin relatif du fichier source, pour les messages d'erreur. */
  source: string;
  data: EntryOf<C>;
};

export type CtaLink = {
  label: string;
  href: string;
};
