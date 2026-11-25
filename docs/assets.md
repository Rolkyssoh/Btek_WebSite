# Assets visuels — extraction depuis les maquettes

Bibliothèque d'images du site vitrine Af-consulting. Tous les visuels sont **extraits des 7
maquettes desktop de démonstration** fournies par le client, puis recadrés, montés en
résolution et documentés ici.

> ⚠️ **Visuels de démonstration — non libres de droits.**
> Les images de ce dossier proviennent des maquettes de démonstration (`afc_review/v2/mockups/`).
> Ce sont des visuels de présentation et **pas des originaux sous licence**. Ils doivent être
> remplacés par des photographies/illustrations sous licence (banque d'images ou shooting
> propriétaire) avant toute publication en production — cf. cahier des charges §07 (contenus)
> et critère d'acceptation **AC-11** (droits sur les médias).

## Sources

| Source | Fichier | Dimensions |
| --- | --- | --- |
| Maquettes desktop | `afc_review/v2/mockups/desktop-pages-01.png` … `-07.png` | 1122 × 1402 px |
| Illustration hero haute résolution | `afc_review/v2/media/image1.png` | 1672 × 941 px |

L'illustration « Afrique connectée » n'existe en haute résolution que dans le hero de
`media/image1.png` : c'est cette source qui est utilisée pour le hero (les maquettes de page ne
la contiennent qu'à ~55 % de cette taille).

## Livrables

Coordonnées de découpe = `(x0, y0, x1, y1)` en pixels de la source, coin supérieur gauche inclus,
coin inférieur droit exclu. JPEG progressif, qualité 86, sous-échantillonnage 4:2:2.

### Hero

| Fichier | Maquette source | Zone de découpe | Dimensions | Poids | Ratio | Usage |
| --- | --- | --- | --- | --- | --- | --- |
| `hero/africa-illustration.png` | `media/image1.png` (hero 01) | `(850, 70, 1672, 808)` | 960 × 862 | 151 Ko | ≈ 1,11:1 | Visuel du hero — pages Accueil (01), Expertises (02), Contact (07) |

Détourage : le fond de page quasi blanc est **détouré en transparence** (remplissage par
diffusion depuis les bords, seuil 8,5 %, flou 5 px), puis les quatre bords reçoivent une rampe
`edge_fade` et une vignette elliptique douce. Le continent, la plateforme de verre, le halo
orange/violet et les 5 pictogrammes flottants restent intacts ; aucun rectangle n'est visible,
sur fond clair comme sur fond sombre. PNG optimisé en palette 256 couleurs avec alpha par entrée
(qualité visuelle conservée pour 151 Ko au lieu de ~1,1 Mo en RVBA 24 bits).

### Secteurs — page 03, cartes « Nos secteurs d'intervention »

| Fichier | Maquette source | Zone de découpe | Dimensions | Poids | Ratio | Usage |
| --- | --- | --- | --- | --- | --- | --- |
| `secteurs/sante.jpg` | mockup 03 | `(34, 415, 158, 485)` | 720 × 406 | 35 Ko | 16:9 | Carte secteur Santé |
| `secteurs/commerce-distribution.jpg` | mockup 03 | `(251, 415, 399, 498)` | 720 × 404 | 46 Ko | 16:9 | Carte secteur Commerce & Distribution |
| `secteurs/restauration-hospitality.jpg` | mockup 03 | `(477, 415, 610, 490)` | 720 × 406 | 39 Ko | 16:9 | Carte secteur Restauration & Hospitality |
| `secteurs/pme-entreprises.jpg` | mockup 03 | `(697, 415, 845, 498)` | 720 × 404 | 32 Ko | 16:9 | Carte secteur PME & Entreprises |
| `secteurs/startups-scaleups.jpg` | mockup 03 | `(917, 415, 1065, 498)` | 720 × 404 | 41 Ko | 16:9 | Carte secteur Startups & Scaleups |

La maquette 03 est utilisée (et non la 01) : c'est la seule qui porte les **cinq secteurs exacts**
du site. Découpe sous le haut de la photo, au-dessus du bandeau d'icône violet et des titres :
aucun texte, aucune pastille d'interface dans le cadre.

### Solutions — page 04, cartes produits

| Fichier | Maquette source | Zone de découpe | Dimensions | Poids | Ratio | Usage |
| --- | --- | --- | --- | --- | --- | --- |
| `solutions/smart-queue.jpg` | mockup 04 | `(73, 512, 287, 646)` | 800 × 501 | 58 Ko | 16:10 | Carte produit Smart Queue |
| `solutions/invoice-manager.jpg` | mockup 04 | `(341, 512, 555, 646)` | 800 × 501 | 60 Ko | 16:10 | Carte produit Invoice Manager |
| `solutions/digital-restaurant.jpg` | mockup 04 | `(605, 512, 819, 646)` | 800 × 501 | 66 Ko | 16:10 | Carte produit Digital Restaurant |
| `solutions/smart-transcription.jpg` | mockup 04 | `(865, 512, 1079, 646)` | 800 × 501 | 60 Ko | 16:10 | Carte produit Smart Transcription |

