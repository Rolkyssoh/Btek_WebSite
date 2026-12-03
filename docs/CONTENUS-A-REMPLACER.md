# Contenus à remplacer avant publication

> Inventaire opérationnel des contenus de démonstration, placeholders et données à obtenir
> avant la mise en ligne du site BANTU-TEK (CDC §18, critères AC-11 et AC-12).
>
> Dernière revue : **24 novembre 2026** · Périmètre : `af-consulting-next/` · Chemins relatifs à la racine du projet.
>
> État au **30 novembre 2026** : `pnpm run check:content` → **36 entrées fichier validées, 0 erreur, 1 avertissement** (identité légale de démonstration publiée). Les **articles sont en base PostgreSQL** (18 lignes) et se gèrent via `/admin` ; leurs fixtures de démonstration restent dans `prisma/seed/articles/`.
>
> Depuis la revue du 24 novembre : la section **Secteurs** a été retirée du site (contenu conservé en interne, non indexé), la page **Réalisations et son contenu** ont été supprimés, la **cybersécurité** a été ajoutée aux expertises, l'offre **renfort d'ingénierie** a été ajoutée, les **pages légales sont publiées** avec une identité de démonstration (**John Doe**, Rabat), une **page blog** groupée par thématique a été ajoutée avec 6 nouveaux articles de démonstration (9 articles au total), et un **espace de gestion `/admin`** permet de créer, modifier, publier et supprimer les articles (brouillons compris). Les passages ci-dessous qui concernent les secteurs ou les réalisations sont conservés pour mémoire mais ne s'appliquent plus.

---

## 1. Comment le site marque les contenus non vérifiés

| Mécanisme | Fichier | Effet | Comment le retirer |
|---|---|---|---|
| `demo: true` sur une fiche | frontmatter MDX, validé par `src/content/schema.ts` | Badge « Démo » (infobulle « Contenu de démonstration, à remplacer avant publication ») sur les cartes, le hero de fiche et les bandeaux CTA | Passer `demo: false` **après vérification réelle** de la fiche |
| Interrupteur global | `.env.example` → `NEXT_PUBLIC_DEMO_CONTENT=1` | Masque le badge, la mention de pied de page et les notices | Passer la variable à `0` en production |
| `draft: true` sur une page légale | `content/legal/{fr,en}/*.mdx` | La page est exclue des collections publiées (`getCollection`) : elle n'existe pas en production | Compléter, faire valider, puis passer `draft: false` |
| Bandeau CTA par défaut | `src/components/sections/cta-band.tsx` (`demo = true` par défaut) | Badge « Démo » sur les bandeaux d'appel à l'action | Couvert par `NEXT_PUBLIC_DEMO_CONTENT=0` |
| Notice de pied de page | `src/components/ui/demo-badge.tsx` (`DemoNotice`) + clé `footer.demoNotice` | Rappelle que contenus, chiffres et coordonnées sont provisoires | Idem |

Le marquage par fiche (`demo: true`) reste la source de vérité : couper l'interrupteur global sans vérifier les fiches revient à publier des contenus fictifs sans avertissement.

---

## 2. Synthèse par collection

| Collection | Fichiers | Entrées `demo: true` | Statut | Action principale |
|---|---:|---:|---|---|
| `expertises` | 12 (6 × 2 langues) | 12 | Publiées, marquées démo | Valider les offres réellement proposées et les périmètres de prestation |
| `secteurs` | 10 (5 × 2 langues) | 10 | Publiées, marquées démo | Confirmer les secteurs cibles et l'ordre d'affichage |
| `solutions` | 8 (4 × 2 langues) | 8 | Publiées, marquées démo | Valider statuts, fonctionnalités et modalités de démo ; ajouter des captures réelles |
| `realisations` | 8 (4 × 2 langues) | 8 | Publiées, marquées démo, `authorized: true` | Obtenir les autorisations clients et remplacer les chiffres |
| `articles` | 18 (9 × 2 langues) | 18 | Publiés, marqués démo, 3 thématiques blog | Confirmer auteur, dates, catégories et visuels de couverture |
| `legal` | 4 (2 × 2 langues) | 4 | **Brouillons (`draft: true`)** | Compléter l'identité légale, les durées et les sous-traitants, puis validation juridique |
| **Total** | **48** | **22 en FR** | | |

