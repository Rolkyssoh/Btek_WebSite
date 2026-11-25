// Capture de plusieurs pages via CDP (Playwright se connecte à un Edge déjà
// lancé, aucun processus enfant n'est créé ici).
// Usage : node scripts/screens.mjs <json-config-path>
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const configPath = process.argv[2];
if (!configPath) {
  console.error('usage: node scripts/screens.mjs <config.json>');
  process.exit(2);
}

const config = JSON.parse(fs.readFileSync(configPath, 'utf8').replace(/^\uFEFF/, ''));
const port = config.port ?? 9333;
const shots = config.shots ?? [];
const report = { shots: [], consoleErrors: [], failedRequests: [] };

const browser = await chromium.connectOverCDP(`http://127.0.0.1:${port}`);
const context = browser.contexts()[0] ?? (await browser.newContext());

for (const shot of shots) {
  const page = await context.newPage();
  const errors = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`));
  page.on('response', (response) => {
    const status = response.status();
    if (status >= 400) {
      report.failedRequests.push({ url: response.url(), status, page: shot.url });
    }
  });

  await page.setViewportSize({ width: shot.width ?? 1440, height: shot.height ?? 900 });
  if (shot.dark) await page.emulateMedia({ colorScheme: 'dark' });
  const started = Date.now();
  const response = await page.goto(shot.url, { waitUntil: 'load', timeout: 60000 });
  await page.evaluate(() => document.fonts.ready).catch(() => {});
  if (shot.full) {
    // Défilement complet pour déclencher le chargement différé des images,
    // attente (bornée) des images pendant qu'on est en bas de page, puis retour
    // en haut pour la capture pleine page.
    await page.evaluate(async () => {
      await new Promise((resolve) => {
        let y = 0;
        const step = () => {
          y += 700;
          window.scrollTo(0, y);
          if (y < document.body.scrollHeight) setTimeout(step, 70);
          else setTimeout(resolve, 500);
        };
        step();
      });
      const pending = Array.from(document.images).filter((image) => !image.complete);
      await Promise.race([
        Promise.all(
          pending.map(
            (image) =>
              new Promise((resolve) => {
                image.onload = resolve;
                image.onerror = resolve;
              }),
          ),
        ),
        new Promise((resolve) => setTimeout(resolve, 4000)),
      ]);
      window.scrollTo(0, 0);
      await new Promise((resolve) => setTimeout(resolve, 250));
    });
  }
  await page.waitForTimeout(shot.wait ?? 500);
  if (shot.click) {
    await page.locator(shot.click).first().click();
    await page.waitForTimeout(shot.clickWait ?? 450);
  }
  if (shot.full) await page.screenshot({ path: shot.out, fullPage: true });
  else await page.screenshot({ path: shot.out, fullPage: false });

  const metrics = await page.evaluate(() => {
    const nav = performance.getEntriesByType('navigation')[0] ?? {};
    const resources = performance.getEntriesByType('resource');
    return {
      title: document.title,
      h1Count: document.querySelectorAll('h1').length,
      domNodes: document.getElementsByTagName('*').length,
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      loadMs: Math.round(nav.loadEventEnd ?? 0),
      resourceCount: resources.length,
      lang: document.documentElement.lang,
      theme: document.documentElement.dataset.theme ?? null,
    };
  });

  report.shots.push({
    url: shot.url,
    out: shot.out,
    status: response ? response.status() : null,
    elapsedMs: Date.now() - started,
    ...metrics,
    consoleErrors: errors,
  });
  report.consoleErrors.push(...errors.map((text) => ({ url: shot.url, text })));
  await page.close();
}

await browser.close().catch(() => {});

fs.writeFileSync(config.reportPath ?? 'screens-report.json', JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
