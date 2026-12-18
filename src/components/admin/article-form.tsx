'use client';

import Link from 'next/link';
import { useActionState, useState } from 'react';
import { saveArticleAction, type ActionState } from '@/app/admin/articles/actions';
import { SubmitButton } from '@/components/admin/submit-button';

export type LocaleFieldValues = {
  title: string;
  slug: string;
  summary: string;
  imageAlt: string;
  seoTitle: string;
  seoDescription: string;
  body: string;
};

export type GalleryRowValues = {
  src: string;
  altFr: string;
  altEn: string;
};

export type ArticleFormValues = {
  key: string;
  mode: 'create' | 'update';
  draft: boolean;
  demo: boolean;
  date: string;
  categoryKey: string;
  author: string;
  readingTime: number;
  image: string;
  gallery: GalleryRowValues[];
  fr: LocaleFieldValues;
  en: LocaleFieldValues;
};

const inputClass =
  'mt-1 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand/20';
const labelClass = 'block text-sm font-medium text-ink';
const hintClass = 'mt-1 text-xs leading-relaxed text-muted';

function Field({
  label,
  name,
  defaultValue,
  hint,
  type = 'text',
  required = false,
  readOnly = false,
  list,
  min,
  max,
  placeholder,
}: {
  label: string;
  name: string;
  defaultValue?: string | number;
  hint?: string;
  type?: string;
  required?: boolean;
  readOnly?: boolean;
  list?: string;
  min?: number;
  max?: number;
  placeholder?: string;
}) {
  return (
    <label className={labelClass}>
      {label}
      <input
        name={name}
        type={type}
        defaultValue={defaultValue}
        required={required}
        readOnly={readOnly}
        list={list}
        min={min}
        max={max}
        placeholder={placeholder}
        className={readOnly ? `${inputClass} bg-bg-alt text-muted` : inputClass}
      />
      {hint ? <span className={hintClass}>{hint}</span> : null}
    </label>
  );
}

function TextArea({
  label,
  name,
  defaultValue,
  hint,
  rows = 5,
  mono = false,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  hint?: string;
  rows?: number;
  mono?: boolean;
}) {
  return (
    <label className={labelClass}>
      {label}
      <textarea
        name={name}
        defaultValue={defaultValue}
        rows={rows}
        className={`${inputClass} ${mono ? 'font-mono text-xs leading-relaxed' : ''}`}
      />
      {hint ? <span className={hintClass}>{hint}</span> : null}
    </label>
  );
}

function LocaleFieldset({
  locale,
  values,
  mode,
}: {
  locale: 'fr' | 'en';
  values: LocaleFieldValues;
  mode: 'create' | 'update';
}) {
  const prefix = locale;
  const label = locale === 'fr' ? 'Version française' : 'Version anglaise';

  return (
    <fieldset className="rounded-2xl border border-line bg-surface p-5">
      <legend className="px-1 text-sm font-semibold text-ink">{label}</legend>
      <div className="mt-3 space-y-4">
        <Field
          label="Titre"
          name={`${prefix}_title`}
          defaultValue={values.title}
          required
          hint="Titre affiché sur la carte blog et la fiche article."
        />
        <Field
          label="Slug (URL)"
          name={`${prefix}_slug`}
          defaultValue={values.slug}
          required
          readOnly={mode === 'update'}
          hint={
            mode === 'update'
              ? 'Le slug ne peut plus être modifié après création.'
              : 'Minuscules, chiffres et tirets. Pour la version FR, il sert aussi d’identifiant de l’article.'
          }
        />
        <TextArea
          label="Résumé"
          name={`${prefix}_summary`}
          defaultValue={values.summary}
          rows={3}
          hint="20 à 220 caractères : affiché sur les cartes et en description."
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="Titre SEO"
            name={`${prefix}_seoTitle`}
            defaultValue={values.seoTitle}
            hint="10 à 70 caractères. Laisser vide pour le générer depuis le titre."
          />
          <Field
            label="Description SEO"
            name={`${prefix}_seoDescription`}
            defaultValue={values.seoDescription}
            hint="50 à 170 caractères. Laisser vide pour reprendre le résumé."
          />
        </div>
        <Field
          label="Texte alternatif de l’image principale"
          name={`${prefix}_imageAlt`}
          defaultValue={values.imageAlt}
          required
          hint="Décrit l’image principale pour l’accessibilité et les cartes."
        />
        <TextArea
          label="Corps (Markdown)"
          name={`${prefix}_body`}
          defaultValue={values.body}
          rows={16}
          mono
          hint="Markdown simple : paragraphes et titres « ## ». Le rendu est appliqué à l’enregistrement."
        />
      </div>
    </fieldset>
  );
}

