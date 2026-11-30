import fs from 'node:fs';
import path from 'node:path';

const IMAGE_EXTENSIONS = /\.(jpe?g|png|webp|avif)$/i;

/** Images disponibles dans `public/images/blog/`, proposées dans le formulaire. */
export function blogImages(): string[] {
  const dir = path.join(process.cwd(), 'public', 'images', 'blog');
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((file) => IMAGE_EXTENSIONS.test(file))
    .sort()
    .map((file) => `/images/blog/${file}`);
}
