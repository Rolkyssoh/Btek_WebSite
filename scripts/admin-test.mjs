// Test de bout en bout de l'espace de gestion des articles (PostgreSQL/Prisma).
// Usage : node scripts/admin-test.mjs http://127.0.0.1:3100 9337
import { createRequire } from 'node:module';
import fs from 'node:fs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

// Charge DATABASE_URL depuis .env.local si le script est lancé hors Next.
if (!process.env.DATABASE_URL) {
  try {
    const raw = fs.readFileSync('.env.local', 'utf8');
    const match = raw.match(/^DATABASE_URL=(.+)$/m);
    if (match) process.env.DATABASE_URL = match[1].trim().replace(/^"|"$/g, '');
  } catch {
    // ignore : l'erreur Prisma sera explicite
  }
}

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const base = process.argv[2] ?? 'http://127.0.0.1:3100';
const port = Number(process.argv[3] ?? 9337);
const password = process.env.ADMIN_PASSWORD ?? 'af-consulting';
const key = 'article-test-gestion';

const browser = await chromium.connectOverCDP(`http://127.0.0.1:${port}`);
const context = browser.contexts()[0] ?? (await browser.newContext());
const page = await context.newPage();
await page.setViewportSize({ width: 1440, height: 1000 });
const results = [];

function record(name, ok, detail = '') {
  results.push({ name, ok, detail });
  console.log(`${ok ? 'OK  ' : 'FAIL'} ${name}${detail ? ` — ${detail}` : ''}`);
}

async function dbRows() {
  return prisma.article.findMany({ where: { translationKey: key }, orderBy: { locale: 'asc' } });
}

const titleFr = 'Article de test pour la gestion';
const titleEn = 'Test article for management';
const summaryFr =
  'Article créé automatiquement pour vérifier la création, la publication et la suppression depuis l’espace de gestion.';
const summaryEn =
  'Article created automatically to verify creation, publishing and deletion from the management space.';
const bodyFr =
  'Ce contenu de test sert à vérifier le parcours complet de l’espace de gestion : création en brouillon, publication, puis suppression des deux versions linguistiques. Il ne doit pas rester après le test.';
const bodyEn =
  'This test content verifies the complete management flow: draft creation, publishing, then deletion of both language versions. It must not remain after the test.';

try {
  await prisma.article.deleteMany({ where: { translationKey: key } });

  // 1. Accès protégé
  await page.goto(`${base}/admin/articles`, { waitUntil: 'load' });
  record(
    'Accès protégé : redirection vers la connexion',
    page.url().includes('/admin/login'),
    page.url(),
  );

  // 2. Connexion
  await page.fill('#password', password);
  await Promise.all([
    page.waitForURL('**/admin/articles', { timeout: 15000 }),
    page.getByRole('button', { name: 'Se connecter' }).click(),
  ]);
  record('Connexion au mot de passe configuré', page.url().endsWith('/admin/articles'));

  // 3. Création d'un brouillon
  await page.getByRole('link', { name: '+ Nouvel article' }).click();
  await page.waitForURL('**/admin/articles/new');
  await page.fill('input[name="fr_title"]', titleFr);
  await page.fill('input[name="fr_slug"]', key);
  await page.fill('textarea[name="fr_summary"]', summaryFr);
  await page.fill('textarea[name="fr_body"]', bodyFr);
  await page.fill('input[name="en_title"]', titleEn);
  await page.fill('input[name="en_slug"]', 'article-test-management');
  await page.fill('textarea[name="en_summary"]', summaryEn);
  await page.fill('textarea[name="en_body"]', bodyEn);
  await page.fill('input[name="image"]', '/images/blog/data-qualite.jpg');
  await page.fill('input[name="imageAlt"]', 'Socle de données abstrait, illustration de démonstration');

  await page.getByRole('button', { name: 'Créer l’article' }).click();
  await page.waitForURL('**/admin/articles/article-test-gestion**', { timeout: 15000 });
  record('Création : redirection vers la fiche', page.url().includes('/admin/articles/article-test-gestion'));

  const created = await dbRows();
  record(
    'Création : deux lignes FR et EN en base',
    created.length === 2 && created.some((row) => row.locale === 'fr') && created.some((row) => row.locale === 'en'),
    `${created.length} ligne(s)`,
  );
  record('Création : enregistré en brouillon', created.every((row) => row.draft));

  // 4. Un brouillon n'apparaît pas sur le blog
  await page.goto(`${base}/fr/blog`, { waitUntil: 'load' });
  record('Brouillon invisible sur le blog', !(await page.content()).includes(titleFr));

  // 5. Publication depuis la fiche
  await page.goto(`${base}/admin/articles/${key}`, { waitUntil: 'load' });
  await page.uncheck('input[name="draft"]');
  await page.getByRole('button', { name: 'Enregistrer' }).click();
  await page.waitForURL(`**/admin/articles/${key}**`, { timeout: 15000 });
  await page.waitForTimeout(1200);

  const published = await dbRows();
  record('Publication : drapeau draft retiré en base', published.every((row) => !row.draft));

  let publishedVisible = false;
  for (let attempt = 0; attempt < 3 && !publishedVisible; attempt += 1) {
    await page.goto(`${base}/fr/blog`, { waitUntil: 'load' });
    publishedVisible = (await page.content()).includes(titleFr);
    if (!publishedVisible) await page.waitForTimeout(800);
  }
  record('Publication : article visible sur le blog', publishedVisible);

  // 6. Suppression
  page.once('dialog', (dialog) => dialog.accept());
  await page.goto(`${base}/admin/articles`, { waitUntil: 'load' });
  const row = page.locator('tr', { hasText: titleFr });
  await row.getByRole('button', { name: 'Supprimer' }).click();
  await page.waitForURL('**/admin/articles?deleted=1**', { timeout: 15000 });
  record('Suppression : lignes FR et EN retirées de la base', (await dbRows()).length === 0);
  await page.goto(`${base}/fr/blog`, { waitUntil: 'load' });
  record('Suppression : article retiré du blog', !(await page.content()).includes(titleFr));

  // 7. Déconnexion
  await page.goto(`${base}/admin/articles`, { waitUntil: 'load' });
  await page.getByRole('button', { name: 'Déconnexion' }).click();
  await page.waitForURL('**/admin/login', { timeout: 15000 });
  await page.goto(`${base}/admin/articles`, { waitUntil: 'load' });
  record('Déconnexion : accès de nouveau protégé', page.url().includes('/admin/login'));
} catch (error) {
  record('Exception pendant le parcours', false, error.message.split('\n')[0]);
} finally {
  await prisma.article.deleteMany({ where: { translationKey: key } });
  await prisma.$disconnect();
  await page.close();
}

const failures = results.filter((result) => !result.ok).length;
console.log(`\n${results.length - failures}/${results.length} contrôles passent.`);
process.exit(failures === 0 ? 0 : 1);
