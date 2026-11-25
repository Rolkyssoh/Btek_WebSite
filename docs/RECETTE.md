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
| Pages HTML prérendues | **60** (30 FR + 30 EN) |
| Routes rendues à la demande | 4 : listes Réalisations et Contact (filtre `?secteur=`, préremplissage `?service=`) |
| URLs canoniques du sitemap | **64**, toutes en **200** |
| Liens internes vérifiés | **73 URLs** parcourues : **73 × 200**, **0 lien cassé**, **0 redirection** parasite |
| JavaScript | 125 kB (First Load JS page courante), 103 kB partagé, middleware 46,6 kB |
| Polices | auto-hébergées (Space Grotesk + Inter, sous-ensembles latins) |
| Contenus validés | **48 entrées** MDX, 0 erreur, 0 avertissement |
| Tests du formulaire | **17 / 17** |
| Contrôles clavier/ARIA | **12 / 12** |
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

### SEO vérifié sur les fiches

- `canonical` absolu correct sur les 60 pages, y compris les fiches.
- `hreflang` réciproque fr / en + `x-default` avec **slugs traduits** :
  `/fr/secteurs/sante` ⇄ `/en/industries/healthcare`,
  `/fr/realisations/digitalisation-etablissement-sante` ⇄
  `/en/case-studies/healthcare-digitalisation`.
- `sitemap.xml` bilingue (25,9 Ko) avec `<xhtml:link rel="alternate">` par URL.
- `robots.txt` avec référence au sitemap.
- JSON-LD : `Organization`, `WebSite`, `BreadcrumbList` (listes et fiches),
  `Article` (fiches Insights).

## 3. Matrice des critères d'acceptation

| ID | Critère (CDC §15) | Statut | Preuve / limite |
| --- | --- | --- | --- |
| AC-01 | Toutes les routes P0 existent en FR et EN, sans liens cassés | ✅ | 64 URLs canoniques en 200, 73 liens vérifiés, 0 cassé (crawl) |
| AC-02 | Changement de langue conserve la page équivalente | ✅ | Sélecteur vérifié FR→EN et EN→FR sur fiches (slugs traduits) ; 12/12 contrôles ARIA |
| AC-03 | Thème persiste et ne compromet pas le contraste | ✅ | Bascule + persistance après rechargement (localStorage, sans flash) ; thème sombre capturé ; contrastes des paires principales conformes AA — audit outillé complet à refaire (voir §5) |
| AC-04 | À 320, 768 et 1440 px, aucun chevauchement ni débordement | ✅ | Mesures `scrollWidth = clientWidth` à 320, 390, 768 et 1440 ; captures des 9 pages |
| AC-05 | Menu utilisable au clavier, fermeture et restitution du focus | ✅ | Menu desktop (ouverture Entrée, fermeture Échap, focus conservé), menu mobile (ouverture/fermeture, focus, corps verrouillé), lien d'évitement |
| AC-06 | Formulaire invalide : erreurs explicites, aucun envoi | ✅ | 422 serveur, 6 champs `aria-invalid` + `aria-describedby` côté client, aucun envoi |
| AC-07 | Formulaire valide : réception de test et confirmation sans doublon | ✅ / ⚠️ | 200 + confirmation accessible testés ; **réception email réelle non testée** (aucune clé Resend sur ce poste) |
| AC-08 | Incident serveur : message accessible et saisie conservée | ✅ (code) / ⚠️ | États échec + réessai, saisies non réinitialisées ; panne non provoquée en recette |
| AC-09 | Spam simulé : rejet ou limitation sans fuite de secrets | ✅ | Honeypot → 200 factice sans envoi ; limitation 429 + `Retry-After` ; aucune donnée sensible journalisée |
| AC-10 | Sitemap, metadata, canonical et hreflang vérifiés | ✅ | §2 SEO : canonical, hreflang réciproque, sitemap, robots, JSON-LD |
| AC-11 | Références et visuels approuvés ; aucun contenu fictif présenté comme réel | ✅ / ⚠️ | Badges « démo » sur chiffres, cas, coordonnées, statuts ; inventaire `CONTENUS-A-REMPLACER.md` ; **publication subordonnée au remplacement** |
| AC-12 | HTTPS, pages légales, suivi et procédure de retour arrière validés | ⚠️ | Pages légales livrées en `noindex` tant que l'identité légale manque ; HTTPS, domaine et rollback dépendent du déploiement Vercel (procédure documentée) |

