# BANTU-TEK — site vitrine

Site vitrine B2B bilingue français/anglais du cabinet technologique **BANTU-TEK**
(« We advise. We build. We transform. »), conforme au **cahier des charges v2**
(`Cahier_des_charges_v2.docx`, décision technique §18 du 24/11/2026) et aux
**7 maquettes desktop** fournies.

- **48 pages prérendues** + **18 fiches articles** rendues à la demande (PostgreSQL), 0 erreur de build.
- **Next.js 15.5 App Router**, TypeScript strict, SSG par défaut, Server Components.
- **next-intl** FR/EN avec segments d'URL traduits et slugs de fiches traduits
  (`/fr/expertises/conseil-strategie-digitale` ↔ `/en/expertises/digital-consulting`).
- Contenus **MDX versionnés** dans Git, validés par Zod au build.
- Formulaire de contact **React Hook Form + Zod**, Route Handler `POST /api/contact`.
- SEO complet : métadonnées, canonical, `hreflang` réciproque, sitemap, robots, JSON-LD, OG.
- Design system fidèle aux maquettes (navy / or / indigo, Space Grotesk + Inter),
  thème clair et sombre, WCAG 2.2 AA visé.

## Positionnement éditorial

Le site porte un positionnement de **cabinet de conseil et d'ingénierie** — à
mi-chemin entre un cabinet de conseil (décision, risques, gouvernance) et une
entreprise d'ingénierie logicielle de référence (architecture, production,
transparence). Il est structuré autour de trois valeurs :

- **Expertise** : sept expertises (dont la cybersécurité), une méthode de travail
  explicite et des livrables nommés à chaque phase.
- **Confiance** : cinq engagements vérifiables (propriété du code et des
  données, transparence des coûts et des délais, transfert de compétences,
  sécurité et confidentialité, droit de sortie préparé) et une gouvernance
  décrite (rituels, comités, décisions).
- **Innovation** : une rubrique « point de vue » (IA responsable, ingénierie
  frugale, produits et laboratoire) plutôt que des promesses.

La promesse centrale — **de l'identification du problème à la mise en
production** — est portée par le parcours en quatre phases de la page
[`/fr/approche`](src/app/[locale]/approche/page.tsx) (identify → design → build →
ship & hand over), avec les livrables attendus à chaque étape. L'ancrage
africain et la portée internationale font l'objet d'un récit dédié sur l'accueil,
et non d'une simple illustration.

### Offre complémentaire « Renfort d'ingénierie »

En complément du conseil et de l'ingénierie de projet — qui restent le cœur de
l'activité — le site présente une **offre secondaire de mise à disposition de
profils techniques** (développeurs seniors, leads, data/IA) pour une mission.
Elle est identifiable sans être mise au même niveau que le positionnement
principal :

- page dédiée [`/fr/renfort-ingenierie`](src/app/[locale]/renfort-ingenierie/page.tsx) ↔ `/en/engineering-staffing` : cas d'usage, profils,
  modalités (régie encadrée, forfait par lot, équipe dédiée), délais, process,
  engagements, FAQ ;
- bandeau **compact** « Un besoin de profils pour une mission ? » sur l'accueil,
  sous le bloc des engagements ;
- entrée « Renfort d'ingénierie » dans le méga-menu Expertises, le menu mobile
  et le pied de page ;
- type de besoin « Renfort d'ingénierie (profils) » dans le formulaire de
  contact, avec préremplissage par `?service=renfort`.

> ⚠️ **Site de démonstration** : les textes, chiffres, références clients,
> coordonnées et statuts produits issus des maquettes sont provisoires. Chaque
> entrée concernée porte `demo: true` et un badge « démo » s'affiche sur le site.
> L'inventaire complet de ce qui doit être remplacé avant publication est dans
> [`docs/CONTENUS-A-REMPLACER.md`](docs/CONTENUS-A-REMPLACER.md).

### Blog éditorial

Le blog [`/fr/blog`](src/app/[locale]/blog/page.tsx) ↔ `/en/blog` reprend la
structure d'un blog de contenu : article à la une, sections par thématique
(Transformation digitale, Cybersécurité, IA & Data) avec grille de cartes,
liens vers les pages de thématique, et colonne latérale (thématiques, encart
« recevoir nos analyses », réseaux, articles « gros plan »). Les pages de
thématique sont prérendues (`/fr/blog/categorie/{key}`) et les articles restent
des contenus de démonstration (`demo: true`).

