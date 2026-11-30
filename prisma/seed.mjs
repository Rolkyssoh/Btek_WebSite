// Seed de la base PostgreSQL à partir des fixtures MDX de démonstration.
// Usage : node prisma/seed.mjs (DATABASE_URL doit être défini).
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import matter from 'gray-matter';

const require = createRequire(import.meta.url);
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();
const LOCALES = ['fr', 'en'];
const SEED_ROOT = path.join(process.cwd(), 'prisma', 'seed', 'articles');

function isoDate(value) {
  return new Date(`${value}T00:00:00.000Z`);
}

async function main() {
  let count = 0;

  for (const locale of LOCALES) {
    const dir = path.join(SEED_ROOT, locale);
    if (!fs.existsSync(dir)) {
      console.log(`Aucun fixture ${locale} dans ${dir}`);
      continue;
    }

    const files = fs.readdirSync(dir).filter((file) => file.endsWith('.mdx'));
    for (const file of files) {
      const slug = file.replace(/\.mdx$/, '');
      const raw = fs.readFileSync(path.join(dir, file), 'utf8');
      const { data, content } = matter(raw);

      const record = {
        translationKey: data.translationKey,
        locale,
        slug: data.slug ?? slug,
        title: data.title,
        summary: data.summary,
        body: content.trim(),
        categoryKey: data.categoryKey,
        date: isoDate(data.date),
        author: data.author,
        readingTime: data.readingTime,
        image: data.image,
        imageAlt: data.imageAlt,
        seoTitle: data.seo?.title ?? `${data.title} | Af-consulting`,
        seoDescription: data.seo?.description ?? data.summary,
        demo: data.demo !== false,
        draft: data.draft === true,
      };

      await prisma.article.upsert({
        where: {
          translationKey_locale: { translationKey: record.translationKey, locale },
        },
        create: record,
        update: record,
      });
      count += 1;
    }
  }

  const total = await prisma.article.count();
  const published = await prisma.article.count({ where: { draft: false } });
  console.log(`Seed terminé : ${count} lignes traitées, ${total} en base (${published} publiées).`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