Légende : ✅ validé en recette · ⚠️ validé partiellement, dépend d'un élément hors périmètre (clé email, identité légale, hébergement).

## 4. Défauts détectés et corrigés pendant la recette

| Défaut | Impact | Correctif |
| --- | --- | --- |
| Champs facultatifs du formulaire refusés lorsqu'ils étaient **omis** (400/422) | Toute demande sans budget/échéance échouait | Schéma Zod : `phone`, `sector`, `budget`, `timeline` réellement facultatifs + test de non-régression |
| Sélecteur de langue depuis une page anglaise pointait vers un chemin interne (`/fr/secteurs/healthcare`) | Lien mort sur les fiches EN | Carte FR ⇄ EN complétée avec les chemins internes réécrits ; 12/12 contrôles passent |
| Liens de l'en-tête et du pied de page construits sur les segments français | 10 redirections 307 par parcours sur le site EN | Liens basés sur les chemins localisés (`pagePaths`, `entryPath`) |
| Liens de contenu EN vers `/en/realisations` et `/en/a-propos` | Redirections et incohérence canonique | Textes de page EN alignés sur `/case-studies` et `/about` |
| Tiroir de menu mobile invisible (hauteur 0) | Menu mobile inutilisable | Tiroir déplacé hors de l'en-tête (`backdrop-filter` créait un bloc conteneur pour `position: fixed`) |
| « À propos » passait à la ligne dans l'en-tête | Navigation dégradée à 1440 px | `whitespace-nowrap` + resserrement ; « Insights » réservé aux écrans ≥ 1536 px |
| Étude de cas à la une tronquée par `line-clamp` | Contenu illisible avec « … » | Clamp retiré sur le récit de l'étude à la une |
| 404 par défaut de Next (sans en-tête ni pied de page) | AC-12/§14 : 404 non localisée | Route attrape-tout + `not-found.tsx` localisé (FR/EN), statut 404 conservé |
| Fichier `.next` incomplet après interruption de build | Serveur de recette servant des pages sans CSS | Reconstruction propre + vérification `BUILD_ID` et des assets avant recette |

## 5. Points à valider hors de ce poste

1. **Envoi email réel** : renseigner `RESEND_API_KEY`, authentifier le domaine
   (SPF/DKIM), envoyer une demande de test et vérifier la réception (AC-07).
2. **Core Web Vitals et Lighthouse** : objectifs du CDC (LCP ≤ 2,5 s,
   INP ≤ 200 ms, CLS ≤ 0,1, Lighthouse mobile ≥ 90) non mesurables ici
   (Lighthouse indisponible, pas de données terrain). À mesurer après déploiement.
3. **Audit d'accessibilité outillé** (axe-core / lecteur d'écran NVDA ou
   VoiceOver) : les contrôles automatisés couvrent clavier, ARIA de base,
   focus et contrastes principaux, pas l'intégralité de WCAG 2.2 AA.
4. **Contenus et identité légale** : remplacer les contenus de démonstration
   (`docs/CONTENUS-A-REMPLACER.md`), publier les pages légales, fournir les
   coordonnées réelles et faire valider les formulations juridiques.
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
```

Les captures de documentation sont versionnées dans `docs/captures/`.
Les captures brutes (pleine page, 14 vues) restent dans `.recette/` (non
versionné) et sont régénérables avec `scripts/screens.ps1`.