/**
 * Prépare une photo choisie sur l'ordinateur ou le mobile : redimensionnement
 * à 1920 px maximum (sans agrandir) et compression WebP qualité 90 avant envoi.
 * Cela évite les photos de téléphone trop lourdes et respecte la limite de
 * corps de requête des fonctions Vercel.
 */
async function prepareImageForUpload(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  try {
    const scale = Math.min(1, 1920 / Math.max(bitmap.width, bitmap.height));
    const width = Math.max(1, Math.round(bitmap.width * scale));
    const height = Math.max(1, Math.round(bitmap.height * scale));
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Canvas indisponible');
    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = 'high';
    context.drawImage(bitmap, 0, 0, width, height);

    const webp = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, 'image/webp', 0.9),
    );
    if (webp) return webp;
    const jpeg = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, 'image/jpeg', 0.92),
    );
    if (!jpeg) throw new Error('Conversion impossible');
    return jpeg;
  } finally {
    bitmap.close();
  }
}

function GalleryEditor({
  initialRows,
  images,
}: {
  initialRows: GalleryRowValues[];
  images: string[];
}) {
  const [rows, setRows] = useState<GalleryRowValues[]>(initialRows);
  const [uploading, setUploading] = useState<Record<number, boolean>>({});
  const [uploadErrors, setUploadErrors] = useState<Record<number, string>>({});

  const upload = async (index: number, file: File) => {
    setUploadErrors((current) => {
      const next = { ...current };
      delete next[index];
      return next;
    });
    if (!file.type.startsWith('image/')) {
      setUploadErrors((current) => ({ ...current, [index]: 'Fichier image attendu.' }));
      return;
    }
    setUploading((current) => ({ ...current, [index]: true }));
    try {
      const prepared = await prepareImageForUpload(file);
      const formData = new FormData();
      const baseName = file.name.replace(/\.[^.]+$/, '') || 'image';
      formData.append('file', prepared, `${baseName}.webp`);
      const response = await fetch('/api/admin/upload', { method: 'POST', body: formData });
      const payload = (await response.json().catch(() => null)) as
        | { src?: string; error?: string }
        | null;
      if (!response.ok || !payload?.src) {
        throw new Error(payload?.error ?? 'Téléversement impossible.');
      }
      update(index, 'src', payload.src);
    } catch (error) {
      setUploadErrors((current) => ({
        ...current,
        [index]: error instanceof Error ? error.message : 'Téléversement impossible.',
      }));
    } finally {
      setUploading((current) => {
        const next = { ...current };
        delete next[index];
        return next;
      });
    }
  };

  const update = (index: number, key: keyof GalleryRowValues, value: string) => {
    setRows((current) =>
      current.map((row, rowIndex) => (rowIndex === index ? { ...row, [key]: value } : row)),
    );
  };
  const add = () => setRows((current) => [...current, { src: '', altFr: '', altEn: '' }]);
  const remove = (index: number) =>
    setRows((current) => current.filter((_, rowIndex) => rowIndex !== index));
  const move = (index: number, direction: -1 | 1) => {
    setRows((current) => {
      const target = index + direction;
      if (target < 0 || target >= current.length) return current;
      const next = [...current];
      const currentRow = next[index];
      const targetRow = next[target];
      if (!currentRow || !targetRow) return current;
      next[index] = targetRow;
      next[target] = currentRow;
      return next;
    });
  };

  const buttonClass =
    'rounded-full border border-line px-2 py-1 text-xs font-medium text-ink-soft transition-colors hover:border-brand hover:text-brand disabled:opacity-40 disabled:hover:border-line disabled:hover:text-ink-soft';

  return (
    <div className="rounded-2xl border border-line bg-surface p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold text-ink">Galerie de mise en avant</h2>
          <p className={hintClass}>
            Optionnelle. S’affiche en mosaïque dans l’en-tête de l’article : la première image en
            grand, les suivantes côte à côte. Sans galerie, l’image principale est utilisée. Les
            dimensions sont détectées automatiquement.
          </p>
        </div>
        <button type="button" onClick={add} className={buttonClass}>
          + Ajouter une image
        </button>
      </div>

      {rows.length === 0 ? (
        <p className="mt-3 text-xs text-muted">Aucune image dans la galerie.</p>
      ) : (
        <ol className="mt-4 space-y-3">
          {rows.map((row, index) => (
            <li key={index} className="rounded-xl border border-line bg-white p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                  Image {index + 1}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => move(index, -1)}
                    disabled={index === 0}
                    className={buttonClass}
                    aria-label={`Monter l’image ${index + 1}`}
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    onClick={() => move(index, 1)}
                    disabled={index === rows.length - 1}
                    className={buttonClass}
                    aria-label={`Descendre l’image ${index + 1}`}
                  >
                    ↓
                  </button>
                  <button
                    type="button"
                    onClick={() => remove(index)}
                    className={`${buttonClass} hover:border-red-300 hover:text-red-700`}
                  >
                    Retirer
                  </button>
                </div>
              </div>
              <div className="mt-3 space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  {row.src ? (
                    <img
                      src={row.src}
                      alt=""
                      className="h-20 w-28 rounded-lg border border-line object-cover"
                    />
                  ) : (
                    <span className="flex h-20 w-28 items-center justify-center rounded-lg border border-dashed border-line text-[0.6875rem] text-muted">
                      Aperçu
                    </span>
                  )}
                  <div>
                    <label
                      className={`${buttonClass} inline-flex cursor-pointer items-center focus-within:ring-2 focus-within:ring-brand/30`}
                    >
                      {uploading[index] ? 'Téléversement…' : 'Choisir une image'}
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/avif"
                        className="sr-only"
                        disabled={uploading[index]}
                        onChange={(event) => {
                          const file = event.target.files?.[0];
                          if (file) void upload(index, file);
                          event.target.value = '';
                        }}
                      />
                    </label>
                    <p className={hintClass}>
                      Depuis l’ordinateur ou le mobile. Redimensionnée à 1920 px maximum, qualité
                      WebP.
                    </p>
                    {uploadErrors[index] ? (
                      <p role="alert" className="mt-1 text-xs text-red-700">
                        {uploadErrors[index]}
                      </p>
                    ) : null}
                  </div>
                </div>
                <label className={labelClass}>
                  Chemin de l’image
                  <input
                    name="gallery_src"
                    list="admin-gallery-images"
                    value={row.src}
                    onChange={(event) => update(index, 'src', event.target.value)}
                    placeholder="/images/insights/…"
                    className={inputClass}
                  />
                </label>
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className={labelClass}>
                    Texte alternatif (FR)
                    <input
                      name="gallery_altFr"
                      value={row.altFr}
                      onChange={(event) => update(index, 'altFr', event.target.value)}
                      className={inputClass}
                    />
                  </label>
                  <label className={labelClass}>
                    Texte alternatif (EN)
                    <input
                      name="gallery_altEn"
                      value={row.altEn}
                      onChange={(event) => update(index, 'altEn', event.target.value)}
                      className={inputClass}
                    />
                  </label>
                </div>
              </div>
            </li>
          ))}
        </ol>
      )}

      <datalist id="admin-gallery-images">
        {images.map((image) => (
          <option key={image} value={image} />
        ))}
      </datalist>
    </div>
  );
}