Le **bandeau de statut** (« Disponible » / « Bêta » / « En développement ») est en haut à gauche
de chaque visuel : la découpe commence sous ce bandeau (`y0 = 512`), ce qui l'exclut entièrement.
Les écrans produits (nom du produit, tableaux de bord) sont l'illustration du produit lui-même et
sont conservés.

### Réalisations — page 05, études de cas

| Fichier | Maquette source | Zone de découpe | Dimensions | Poids | Ratio | Usage |
| --- | --- | --- | --- | --- | --- | --- |
| `realisations/sante-digitalisation.jpg` | mockup 05 | `(94, 356, 284, 463)` | 800 × 451 | 48 Ko | 16:9 | Étude de cas « Digitalisation d'un établissement de santé » |
| `realisations/gestion-file-attente.jpg` | mockup 05 | `(313, 385, 446, 460)` | 720 × 406 | 36 Ko | 16:9 | Étude de cas « Gestion intelligente des files d'attente » |
| `realisations/commande-qr-restaurant.jpg` | mockup 05 | `(575, 356, 765, 463)` | 800 × 451 | 50 Ko | 16:9 | Étude de cas « Commande en ligne par QR code » |
| `realisations/factures-entreprises.jpg` | mockup 05 | `(834, 356, 1024, 463)` | 800 × 451 | 45 Ko | 16:9 | Étude de cas « Gestion et suivi des factures » |

Découpes dans la rangée des 4 cartes d'études de cas, au-dessus des pastilles de secteur
(« SANTÉ », « SERVICES »…) et hors du motif graphique orange qui borde la première vignette.
Pour « file d'attente », le cadre est resserré à gauche de l'écran A023 afin de ne pas couper le
texte du panneau, et pour « QR code » le chevalet de table porte sa propre accroche
« Scannez pour commander » : c'est le sujet même du visuel (signalétique réelle photographiée),
conservé volontairement.

### Insights — page 01, vignettes d'articles

| Fichier | Maquette source | Zone de découpe | Dimensions | Poids | Ratio | Usage |
| --- | --- | --- | --- | --- | --- | --- |
| `insights/transformation-digitale.jpg` | mockup 01 | `(467, 1066, 568, 1123)` | 640 × 361 | 25 Ko | 16:9 | Vignette article « 5 leviers pour réussir sa transformation digitale » |
| `insights/ia-afrique.jpg` | mockup 01 | `(698, 1066, 799, 1123)` | 640 × 361 | 33 Ko | 16:9 | Vignette article « IA en Afrique : opportunités concrètes » |
| `insights/cybersecurite.jpg` | mockup 01 | `(941, 1066, 1042, 1123)` | 640 × 361 | 37 Ko | 16:9 | Vignette article « Cybersécurité : 4 priorités » |

Recadrage à droite de la pastille de catégorie (« Transformation digitale », « IA & Data »,
« Cybersécurité ») qui est un élément d'interface de la maquette.

⚠️ **Limite de source** : les vignettes d'insights de la maquette 01 ne mesurent que
223 × 57 px. Le recadrage 16:9 fait 101 × 57 px, monté à 640 px de large (facteur ≈ 6,3×).
C'est la seule zone du site où la maquette ne fournit pas assez de matière : le rendu est
volontairement adouci (Lanczos + léger unsharp) et devra être remplacé en priorité par des
visuels d'articles en haute résolution (AC-11).

### À propos — page 06

| Fichier | Maquette source | Zone de découpe | Dimensions | Poids | Ratio | Usage |
| --- | --- | --- | --- | --- | --- | --- |
| `apropos/founder.jpg` | mockup 06 | `(40, 606, 207, 815)` | 640 × 801 | 66 Ko | 4:5 | Portrait du fondateur, section « L'histoire d'Af-consulting » |

Recadrage portrait 4:5 dans la photo pleine hauteur de la maquette 06, avec de l'air au-dessus de
la tête ; la découpe évite la zone de fond de page en haut à gauche.

### `apropos/globe.png` — non produit

Le globe « Ancrage africain, vision internationale » (mockup 06, zone `x ≈ 896–1122`,
`y ≈ 630–816`) est **tronqué par le bord droit de la maquette** : la sphère est coupée en plein
milieu, il n'est pas possible d'en faire un détourage propre et utilisable. L'élément est
optionnel dans le brief ; il est laissé au composant (globe SVG/CSS ou visuel fourni par le
client). À reprendre quand un original non tronqué sera disponible.

### Bonus — `og-default.png` (aperçu social)

| Fichier | Source | Composition | Dimensions | Poids | Usage |
| --- | --- | --- | --- | --- | --- |
| `og-default.png` | illustration hero + couleurs de marque | dégradé nuit, halo doré, illustration du hero, wordmark et baseline | 1200 × 630 | 118 Ko | Image Open Graph par défaut (`src/lib/seo.tsx`, constante `OG_IMAGE`) |

