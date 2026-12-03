/**
 * Validation des contenus avant build — CDC §11.
 *
 * Vérifie : frontmatter conforme au schéma zod, slugs = noms de fichier,
 * parité FR/EN, références inter-collections valides, images référencées
 * présentes dans public/.
 *
 * Usage : pnpm run check:content
 */
import fs from 'node:fs';
import path from 'node:path';
import { COLLECTIONS, LOCALES, schemas, type CollectionName, type Locale } from '../src/content/schema';
import { assertContentIntegrity, getAllEntries, getCollection } from '../src/content/index';

const errors: string[] = [];
const warnings: string[] = [];
let checked = 0;

for (const collection of COLLECTIONS) {
  for (const locale of LOCALES) {
    const dir = path.join(process.cwd(), 'content', collection, locale);
    if (!fs.existsSync(dir)) warnings.push(`Aucun contenu : content/${collection}/${locale}/`);
    const entries = getAllEntries(collection, locale);
    checked += entries.length;
    for (const entry of entries) {
      const image = (entry.data as { image?: string }).image;
      if (image) {
        const file = path.join(process.cwd(), 'public', image.replace(/^\//, ''));
        if (!fs.existsSync(file)) {
          warnings.push(`${entry.source} : image encore absente — public${image}`);
        }
      }
    }
  }
}

errors.push(...assertContentIntegrity());

// Les pages légales sont finalisées ; on n'alerte que si une page encore
// marquée « démonstration » est publiée (identité à valider, CDC §13 / AC-12).
const publishedLegal = getCollection('legal', 'fr').filter(
  (entry) => (entry.data as { demo?: boolean }).demo,
);
if (publishedLegal.length > 0) {
  warnings.push(
    `${publishedLegal.length} page(s) légale(s) publiée(s) : vérifier que l'identité légale et les coordonnées sont définitives (AC-12).`,
  );
}

const demoEntries = COLLECTIONS.reduce(
  (total, collection) =>
    total +
    getCollection(collection, 'fr').filter((entry) => (entry.data as { demo?: boolean }).demo)
      .length,
  0,
);

for (const error of errors) console.error(`ERREUR  ${error}`);
for (const warning of warnings) console.warn(`AVERTISSEMENT  ${warning}`);

console.log(
  `\ncheck:content — ${checked} entrées validées, ${errors.length} erreur(s), ${warnings.length} avertissement(s), ${demoEntries} entrées de démonstration en FR.`,
);

if (errors.length > 0) process.exit(1);
