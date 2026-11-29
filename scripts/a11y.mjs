// Contrôles clavier/ARIA automatisés (CDC AC-05) : menus desktop, menu mobile,
// sélecteur de langue, formulaire de contact, thème.
// Usage : node scripts/a11y.mjs http://127.0.0.1:3100 9335
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const base = process.argv[2] ?? 'http://127.0.0.1:3100';
const port = Number(process.argv[3] ?? 9335);

const browser = await chromium.connectOverCDP(`http://127.0.0.1:${port}`);
const context = browser.contexts()[0] ?? (await browser.newContext());
const results = [];

function record(name, ok, detail = '') {
  results.push({ name, ok, detail });
}


/** Attend l'hydratation React avant toute interaction clavier/souris. */
async function waitHydrated(page) {
  await page
    .waitForFunction(
      () => {
        const candidates = [
          document.querySelector('nav button[aria-controls]'),
          document.querySelector('button[aria-controls="mobile-navigation"]'),
          document.querySelector('form'),
        ];
        const node = candidates.find(Boolean);
        return Boolean(node) && Object.keys(node).some((key) => key.startsWith('__reactProps'));
      },
      { timeout: 10000 },
    )
    .catch(() => {});
}

async function test(name, fn) {
  try {
    await fn();
  } catch (error) {
    record(name, false, `exception: ${error.message.split('\n')[0]}`);
  }
}

await test('menu desktop', async () => {
  const page = await context.newPage();
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${base}/fr`, { waitUntil: 'load' });
  await waitHydrated(page);
  const button = page.locator('nav button[aria-controls]').first();
  await button.focus();
  await page.keyboard.press('Enter');
  const openExpanded = await button.getAttribute('aria-expanded');
  await page.keyboard.press('Escape');
  const closedExpanded = await button.getAttribute('aria-expanded');
  const focusRestored = await page.evaluate(() => document.activeElement?.getAttribute('aria-controls'));
  record('Menu desktop : ouverture au clavier', openExpanded === 'true', `aria-expanded=${openExpanded}`);
  record('Menu desktop : fermeture Escape', closedExpanded === 'false', `aria-expanded=${closedExpanded}`);
  record('Menu desktop : focus conservé sur le déclencheur', Boolean(focusRestored), `focus=${focusRestored}`);
  await page.close();
});

await test('menu mobile', async () => {
  const page = await context.newPage();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${base}/fr`, { waitUntil: 'load' });
  await waitHydrated(page);
  const toggle = page.locator('button[aria-controls="mobile-navigation"]');
  await toggle.click();
  const opened = await toggle.getAttribute('aria-expanded');
  const visible = await page.locator('#mobile-navigation').isVisible();
  await page.keyboard.press('Escape');
  const closed = await toggle.getAttribute('aria-expanded');
  record('Menu mobile : ouverture', opened === 'true' && visible, `aria-expanded=${opened}, visible=${visible}`);
  record('Menu mobile : fermeture Escape', closed === 'false', `aria-expanded=${closed}`);
  await page.close();
});

await test('évitement et langue', async () => {
  const page = await context.newPage();
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${base}/fr/expertises/conseil-strategie-digitale`, { waitUntil: 'load' });
  await waitHydrated(page);
  const skipHref = await page.locator('a[href="#contenu"]').first().getAttribute('href');
  const switcherHref = await page.locator('a[hrefLang]').first().getAttribute('href');
  record("Lien d'évitement vers le contenu principal", skipHref === '#contenu', `href=${skipHref}`);
  record('Sélecteur de langue FR → page équivalente', switcherHref === '/en/expertises/digital-consulting', `href=${switcherHref}`);
  await page.goto(`${base}/en/expertises/digital-consulting`, { waitUntil: 'load' });
  await waitHydrated(page);
  const backHref = await page.locator('a[hrefLang]').first().getAttribute('href');
  record('Sélecteur de langue EN → page équivalente', backHref === '/fr/expertises/conseil-strategie-digitale', `href=${backHref}`);
  await page.close();
});

await test('formulaire', async () => {
  const page = await context.newPage();
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${base}/fr/contact`, { waitUntil: 'load' });
  await waitHydrated(page);
  await page.locator('form button[type="submit"]').first().click();
  await page.waitForTimeout(400);
  const invalidCount = await page.locator('form [aria-invalid="true"]').count();
  const describedCount = await page.locator('form [aria-describedby]').count();
  record('Formulaire : champs marqués invalides', invalidCount > 0, `aria-invalid=${invalidCount}`);
  record('Formulaire : erreurs reliées aux champs', describedCount > 0, `aria-describedby=${describedCount}`);
  await page.close();
});

await test('préremplissage du type de besoin', async () => {
  const page = await context.newPage();
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${base}/fr/contact?service=renfort`, { waitUntil: 'load' });
  await waitHydrated(page);
  await page.waitForTimeout(500);
  const value = await page.locator('select[name="service"]').first().inputValue();
  record(
    'Formulaire : préremplissage « renfort » depuis l’URL',
    value === 'renfort',
    `select[name=service]=${value}`,
  );
  await page.close();
});

await test('thème', async () => {
  const page = await context.newPage();
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${base}/fr`, { waitUntil: 'load' });
  await waitHydrated(page);
  const initial = await page.evaluate(() => document.documentElement.dataset.theme);
  const toggle = page.locator('button[aria-label="Changer de thème"]').first();
  await toggle.click();
  const toggled = await page.evaluate(() => document.documentElement.dataset.theme);
  await page.reload({ waitUntil: 'load' });
  const persisted = await page.evaluate(() => ({
    theme: document.documentElement.dataset.theme,
    stored: localStorage.getItem('af-theme'),
  }));
  record('Thème : bascule clair/sombre', initial !== toggled, `${initial} → ${toggled}`);
  record(
    'Thème : persistance après rechargement (sans flash)',
    persisted.theme === toggled && persisted.stored === toggled,
    JSON.stringify(persisted),
  );
  await page.close();
});

await browser.close().catch(() => {});

const failures = results.filter((result) => !result.ok);
console.log(JSON.stringify({ results, failures: failures.length }, null, 2));
process.exit(failures.length === 0 ? 0 : 1);