Hors périmètre initial, mais `src/lib/seo.tsx` pointe déjà sur `/images/og-default.png` et le
fichier manquait : sans lui, tous les aperçus sociaux renvoient un 404. C'est un **placeholder**
généré (`tools/assets/og.py`, polices Segoe UI faute de Space Grotesk/Inter en TTF) à remplacer
par un visuel de la charte validé par la communication avant lancement.

## Outils

Tous les scripts sont réexécutables depuis la racine du projet
(`D:\DeepSeek_Harness\af-consulting-next`) avec le Python local :

```powershell
$py = "C:\Users\Hp\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\python\python.exe"
& $py tools/assets/crop.py              # (re)génère les 18 visuels + report.json + planche de contrôle
& $py tools/assets/crop.py --only secteurs
& $py tools/assets/verify.py            # contrôle final : dimensions, poids, format, ratios
& $py tools/assets/og.py                # (re)génère l'aperçu social og-default.png
& $py tools/assets/sheet.py             # planches de revue 620 px par groupe
& $py tools/assets/zoom.py 3 34 415 158 485 --scale 6 --grid 10   # inspecter une zone d'une maquette
& $py tools/assets/analyze.py 3 20 400 460 560 --min-frac 0.4     # détecter les bords d'une photo
```

- `lib_assets.py` — chemins, redimensionnement Lanczos, masques alpha (rampe de bord, vignette
  radiale, détourage du fond clair), écriture JPEG/PNG avec budget de poids.
- `crop.py` — **table des découpes** (constantes `SECTEURS`, `SOLUTIONS`, `REALISATIONS`,
  `INSIGHTS`, `APROPOS`, `HERO_BOX`) : chaque entrée porte son fichier de sortie, sa maquette
  source, sa zone et sa largeur cible. C'est le fichier à modifier pour ajuster une découpe.
- `zoom.py` / `analyze.py` — outillage de mesure des coordonnées (grille de repères, profils de
  colonnes/lignes).
- `verify.py` — barrière qualité (échoue si une contrainte n'est pas tenue).
- `sheet.py` — planches de revue visuelle, `_work/contact.png` pour la vue d'ensemble.
- `og.py` — aperçu social 1200 × 630 (bonus, hors brief initial).

## Contraintes tenues

| Contrainte | Valeur imposée | Constat |
| --- | --- | --- |
| Largeur minimale | 640 px (cartes ≤ ~600 px CSS) | 640 / 720 / 800 px selon la source, hero 960 px |
| Largeur du hero | ≥ 900 px | 960 px |
| Poids par visuel | < 300 Ko | max 151 Ko (hero), max 66 Ko en JPEG |
| Format photo | JPEG 82–88 progressif | qualité 86, progressif, 4:2:2 |
| Ratios | secteurs 16:9 (ou 16:10), solutions 16:10, réalisations 16:9, insights 16:9, portrait 4:5 | respectés (±0,5 %) |
| Aucun texte de maquette | — | titres, pastilles, bandeaux de statut et légendes hors cadre ; seuls restent les textes appartenant au sujet photographié (écrans produits, chevalet QR) |
| Aucune bande d'interface | — | pas de bord de carte, ni pastille, ni coin arrondi dans les cadres |

Poids total de la bibliothèque : **927 Ko pour les 18 visuels du brief**, + 118 Ko pour
`og-default.png` (1 045 Ko pour les 19 fichiers livrés).

## Intégration côté Next.js

Les composants consomment déjà ces chemins (`/images/hero/africa-illustration.png`). Deux points
à aligner côté code, hors de mon périmètre d'écriture :

- `src/components/sections/home/home-hero.tsx` déclare `width={1000} height={780}` et
  `page-hero.tsx` `width={980} height={760}` : le fichier réel fait **960 × 862** (ratio 1,114).
  Avec `h-auto w-full object-contain` le rendu reste correct, mais les dimensions intrinsèques
  devraient être `width={960} height={862}` pour éviter un décalage de mise en page au chargement.
- Les images de cartes font 640 à 800 px de large : les attributs `sizes` correspondants doivent
  rester dans l'ordre de `(min-width: 1024px) 30vw, 92vw` pour ne pas télécharger plus gros que
  nécessaire.

## Méthode

1. Lecture des 7 maquettes, repérage des zones au moyen de `zoom.py` (grille de coordonnées
   annotée) et de `analyze.py` (profils de pixels pour trouver les bords exacts des photos).
2. Découpe en coordonnées source, recadrage au ratio demandé en évitant bandeaux, pastilles et
   bords arrondis.
3. Montée en résolution Lanczos vers la largeur cible, puis léger unsharp mask
   (`radius 1,4 / 70 %`) et +4 % de saturation pour compenser le lissage de la montée.
4. Vérification **visuelle** de chaque découpe (planches `sheet.py`, composites clair/sombre pour
   le hero), itération sur les cadres tant qu'une coupe ou un texte restait visible.
5. Contrôle final automatisé (`verify.py`) : dimensions, poids, format progressif, ratios.
