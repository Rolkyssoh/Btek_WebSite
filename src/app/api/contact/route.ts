import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import frMessages from '@/i18n/messages/fr.json';
import enMessages from '@/i18n/messages/en.json';
import {
  createContactSchema,
  httpStatusForContactOutcome,
  isContactLocale,
  isHoneypotTriggered,
  toContactPayload,
  type ContactApiFailure,
  type ContactApiResponse,
  type ContactFieldErrorMap,
  type ContactLocale,
  type ContactPayload,
} from '@/lib/contact-schema';
import { getClientIp, getContactRateLimiter } from '@/lib/rate-limit';

/**
 * `POST /api/contact` — CDC §12 / §13.
 *
 * Flux : requête JSON → contrôle taille/type → limitation de débit par IP →
 * honeypot → validation Zod serveur → envoi e-mail (Resend) ou journalisation
 * structurée → réponse JSON.
 *
 * Réponses : 200 succès (ou succès factice si honeypot), 400 requête invalide,
 * 422 validation avec détail `champ → message`, 429 limitation de débit,
 * 503 fournisseur e-mail indisponible, 500 erreur interne. Aucun détail interne
 * ni secret n'est exposé. `cache-control: no-store` sur toutes les réponses.
 */
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX_BODY_BYTES = 24_000;

const ERROR_MESSAGES: Record<ContactLocale, typeof frMessages.formErrors> = {
  fr: frMessages.formErrors,
  en: enMessages.formErrors,
};

const EMAIL_LABELS: Record<
  ContactLocale,
  Record<
    'name' | 'company' | 'email' | 'phone' | 'sector' | 'service' | 'budget' | 'timeline' | 'message' | 'marketing' | 'locale' | 'subject',
    string
  >
> = {
  fr: {
    name: 'Nom',
    company: 'Entreprise',
    email: 'E-mail',
    phone: 'Téléphone',
    sector: 'Secteur',
    service: 'Type de projet',
    budget: 'Budget',
    timeline: 'Échéance',
    message: 'Message',
    marketing: 'Marketing',
    locale: 'Langue',
    subject: 'Nouvelle demande de contact',
  },
  en: {
    name: 'Name',
    company: 'Company',
    email: 'Email',
    phone: 'Phone',
    sector: 'Industry',
    service: 'Project type',
    budget: 'Budget',
    timeline: 'Timeline',
    message: 'Message',
    marketing: 'Marketing',
    locale: 'Locale',
    subject: 'New contact request',
  },
};

const NO_STORE = { 'Cache-Control': 'no-store' } as const;

function jsonResponse(
  body: ContactApiResponse,
  status: number,
  extraHeaders?: Record<string, string>,
): NextResponse<ContactApiResponse> {
  return NextResponse.json(body, {
    status,
    headers: { ...NO_STORE, ...extraHeaders },
  });
}

function failure(
  error: ContactApiFailure['error'],
  outcome: Parameters<typeof httpStatusForContactOutcome>[0],
  extra?: Pick<ContactApiFailure, 'fieldErrors' | 'retryAfterSeconds'>,
  extraHeaders?: Record<string, string>,
): NextResponse<ContactApiResponse> {
  return jsonResponse(
    { ok: false, error, ...extra },
    httpStatusForContactOutcome(outcome),
    extraHeaders,
  );
}

/**
 * Journalisation minimale (CDC §13) : aucun nom, e-mail, téléphone ni contenu
 * de message. Les champs booléens suffisent au diagnostic.
 */
function logContactEvent(event: string, fields: Record<string, string | number | boolean>): void {
  console.info(JSON.stringify({ event, ...fields, at: new Date().toISOString() }));
}