### Espace de gestion des articles (`/admin`)

Un espace réservé à l'équipe éditoriale permet de gérer les articles du blog :

- **liste** des articles avec statut (publié / brouillon / incomplet), langues, thématique et date ;
- **création** d'un article bilingue (FR + EN) : titre, slug, résumé, titres/descriptions SEO, corps Markdown, image, texte alternatif, thématique, date, temps de lecture ;
- **modification** des mêmes champs (le slug reste figé après création) ;
- **brouillon** : un article en brouillon n'apparaît ni sur le blog, ni dans les insights, ni dans le sitemap ;
- **publication / dépublication** par simple case à cocher ;
- **suppression** avec confirmation, qui retire les versions FR et EN ;
- validation Zod côté serveur et revalidation des pages publiques après chaque enregistrement.

Accès : `http://localhost:3000/admin` (redirige vers `/admin/login`). Authentification par mot de passe unique (`ADMIN_PASSWORD`), session signée de 8 h. `/admin` est exclu du sitemap et interdit dans `robots.txt`.

> **Stockage** : les articles sont stockés dans **PostgreSQL** via **Prisma** (modèle `Article`, une ligne par langue, `translationKey` partagé, `draft` pour les brouillons). Les migrations sont versionnées dans `prisma/migrations/` ; les 18 articles de démonstration peuvent être réimportés depuis `prisma/seed/articles/` (`pnpm db:seed`). L'espace de gestion nécessite donc une base accessible **au build et à l'exécution**. L'authentification mono-utilisateur convient à une démonstration ; pour plusieurs éditeurs, brancher un fournisseur d'identité (Auth.js/OIDC).

### Base de données (PostgreSQL / Prisma)

```
prisma/
  schema.prisma              # modèle Article + index (locale, draft, date)
  migrations/                # historisation SQL
  seed/articles/{fr,en}/     # fixtures MDX de démonstration (import initial)
src/lib/prisma.ts            # client Prisma partagé
src/lib/articles.ts          # lecture publique (brouillons exclus)
src/lib/admin/articles.ts    # lecture/écriture de l'espace de gestion
```

Commandes :

```bash
pnpm db:migrate   # applique les migrations (production)
pnpm db:seed      # importe les fixtures dans la base
pnpm db:studio    # explorateur Prisma
```

