import { z } from 'zod';

/**
 * Contrat de données du formulaire de contact — partagé entre le client
 * (React Hook Form) et le serveur (Route Handler `POST /api/contact`).
 *
 * CDC §06 et §13 :
 * - nom, entreprise, e-mail, type de besoin et description obligatoires ;
 * - téléphone, secteur, budget et échéance facultatifs ;
 * - téléphone au format international, normalisé en E.164 avant envoi ;
 * - description de 20 à 3 000 caractères ;
 * - acknowledgement de la politique de confidentialité obligatoire, marketing
 *   séparé et facultatif ;
 * - jamais de données médicales, de mot de passe ni de secret.
 *
 * Les messages d'erreur ne sont pas codés en dur : le schéma reçoit un
 * résolveur qui lit le namespace i18n `formErrors` (client et serveur), ce qui
 * garantit une validation et des messages identiques des deux côtés.
 *
 * Ce module est volontairement sans dépendance à Next.js, à next-intl ou au
 * système de fichiers : il est compilé tel quel par `tsconfig.tools.json` et
 * testé par `scripts/test-contact.ts` avec `node:test`.
 */

/** Choix du type de projet (CDC §06, ordre des options de la maquette). */
export const CONTACT_SERVICES = [
  'conseil',
  'developpement',
  'integration',
  'automatisation',
  'renfort',
  'autre',
] as const;
export type ContactService = (typeof CONTACT_SERVICES)[number];

/** Fourchettes de budget (facultatives, option « à définir » incluse). */
export const CONTACT_BUDGETS = [
  'moins-50k',
  '50k-150k',
  '150k-400k',
  'plus-400k',
  'a-definir',
] as const;
export type ContactBudget = (typeof CONTACT_BUDGETS)[number];

/** Échéances (facultatives, option « à définir » incluse). */
export const CONTACT_TIMELINES = ['immediat', '1-3-mois', '3-6-mois', 'plus-6-mois', 'a-definir'] as const;
export type ContactTimeline = (typeof CONTACT_TIMELINES)[number];

export const CONTACT_LOCALES = ['fr', 'en'] as const;
export type ContactLocale = (typeof CONTACT_LOCALES)[number];

/** Clés du namespace i18n `formErrors` utilisées par le formulaire. */
export type ContactErrorMessageKey =
  | 'nameRequired'
  | 'emailRequired'
  | 'emailInvalid'
  | 'companyRequired'
  | 'serviceRequired'
  | 'messageRequired'
  | 'messageTooShort'
  | 'messageTooLong'
  | 'phoneInvalid'
  | 'privacyRequired';

export type ContactMessageResolver = (key: ContactErrorMessageKey) => string;

export function isContactService(value: unknown): value is ContactService {
  return typeof value === 'string' && (CONTACT_SERVICES as readonly string[]).includes(value);
}

export function isContactLocale(value: unknown): value is ContactLocale {
  return typeof value === 'string' && (CONTACT_LOCALES as readonly string[]).includes(value);
}

/**
 * Normalise un numéro saisi vers un format international compact :
 * suppression des espaces, points, tirets et parenthèses, conversion du
 * préfixe `00` en `+`. Le résultat est ensuite validé en E.164 souple.
 */
export function normalizePhone(input: string): string {
  const compact = input.trim().replace(/[\s().\-/]/g, '');
  if (compact.startsWith('00')) return `+${compact.slice(2)}`;
  return compact;
}

/** Format international : `+`, indicatif non nul, 8 à 15 chiffres au total. */
export function isInternationalPhone(input: string): boolean {
  if (input.trim() === '') return false;
  return /^\+[1-9]\d{7,14}$/.test(normalizePhone(input));
}

/**
 * Détection du honeypot. Le champ est invisible pour un humain ; un robot qui
 * le remplit reçoit une réponse 200 factice (le serveur n'envoie rien).
 */
export function isHoneypotTriggered(input: unknown): boolean {
  if (input === null || typeof input !== 'object') return false;
  const value = (input as { website?: unknown }).website;
  return typeof value === 'string' && value.trim().length > 0;
}

/**
 * Construit le schéma Zod avec les messages localisés.
 * Le même schéma est utilisé par le formulaire (messages client) et par le
 * Route Handler (messages de la langue de la demande).
 */
