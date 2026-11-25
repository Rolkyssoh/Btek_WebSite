'use client';

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { AlertCircle, CheckCircle2, ChevronDown, Loader2, Send } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  CONTACT_BUDGETS,
  CONTACT_SERVICES,
  CONTACT_TIMELINES,
  createContactSchema,
  type ContactApiFailure,
  type ContactFormValues,
  type ContactLocale,
  type ContactService,
} from '@/lib/contact-schema';

/** Champs exposés par le formulaire, pour filtrer les erreurs serveur. */
const KNOWN_FIELDS: (keyof ContactFormValues)[] = [
  'name',
  'company',
  'email',
  'phone',
  'sector',
  'service',
  'budget',
  'timeline',
  'message',
  'privacyAcknowledged',
  'marketingOptIn',
  'website',
];

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';
type ErrorKind = 'validation' | 'rateLimited' | 'server';

const controlBase =
  'min-h-11 w-full rounded-lg border bg-surface px-3.5 py-2.5 text-sm text-ink shadow-[0_1px_0_rgb(23_21_63/0.02)] transition-colors placeholder:text-muted-2 focus-visible:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-60';

function controlClass(hasError: boolean): string {
  return cn(controlBase, hasError ? 'border-danger' : 'border-line-strong');
}

/** Encadré commun : label permanent, aide et message d'erreur liés. */
function FieldShell({
  id,
  label,
  required,
  requiredLabel,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  requiredLabel: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-ink">
        {label}
        {required ? (
          <>
            <span className="ml-1 text-danger" aria-hidden="true">
              *
            </span>
            <span className="sr-only"> ({requiredLabel})</span>
          </>
        ) : null}
      </label>
      <div className="mt-1.5">{children}</div>
      {hint ? (
        <p id={`${id}-hint`} className="mt-1 text-xs leading-relaxed text-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 flex items-start gap-1.5 text-sm text-danger">
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  );
}

export function ContactForm({
  locale,
  defaultService,
  sectorOptions,
  privacyHref,
}: {
  locale: ContactLocale;
  defaultService?: ContactService;
  sectorOptions: { value: string; label: string }[];
  privacyHref: string;
}) {
  const t = useTranslations('contact');
  const tErrors = useTranslations('formErrors');
  const tA11y = useTranslations('a11y');
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const schema = useMemo(
    () => createContactSchema((key) => tErrors(key)),
    [tErrors],
  );

  const {
    register,
    handleSubmit,
    setError,
    watch,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(schema),
    mode: 'onTouched',
    reValidateMode: 'onChange',
    shouldFocusError: true,
    defaultValues: {
      name: '',
      company: '',
      email: '',
      phone: '',
      sector: '',
      service: defaultService ?? '',
      budget: '',
      timeline: '',
      message: '',
      privacyAcknowledged: false,
      marketingOptIn: false,
      website: '',
    },
  });

  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [errorKind, setErrorKind] = useState<ErrorKind | null>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const errorRef = useRef<HTMLDivElement>(null);

  const messageValue = watch('message') ?? '';
  const messageLength = messageValue.length;

  // Annonce et focus : succès via role="status", échec via role="alert".
  useEffect(() => {
    if (status === 'success') successRef.current?.focus();
    if (status === 'error') errorRef.current?.focus();
  }, [status]);

  const serviceOptions = [
    { value: CONTACT_SERVICES[0], label: t('options.serviceConseil') },
    { value: CONTACT_SERVICES[1], label: t('options.serviceDeveloppement') },
    { value: CONTACT_SERVICES[2], label: t('options.serviceIntegration') },
    { value: CONTACT_SERVICES[3], label: t('options.serviceAutomatisation') },
    { value: CONTACT_SERVICES[4], label: t('options.serviceAutre') },
  ] satisfies { value: ContactService; label: string }[];

  const budgetOptions = [
    { value: CONTACT_BUDGETS[0], label: t('options.budget1') },
    { value: CONTACT_BUDGETS[1], label: t('options.budget2') },
    { value: CONTACT_BUDGETS[2], label: t('options.budget3') },
    { value: CONTACT_BUDGETS[3], label: t('options.budget4') },
    { value: CONTACT_BUDGETS[4], label: t('options.budgetUndefined') },
  ];

  const timelineOptions = [
    { value: CONTACT_TIMELINES[0], label: t('options.timeline1') },
    { value: CONTACT_TIMELINES[1], label: t('options.timeline2') },
    { value: CONTACT_TIMELINES[2], label: t('options.timeline3') },
    { value: CONTACT_TIMELINES[3], label: t('options.timeline4') },
    { value: CONTACT_TIMELINES[4], label: t('options.timelineUndefined') },
  ];

  const onSubmit = async (values: ContactFormValues) => {
    // Garde anti double envoi (double clic ou validation Entrée pendant l'envoi).
    if (status === 'submitting') return;

    setStatus('submitting');
    setErrorKind(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...values, locale }),
      });

      let payload: ContactApiFailure | null = null;
      try {
        payload = (await response.json()) as ContactApiFailure;
      } catch {
        payload = null;
      }

      if (response.ok) {
        setStatus('success');
        return;
      }

      if (response.status === 422 && payload?.fieldErrors) {
        for (const [field, message] of Object.entries(payload.fieldErrors)) {
          if (typeof message === 'string' && (KNOWN_FIELDS as string[]).includes(field)) {
            setError(field as keyof ContactFormValues, { type: 'server', message });
          }
        }
        setErrorKind('validation');
        setStatus('error');
        return;
      }

      if (response.status === 429) {
        setErrorKind('rateLimited');
        setStatus('error');
        return;
      }

      setErrorKind('server');
      setStatus('error');
    } catch {
      // Erreur réseau : la saisie reste intacte, le bouton Réessayer est proposé.
      setErrorKind('server');
      setStatus('error');
    }
  };

  const retry = () => {
    setStatus('idle');
    setErrorKind(null);
    void handleSubmit(onSubmit)();
  };

  if (status === 'success') {
    return (
      <div
        ref={successRef}
        role="status"
        aria-live="polite"
        tabIndex={-1}
        className="mt-6 rounded-2xl border border-success/30 bg-success/8 p-6 outline-none md:p-8"
      >
        <span className="inline-flex size-12 items-center justify-center rounded-full bg-success/12 text-success">
          <CheckCircle2 className="size-6" aria-hidden="true" />
        </span>
        <p className="mt-4 font-display text-xl font-semibold text-ink">{t('successTitle')}</p>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">{t('successBody')}</p>
      </div>
    );
  }

  const errorMessage =
    errorKind === 'validation'
      ? t('validationError')
      : errorKind === 'rateLimited'
        ? t('rateLimited')
        : t('errorBody');

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="mt-6">
      {status === 'error' && errorKind ? (
        <div
          ref={errorRef}
          role="alert"
          tabIndex={-1}
          className="mb-6 rounded-xl border border-danger/35 bg-danger/6 p-4 outline-none"
        >
          <p className="flex items-center gap-2 font-semibold text-ink">
            <AlertCircle className="size-4 shrink-0 text-danger" aria-hidden="true" />
            {t('errorTitle')}
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{errorMessage}</p>
          <Button type="button" variant="secondary" size="sm" className="mt-3" onClick={retry}>
            {t('retry')}
          </Button>
        </div>
      ) : null}

      <p role="status" className="sr-only">
        {status === 'submitting' ? t('submitting') : ''}
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <FieldShell
          id={`${uid}-name`}
          label={t('fields.name')}
          required
          requiredLabel={tA11y('required')}
          error={errors.name?.message}
        >
          <input
            id={`${uid}-name`}
            type="text"
            autoComplete="name"
            placeholder={t('fields.namePlaceholder')}
            className={controlClass(Boolean(errors.name))}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? `${uid}-name-error` : undefined}
            {...register('name')}
          />
        </FieldShell>

        <FieldShell
          id={`${uid}-company`}
          label={t('fields.company')}
          required
          requiredLabel={tA11y('required')}
          error={errors.company?.message}
        >
          <input
            id={`${uid}-company`}
            type="text"
            autoComplete="organization"
            placeholder={t('fields.companyPlaceholder')}
            className={controlClass(Boolean(errors.company))}
            aria-invalid={errors.company ? true : undefined}
            aria-describedby={errors.company ? `${uid}-company-error` : undefined}
            {...register('company')}
          />
        </FieldShell>

        <FieldShell
          id={`${uid}-email`}
          label={t('fields.email')}
          required
          requiredLabel={tA11y('required')}
          error={errors.email?.message}
        >
          <input
            id={`${uid}-email`}
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder={t('fields.emailPlaceholder')}
            className={controlClass(Boolean(errors.email))}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? `${uid}-email-error` : undefined}
            {...register('email')}
          />
        </FieldShell>

        <FieldShell
          id={`${uid}-phone`}
          label={t('fields.phone')}
          requiredLabel={tA11y('required')}
          error={errors.phone?.message}
        >
          <input
            id={`${uid}-phone`}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder={t('fields.phonePlaceholder')}
            className={controlClass(Boolean(errors.phone))}
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={errors.phone ? `${uid}-phone-error` : undefined}
            {...register('phone')}
          />
        </FieldShell>

        <FieldShell
          id={`${uid}-sector`}
          label={t('fields.sector')}
          requiredLabel={tA11y('required')}
          error={errors.sector?.message}
        >
          <div className="relative">
            <select
              id={`${uid}-sector`}
              className={cn(controlClass(Boolean(errors.sector)), 'appearance-none pr-10')}
              aria-invalid={errors.sector ? true : undefined}
              aria-describedby={errors.sector ? `${uid}-sector-error` : undefined}
              {...register('sector')}
            >
              <option value="">{t('fields.sectorPlaceholder')}</option>
              {sectorOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-2"
              aria-hidden="true"
            />
          </div>
        </FieldShell>

        <FieldShell
          id={`${uid}-service`}
          label={t('fields.service')}
          required
          requiredLabel={tA11y('required')}
          error={errors.service?.message}
        >
          <div className="relative">
            <select
              id={`${uid}-service`}
              className={cn(controlClass(Boolean(errors.service)), 'appearance-none pr-10')}
              aria-invalid={errors.service ? true : undefined}
              aria-describedby={errors.service ? `${uid}-service-error` : undefined}
              {...register('service')}
            >
              <option value="">{t('fields.servicePlaceholder')}</option>
              {serviceOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-2"
              aria-hidden="true"
            />
          </div>
        </FieldShell>

        <FieldShell
          id={`${uid}-budget`}
          label={t('fields.budget')}
          requiredLabel={tA11y('required')}
          error={errors.budget?.message}
        >
          <div className="relative">
            <select
              id={`${uid}-budget`}
              className={cn(controlClass(Boolean(errors.budget)), 'appearance-none pr-10')}
              aria-invalid={errors.budget ? true : undefined}
              aria-describedby={errors.budget ? `${uid}-budget-error` : undefined}
              {...register('budget')}
            >
              <option value="">{t('fields.budgetPlaceholder')}</option>
              {budgetOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-2"
              aria-hidden="true"
            />
          </div>
        </FieldShell>

        <FieldShell
          id={`${uid}-timeline`}
          label={t('fields.timeline')}
          requiredLabel={tA11y('required')}
          error={errors.timeline?.message}
        >
          <div className="relative">
            <select
              id={`${uid}-timeline`}
              className={cn(controlClass(Boolean(errors.timeline)), 'appearance-none pr-10')}
              aria-invalid={errors.timeline ? true : undefined}
              aria-describedby={errors.timeline ? `${uid}-timeline-error` : undefined}
              {...register('timeline')}
            >
              <option value="">{t('fields.timelinePlaceholder')}</option>
              {timelineOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-2"
              aria-hidden="true"
            />
          </div>
        </FieldShell>

        <div className="sm:col-span-2">
          <FieldShell
            id={`${uid}-message`}
            label={t('fields.message')}
            required
            requiredLabel={tA11y('required')}
            error={errors.message?.message}
          >
            <textarea
              id={`${uid}-message`}
              rows={6}
              placeholder={t('fields.messagePlaceholder')}
              className={cn(controlClass(Boolean(errors.message)), 'min-h-32 resize-y py-3')}
              aria-invalid={errors.message ? true : undefined}
              aria-describedby={
                [
                  errors.message ? `${uid}-message-error` : undefined,
                  `${uid}-message-counter`,
                ]
                  .filter(Boolean)
                  .join(' ') || undefined
              }
              {...register('message')}
            />
          </FieldShell>
          <p
            id={`${uid}-message-counter`}
            className="mt-1 text-right text-xs tabular-nums text-muted"
          >
            {messageLength} / 3000
          </p>
        </div>

        {/* Honeypot : invisible pour les humains, rempli par les robots. */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor={`${uid}-website`}>Website</label>
          <input
            id={`${uid}-website`}
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register('website')}
          />
        </div>

        <div className="sm:col-span-2">
          <div className="flex items-start gap-3">
            <input
              id={`${uid}-privacy`}
              type="checkbox"
              className="mt-1 size-5 shrink-0 rounded border-line-strong accent-brand"
              aria-invalid={errors.privacyAcknowledged ? true : undefined}
              aria-describedby={
                errors.privacyAcknowledged ? `${uid}-privacy-error` : undefined
              }
              {...register('privacyAcknowledged')}
            />
            <div>
              <label htmlFor={`${uid}-privacy`} className="text-sm leading-relaxed text-ink-soft">
                {t('fields.privacy')}
              </label>
              <p className="mt-1">
                <Link
                  href={privacyHref}
                  className="text-sm font-medium text-brand underline underline-offset-2 hover:text-brand-strong"
                >
                  {t('fields.privacyLink')}
                </Link>
              </p>
              {errors.privacyAcknowledged ? (
                <p
                  id={`${uid}-privacy-error`}
                  className="mt-1.5 flex items-start gap-1.5 text-sm text-danger"
                >
                  <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  <span>{errors.privacyAcknowledged.message}</span>
                </p>
              ) : null}
            </div>
          </div>
        </div>

        <div className="sm:col-span-2">
          <div className="flex items-start gap-3">
            <input
              id={`${uid}-marketing`}
              type="checkbox"
              className="mt-1 size-5 shrink-0 rounded border-line-strong accent-brand"
              {...register('marketingOptIn')}
            />
            <label htmlFor={`${uid}-marketing`} className="text-sm leading-relaxed text-ink-soft">
              {t('fields.marketing')}
            </label>
          </div>
        </div>

        <div className="sm:col-span-2">
          <Button
            type="submit"
            size="lg"
            loading={status === 'submitting'}
            disabled={status === 'submitting'}
            className="w-full sm:w-auto"
          >
            {status === 'submitting' ? (
              <>
                <Loader2 className="size-4 animate-spin motion-reduce:animate-none" aria-hidden="true" />
                {t('submitting')}
              </>
            ) : (
              <>
                <Send className="size-4" aria-hidden="true" />
                {t('submit')}
              </>
            )}
          </Button>
        </div>
      </div>
    </form>
  );
}
