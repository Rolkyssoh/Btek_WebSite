# Contrat de développement — pages internes BANTU-TEK

Document de référence pour les développeurs des pages internes. Il décrit les
conventions, les composants partagés et les garde-fous à respecter. Le socle
(en-tête, pied de page, design system, page d'accueil, SEO, contenus) est déjà
en place et **ne doit pas être modifié** par les équipes de pages.

## 1. Stack et conventions

- **Next.js 15.5 App Router**, TypeScript strict, React Server Components par
  défaut. Un composant n'est client (`'use client'`) que s'il est interactif.
- **Tailwind CSS 4** avec les tokens sémantiques de `src/app/globals.css` :
  `bg-bg`, `bg-bg-alt`, `bg-surface`, `text-ink`, `text-ink-soft`, `text-muted`,
  `text-brand`, `border-line`, `bg-night`, `text-gold`, etc. **Ne jamais écrire
  une couleur brute** (`#…`, `bg-blue-500`) : utiliser les tokens.
- **next-intl** : `getTranslations({ locale, namespace })` côté serveur. Les
  libellés d'interface communs sont déjà dans `src/i18n/messages/{fr,en}.json`
  (namespaces `nav`, `actions`, `footer`, `contact`, `formErrors`, `a11y`,
  `demo`, `legal`, `notFound`). **Ne pas modifier ces fichiers.**
- Les textes propres à une page (titres, chapôs, sections) vont dans un module
  typé `src/content/pages/<page>.ts` exportant `Record<Locale, …>`, sur le
  modèle de `src/content/pages/home.ts`.
- Aucun `console.log` en production, aucun `any` non justifié, pas de data
  fictive supplémentaire (les contenus existants sont déjà marqués `demo`).
- Le site est **bilingue** : chaque page rendue dans `[locale]` doit produire
  du contenu dans la langue demandée, sans texte codé en dur en français.

## 2. Routes et chemins

Les fichiers de route utilisent **les segments français** ; le middleware
next-intl réécrit automatiquement les URLs anglaises (`/en/industries/...` →
`/en/secteurs/...`, `/en/case-studies/...` → `/en/realisations/...`).

| Page | Fichier de route | URL FR | URL EN |
| --- | --- | --- | --- |
| Liste expertises | `app/[locale]/expertises/page.tsx` | `/fr/expertises` | `/en/expertises` |
| Fiche expertise | `app/[locale]/expertises/[slug]/page.tsx` | `/fr/expertises/{slug}` | `/en/expertises/{slug}` |
| Liste secteurs | `app/[locale]/secteurs/page.tsx` | `/fr/secteurs` | `/en/industries` |
| Fiche secteur | `app/[locale]/secteurs/[slug]/page.tsx` | `/fr/secteurs/{slug}` | `/en/industries/{slug}` |
| Liste solutions | `app/[locale]/solutions/page.tsx` | `/fr/solutions` | `/en/solutions` |
| Fiche solution | `app/[locale]/solutions/[slug]/page.tsx` | `/fr/solutions/{slug}` | `/en/solutions/{slug}` |
| Liste réalisations | `app/[locale]/realisations/page.tsx` | `/fr/realisations` | `/en/case-studies` |
| Étude de cas | `app/[locale]/realisations/[slug]/page.tsx` | `/fr/realisations/{slug}` | `/en/case-studies/{slug}` |
| Liste insights | `app/[locale]/insights/page.tsx` | `/fr/insights` | `/en/insights` |
| Article | `app/[locale]/insights/[slug]/page.tsx` | `/fr/insights/{slug}` | `/en/insights/{slug}` |
| À propos | `app/[locale]/a-propos/page.tsx` | `/fr/a-propos` | `/en/about` |
| Contact | `app/[locale]/contact/page.tsx` | `/fr/contact` | `/en/contact` |
| Mentions légales | `app/[locale]/mentions-legales/page.tsx` | `/fr/mentions-legales` | `/en/legal-notice` |
| Confidentialité | `app/[locale]/confidentialite/page.tsx` | `/fr/confidentialite` | `/en/privacy` |
| 404 localisée | `app/[locale]/not-found.tsx` | — | — |

Utilitaires :

- `src/lib/page-paths.ts` : `pagePaths` (paires FR/EN), `href(locale, pair)`,
  `homePathFor()`.
- `src/lib/paths.ts` : `collectionPath(locale, collection)`,
  `entryPath(locale, collection, slug)`, `legalPath(locale, kind)`.
- Liens internes : `<Link href={`/${locale}/…`}>` de `next/link`. Ne pas utiliser
  la navigation localisée de next-intl pour les liens dynamiques.

## 3. Chargement des contenus (`@/content`)

```ts
import { getCollection, getEntry, getByTranslationKey, getDetailParams } from '@/content';

getCollection('expertises', locale) // entrées publiées, triées par `order`
getEntry('expertises', locale, slug) // 404 si absent → notFound()
getByTranslationKey('secteurs', locale, 'sante') // résolution d'une clé
getDetailParams('expertises') // [{ locale, slug }, …] pour generateStaticParams
```

Le frontmatter est validé par Zod au build : en cas de contenu invalide, le
build échoue avec le fichier fautif. Les images référencées existent dans
`public/images/…`.

## 4. Gabarit d'une page

```tsx
export async function generateMetadata({ params }): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    locale: locale as Locale,
    title: '…', // 50-60 caractères
    description: '…', // 140-160 caractères
    paths: pagePaths.expertises,
  });
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'nav' });
  // …
}
```

Pour les routes de détail, ajouter :

```tsx
export function generateStaticParams() {
  return getDetailParams('expertises');
}
export const dynamicParams = false;
```

Chaque page se termine par un `<CtaBand … />` et, pour les pages de détail,
inclut un JSON-LD `BreadcrumbList` (`JsonLdScript` + `breadcrumbJsonLd`).

## 5. Composants partagés à réutiliser (ne pas réécrire)

| Composant | Import | Rôle |
| --- | --- | --- |
| `Section`, `Container`, `SectionHeading`, `Eyebrow` | `@/components/ui/section` | rythme vertical, en-têtes de section (surtitre or + titre + mot accentué) |
| `Button` | `@/components/ui/button` | variantes `primary`, `secondary`, `ghost`, `night`, `outlineNight`, `link` ; tailles `sm/md/lg` ; `asChild` pour un lien |
| `Badge`, `StatusBadge` | `@/components/ui/badge` | pastilles et statut produit |
| `DemoBadge` | `@/components/ui/demo-badge` | marquage des contenus de démonstration (la mention de pied de page a été retirée) |
| `Icon` + `hasIcon` | `@/components/ui/icon` | registre d'icônes Lucide (`compass`, `code-2`, `workflow`, `cloud`, `plug`, `sparkles`, `heart-pulse`, `shopping-bag`, `utensils`, `building-2`, `rocket`, …) |
| `Breadcrumb` | `@/components/ui/breadcrumb` | fil d'Ariane accessible |
| `PageHero` | `@/components/sections/page-hero` | hero des pages internes (surtitre, titre + accent, chapô à filet, CTA, illustration) |
| `EntryHero` | `@/components/content/entry-hero` | en-tête des pages de détail (fil d'Ariane, méta, visuel) |
| `CtaBand`, `StatsBand`, `CheckList`, `ProcessSteps` | `@/components/sections/cta-band` | bandeau CTA final, chiffres clés, listes à coche, étapes |
| `ExpertiseCard`, `SecteurCard`, `SolutionCard`, `CaseCard`, `ArticleCard` | `@/components/sections/cards` | cartes des listes (s'appuient sur les entrées de contenu) |
| `MdxContent` | `@/components/content/mdx-content` | rendu du corps Markdown des fiches |

Règles de composition : un seul `<h1>` par page (fourni par `PageHero`/`EntryHero`),
hiérarchie `h2`/`h3` logique, alternance des fonds (`default` / `alt` / `night`)
d'une section à l'autre, `className` de grille pour les listes
(`grid gap-4 md:grid-cols-2 lg:grid-cols-3`).

## 6. Accessibilité (WCAG 2.2 AA)

- Contraste 4,5:1 minimum pour le texte ; ne jamais poser de texte `gold` sur
  fond clair, ni de texte `muted` sur fond sombre.
- Focus visible natif (ne pas supprimer `:focus-visible`).
- Cibles tactiles ≥ 44 px (min-h-11), libellés de formulaires permanents,
  erreurs associées en `aria-describedby`, `aria-invalid` sur les champs.
- Images : `alt` descriptif ou `alt=""` si décoratif.
- Aucune information portée par la seule couleur.

## 7. Responsive

Mobile 320–767, tablette 768–1023, desktop ≥1024. Grilles : 1 colonne en mobile,
2 en tablette, 3 en desktop sauf mention contraire. Pas de débordement
horizontal. Le contenu doit rester lisible à 320 px.

## 8. Vérification imposée

Avant de rendre la main, exécuter depuis `D:\DeepSeek_Harness\af-consulting-next` :

```
& "C:\Users\Hp\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\node\bin\node.exe" "node_modules\typescript\bin\tsc" --noEmit
```

Zéro erreur exigée. **Ne pas lancer `next build` ni `next dev`** (limites du
bac à sable + build réservé au Lead). Ne pas toucher aux fichiers hors du
périmètre d'écriture de la tâche assignée.

## 9. Périmètre interdit

`src/app/[locale]/layout.tsx`, `src/app/[locale]/page.tsx`, `src/app/globals.css`,
`src/components/layout/**`, `src/components/ui/**`, `src/components/sections/cards.tsx`,
`src/components/sections/cta-band.tsx`, `src/components/sections/page-hero.tsx`,
`src/components/brand/**`, `src/content/**` (sauf `src/content/pages/<page>.ts`
explicitement dans le périmètre), `src/i18n/**`, `src/lib/seo.tsx`, `next.config.ts`,
`package.json`, `content/**`.
