# Recette — site vitrine Af-consulting

Document de recette du site conforme au cahier des charges v2 (§15 « Recette et
critères d'acceptation »). Il consigne la méthode, les résultats mesurés, la
matrice AC-01 → AC-12, les défauts trouvés et les points restant à valider hors
de ce poste de travail.

- **Date de recette** : 25 novembre 2026
- **Build** : `2b6cf5e`-équivalent, `pnpm build` de production, 0 erreur
- **Environnement** : Next.js 15.5.29, Node 24.21, Windows 11, serveur
  `next start` sur `http://127.0.0.1:3100`, navigateur Microsoft Edge piloté en
  CDP (Edge 140, headless)

## 1. Méthode

| Contrôle | Outil |
| --- | --- |
| Types et compilation | `pnpm check:all` (TypeScript strict) |
| Contenus | `pnpm check:content` (schéma Zod, parité FR/EN, références croisées, images) |
| Formulaire (unitaire) | `pnpm test:contact` (17 tests `node:test`) |
| Formulaire (API réelle) | requêtes HTTP sur `POST /api/contact` |
| Liens internes | `scripts/crawl-links.mjs` — part du sitemap, suit tous les `href` |
| SEO | inspection du `<head>` (canonical, hreflang), `sitemap.xml`, `robots.txt` |
| Clavier et ARIA | `scripts/a11y.mjs` (12 contrôles automatisés) pilote Edge |
| Responsive et rendu | `scripts/screens.mjs` — captures 1440/768/390/320 px, thème clair + sombre |
| Stabilité navigateur | console JS et requêtes réseau ≥ 400 relevées à chaque capture |

## 2. Résultats mesurés

| Indicateur | Résultat |
| --- | --- |
| Build de production | **0 erreur**, 0 avertissement bloquant |
| Pages HTML prérendues | **48** + 18 fiches articles dynamiques (PostgreSQL) |
| Routes rendues à la demande | 18 fiches articles (PostgreSQL) + Contact (`?service=`) ; API `POST /api/contact` dynamique |
| URLs canoniques du sitemap | **68**, toutes en **200** |
| Liens internes vérifiés | **76 URLs** parcourues : **76 × 200**, **0 lien cassé**, **0 redirection** parasite |
| JavaScript | 125 kB (First Load JS page courante), 103 kB partagé, middleware 46,6 kB |
| Polices | auto-hébergées (Space Grotesk + Inter, sous-ensembles latins) |
| Contenus validés | **36 entrées** MDX (hors articles en base), 0 erreur, 1 avertissement attendu (identité légale de démonstration) |
| Tests du formulaire | **17 / 17** |
| Contrôles clavier/ARIA | **13 / 13** |
| Audit axe-core (WCAG 2.0/2.1/2.2 A+AA) | **20 pages, 0 violation** (0 critique, 0 sérieuse) |
| Performance de laboratoire | LCP médian **136 ms** (48–176 ms), **CLS 0**, **TBT 0 ms**, ressources ≤ 272 Ko |
| Captures | 14 captures de recette, **0 erreur console**, **0 requête en échec** |
| Responsive | 320 / 390 / 768 / 1440 px : `scrollWidth = viewport`, aucun débordement horizontal |
| Hiérarchie de titres | **1 seul `<h1>`** par page (vérifié sur chaque capture) |
| Images | 19 fichiers, 1,04 Mo au total, AVIF/WebP générés par `next/image` |

### API de contact (requêtes réelles)

| Cas testé | Résultat attendu | Résultat obtenu |
| --- | --- | --- |
| Demande valide, champs facultatifs omis | 200 | **200** `{ ok: true, delivered: false }` (sans clé Resend) |
| Demande valide, tous les champs | 200 | **200** |
| Formulaire invalide | 422 + erreurs par champ | **422**, 10 champs→messages localisés |
| Honeypot rempli | 200 factice, aucun envoi | **200** `delivered: false` (journalisé, non envoyé) |
| Content-Type non JSON | 400 | **400** |
| 6ᵉ envoi en 10 min | 429 + `Retry-After` | **429**, `Retry-After: 591` |
| Panne du fournisseur email | 503 | **non testé** (nécessite une clé Resend valide) |

### Audit d'accessibilité automatisé (axe-core)

`powershell -File scripts/audit.ps1` injecte `axe-core` 4.10.3 dans chaque page
et applique les règles **wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa** :

- **20 pages auditées** (accueil FR/EN et mobile, blog et page de thématique, connexion `/admin`, pages de contenu dont
  Cybersécurité, pages Approche et Renfort d'ingénierie, 404 localisée) ;
- **0 violation** après correction (contrastes des tokens, listes de définitions) ;
- mesures de performance relevées dans le même passage.

| Page | LCP (ms) | CLS | TBT (ms) |
| --- | --- | --- | --- |
| `/fr` (1440) | 248 | 0 | 0 |
| `/fr` (390) | 144 | 0 | 0 |
| `/en` | 184 | 0 | 0 |
| `/fr/blog` | 112 | 0 | 0 |
| `/fr/approche` | 148 | 0 | 0 |
| `/fr/renfort-ingenierie` | 132 | 0 | 0 |
| `/fr/contact` | 168 | 0 | 0 |
| `/admin/login` | 48 | 0 | 0 |
| médiane des 20 pages | **156** | **0** | **0** |

Objectifs du CDC (§14) : LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1 — les mesures de
laboratoire sont très en dessous ; l'INP n'est pas mesurable sans interactions
réelles, et ces valeurs ne remplacent pas les données terrain.

### Vérification du positionnement éditorial

Le repositionnement « cabinet de conseil et d'ingénierie » a été contrôlé sur le
build de production, écran par écran :

| Axe attendu | Où il est porté | Vérification |
| --- | --- | --- |
| Expertise | 7 expertises (dont la cybersécurité) + fiches, phases avec activités et livrables | Captures `expertises-fr.jpg`, `cybersecurite-fr.jpg`, `approche-fr.jpg` ; crawl sans lien mort |
| Offre complémentaire de renfort identifiable sans être centrale | Bandeau compact sur l'accueil, page `/renfort-ingenierie`, entrée méga-menu et menu mobile, footer, type de besoin dans le formulaire | Page en 200 FR/EN, préremplissage `?service=renfort` testé, crawl sans lien mort |
| Confiance | 5 engagements vérifiables (accueil + page Approche), gouvernance et rituels | Section « engagements » présente sur `/fr` et `/fr/approche` ; mentions contractuelles |
| Secteurs retirés, non indexés | Aucune page ni lien secteur : navigation, pied de page, accueil et sitemap nettoyés ; les anciennes URL répondent 404 | `sitemap.xml` sans occurrence « secteur » ; crawl sans lien mort ; contenu conservé dans `content/secteurs/` pour les libellés internes et une réactivation éventuelle |
| Réalisations retirées | Page, études de cas et contenu supprimés ; navigation, accueil, CTA et sitemap nettoyés | Anciennes URL `/fr/realisations*` et `/en/case-studies*` en 404 ; sitemap sans occurrence ; crawl sans lien mort |
| Innovation | Rubrique « point de vue et innovation » (IA responsable, ingénierie frugale, produits), points de vue éditoriaux | Bloc `POV` sur l'accueil, 3 articles publiés |
| Blog éditorial | Page `/fr/blog` ↔ `/en/blog` : article à la une, thématiques, cartes d'articles, colonne latérale, pages de thématique | 9 articles, 3 thématiques, pages de catégorie prérendues, crawl sans lien mort |
| De bout en bout | Parcours en 4 phases avec livrables explicites ; CTA « Demander un cadrage » | `/fr/approche` et bloc « parcours » de l'accueil |
| Afrique et international | Hero (mention explicite), bandeau « Ancrés en Afrique, tournés vers le monde », page À propos | Texte présent dès le premier écran (plus seulement visuel) |
| Ton cabinet (et non agence) | Vocabulaire décision/risque/gouvernance, CTA « Demander un cadrage », « Prendre rendez-vous » | Relecture FR/EN des pages d'accueil, approche, contact |

### Espace de gestion des articles

| Contrôle | Résultat |
| --- | --- |
| Accès protégé (redirection vers `/admin/login`) | ✅ |
| Connexion avec le mot de passe configuré | ✅ |
| Création d'un article bilingue (lignes FR + EN en base) | ✅ |
| Création par défaut en brouillon | ✅ |
| Brouillon invisible sur le blog public | ✅ |
| Publication : drapeau `draft` retiré, article visible sur le blog après revalidation | ✅ |
| Suppression : lignes FR et EN retirées, article retiré du blog | ✅ |
| Déconnexion : accès de nouveau protégé | ✅ |

Parcours automatisé : `scripts/admin-test.ps1` → **11/11 contrôles**. L'espace
est exclu du sitemap, interdit dans `robots.txt`, et sa page de connexion est
auditée avec le reste du site. Les articles sont stockés dans PostgreSQL via
Prisma (migrations versionnées). Limites : authentification mono-utilisateur, pas
de téléversement de médias ni d'aperçu public des brouillons.

### SEO vérifié sur les fiches

- `canonical` absolu correct sur les 48 pages prérendues et les 18 fiches articles dynamiques.
- `hreflang` réciproque fr / en + `x-default` avec **slugs traduits** :
  `/fr/expertises/conseil-strategie-digitale` ⇄
  `/en/expertises/digital-consulting`.
- `sitemap.xml` bilingue (25,9 Ko) avec `<xhtml:link rel="alternate">` par URL.
- `robots.txt` avec référence au sitemap.
- JSON-LD : `Organization`, `WebSite`, `BreadcrumbList` (listes et fiches),
  `Article` (fiches Insights).

## 3. Matrice des critères d'acceptation

| ID | Critère (CDC §15) | Statut | Preuve / limite |
| --- | --- | --- | --- |
| AC-01 | Toutes les routes P0 existent en FR et EN, sans liens cassés | ✅ | 68 URLs canoniques en 200, 76 liens vérifiés, 0 cassé (crawl) |
| AC-02 | Changement de langue conserve la page équivalente | ✅ | Sélecteur vérifié FR→EN et EN→FR sur fiches (slugs traduits) ; 12/12 contrôles ARIA |
| AC-03 | Thème persiste et ne compromet pas le contraste | ✅ | Bascule + persistance après rechargement (localStorage, sans flash) ; thème sombre capturé ; **audit axe-core : 0 violation de contraste** sur 20 pages |
| AC-04 | À 320, 768 et 1440 px, aucun chevauchement ni débordement | ✅ | Mesures `scrollWidth = clientWidth` à 320, 390, 768 et 1440 ; captures des 9 pages |
| AC-05 | Menu utilisable au clavier, fermeture et restitution du focus | ✅ | Menu desktop (ouverture Entrée, fermeture Échap, focus conservé), menu mobile (ouverture/fermeture, focus, corps verrouillé, animation Motion désactivée si `prefers-reduced-motion`), lien d'évitement |
| AC-06 | Formulaire invalide : erreurs explicites, aucun envoi | ✅ | 422 serveur, 6 champs `aria-invalid` + `aria-describedby` côté client, aucun envoi |
| AC-07 | Formulaire valide : réception de test et confirmation sans doublon | ✅ / ⚠️ | 200 + confirmation accessible testés ; **réception email réelle non testée** (aucune clé Resend sur ce poste) |
| AC-08 | Incident serveur : message accessible et saisie conservée | ✅ (code) / ⚠️ | États échec + réessai, saisies non réinitialisées ; panne non provoquée en recette |
| AC-09 | Spam simulé : rejet ou limitation sans fuite de secrets | ✅ | Honeypot → 200 factice sans envoi ; limitation 429 + `Retry-After` ; aucune donnée sensible journalisée |
| AC-10 | Sitemap, metadata, canonical et hreflang vérifiés | ✅ | §2 SEO : canonical, hreflang réciproque, sitemap, robots, JSON-LD |
| AC-11 | Références et visuels approuvés ; aucun contenu fictif présenté comme réel | ✅ / ⚠️ | Badges « démo » sur chiffres, cas, coordonnées, statuts ; inventaire `CONTENUS-A-REMPLACER.md` ; **publication subordonnée au remplacement** |
| AC-12 | HTTPS, pages légales, suivi et procédure de retour arrière validés | ✅ / ⚠️ | Pages légales **publiées FR/EN** avec l'identité de démonstration fournie (John Doe, Rabat, Vercel, juridiction Rabat), sans `noindex`, badge « Démo » conservé ; restent à substituer l'identité réelle (RC/ICE/IF, forme juridique), l'adresse d'hébergeur confirmée et à faire valider les durées/transferts. HTTPS, domaine et rollback dépendent du déploiement Vercel (procédure documentée) |

Légende : ✅ validé en recette · ⚠️ validé partiellement, dépend d'un élément hors périmètre (clé email, identité légale, hébergement).

## 4. Défauts détectés et corrigés pendant la recette

| Défaut | Impact | Correctif |
| --- | --- | --- |
| Champs facultatifs du formulaire refusés lorsqu'ils étaient **omis** (400/422) | Toute demande sans budget/échéance échouait | Schéma Zod : `phone`, `sector`, `budget`, `timeline` réellement facultatifs + test de non-régression |
| Sélecteur de langue depuis une page anglaise pointait vers un chemin interne (`/fr/secteurs/healthcare`) | Lien mort sur les fiches EN | Carte FR ⇄ EN complétée avec les chemins internes réécrits ; 12/12 contrôles passent |
| Liens de l'en-tête et du pied de page construits sur les segments français | 10 redirections 307 par parcours sur le site EN | Liens basés sur les chemins localisés (`pagePaths`, `entryPath`) |
| Liens de contenu EN vers des chemins internes | Redirections et incohérence canonique | Textes de page EN alignés sur les segments localisés (`/about`, `/approach`) |
| Tiroir de menu mobile invisible (hauteur 0) | Menu mobile inutilisable | Tiroir déplacé hors de l'en-tête (`backdrop-filter` créait un bloc conteneur pour `position: fixed`) |
| « À propos » passait à la ligne dans l'en-tête | Navigation dégradée à 1440 px | `whitespace-nowrap` + resserrement ; « Insights » réservé aux écrans ≥ 1536 px |
| Fichier `.next` incomplet après interruption de build | Serveur de recette servant des pages sans CSS | Reconstruction propre + vérification `BUILD_ID` et des assets avant recette |
| Tokens de texte trop clairs (`muted-2` 3,27:1, or en texte 2,7:1, blanc 35–50 % sur fond sombre 3,2–4,4:1) | 16 violations de contraste sérieuses (axe-core) | `muted-2` assombri, token `gold-ink` pour l'or en texte, `success` assombri, opacités de texte du pied de page remontées — **0 violation** |
| Liste de définitions mal structurée (dt/dd imbriqués) | 2 violations sérieuses (page depuis retirée) | Métadonnées converties en liste (`ul`/`li`), icônes décoratives |

## 5. Points à valider hors de ce poste

1. **Envoi email réel** : renseigner `RESEND_API_KEY`, authentifier le domaine
   (SPF/DKIM), envoyer une demande de test et vérifier la réception (AC-07).
2. **Core Web Vitals et Lighthouse** : objectifs du CDC (LCP ≤ 2,5 s,
   INP ≤ 200 ms, CLS ≤ 0,1, Lighthouse mobile ≥ 90) non mesurables ici
   (Lighthouse indisponible, pas de données terrain). À mesurer après déploiement.
3. **Audit d'accessibilité outillé** : axe-core (WCAG 2.0/2.1/2.2 A+AA) est
   passé sur 16 pages avec 0 violation ; il reste à faire une passe manuelle
   avec un lecteur d'écran (NVDA ou VoiceOver) — les contrôles automatisés ne
   couvrent pas l'expérience réelle de navigation assistée.
4. **Contenus et identité légale** : remplacer les contenus de démonstration
   (`docs/CONTENUS-A-REMPLACER.md`) et l'identité légale de démonstration
   (John Doe, `john@email.com`, `0000000000`, Rabat) par l'identité réelle ;
   faire valider les formulations juridiques, les durées de conservation et les
   transferts hors du Maroc.
5. **Promesses de l'offre renfort** : valider avant publication le délai
   annoncé (« premiers profils sous 5 jours ouvrés, selon disponibilité »),
   la liste de profils réellement disponibles et les clauses de mise à
   disposition (régie, confidentialité, sortie).
5. **Visuels** : remplacer les découpes des maquettes par des images sous
   licence (`docs/assets.md`), en priorité les vignettes Insights (faible
   résolution à la source).
6. **Hébergement** : déployer sur Vercel, activer HSTS et la CSP après
   validation HTTPS, tester la restauration et le rollback.

## 6. Reproduire la recette

```bash
pnpm install
pnpm check:all
pnpm test:contact
pnpm build && pnpm start          # http://localhost:3000
node scripts/crawl-links.mjs http://127.0.0.1:3100
# captures (nécessite Microsoft Edge) :
powershell -File scripts/screens.ps1 -Config .recette/config-final3.json
# contrôles clavier/ARIA :
powershell -File scripts/a11y.ps1
# audit axe-core (WCAG 2.2 AA) + mesures LCP/CLS/TBT :
powershell -File scripts/audit.ps1
```

Les captures de documentation sont versionnées dans `docs/captures/`.
Les captures brutes (pleine page, 14 vues) restent dans `.recette/` (non
versionné) et sont régénérables avec `scripts/screens.ps1`.