Les fiches articles sont rendues **à la demande** (les brouillons et publications sont revalidés immédiatement par l'admin) ; le reste du site reste prérendu. Le build a besoin de `DATABASE_URL` pour les pages qui listent les articles (blog, insights, accueil, sitemap).

> Sur ce poste de démonstration, un PostgreSQL portable tourne sur `127.0.0.1:5433` (binaires dans `D:\DeepSeek_Harness\pg`, donnée dans `pg\data`). Le relancer si nécessaire : `pg\pgsql\bin\postgres.exe -D pg\data -p 5433`. En production, utiliser un PostgreSQL managé (Neon, Supabase, RDS…) et `pnpm db:migrate`.

## Démarrage

```bash
pnpm install
cp .env.example .env.local   # puis renseigner les variables
pnpm db:migrate              # crée le schéma dans PostgreSQL
pnpm db:seed                 # importe les articles de démonstration
pnpm dev                     # http://localhost:3000 → redirige vers /fr
pnpm build && pnpm start     # build de production
```

Prérequis : Node ≥ 20.9, pnpm 11, **PostgreSQL** accessible via `DATABASE_URL`.

### Variables d'environnement

| Variable | Rôle |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | URL publique (canonical, sitemap, OG). Défaut : `https://www.bantu-tek.com` |
| `RESEND_API_KEY` | Clé Resend. **Absente** : le formulaire fonctionne, la demande est journalisée sans données personnelles et la réponse reste un succès. |
| `CONTACT_TO_EMAIL` / `CONTACT_FROM_EMAIL` | Destinataire et expéditeur des demandes. |
| `CONTACT_RATE_LIMIT_MAX` / `CONTACT_RATE_LIMIT_WINDOW_MS` | Limitation de débit (défauts : 5 requêtes / 10 min / IP). |
| `NEXT_PUBLIC_DEMO_CONTENT` | `1` (défaut) affiche les badges et mentions de démonstration ; passer à `0` après remplacement des contenus. |
| `DATABASE_URL` | Connexion PostgreSQL utilisée par Prisma (build, pages articles, espace de gestion). |
| `ADMIN_PASSWORD` | Mot de passe de l'espace `/admin`. Sans valeur, la connexion indique que l'espace n'est pas configuré. |
| `ADMIN_SESSION_SECRET` | Secret de signature du cookie de session (recommandé, 32 octets aléatoires). |
| `ADMIN_COOKIE_SECURE` | `1` en production HTTPS (cookie `Secure`). `0` en local. |

## Vérifications

```bash
pnpm check:all      # TypeScript strict + validation des contenus (Zod, parité FR/EN, références)
pnpm test:contact   # 17 tests node:test : validation, honeypot, téléphone, rate-limit, statuts HTTP
pnpm check:content  # validation des seuls contenus
powershell -File scripts/a11y.ps1    # 13 contrôles clavier / ARIA (nécessite Edge)
powershell -File scripts/audit.ps1   # audit axe-core WCAG 2.2 AA + LCP/CLS/TBT (nécessite Edge)
powershell -File scripts/admin-test.ps1  # parcours de gestion : connexion, création brouillon, publication, suppression (11 contrôles)
```

Résultats actuels : `check:all` **0 erreur**, `test:contact` **17/17**, contenus
**36 entrées de contenu fichier** validées (les articles sont en base), **1 avertissement attendu** (identité légale de démonstration), audit axe-core **0 violation sur 20 pages**, LCP médian **136 ms**, **CLS 0**, parcours de gestion **11/11**.

> Le contrôle TypeScript et la validation des contenus sont exécutés hors du
> build (`typescript.ignoreBuildErrors`). C'est volontaire : l'environnement
> d'exécution de ce poste interdit les processus enfants, que Next.js utilise
> pour son vérificateur de types. En CI classique, retirez ces options de
> `next.config.ts` ou lancez `pnpm check:all` avant `pnpm build`.

## Structure

```
prisma/                      # schéma, migrations et fixtures de la base articles
  schema.prisma              # modèle Article (FR/EN, brouillons)
  migrations/                # migrations SQL versionnées
  seed/articles/{fr,en}/     # 18 fixtures MDX de démonstration (import initial)
content/                     # contenus MDX versionnés (expertises, solutions, legal)
  expertises/{fr,en}/        # 7 expertises (dont cybersécurité)
  secteurs/{fr,en}/          # référentiel interne (pages retirées du site)
  solutions/{fr,en}/         # 4 produits
  legal/{fr,en}/             # mentions légales, confidentialité (publiées, identité de démonstration)
src/
  app/[locale]/              # routes localisées (voir tableau ci-dessous)
  app/admin/                 # espace de gestion des articles (hors localisation)
  app/api/contact/route.ts   # Route Handler du formulaire
  components/
    layout/                  # en-tête sticky + mega menus, pied de page, thème, langue
    ui/                      # design system (Button, Badge, Section, Icon…)
    sections/                # hero, cartes, bandeaux CTA, sections par page
    content/                 # rendu MDX, en-tête de fiche
  content/                   # chargement + schémas Zod + textes de page
  features/contact/          # formulaire client + FAQ
  i18n/                      # routage next-intl, messages d'interface
  lib/                       # SEO, chemins, alternates, contact-schema, rate-limit
public/images/               # visuels extraits des maquettes (voir docs/assets.md)
docs/                        # contrat de dev, recette, contenus à remplacer, captures
scripts/                     # validation de contenu, tests, captures d'écran
```

## Routes et internationalisation

| Page | FR | EN |
| --- | --- | --- |
| Accueil | `/fr` | `/en` |
| Expertises | `/fr/expertises` | `/en/expertises` |
| Fiche expertise | `/fr/expertises/{slug}` | `/en/expertises/{slug}` |
| Solutions | `/fr/solutions` | `/en/solutions` |
| Insights | `/fr/insights` | `/en/insights` |
| Blog | `/fr/blog` | `/en/blog` |
| Blog — thématique | `/fr/blog/categorie/{key}` | `/en/blog/categorie/{key}` |
| Gestion des articles (interne) | `/admin` (non localisé, exclu du sitemap et de l'indexation) | `/admin` |
| Renfort d'ingénierie | `/fr/renfort-ingenierie` | `/en/engineering-staffing` |
| Approche | `/fr/approche` | `/en/approach` |
| À propos | `/fr/a-propos` | `/en/about` |
| Contact | `/fr/contact` | `/en/contact` |
| Légales | `/fr/mentions-legales`, `/fr/confidentialite` | `/en/legal-notice`, `/en/privacy` |

- Les **slugs de fiches sont traduits** (ex.
  `/fr/expertises/conseil-strategie-digitale` ↔
  `/en/expertises/digital-consulting`) et reliés par `translationKey` dans le
  frontmatter.
- Le sélecteur de langue pointe vers la page équivalente (vérifié sur les fiches),
  via `src/lib/route-map.ts` (carte FR ⇄ EN) et `src/lib/alternates.ts` (client).
- Le middleware next-intl réécrit les URLs anglaises vers les fichiers de route
  français ; les liens sortants utilisent les URLs canoniques de chaque langue.

## Contenus

Chaque fiche est un fichier MDX avec frontmatter validé par Zod
(`src/content/schema.ts`) : titre, slug, `translationKey`, `locale`, `demo`,
`draft`, `seo`, champs structurés de la collection, puis corps Markdown.

- **Validation au build** : un frontmatter invalide fait échouer le build avec le
  fichier fautif ; `pnpm check:content` vérifie en plus la parité FR/EN, les
  références croisées (`relatedSecteurs`, `relatedExpertises`) et la
  présence des images.
- **Brouillons** : `draft: true` exclut l'entrée du site. Les pages légales sont
  publiées avec l'identité de démonstration fournie (John Doe, Rabat, Vercel) :
  elles restent marquées `demo: true` et portent une note de version de
  démonstration jusqu'à la fourniture de l'identité juridique réelle et la
  validation par un juriste (voir `docs/CONTENUS-A-REMPLACER.md` §3.4 et §7.2).
- **Démonstration** : `demo: true` affiche le badge « démo » (chiffres, cas,
  coordonnées). Voir la procédure de bascule dans `docs/CONTENUS-A-REMPLACER.md`.
- **Secteurs retirés du site** : la section Secteurs (pages, navigation, pied de
  page, accueil, sitemap) a été retirée et n'est **pas indexée** ; les fichiers
  `content/secteurs/` sont conservés comme référentiel interne pour les libellés
  des études de cas et le champ « secteur » du formulaire. La section est laissée
  réactivable (données et composants conservés) si la décision évolue.
- **Réalisations retirées** : la page Réalisations, ses études de cas et tout
  leur contenu ont été supprimés (routes, liens de navigation, bloc d'accueil,
  CTA et sitemap nettoyés). Les appels à l'action renvoient désormais vers les
  expertises ou le modèle d'engagement.
- **Section « Nos produits » retirée de l'accueil uniquement** : le bloc
  Solutions n'est plus affiché sur la page d'accueil ; les pages
  `/fr/solutions`, la navigation et le pied de page sont conservés.

## Formulaire de contact

`POST /api/contact` (Route Handler, `runtime = 'nodejs'`, `Cache-Control: no-store`) :

| Cas | Réponse |
| --- | --- |
| Envoi accepté | `200 { delivered: boolean }` |
| JSON invalide / trop volumineux (> 24 Ko) | `400` |
| Validation échouée | `422 { errors: { champ: message } }` |
| Limitation de débit | `429` + `Retry-After` |
| Fournisseur email indisponible | `503` |
| Erreur interne | `500` |

Mesures : validation Zod côté serveur (obligatoire), honeypot (réponse factice
sans envoi), limitation de débit par IP (fenêtre glissante en mémoire, limite
documentée pour une instance unique), aucun détail interne dans les réponses,
secrets uniquement côté serveur, aucune donnée médicale demandée.

## SEO et mesure

- Métadonnées uniques par page (`buildMetadata`, `src/lib/seo.tsx`), canonical,
  `hreflang` réciproque fr/en + `x-default` vérifiés sur les fiches.
- `sitemap.xml` bilingue (25,9 Ko) avec alternatives de langue, `robots.txt`.
- JSON-LD : `Organization`, `WebSite`, `BreadcrumbList`, `Article` (selon contenu réel).
- Images AVIF/WebP via `next/image`, dimensions explicites, `priority` sur le hero.
- Polices auto-hébergées (`next/font/local`, Space Grotesk + Inter, sous-ensembles latins).
- `NEXT_PUBLIC_DEMO_CONTENT=1` : aucune mesure d'audience n'est active ; les
  outils non essentiels doivent être branchés après mise en place du consentement (CDC §13).

## Design system

- Tokens dans `src/app/globals.css` (`@theme`) : navy `#0A1628`, or `#D4A853`,
  indigo de marque `#2B2EA8`, émeraude, ivoire, terracotta, surfaces violet-gris
  reprenant la teinte des maquettes. Les composants n'utilisent que la couche
  sémantique (`bg-bg`, `text-ink`, `text-brand`, `border-line`…).
- Composants : `Button`, `Badge`, `StatusBadge`, `Section`, `SectionHeading`,
  `Icon` (registre Lucide), `Breadcrumb`, `DemoBadge`, `PageHero`, `EntryHero`,
  `CtaBand`, `StatsBand`, `CheckList`, `ProcessSteps`, cartes, `MdxContent`.
- Thème : préférence système au premier chargement, choix utilisateur persistant
  **sans flash** (script inline dans `src/app/[locale]/layout.tsx`),
  `prefers-reduced-motion` respecté.
- **Motion** : le tiroir de navigation mobile est animé avec `motion/react`
  (`AnimatePresence`), et l'animation est désactivée si l'utilisateur préfère
  réduire les mouvements (CDC §08).

## Captures de recette

Captures 1440 px (et mobile 390 px) générées sur le build de production, dans
[`docs/captures/`](docs/captures/) :

| Page | Aperçu |
| --- | --- |
| Accueil FR | ![Accueil FR](docs/captures/accueil-fr.jpg) |
| Accueil EN | ![Accueil EN](docs/captures/accueil-en.jpg) |
| Expertises | ![Expertises](docs/captures/expertises-fr.jpg) |
| Cybersécurité | ![Cybersécurité](docs/captures/cybersecurite-fr.jpg) |
| Blog | ![Blog](docs/captures/blog-fr.jpg) |
| Blog — thématique | ![Blog thématique](docs/captures/blog-categorie-fr.jpg) |
| Espace de gestion | ![Espace de gestion](docs/captures/admin-articles.jpg) |
| Réalisations | retiré : page et contenu supprimés |
| Approche | ![Approche](docs/captures/approche-fr.jpg) |
| Renfort d'ingénierie | ![Renfort d'ingénierie](docs/captures/renfort-ingenierie-fr.jpg) |
| Contact | ![Contact](docs/captures/contact-fr.jpg) |

Les captures pleine page des autres pages (solutions, à propos, insights, 404,
mobile) sont dans le même dossier. La recette détaillée (AC-01 → AC-12) est dans
[`docs/RECETTE.md`](docs/RECETTE.md).

## Déploiement

Cible recommandée : **Vercel** (runtime Next.js) + **PostgreSQL managé**
(Neon, Supabase, Vercel Postgres, RDS…). Le build interroge la base (blog,
insights, sitemap) : la base doit donc être créée, migrée et seedée **avant**
le premier déploiement.

1. **Créer la base** et récupérer son URL PostgreSQL. Pour un pooler type Neon
   (recommandé en serverless) : `DATABASE_URL` = URL *pooled*, et ajouter dans
   `prisma/schema.prisma` `directUrl = env("DIRECT_URL")` avec l'URL *directe*
   pour les migrations.
2. **Migrer et seeder** depuis un poste (avec les URLs de production) :

   ```bash
   DATABASE_URL="postgresql://…" pnpm exec prisma migrate deploy
   DATABASE_URL="postgresql://…" pnpm db:seed   # une seule fois (contenus de démo)
   ```

3. **Importer le dépôt** dans Vercel : framework Next.js, build `pnpm build`
   (qui lance `prisma generate`), install `pnpm install`, Node 22, région proche
   de la base.
4. **Variables d'environnement** (Production et Preview) : `DATABASE_URL`,
   `DIRECT_URL` si utilisée, `NEXT_PUBLIC_SITE_URL` (domaine final),
   `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`, `ADMIN_COOKIE_SECURE=1`,
   `RESEND_API_KEY` + `CONTACT_TO_EMAIL`/`CONTACT_FROM_EMAIL` pour l'envoi réel,
   `NEXT_PUBLIC_DEMO_CONTENT=1` tant que les contenus ne sont pas validés.
   Pour les *previews*, utiliser une base séparée (branche Neon) ou ne pas y
   définir `ADMIN_PASSWORD`, afin de ne pas éditer la production.
5. **Déployer**, puis **ajouter le domaine** (DNS chez le registrar, TLS
   automatique) et redéployer pour que `NEXT_PUBLIC_SITE_URL` soit pris en
   compte dans canonical/sitemap.
6. **Resend** : authentifier le domaine (SPF/DKIM), puis tester le formulaire.
7. **Vérifier** : `/fr`, `/en`, `/fr/blog`, une fiche article, `/sitemap.xml`,
   `/robots.txt`, 404 localisée, formulaire de contact, connexion `/admin`,
   création d'un brouillon invisible puis publication.
8. **Sécurité** : HSTS et CSP à ajouter après validation du domaine
   (`next.config.ts`) ; limitation de débit en mémoire (par instance) à
   remplacer par un store partagé (Upstash/Redis) en cas de trafic réel.
9. **Mises à jour** : `prisma migrate deploy` avant le déploiement si le schéma
   change ; rollback Vercel possible sur un déploiement précédent, mais les
   migrations de base ne sont pas annulées automatiquement (sauvegarde/branche).

Les en-têtes `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options` et
`Permissions-Policy` sont déjà posés par `next.config.ts`.

## Limites connues

- **Contenus de démonstration** : chiffres, références, coordonnées, statuts
  produits à remplacer (voir inventaire).
- **Espace de gestion** : authentification mono-utilisateur, pas de téléversement
  de médias ni d'aperçu public des brouillons ; la base doit être accessible au
  build et à l'exécution (voir section `/admin`).
- **Identité légale de démonstration** : John Doe, Imm7 Rue Moulay Rachid App 10 4 eme Etage, Hassan, Rabat, Maroc, `john@email.com`,
  `+212774163585`, hébergeur Vercel ; à remplacer par l'identité réelle (forme
  juridique, RC/ICE/IF, directeur de publication, juridiction) avant publication.
