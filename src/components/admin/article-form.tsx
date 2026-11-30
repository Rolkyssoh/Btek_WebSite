'use client';

import Link from 'next/link';
import { useActionState } from 'react';
import { saveArticleAction, type ActionState } from '@/app/admin/articles/actions';
import { SubmitButton } from '@/components/admin/submit-button';

export type LocaleFieldValues = {
  title: string;
  slug: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  body: string;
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
  imageAlt: string;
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
                hint="Image présente dans public/images/blog/."
              />
              <datalist id="admin-blog-images">
                {images.map((image) => (
                  <option key={image} value={image} />
                ))}
              </datalist>
              <Field
                label="Texte alternatif"
                name="imageAlt"
                defaultValue={effective.imageAlt}
                required
              />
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
