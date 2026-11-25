// Vérifie tous les liens internes du site construit : part du sitemap, suit les
// href trouvés dans le HTML et signale les réponses >= 400.
// Usage : node scripts/crawl-links.mjs http://127.0.0.1:3100

const base = (process.argv[2] ?? 'http://127.0.0.1:3100').replace(/\/$/, '');

const sitemap = await fetch(`${base}/sitemap.xml`).then((response) => response.text());
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);

const toLocal = (url) => {
  const parsed = new URL(url);
  return `${base}${parsed.pathname}${parsed.search}`;
};

const queue = locs.map(toLocal);
const seen = new Set(queue);
const checked = new Map();
const broken = [];
const redirects = [];
const external = new Set();

while (queue.length > 0) {
  const url = queue.shift();
  let response;
  try {
    response = await fetch(url, { redirect: 'manual' });
  } catch (error) {
    broken.push({ url, status: `réseau: ${error.message}` });
    continue;
  }
  checked.set(url, response.status);
  if (response.status >= 400) {
    broken.push({ url, status: response.status });
    continue;
  }
  if (response.status >= 300) {
    redirects.push({ url, status: response.status, location: response.headers.get('location') });
    continue;
  }

  const html = await response.text();
  for (const match of html.matchAll(/href="([^"#]+)"/g)) {
    const href = match[1];
    if (href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('data:')) continue;
    if (/^https?:\/\//.test(href)) {
      if (!href.startsWith(base)) external.add(href);
      continue;
    }
    if (!href.startsWith('/')) continue;
    const target = `${base}${href}`;
    if (!seen.has(target)) {
      seen.add(target);
      queue.push(target);
    }
  }
}

const statusCounts = {};
for (const status of checked.values()) statusCounts[status] = (statusCounts[status] ?? 0) + 1;

console.log(
  JSON.stringify(
    {
      pagesFromSitemap: locs.length,
      urlsChecked: checked.size,
      statusCounts,
      broken,
      redirects,
      externalLinksIgnored: external.size,
    },
    null,
    2,
  ),
);
if (broken.length > 0) process.exit(1);
