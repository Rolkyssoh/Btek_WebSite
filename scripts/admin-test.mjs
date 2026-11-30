// Test de bout en bout de l'espace de gestion des articles.
// Usage : node scripts/admin-test.mjs http://127.0.0.1:3100 9337
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const base = process.argv[2] ?? 'http://127.0.0.1:3100';
const port = Number(process.argv[3] ?? 9337);
const password = process.env.ADMIN_PASSWORD ?? 'af-consulting';

const root = process.cwd();
const frFile = path.join(root, 'content', 'articles', 'fr', 'article-test-gestion.mdx');
const enFile = path.join(root, 'content', 'articles', 'en', 'article-test-management.mdx');

for (const file of [frFile, enFile]) {
  if (fs.existsSync(file)) fs.rmSync(file, { force: true });
}

const browser = await chromium.connectOverCDP(`http://127.0.0.1:${port}`);
const context = browser.contexts()[0] ?? (await browser.newContext());
const page = await context.newPage();
await page.setViewportSize({ width: 1440, height: 1000 });
const results = [];

function record(name, ok, detail = '') {
  results.push({ name, ok, detail });
  console.log(`${ok ? 'OK  ' : 'FAIL'} ${name}${detail ? ` — ${detail}` : ''}`);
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
  // 1. Accès protégé
  await page.goto(`${base}/admin/articles`, { waitUntil: 'load' });
  record(
    'Accès protégé : redirection vers la connexion',
    page.url().includes('/admin/login'),
    page.url(),
  );
  await page.screenshot({ path: '.recette/admin-login.png', fullPage: true });

  // 2. Connexion
  await page.fill('#password', password);
  await Promise.all([
    page.waitForURL('**/admin/articles', { timeout: 15000 }),
    page.getByRole('button', { name: 'Se connecter' }).click(),
  ]);
  record('Connexion au mot de passe configuré', page.url().endsWith('/admin/articles'));
  await page.screenshot({ path: '.recette/admin-list.png', fullPage: true });

  // 3. Création d'un brouillon
  await page.getByRole('link', { name: '+ Nouvel article' }).click();
  await page.waitForURL('**/admin/articles/new');
  await page.fill('input[name="fr_title"]', titleFr);
  await page.fill('input[name="fr_slug"]', 'article-test-gestion');
  await page.fill('textarea[name="fr_summary"]', summaryFr);
  await page.fill('textarea[name="fr_body"]', bodyFr);
  await page.fill('input[name="en_title"]', titleEn);
  await page.fill('input[name="en_slug"]', 'article-test-management');
  await page.fill('textarea[name="en_summary"]', summaryEn);
  await page.fill('textarea[name="en_body"]', bodyEn);
  await page.fill('input[name="image"]', '/images/blog/data-qualite.jpg');
  await page.fill('input[name="imageAlt"]', 'Socle de données abstrait, illustration de démonstration');
  await page.screenshot({ path: '.recette/admin-form.png', fullPage: true });

  await page.getByRole('button', { name: 'Créer l’article' }).click();
  await page.waitForURL('**/admin/articles/article-test-gestion**', { timeout: 15000 });
  record('Création : redirection vers la fiche', page.url().includes('/admin/articles/article-test-gestion'));
  record(
    'Création : fichiers FR et EN écrits',
    fs.existsSync(frFile) && fs.existsSync(enFile),
    `${fs.existsSync(frFile)} / ${fs.existsSync(enFile)}`,
  );
  const frRaw = fs.existsSync(frFile) ? fs.readFileSync(frFile, 'utf8') : '';
  record('Création : enregistré en brouillon', frRaw.includes('draft: true'));

  // 4. Un brouillon n'apparaît pas sur le blog
  await page.goto(`${base}/fr/blog`, { waitUntil: 'load' });
  record('Brouillon invisible sur le blog', !(await page.content()).includes(titleFr));

  // 5. Publication depuis la fiche
  await page.goto(`${base}/admin/articles/article-test-gestion`, { waitUntil: 'load' });
  await page.uncheck('input[name="draft"]');
  await page.getByRole('button', { name: 'Enregistrer' }).click();
  await page.waitForURL('**/admin/articles/article-test-gestion**', { timeout: 15000 });
  await page.waitForTimeout(1200);
  const publishedRaw = fs.readFileSync(frFile, 'utf8');
  record('Publication : drapeau draft retiré', publishedRaw.includes('draft: false'));

  await page.goto(`${base}/fr/blog`, { waitUntil: 'load' });
  let publishedVisible = (await page.content()).includes(titleFr);
  if (!publishedVisible) {
    await page.reload({ waitUntil: 'load' });
    publishedVisible = (await page.content()).includes(titleFr);
  }
  record('Publication : article visible sur le blog', publishedVisible);

  // 6. Suppression
  page.once('dialog', (dialog) => dialog.accept());
  await page.goto(`${base}/admin/articles`, { waitUntil: 'load' });
  const row = page.locator('tr', { hasText: titleFr });
  await row.getByRole('button', { name: 'Supprimer' }).click();
  await page.waitForURL('**/admin/articles?deleted=1**', { timeout: 15000 });
  record(
    'Suppression : fichiers FR et EN retirés',
    !fs.existsSync(frFile) && !fs.existsSync(enFile),
    `${!fs.existsSync(frFile)} / ${!fs.existsSync(enFile)}`,
  );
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
  for (const file of [frFile, enFile]) {
    if (fs.existsSync(file)) fs.rmSync(file, { force: true });
  }
  await page.close();
}

const failures = results.filter((result) => !result.ok).length;
console.log(`\n${results.length - failures}/${results.length} contrôles passent.`);
process.exit(failures === 0 ? 0 : 1);
