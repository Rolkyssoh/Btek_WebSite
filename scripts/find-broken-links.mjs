// Localise les pages qui contiennent un lien interne cassé donné.
const base = process.argv[2] ?? 'http://127.0.0.1:3100';
const targets = process.argv.slice(3);

const sitemap = await fetch(`${base}/sitemap.xml`).then((response) => response.text());
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
const pages = locs.map((loc) => new URL(loc).pathname + new URL(loc).search);

for (const page of pages) {
  const response = await fetch(`${base}${page}`);
  if (!response.ok) continue;
  const html = await response.text();
  for (const target of targets) {
    if (html.includes(`"${target}"`)) {
      console.log(`${target}  <-  ${page}`);
    }
  }
}