- **Visuels** : extraits des maquettes de démonstration, non libres de droits ;
  les vignettes Insights sont des agrandissements (source faible résolution).
  Voir `docs/assets.md`.
- **Core Web Vitals / Lighthouse** : mesures de laboratoire relevées (LCP médian
  136 ms, CLS 0, TBT 0 ms sur 20 pages) ; Lighthouse n'est pas disponible sur ce
  poste et les valeurs terrain (INP, 75ᵉ percentile) restent à mesurer après
  déploiement.
- **Limitation de débit** en mémoire : suffisante pour V1 mono-instance ; à
  remplacer par un store partagé (KV/Redis) en cas de scale.
- Le build de ce poste nécessite des droits élargis (Next.js lance des workers
  en processus enfants) ; sur une machine standard `pnpm build` fonctionne
  directement.

## Documentation

| Fichier | Contenu |
| --- | --- |
| [`docs/RECETTE.md`](docs/RECETTE.md) | Recette AC-01 → AC-12, preuves, limites |
| [`docs/CONTRAT-DEV.md`](docs/CONTRAT-DEV.md) | Contrat de développement des pages internes |
| [`docs/CONTENUS-A-REMPLACER.md`](docs/CONTENUS-A-REMPLACER.md) | Inventaire des contenus de démonstration et placeholders |
| [`docs/assets.md`](docs/assets.md) | Provenance, découpes et licences des visuels |