function escapeHtml(value: string): string {
  const replacements: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  };
  return value.replace(/[&<>"']/g, (character) => replacements[character] ?? character);
}

function buildEmail(payload: ContactPayload): { subject: string; html: string; text: string } {
  const labels = EMAIL_LABELS[payload.locale];
  const rows: { label: string; value: string }[] = [
    { label: labels.name, value: payload.name },
    { label: labels.company, value: payload.company },
    { label: labels.email, value: payload.email },
    ...(payload.phone ? [{ label: labels.phone, value: payload.phone }] : []),
    ...(payload.sector ? [{ label: labels.sector, value: payload.sector }] : []),
    { label: labels.service, value: payload.service },
    ...(payload.budget ? [{ label: labels.budget, value: payload.budget }] : []),
    ...(payload.timeline ? [{ label: labels.timeline, value: payload.timeline }] : []),
    { label: labels.marketing, value: payload.marketingOptIn ? 'oui / yes' : 'non / no' },
    { label: labels.locale, value: payload.locale },
  ];

  const html = [
    '<div style="font-family:Arial,Helvetica,sans-serif;color:#17153f;line-height:1.6">',
    `<h1 style="font-size:20px;margin:0 0 16px">${escapeHtml(labels.subject)}</h1>`,
    '<table cellpadding="6" cellspacing="0" style="border-collapse:collapse;font-size:14px">',
    ...rows.map(
      (row) =>
        `<tr><th align="left" style="vertical-align:top;color:#5d5a7d">${escapeHtml(row.label)}</th><td>${escapeHtml(row.value)}</td></tr>`,
    ),
    '</table>',
    `<h2 style="font-size:16px;margin:24px 0 8px">${escapeHtml(labels.message)}</h2>`,
    `<p style="white-space:pre-wrap;font-size:14px">${escapeHtml(payload.message)}</p>`,
    '</div>',
  ].join('');

  const text = [
    labels.subject,
    '',
    ...rows.map((row) => `${row.label}: ${row.value}`),
    '',
    `${labels.message}:`,
    payload.message,
  ].join('\n');

  return {
    subject: `${labels.subject} — ${payload.company}`,
    html,
    text,
  };
}

export async function POST(request: Request): Promise<NextResponse<ContactApiResponse>> {
  try {
    const contentType = request.headers.get('content-type');
    if (contentType && !contentType.toLowerCase().includes('application/json')) {
      return failure('invalid_request', 'invalidRequest');
    }

    const contentLength = Number(request.headers.get('content-length') ?? '');
    if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
      return failure('invalid_request', 'invalidRequest');
    }

    let raw: unknown;
    try {
      raw = await request.json();
    } catch {
      return failure('invalid_request', 'invalidRequest');
    }

    if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) {
      return failure('invalid_request', 'invalidRequest');
    }

    // 1. Limitation de débit par IP (fenêtre glissante, mémoire de l'instance).
    const decision = getContactRateLimiter().check(getClientIp(request));
    if (!decision.allowed) {
      const retryAfterSeconds = Math.max(1, Math.ceil(decision.retryAfterMs / 1000));
      logContactEvent('contact.request.rate_limited', { retryAfterSeconds });
      return failure('rate_limited', 'rateLimited', { retryAfterSeconds }, {
        'Retry-After': String(retryAfterSeconds),
      });
    }

    // 2. Honeypot : un robot reçoit un succès factice, rien n'est envoyé.
    if (isHoneypotTriggered(raw)) {
      logContactEvent('contact.request.honeypot', { outcome: 'ignored' });
      return jsonResponse({ ok: true, delivered: false }, httpStatusForContactOutcome('success'));
    }

    // 3. Validation serveur obligatoire, avec les messages de la langue reçue.
    const locale: ContactLocale = isContactLocale((raw as { locale?: unknown }).locale)
      ? ((raw as { locale: ContactLocale }).locale)
      : 'fr';
    const schema = createContactSchema((key) => ERROR_MESSAGES[locale][key]);
    const parsed = schema.safeParse(raw);

    if (!parsed.success) {
      const fieldErrors: ContactFieldErrorMap = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if (typeof field !== 'string') continue;
        if (fieldErrors[field as keyof ContactFieldErrorMap] === undefined) {
          fieldErrors[field as keyof ContactFieldErrorMap] = issue.message;
        }
      }
      logContactEvent('contact.request.invalid', {
        issues: parsed.error.issues.length,
        locale,
      });
      return failure('validation', 'validation', { fieldErrors });
    }

    const payload = toContactPayload(parsed.data, locale);

    // 4. Envoi e-mail si le fournisseur est configuré, sinon journalisation.
    const apiKey = process.env.RESEND_API_KEY?.trim();
    if (!apiKey) {
      logContactEvent('contact.request.received', {
        delivered: false,
        locale,
        service: payload.service,
        hasPhone: payload.phone !== undefined,
        hasBudget: payload.budget !== undefined,
        hasTimeline: payload.timeline !== undefined,
        marketingOptIn: payload.marketingOptIn,
      });
      return jsonResponse({ ok: true, delivered: false }, httpStatusForContactOutcome('success'));
    }

    const to = process.env.CONTACT_TO_EMAIL?.trim() || 'contact@af-consulting.com';
    const from = process.env.CONTACT_FROM_EMAIL?.trim() || 'site@af-consulting.com';

    try {
      const resend = new Resend(apiKey);
      const email = buildEmail(payload);
      const result = await resend.emails.send({
        from,
        to,
        replyTo: payload.email,
        subject: email.subject,
        html: email.html,
        text: email.text,
      });

      if (result.error) {
        // Aucun détail fournisseur renvoyé au client (CDC §13).
        logContactEvent('contact.email.failed', {
          provider: 'resend',
          code: result.error.name,
          statusCode: result.error.statusCode ?? 0,
        });
        return failure('email_unavailable', 'emailUnavailable');
      }
    } catch {
      logContactEvent('contact.email.failed', { provider: 'resend', code: 'exception' });
      return failure('email_unavailable', 'emailUnavailable');
    }

    logContactEvent('contact.request.received', {
      delivered: true,
      locale,
      service: payload.service,
      hasPhone: payload.phone !== undefined,
      hasBudget: payload.budget !== undefined,
      hasTimeline: payload.timeline !== undefined,
      marketingOptIn: payload.marketingOptIn,
    });
    return jsonResponse({ ok: true, delivered: true }, httpStatusForContactOutcome('success'));
  } catch {
    // Erreur inattendue : aucun détail interne dans la réponse.
    logContactEvent('contact.request.internal_error', {});
    return failure('internal', 'internal');
  }
}