export function ArticleForm({
  initial,
  categories,
  images,
  saved,
}: {
  initial: ArticleFormValues;
  categories: { key: string; label: string }[];
  images: string[];
  saved?: boolean;
}) {
  const [state, formAction] = useActionState<ActionState, FormData>(saveArticleAction, null);
  // En cas d'erreur serveur, React réinitialise les champs : on les repeuple
  // avec les valeurs renvoyées par l'action (clé de formulaire pour forcer le remontage).
  const effective = state?.values ?? initial;
  const isUpdate = effective.mode === 'update';

  return (
    <form key={state?.revision ?? 'initial'} action={formAction} className="space-y-6">
      <input type="hidden" name="mode" value={effective.mode} />
      <input type="hidden" name="key" value={effective.key} />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
            {isUpdate ? 'Modification' : 'Création'}
          </p>
          <h1 className="mt-1 font-display text-2xl font-semibold text-ink">
            {isUpdate ? effective.fr.title || effective.key : 'Nouvel article'}
          </h1>
        </div>
        <Link
          href="/admin/articles"
          className="rounded-full border border-line px-3 py-1.5 text-xs font-medium text-ink-soft transition-colors hover:border-brand hover:text-brand"
        >
          ← Retour à la liste
        </Link>
      </div>

      {saved ? (
        <p role="status" className="rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-800">
          Article enregistré. {effective.draft ? 'Il reste en brouillon : il n’apparaît pas sur le site public.' : 'Les pages publiques ont été revalidées.'}
        </p>
      ) : null}

      {state?.errors?.length ? (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4">
          <p className="text-sm font-semibold text-red-800">Enregistrement impossible :</p>
          <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-red-800">
            {state.errors.map((error) => (
              <li key={error}>{error}</li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start">
        <div className="space-y-6">
          <LocaleFieldset locale="fr" values={effective.fr} mode={effective.mode} />
          <LocaleFieldset locale="en" values={effective.en} mode={effective.mode} />
          <GalleryEditor initialRows={effective.gallery} images={images} />
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24">
          <div className="rounded-2xl border border-line bg-surface p-5">
            <h2 className="text-sm font-semibold text-ink">Publication</h2>
            <div className="mt-3 space-y-3">
              <label className="flex items-start gap-2 text-sm text-ink">
                <input type="checkbox" name="draft" defaultChecked={effective.draft} className="mt-0.5 size-4" />
                <span>
                  Brouillon
                  <span className={hintClass}>
                    Un brouillon reste invisible sur le site public (blog, insights, sitemap).
                  </span>
                </span>
              </label>
              <label className="flex items-start gap-2 text-sm text-ink">
                <input type="checkbox" name="demo" defaultChecked={effective.demo} className="mt-0.5 size-4" />
                <span>
                  Contenu de démonstration
                  <span className={hintClass}>Affiche le badge « Démo » sur l’article.</span>
                </span>
              </label>
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-5">
            <h2 className="text-sm font-semibold text-ink">Métadonnées</h2>
            <div className="mt-3 space-y-4">
              <Field
                label="Date"
                name="date"
                type="date"
                defaultValue={effective.date}
                required
              />
              <label className={labelClass}>
                Thématique
                <select name="categoryKey" defaultValue={effective.categoryKey} className={inputClass}>
                  {categories.map((category) => (
                    <option key={category.key} value={category.key}>
                      {category.label}
                    </option>
                  ))}
                </select>
              </label>
              <Field
                label="Temps de lecture (min)"
                name="readingTime"
                type="number"
                min={1}
                max={60}
                defaultValue={effective.readingTime}
                required
              />
              <Field label="Auteur" name="author" defaultValue={effective.author} required />
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-5">
            <h2 className="text-sm font-semibold text-ink">Visuel</h2>
            <div className="mt-3 space-y-4">
              <Field
                label="Chemin de l’image"
                name="image"
                defaultValue={effective.image}
                list="admin-blog-images"
                required
                hint="Image présente dans public/images/blog/ ou public/images/insights/."
              />
              <datalist id="admin-blog-images">
                {images.map((image) => (
                  <option key={image} value={image} />
                ))}
              </datalist>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <SubmitButton label={isUpdate ? 'Enregistrer' : 'Créer l’article'} pendingLabel="Enregistrement…" />
            <Link
              href="/admin/articles"
              className="rounded-full border border-line px-4 py-2 text-sm font-medium text-ink-soft transition-colors hover:border-brand hover:text-brand"
            >
              Annuler
            </Link>
          </div>
        </aside>
      </div>
    </form>
  );
}