export function createContactSchema(getMessage: ContactMessageResolver) {
  return z.object({
    name: z
      .string({ error: getMessage('nameRequired') })
      .trim()
      .min(2, getMessage('nameRequired')),
    company: z
      .string({ error: getMessage('companyRequired') })
      .trim()
      .min(2, getMessage('companyRequired')),
    email: z
      .string({ error: getMessage('emailRequired') })
      .trim()
      .min(1, getMessage('emailRequired'))
      .pipe(z.email(getMessage('emailInvalid'))),
    phone: z
      .string({ error: getMessage('phoneInvalid') })
      .trim()
      .max(40, getMessage('phoneInvalid'))
      .optional()
      .refine(
        (value) => value === undefined || value === '' || isInternationalPhone(value),
        getMessage('phoneInvalid'),
      ),
    sector: z.string().trim().max(120).optional(),
    service: z
      .string({ error: getMessage('serviceRequired') })
      .refine(isContactService, getMessage('serviceRequired')),
    budget: z.string().trim().max(60).optional(),
    timeline: z.string().trim().max(60).optional(),
    message: z
      .string({ error: getMessage('messageRequired') })
      .trim()
      .min(1, getMessage('messageRequired'))
      .min(20, getMessage('messageTooShort'))
      .max(3000, getMessage('messageTooLong')),
    privacyAcknowledged: z
      .boolean({ error: getMessage('privacyRequired') })
      .refine((value) => value === true, getMessage('privacyRequired')),
    marketingOptIn: z.boolean().optional(),
    /** Honeypot : jamais requis, jamais affiché, contrôlé avant validation. */
    website: z.string().trim().max(500).optional(),
  });
}

export type ContactSchema = ReturnType<typeof createContactSchema>;
/** Valeurs manipulées par le formulaire (entrée du schéma). */
export type ContactFormValues = z.input<ContactSchema>;

/** Demande normalisée prête pour l'envoi d'e-mail / la journalisation. */
export type ContactPayload = {
  name: string;
  company: string;
  email: string;
  phone?: string;
  sector?: string;
  service: ContactService;
  budget?: string;
  timeline?: string;
  message: string;
  privacyAcknowledged: boolean;
  marketingOptIn: boolean;
  locale: ContactLocale;
};

function optionalTrimmed(value: string | undefined, max = 120): string | undefined {
  const trimmed = (value ?? '').trim().slice(0, max);
  return trimmed === '' ? undefined : trimmed;
}

/**
 * Normalise les valeurs validées : champs facultatifs vides supprimés,
 * téléphone compacté, locales bornées. Aucune donnée n'est ajoutée.
 */
export function toContactPayload(
  values: ContactFormValues,
  locale: ContactLocale = 'fr',
): ContactPayload {
  if (!isContactService(values.service)) {
    throw new Error('Type de besoin invalide : payload refusé.');
  }

  const phone = normalizePhone(values.phone ?? '');
  const sector = optionalTrimmed(values.sector);
  const budget = optionalTrimmed(values.budget, 60);
  const timeline = optionalTrimmed(values.timeline, 60);

  return {
    name: values.name.trim(),
    company: values.company.trim(),
    email: values.email.trim(),
    ...(phone !== '' ? { phone } : {}),
    ...(sector ? { sector } : {}),
    service: values.service,
    ...(budget ? { budget } : {}),
    ...(timeline ? { timeline } : {}),
    message: values.message.trim(),
    privacyAcknowledged: values.privacyAcknowledged === true,
    marketingOptIn: values.marketingOptIn === true,
    locale: isContactLocale(locale) ? locale : 'fr',
  };
}

/** Statuts HTTP du contrat API (CDC §13) et leurs libellés internes. */
export const CONTACT_OUTCOME_STATUS = {
  success: 200,
  invalidRequest: 400,
  validation: 422,
  rateLimited: 429,
  emailUnavailable: 503,
  internal: 500,
} as const;

export type ContactOutcome = keyof typeof CONTACT_OUTCOME_STATUS;

export function httpStatusForContactOutcome(outcome: ContactOutcome): number {
  return CONTACT_OUTCOME_STATUS[outcome];
}

/** Détail `champ → message` renvoyé en 422 (messages déjà localisés). */
export type ContactFieldErrorMap = Partial<Record<keyof ContactFormValues, string>>;

export type ContactApiSuccess = {
  ok: true;
  /** `false` lorsque l'envoi e-mail est désactivé (démonstration sans clé). */
  delivered: boolean;
};

export type ContactApiFailure = {
  ok: false;
  error: 'invalid_request' | 'validation' | 'rate_limited' | 'email_unavailable' | 'internal';
  fieldErrors?: ContactFieldErrorMap;
  retryAfterSeconds?: number;
};

export type ContactApiResponse = ContactApiSuccess | ContactApiFailure;