Les textes de la page d'accueil (`src/content/pages/home.ts`) et les libellés d'interface (`src/i18n/messages/{fr,en}.json`) sont issus des maquettes : ils ne portent pas de badge `demo` et doivent donc être validés éditorialement (voir §6).

---

## 3. Contenus fictifs par collection

### 3.1 Solutions (`content/solutions/{fr,en}/`)

| Produit (`translationKey`) | Fichiers FR / EN | Statut affiché | Éléments à valider |
|---|---|---|---|
| Smart Queue | `smart-queue.mdx` | `disponible` | Nom produit (maquette), fonctionnalités (file physique/digitale, appel dynamique, statistiques, multi-sites), bénéfices, promesse de démonstration, captures |
| Invoice Manager | `invoice-manager.mdx` | `disponible` | Nom produit, fonctionnalités (devis/factures, paiements et relances, tableaux de bord, intégration ERP/mobile money), démonstration, captures |
| Digital Restaurant | `digital-restaurant.mdx` | `beta` | Nom produit, fonctionnalités (commande QR, menu et stocks, encaissement, multi-établissements), périmètre réel de la bêta, captures |
| Smart Transcription | `smart-transcription.mdx` | `developpement` | Nom produit, fonctionnalités (audio/vidéo, multilingue FR/EN/langues locales, résumé et points clés, API), absence de démo publique, captures |

