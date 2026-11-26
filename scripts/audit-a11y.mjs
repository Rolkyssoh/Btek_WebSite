import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const here = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(here, '..');

const base = process.argv[2] ?? 'http://127.0.0.1:3100';
const port = Number(process.argv[3] ?? 9336);
const axeSource = fs.readFileSync(path.join(projectRoot, 'scripts/vendor/axe.min.js'), 'utf8');

const pages = [
  { url: '/fr', width: 1440 },
  { url: '/fr', width: 390 },
  { url: '/en', width: 1440 },
  { url: '/fr/expertises', width: 1440 },
  { url: '/fr/expertises/conseil-strategie-digitale', width: 1440 },
  { url: '/fr/expertises/cybersecurite', width: 1440 },
  { url: '/fr/secteurs', width: 1440 },
  { url: '/fr/secteurs/sante', width: 1440 },
  { url: '/fr/solutions', width: 1440 },
  { url: '/fr/solutions/smart-queue', width: 1440 },
  { url: '/fr/realisations', width: 1440 },
  { url: '/fr/realisations/digitalisation-etablissement-sante', width: 1440 },
  { url: '/fr/a-propos', width: 1440 },
  { url: '/fr/renfort-ingenierie', width: 1440 },
  { url: '/en/engineering-staffing', width: 1440 },
  { url: '/fr/approche', width: 1440 },
  { url: '/en/approach', width: 1440 },
  { url: '/fr/contact', width: 1440 },
  { url: '/fr/insights', width: 1440 },
  { url: '/fr/mentions-legales', width: 1440 },
  { url: '/fr/page-inexistante', width: 1440 },
];

const browser = await chromium.connectOverCDP(`http://127.0.0.1:${port}`);
const context = browser.contexts()[0] ?? (await browser.newContext());

const report = { pages: [], violations: [], performance: [] };

for (const target of pages) {
  const page = await context.newPage();
  await page.setViewportSize({ width: target.width, height: 900 });
  await page.goto(`${base}${target.url}`, { waitUntil: 'load', timeout: 60000 });
  await page.evaluate(() => document.fonts.ready).catch(() => {});
  await page.waitForTimeout(900);

  // Mesures de performance (laboratoire) : LCP, CLS, TBT, DCL
  const performance = await page.evaluate(async () => {
    const navigation = performance.getEntriesByType('navigation')[0] ?? {};
    const lcpEntry = await new Promise((resolve) => {
      let value = 0;
      const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) value = entry.startTime;
      });
      try {
        observer.observe({ type: 'largest-contentful-paint', buffered: true });
      } catch (error) {
        resolve(0);
        return;
      }
      setTimeout(() => {
        observer.disconnect();
        resolve(value);
      }, 400);
    });
    let cls = 0;
    try {
      for (const entry of performance.getEntriesByType('layout-shift')) {
        if (!entry.hadRecentInput) cls += entry.value;
      }
    } catch (error) {
      cls = -1;
    }
    const longTasks = performance
      .getEntriesByType('longtask')
      .reduce((total, entry) => total + Math.max(0, entry.duration - 50), 0);
    return {
      lcpMs: Math.round(lcpEntry),
      cls: Number(cls.toFixed(4)),
      tbtMs: Math.round(longTasks),
      dclMs: Math.round(navigation.domContentLoadedEventEnd ?? 0),
      loadMs: Math.round(navigation.loadEventEnd ?? 0),
      resourceBytes: Math.round(
        performance.getEntriesByType('resource').reduce((total, entry) => total + (entry.transferSize || 0), 0),
      ),
    };
  });

  await page.addScriptTag({ content: axeSource });
  const axe = await page.evaluate(async () => {
    const result = await window.axe.run(document, {
      runOnly: {
        type: 'tag',
        values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'],
      },
      resultTypes: ['violations'],
    });
    return result.violations.map((violation) => ({
      id: violation.id,
      impact: violation.impact,
      help: violation.help,
      nodes: violation.nodes.slice(0, 5).map((node) => ({
        target: node.target.join(' '),
        summary: (node.failureSummary ?? '').split('\n').slice(0, 3).join(' | '),
      })),
      nodeCount: violation.nodes.length,
    }));
  });

  report.pages.push({ url: target.url, width: target.width, violations: axe.length, performance });
  report.performance.push({ url: target.url, width: target.width, ...performance });
  for (const violation of axe) {
    report.violations.push({ url: target.url, width: target.width, ...violation });
  }
  await page.close();
}

await browser.close().catch(() => {});
fs.writeFileSync(
  path.join(projectRoot, '.recette', 'audit-a11y.json'),
  JSON.stringify(report, null, 2),
);

const byImpact = report.violations.reduce((acc, violation) => {
  acc[violation.impact ?? 'unknown'] = (acc[violation.impact ?? 'unknown'] ?? 0) + 1;
  return acc;
}, {});

console.log(
  JSON.stringify(
    {
      pages: report.pages.length,
      pagesWithViolations: report.pages.filter((page) => page.violations > 0).length,
      violations: report.violations.length,
      byImpact,
      performance: report.performance,
    },
    null,
    2,
  ),
);
process.exit(report.violations.some((violation) => ['critical', 'serious'].includes(violation.impact)) ? 1 : 0);
