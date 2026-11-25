const base = 'http://127.0.0.1:3100';
const sitemap = await fetch(`${base}/sitemap.xml`).then((r) => r.text());
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const redirects = [];
for (const loc of locs) {
  const path = new URL(loc).pathname;
  const response = await fetch(`${base}${path}`, { redirect: 'manual' });
  if (response.status >= 300 && response.status < 400) {
    redirects.push({ path, status: response.status, location: response.headers.get('location') });
  }
}
console.log(JSON.stringify({ total: locs.length, redirects }, null, 2));