Ce qui est fictif : les noms de produits, les statuts de maturité et les fonctionnalités sont ceux des maquettes. Aucun tarif n'est publié (aucun à ajouter avant décision commerciale), mais les fiches affirment une disponibilité et des modalités de démonstration qu'il faut confirmer. Les corps de fiches précisent le statut de maturité et les conditions de démonstration (ou l'absence de démonstration publique pour Smart Transcription).
Images associées : `/images/solutions/{smart-queue,invoice-manager,digital-restaurant,smart-transcription}.jpg` — captures issues des maquettes, à remplacer par des captures réelles (CDC §05 : « captures réelles »).

### 3.2 Réalisations (`content/realisations/{fr,en}/`)

Ces études sont **entièrement fictives** : contextes, rôles, démarches et résultats proviennent des maquettes. Aucun nom de client n'est cité. Le champ `authorized: true` est renseigné dans les 8 fichiers **alors qu'aucune autorisation réelle n'a été fournie** : c'est un état de démonstration à corriger avant publication.

| Étude (`translationKey`) | Fichiers FR / EN | Durée · Équipe | Résultats affichés (identiques FR/EN) |
|---|---|---|---|
| Digitalisation d'un établissement de santé (`sante-digitalisation`) | `digitalisation-etablissement-sante.mdx` / `healthcare-digitalisation.mdx` | 4 mois · 5 experts | −60 % de temps d'attente · +45 % de productivité administrative · +98 % de dossiers digitalisés · +35 % de satisfaction des patients |
| Gestion intelligente des files d'attente (`gestion-file-attente`) | `gestion-file-attente.mdx` / `queue-management.mdx` | 3 mois · 4 experts | −70 % de temps d'attente · +55 % de satisfaction des visiteurs · +40 % de capacité de traitement |
| Commande en ligne par QR code (`commande-qr-restaurant`) | `commande-qr-restaurant.mdx` / `qr-ordering-restaurant.mdx` | 3 mois · 3 experts | +30 % de chiffre d'affaires · −50 % de temps de prise de commande · −80 % d'erreurs de commande |
| Gestion et suivi des factures (`factures-entreprises`) | `factures-entreprises.mdx` / `invoice-management.mdx` | 4 mois · 4 experts | −65 % de retards de paiement · +50 % de rapidité de traitement · +100 % de visibilité sur la trésorerie |

Autres éléments à valider dans ces fiches : technologies annoncées (Laravel, Vue.js, PostgreSQL, API HIS ; Node.js, React, PostgreSQL, API, bornes IoT ; Flutter (PWA), Node.js, MongoDB, API de paiement mobile ; Laravel, Vue.js, PostgreSQL, API e-mail et SMS, génération PDF), secteurs associés (`sante`, `pme-entreprises`, `restauration-hospitality`) et ordre d'affichage.

Action attendue, pour chaque étude : soit obtenir les autorisations et les chiffres vérifiés d'un projet réel, soit retirer l'étude (`draft: true` ou suppression). Les corps de fiches indiquent déjà que les chiffres relèvent d'un scénario de démonstration : cette mention devra être retirée en même temps que les chiffres seront remplacés.

### 3.3 Articles (PostgreSQL, gérés via `/admin`)

| Article (`translationKey`) | Fichiers FR / EN | Date | Catégorie | Auteur | Lecture | À confirmer |
|---|---|---|---|---|---|---|
| 5 leviers pour réussir sa transformation digitale en Afrique (`5-leviers-transformation-digitale`) | `5-leviers-transformation-digitale-afrique.mdx` / `five-levers-digital-transformation-africa.mdx` | 2025-01-16 | Transformation digitale / Digital transformation | Équipe BANTU-TEK / BANTU-TEK editorial team | 5 min | Auteur réel, date, catégorie |
| IA en Afrique : opportunités concrètes et facteurs de succès (`ia-afrique-opportunites`) | `ia-afrique-opportunites.mdx` / `ai-africa-opportunities.mdx` | 2025-01-09 | IA & Data / AI & Data | Équipe BANTU-TEK / BANTU-TEK editorial team | 7 min | Auteur réel, date, catégorie |
| Cybersécurité : 4 priorités pour les entreprises africaines en 2025 (`cybersecurite-priorites`) | `cybersecurite-priorites-entreprises-africaines.mdx` / `cybersecurity-priorities-african-businesses.mdx` | 2025-01-06 | Cybersécurité / Cybersecurity | Équipe BANTU-TEK / BANTU-TEK editorial team | 5 min | Auteur réel, date, catégorie |

Les articles ne sont plus chargés depuis `content/` : ils vivent en base PostgreSQL (une ligne par langue) et sont édités dans `/admin`. Les fichiers listés ci-dessous sont conservés comme **fixtures de démonstration** dans `prisma/seed/articles/{fr,en}/` et servent au seed initial (`pnpm db:seed`).

Les textes ne citent **aucune statistique attribuée à une source réelle** : cette règle doit être conservée lors des modifications. Auteur et temps de lecture sont des valeurs de démonstration ; les dates et catégories reprennent les maquettes.

**Six articles supplémentaires** ont été ajoutés pour le blog (2 par thématique), avec `categoryKey` et couvertures générées : `cartographier-processus-avant-automatiser`, `pilotage-valeur-trois-indicateurs`, `sauvegardes-test-restauration`, `identites-acces-base-securite`, `ia-generative-cas-usage-roi`, `data-qualite-socle-ia`. Auteur, dates et catégories restent à confirmer ; les visuels de couverture sont des compositions abstraites de démonstration (`public/images/blog/`).

### 3.4 Pages légales — publiées avec une identité de démonstration

Les deux pages sont désormais **publiées** (`draft: false`) avec l'identité de
démonstration fournie : **John Doe**, siège à **Rabat**, e-mail
**john@email.com**, téléphone **0000000000**, directeur de la publication
**John Doe**, hébergeur **Vercel**, juridiction **Rabat**. Elles restent marquées
`demo: true` (badge « Démo ») et contiennent une note de version de
démonstration.

À remplacer avant mise en ligne :

**Mentions légales** — `content/legal/fr/mentions-legales.mdx`, `content/legal/en/legal-notice.mdx` :

- forme juridique définitive et références d'immatriculation (registre de commerce, ICE, identifiant fiscal) ;
- identité réelle de l'éditeur et du directeur de la publication ;
- adresse e-mail et téléphone définitifs (aujourd'hui `john@email.com` / `0000000000`) ;
- adresse d'enregistrement exacte de l'hébergeur à confirmer ;
- juridiction à confirmer avec le conseil juridique.

**Politique de confidentialité** — `content/legal/fr/confidentialite.mdx`, `content/legal/en/privacy.mdx` :

- identité et coordonnées réelles du responsable du traitement ; délégué à la protection des données s'il est désigné ;
- confirmation des bases légales retenues et du sort des communications marketing ;
- validation des durées de conservation proposées (12 mois, 3 ans, 90 jours, 10 ans) ;
- documentation des garanties de transfert hors du Maroc (clauses contractuelles types) ;
- confirmation des sous-traitants réellement activés (Vercel, Resend, base PostgreSQL éventuelle) ;
- si une mesure d'audience est ajoutée : consentement préalable et mise à jour de la page.

Les pages mentionnent la loi marocaine n° 09-08 et le RGPD « le cas échéant » :
ces formulations et les durées proposées doivent être confirmées par un juriste.

### 3.5 Expertises et secteurs (`content/expertises/{fr,en}/`, `content/secteurs/{fr,en}/`)

Toutes les fiches sont `demo: true` et publiées. Elles ne contiennent pas de chiffres, mais décrivent des offres, des bénéfices et des livrables à valider.

| Collection | Fiches FR (titres) | Fiches EN (titres) |
|---|---|---|
| Expertises (6) | Conseil et stratégie digitale · Ingénierie logicielle · Automatisation métier · Cloud et architecture · Intégration système · IA et innovation | Digital consulting · Software engineering · Business automation · Cloud & architecture · System integration · AI & innovation |
| Secteurs (5) | Santé · Commerce et distribution · Restauration et hôtellerie · PME et entreprises · Startups et scaleups | Healthcare · Retail & distribution · Hospitality · SMEs & businesses · Startups & scaleups |

Action : confirmer les prestations réellement proposées (notamment IA : « uniquement selon les offres réellement maîtrisées »), les secteurs cibles, les enjeux et cas d'usage, puis passer `demo: false` fiche par fiche.

### 3.6 Textes de pages et libellés issus des maquettes

| Fichier | Contenu | À valider |
|---|---|---|
| `src/content/pages/home.ts` | Hero, valeur ajoutée, sections, méthodologie Discover → Design → Build → Deploy → Evolve, CTA, textes FR et EN | Formulations de promesse, signature, ordre des sections |
| `src/i18n/messages/fr.json`, `src/i18n/messages/en.json` | Navigation, actions, contact, FAQ, pied de page, mentions démo | Coordonnées (§4), FAQ (positionnement géographique), libellés |
| `src/components/layout/site-footer.tsx` | Coordonnées et réseaux en dur | Voir §4 |

Aucun chiffre n'est codé en dur dans ces textes (pas de compteur « projets réalisés », pas de taux de satisfaction). Aucun témoignage ni logo client n'est présent.

---

## 4. Coordonnées de démonstration

| Donnée | Valeur actuelle | Emplacement | Action |
|---|---|---|---|
| E-mail de contact | `bantutekk@gmail.com` | `src/components/layout/site-footer.tsx` (bloc contact) ; `.env.example` → `CONTACT_TO_EMAIL` ; `CONTACT_FROM_EMAIL=site@bantu-tek.com` | Remplacer par l'adresse réelle et authentifier le domaine d'envoi |
| Téléphone | `+212774163585` (`tel:+2252722000000`) | `src/components/layout/site-footer.tsx` | Remplacer par le numéro réel |
| Adresse / siège | `Imm7 Rue Moulay Rachid App 10 4 eme Etage, Hassan, Rabat, Maroc` | `src/components/layout/site-footer.tsx` ; messages : `contact.address`, `contact.addressLine`, `contact.addressNote` | Adresse fournie ; vérifier la présentation postale |
| Réseaux sociaux | `https://www.linkedin.com`, `https://www.youtube.com`, `https://x.com` (racines de plateformes) | `src/components/layout/site-footer.tsx` (bloc « SocialLink ») | Remplacer par les profils réels ou retirer les icônes |
| Mention « WhatsApp » | Libellé `contact.whatsapp` sans numéro associé | `src/i18n/messages/{fr,en}.json` | Ajouter le numéro ou retirer le libellé |
| Téléphone d'exemple (formulaire) | `+212 6 12 34 56 78` | messages : `contact.fields.phonePlaceholder`, `formErrors.phoneInvalid` | Remplacer par un format d'exemple neutre ou réel |
| Fourchettes de budget | FR en MAD (ex. « Moins de 50 000 MAD ») / EN en euros (« Under €5,000 ») | messages : `contact.options.budget1` à `budget4` | **Incohérence à trancher** : une seule devise et des montants cohérents dans les deux langues |
| Positionnement géographique | Footer : Rabat ; FAQ : « Nous intervenons en priorité au Maroc et en Afrique francophone » | `site-footer.tsx` ; messages : `contact.faq.q2` / `a2` ; `brand.description` | Harmoniser avec la cible réelle (CDC §02 : Maroc et Afrique francophone en priorité) |
| URL publique du site | `NEXT_PUBLIC_SITE_URL=https://www.bantu-tek.com` | `.env.example` ; utilisée par `src/lib/seo.tsx` (canonical, hreflang, sitemap, Open Graph) | Remplacer par le domaine définitif ; aucun fichier `.env.local` n'existe aujourd'hui |
| Notes affichées | `footer.demoNotice`, `contact.demoFields`, `legal.placeholderNotice` | messages | Ces mentions disparaissent avec `NEXT_PUBLIC_DEMO_CONTENT=0` (sauf `legal.placeholderNotice`, liée aux pages légales) |

---

## 5. Autorisations et droits à obtenir

### 5.1 Études de cas publiées

Les 8 fichiers de `content/realisations/` portent `authorized: true` et `demo: true`. Avant publication :

1. obtenir une **autorisation écrite** de chaque client pour l'usage de son nom, des chiffres et des visuels ;
2. si l'autorisation porte sur un contenu anonymisé, conserver l'anonymat et ne publier aucun élément identifiant ;
3. si l'autorisation n'est pas obtenue : passer l'étude en `draft: true` (elle disparaît du site) ou la remplacer par une étude réelle autorisée ;
4. corriger `authorized` en conséquence : `true` ne doit être posé que pour un contenu réellement autorisé.

### 5.2 Visuels

Tous les visuels livrés proviennent de la découpe des maquettes (`public/images/`) : ce sont des images exploratoires, pas des photos documentaires sous licence (CDC §07).

| Dossier | Contenu actuel | Action |
|---|---|---|
| `public/images/solutions/` | 4 visuels produits issus des maquettes | Remplacer par des captures réelles des produits |
| `public/images/realisations/` | Supprimé avec la page Réalisations | — |
| `public/images/insights/` | 3 visuels d'articles | Remplacer par des visuels sous licence |
| `public/images/blog/` | 6 couvertures abstraites générées (démo) | Remplacer par des photos sous licence, ou valider la direction artistique |
| `public/images/secteurs/` | 5 visuels de secteurs | Remplacer par des photos sous licence, non générées |
| `public/images/apropos/founder.jpg` | Portrait du fondateur **(personne non réelle)** | Remplacer par la photo d'une personne réelle avec autorisation, ou retirer |
| `public/images/team/` | 3 portraits de démonstration (randomuser.me) pour la section équipe | Remplacer par les photos réelles des membres de l'équipe, avec leur accord |
| `public/images/hero/africa-illustration.png` | Illustration du hero | Valider la licence / la création |
| `public/images/og-default.png` | Image de partage générée en démonstration | Remplacer par le visuel définitif avant lancement |

### 5.3 Marque

Le logo (`src/components/brand/logo.tsx`, monogramme « AF » exploratoire) et le favicon (`src/app/icon.svg`) sont des explorations du CDC §07 : livrer les versions finales (claire, sombre, monochrome, favicon) avant publication.

### 5.4 Témoignages et logos clients

**Aucun** témoignage ni logo client n'est présent dans les contenus livrés. Si le maître d'ouvrage en ajoute, ils devront être réels et autorisés (CDC §04 : « Aucun compteur, logo client ou témoignage fictif »).

---

## 6. Identité de marque à valider

| Élément | Valeur actuelle (provisoire) | Emplacement | Action |
|---|---|---|---|
| Nom de marque | `BANTU-TEK` — nom provisoire selon le CDC §01 | `src/i18n/messages/*` → `brand.name`, `meta.siteName` ; `src/components/brand/logo.tsx` ; copyright du footer ; titres SEO des 48 fiches MDX ; noms d'auteur des articles | Arrêter le nom définitif, vérifier sa disponibilité juridique et le domaine, puis mettre à jour ces occurrences |
| Domaine | `https://www.bantu-tek.com` | `.env.example` → `NEXT_PUBLIC_SITE_URL` | Remplacer par le domaine définitif |
| Adresses e-mail | `bantutekk@gmail.com`, `site@bantu-tek.com` | `.env.example`, `site-footer.tsx` | Remplacer par les adresses réelles du domaine définitif |
| Logo / favicon | Monogramme « AF » exploratoire, `src/app/icon.svg` | `src/components/brand/logo.tsx`, `src/app/icon.svg` | Livrer le logo définitif |
| Signature | `Technology. Strategy. Impact.` | `src/i18n/messages/*` → `brand.tagline` ; titre de site dans `src/app/[locale]/layout.tsx` | Valider la signature |
| Signature longue FR / EN | « Nous conseillons. Nous construisons. Nous transformons. » / « We advise. We build. We transform. » | `src/content/pages/home.ts` (hero) | Valider ou remplacer dans les deux langues |
| Texte de présentation | `brand.description`, `meta.defaultDescription`, `footer.about` | messages FR/EN | Valider le positionnement (cabinet technologique à ancrage africain) |
| Périmètre géographique | CDC : Maroc et Afrique francophone en priorité ; footer : Rabat, Maroc | CDC §02, footer, FAQ | Trancher avant publication |

---

## 7. Procédure de bascule avant publication

### 7.1 Remplacer les contenus

1. Reprendre chaque fiche listée au §3 : remplacer les contenus fictifs par des contenus validés.
2. Passer `demo: false` sur chaque fiche vérifiée ; conserver `demo: true` pour tout contenu encore provisoire.
3. Mettre à jour `updatedAt` (format AAAA-MM-JJ) à chaque modification.
4. Remplacer les visuels aux mêmes chemins, ou modifier `image` / `imageAlt` dans le frontmatter si les fichiers changent.

### 7.2 Remplacer l'identité légale de démonstration

1. Fournir l'identité réelle (forme juridique, RC/ICE/IF, siège, e-mail, téléphone, directeur de publication, juridiction) et remplacer les valeurs de démonstration dans les 4 fichiers de `content/legal/`.
2. Faire valider les textes (mentions légales et confidentialité) par un juriste, y compris les durées de conservation et les transferts hors du Maroc.
3. Passer `demo: false` sur les 4 entrées légales une fois l'identité réelle en place.
4. Vérifier les liens du pied de page vers `/mentions-legales` et `/confidentialite` (FR) et `/legal-notice` et `/privacy` (EN).

### 7.3 Remplacer les coordonnées et l'identité

1. `src/i18n/messages/fr.json` et `en.json` : coordonnées, budgets (une seule devise), FAQ, signatures.
2. `src/components/layout/site-footer.tsx` : e-mail, téléphone, adresse, réseaux sociaux.
3. `.env.example` (et l'environnement de production) : `NEXT_PUBLIC_SITE_URL`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`.
4. Nom de marque, logo et favicon définitifs : mettre à jour les occurrences listées au §6, y compris les titres SEO des fiches MDX.

### 7.4 Couper le mode démonstration

1. En production, définir `NEXT_PUBLIC_DEMO_CONTENT=0` : le badge « Démo », la notice de pied de page et les badges des bandeaux CTA disparaissent.
2. Vérifier qu'aucune fiche ne reste `demo: true` sans badge attendu : la variable masque **tous** les badges, y compris sur un contenu encore provisoire. La vérification fiche par fiche (§7.1) doit donc précéder la bascule.
3. Mettre à jour la documentation et l'exemple d'environnement (commentaire déjà présent dans `.env.example`).

### 7.5 Contrôles finaux

| Contrôle | Commande / vérification | Résultat attendu |
|---|---|---|
| Validation des contenus | `pnpm run check:content` | 0 erreur ; 0 entrée `demo: true` si tous les contenus sont vérifiés ; avertissement légal levé si les pages sont publiées |
| Recherche de placeholders | Rechercher `[` et « à compléter » dans `content/legal/` | Aucun résultat |
| Recherche de mentions démo | Rechercher « démonstration », « démo », « provisoire » dans le contenu publié et les messages | Aucune mention destinée au public |
| Aperçus sociaux | Vérifier `/images/og-default.png` et les images `og` des pages | Images présentes et autorisées |
| SEO | Canonical, hreflang FR/EN et sitemap sur le domaine définitif | URLs correctes (`NEXT_PUBLIC_SITE_URL`) |
| Légal | Pages légales accessibles depuis toutes les pages | Conformes et validées (AC-12) |

---

## 8. Points bloquants avant mise en ligne

- [ ] Identité légale réelle fournie (forme juridique, RC/ICE/IF, siège, contacts, directeur de publication, juridiction) et substituée à l'identité de démonstration John Doe ; textes validés par un juriste.
- [ ] Visuels : remplacer les découpes des maquettes par des images sous licence (`docs/assets.md`) ; produit `og-default.png` déjà généré en démonstration.
- [ ] Statuts des produits (disponible / bêta / en développement) confirmés.
- [ ] Coordonnées de démonstration remplacées (e-mail, téléphone, adresse, réseaux) et devise des budgets harmonisée.
- [ ] Équipe : remplacer les 4 profils de démonstration de la page À propos (noms, rôles, biographies, initiales/portraits).
- [ ] Nom définitif, domaine, logo et signature validés.
- [ ] `NEXT_PUBLIC_DEMO_CONTENT=0` en production et `pnpm run check:content` sans erreur.

Tant que ces points ne sont pas levés, le site doit rester en mode démonstration (`NEXT_PUBLIC_DEMO_CONTENT=1`) et les pages légales conserver leur identité de démonstration et leur badge.

## 9. Promesses de l'offre « Renfort d'ingénierie » à valider

L'offre de mise à disposition de profils (`/fr/renfort-ingenierie` ↔
`/en/engineering-staffing`) introduit des engagements commerciaux qui doivent
être confirmés avant publication :

- [ ] Délai annoncé « premiers profils proposés sous 5 jours ouvrés, selon
      disponibilité » : à confirmer avec la capacité réelle de mobilisation.
- [ ] Liste des profils (développeur senior full-stack, lead/architecte,
      ingénieur data/IA, mobile/intégration) : vérifier que des profils
      correspondants sont réellement disponibles.
- [ ] Modalités commerciales (régie encadrée au jour-homme, forfait par lot,
      équipe dédiée) : tarifs et conditions à formaliser dans le contrat type.
- [ ] Clause de confidentialité, liste d'accès restreinte et règles de sécurité
      applicables aux mises à disposition.
- [ ] Positionnement « profils seniors uniquement » : à confirmer comme
      engagement commercial, et non comme argument marketing.
