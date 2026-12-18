import { NextResponse } from 'next/server';
import sharp from 'sharp';
import { isAdmin } from '@/lib/admin/auth';
import { prisma } from '@/lib/prisma';

/**
 * `POST /api/admin/upload` — téléversement d'une image de galerie depuis
 * l'admin (ordinateur ou mobile). Le fichier est réorienté (EXIF), redimensionné
 * à 1920 px maximum sans agrandissement, converti en WebP qualité 88, puis
 * stocké dans `media_assets` (base PostgreSQL / Neon) et servi par
 * `/api/media/[id]`.
 */
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 30;

const MAX_FILE_BYTES = 12 * 1024 * 1024;
const MAX_DIMENSION = 1920;
const WEBP_QUALITY = 88;

export async function POST(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: 'Non autorisé.' }, { status: 401 });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: 'Requête invalide.' }, { status: 400 });
  }

  const file = formData.get('file');
  if (!file || typeof file === 'string') {
    return NextResponse.json({ error: 'Aucun fichier reçu.' }, { status: 400 });
  }

  const name = file.name || 'image.webp';
  if (!file.type.startsWith('image/') && !/\.(jpe?g|png|webp|avif)$/i.test(name)) {
    return NextResponse.json({ error: 'Fichier image attendu.' }, { status: 415 });
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  if (buffer.byteLength === 0) {
    return NextResponse.json({ error: 'Fichier vide.' }, { status: 400 });
  }
  if (buffer.byteLength > MAX_FILE_BYTES) {
    return NextResponse.json({ error: 'Image trop lourde (12 Mo maximum).' }, { status: 413 });
  }

  try {
    const output = await sharp(buffer, { failOn: 'none' })
      .rotate()
      .resize({
        width: MAX_DIMENSION,
        height: MAX_DIMENSION,
        fit: 'inside',
        withoutEnlargement: true,
      })
      .webp({ quality: WEBP_QUALITY, effort: 4 })
      .toBuffer({ resolveWithObject: true });

    const asset = await prisma.mediaAsset.create({
      data: {
        filename: name.replace(/[^\w.\- ]+/g, '_').slice(0, 120) || 'image.webp',
        mimeType: 'image/webp',
        width: output.info.width,
        height: output.info.height,
        size: output.data.byteLength,
        data: output.data,
      },
      select: { id: true },
    });

    return NextResponse.json({
      src: `/api/media/${asset.id}`,
      width: output.info.width,
      height: output.info.height,
      size: output.data.byteLength,
    });
  } catch (error) {
    console.error('Téléversement image impossible', error);
    return NextResponse.json({ error: "Impossible de traiter cette image." }, { status: 422 });
  }
}
