import assert from 'node:assert/strict';
import test from 'node:test';
import {
  CONTACT_OUTCOME_STATUS,
  CONTACT_SERVICES,
  createContactSchema,
  httpStatusForContactOutcome,
  isContactLocale,
  isContactService,
  isHoneypotTriggered,
  isInternationalPhone,
  normalizePhone,
  toContactPayload,
  type ContactFormValues,
} from '../src/lib/contact-schema';
import {
  SlidingWindowRateLimiter,
  getClientIp,
  rateLimitOptionsFromEnv,
} from '../src/lib/rate-limit';

/**
 * Tests unitaires du parcours contact (CDC §13 / §15 : « tests unitaires de
 * validation »). Exécution après compilation :
 *
 *   tsc -p tsconfig.tools.json
 *   node .tools/scripts/test-contact.js
 *
 * `tsconfig.tools.json` doit inclure ce fichier ainsi que `src/lib/*` pour que
 * les modules soient émis dans `.tools/` (le Lead gère l'include du projet).
 */

// Les messages sont résolus vers leur clé : les assertions restent stables
// quelle que soit la langue et la copie exacte des traductions.
const schema = createContactSchema((key) => key);

function validForm(overrides: Partial<ContactFormValues> = {}): ContactFormValues {
  return {
    name: 'Amadou Diallo',
    company: 'Société ABC',
    email: 'amadou.diallo@example.com',
    phone: '+212 6 12 34 56 78',
    sector: 'sante',
    service: 'conseil',
    budget: '50k-150k',
    timeline: '1-3-mois',
    message: 'Nous souhaitons cadrer la transformation digitale de nos processus internes.',
    privacyAcknowledged: true,
    marketingOptIn: false,
    website: '',
    ...overrides,
  };
}

/** Message d'erreur associé à un champ, ou `undefined` si le champ est valide. */
function errorFor(data: unknown, field: string): string | undefined {
  const result = schema.safeParse(data);
  if (result.success) return undefined;
  return result.error.issues.find((issue) => issue.path[0] === field)?.message;
}

test('validation : une demande complète et conforme passe', () => {
  const result = schema.safeParse(validForm());
  assert.equal(result.success, true, 'la demande valide doit être acceptée');
});

test('validation : les champs facultatifs peuvent être vides', () => {
  const result = schema.safeParse(
    validForm({ phone: '', sector: '', budget: '', timeline: '', marketingOptIn: undefined }),
  );
  assert.equal(result.success, true, 'téléphone, secteur, budget et échéance sont facultatifs');
});

test('validation : nom, entreprise, e-mail et type de besoin obligatoires', () => {
  assert.equal(errorFor(validForm({ name: '' }), 'name'), 'nameRequired');
  assert.equal(errorFor(validForm({ company: '   ' }), 'company'), 'companyRequired');
  assert.equal(errorFor(validForm({ email: '' }), 'email'), 'emailRequired');
  assert.equal(errorFor(validForm({ service: '' }), 'service'), 'serviceRequired');
  assert.equal(errorFor(validForm({ service: 'inconnu' }), 'service'), 'serviceRequired');
});

test('validation : e-mail au bon format', () => {
  assert.equal(errorFor(validForm({ email: 'pas-un-email' }), 'email'), 'emailInvalid');
  assert.equal(errorFor(validForm({ email: 'a@b' }), 'email'), 'emailInvalid');
  assert.equal(errorFor(validForm({ email: 'contact@entreprise.ma' }), 'email'), undefined);
});

test('validation : téléphone facultatif mais au format international', () => {
  assert.equal(errorFor(validForm({ phone: '0612345678' }), 'phone'), 'phoneInvalid');
  assert.equal(errorFor(validForm({ phone: '+212' }), 'phone'), 'phoneInvalid');
  assert.equal(errorFor(validForm({ phone: '+212 6 12 34 56 78' }), 'phone'), undefined);
  assert.equal(
    errorFor(validForm({ phone: '00212 6 12 34 56 78' }), 'phone'),
    undefined,
    'le préfixe 00 doit être accepté puis normalisé',
  );
});

test('validation : message entre 20 et 3000 caractères', () => {
  assert.equal(errorFor(validForm({ message: '   ' }), 'message'), 'messageRequired');
  assert.equal(errorFor(validForm({ message: 'Trop court' }), 'message'), 'messageTooShort');
  assert.equal(
    errorFor(validForm({ message: 'x'.repeat(3001) }), 'message'),
    'messageTooLong',
  );
  assert.equal(
    errorFor(validForm({ message: 'x'.repeat(20) }), 'message'),
    undefined,
  );
  assert.equal(
    errorFor(validForm({ message: 'x'.repeat(3000) }), 'message'),
    undefined,
  );
});

test('validation : acknowledgement de confidentialité obligatoire', () => {
  assert.equal(
    errorFor(validForm({ privacyAcknowledged: false }), 'privacyAcknowledged'),
    'privacyRequired',
  );
  assert.equal(
    errorFor({ ...validForm(), privacyAcknowledged: undefined }, 'privacyAcknowledged'),
    'privacyRequired',
  );
  assert.equal(errorFor(validForm({ privacyAcknowledged: true }), 'privacyAcknowledged'), undefined);
});

test('honeypot : détection des champs remplis', () => {
  assert.equal(isHoneypotTriggered({ website: 'https://spam.example' }), true);
  assert.equal(isHoneypotTriggered({ website: '   ' }), false);
  assert.equal(isHoneypotTriggered({ website: '' }), false);
  assert.equal(isHoneypotTriggered({}), false);
  assert.equal(isHoneypotTriggered(null), false);
  assert.equal(isHoneypotTriggered({ website: 42 }), false);
});

test('téléphone : normalisation internationale', () => {
  assert.equal(normalizePhone('+212 6 12 34 56 78'), '+212612345678');
  assert.equal(normalizePhone('00212 (6) 12-34-56-78'), '+212612345678');
  assert.equal(normalizePhone(' +33 6 12 34 56 78 '), '+33612345678');
  assert.equal(normalizePhone('+212612345678'), '+212612345678');

  assert.equal(isInternationalPhone('+212 6 12 34 56 78'), true);
  assert.equal(isInternationalPhone('+212612345678'), true);
  assert.equal(isInternationalPhone('0612345678'), false);
  assert.equal(isInternationalPhone('+212'), false);
  assert.equal(isInternationalPhone(''), false);
});

test('payload : champs vides supprimés, téléphone normalisé, aucune donnée ajoutée', () => {
  const result = schema.safeParse(validForm());
  assert.equal(result.success, true);
  if (!result.success) return;

  const payload = toContactPayload(result.data, 'fr');
  assert.equal(payload.phone, '+212612345678');
  assert.equal(payload.name, 'Amadou Diallo');
  assert.equal(payload.locale, 'fr');
  assert.equal(payload.marketingOptIn, false);
  assert.equal('website' in payload, false, 'le honeypot ne doit jamais être transmis');
  assert.equal('role' in payload, false, 'aucune donnée non collectée ne doit être ajoutée');

  const empty = toContactPayload(
    validForm({ phone: '', sector: ' ', budget: '', timeline: '' }),
    'en',
  );
  assert.equal(empty.phone, undefined);
  assert.equal(empty.sector, undefined);
  assert.equal(empty.budget, undefined);
  assert.equal(empty.timeline, undefined);
  assert.equal(empty.locale, 'en');
});

test('payload : le marketing est indépendant et facultatif', () => {
  const withoutMarketing = toContactPayload(validForm({ marketingOptIn: undefined }));
  assert.equal(withoutMarketing.marketingOptIn, false);

  const withMarketing = toContactPayload(validForm({ marketingOptIn: true }));
  assert.equal(withMarketing.marketingOptIn, true);
  assert.equal(withMarketing.privacyAcknowledged, true);
});

test('garde-fous de types : service et locale', () => {
  for (const service of CONTACT_SERVICES) {
    assert.equal(isContactService(service), true);
  }
  assert.equal(isContactService('autre-chose'), false);
  assert.equal(isContactLocale('fr'), true);
  assert.equal(isContactLocale('en'), true);
  assert.equal(isContactLocale('es'), false);
});

test('limiteur de débit : fenêtre glissante par IP', () => {
  let now = 1_000;
  const limiter = new SlidingWindowRateLimiter({
    max: 2,
    windowMs: 1_000,
    now: () => now,
  });

  const first = limiter.check('203.0.113.7');
  assert.equal(first.allowed, true);
  assert.equal(first.remaining, 1);

  const second = limiter.check('203.0.113.7');
  assert.equal(second.allowed, true);
  assert.equal(second.remaining, 0);

  const third = limiter.check('203.0.113.7');
  assert.equal(third.allowed, false);
  assert.equal(third.remaining, 0);
  assert.equal(third.retryAfterMs, 1_000);

  // Une autre IP n'est pas affectée par la limite.
  assert.equal(limiter.check('198.51.100.9').allowed, true);

  // La fenêtre glisse : la première demande sort après 1 000 ms.
  now += 500;
  const stillLimited = limiter.check('203.0.113.7');
  assert.equal(stillLimited.allowed, false);
  assert.equal(stillLimited.retryAfterMs, 500);

  now += 501;
  const afterWindow = limiter.check('203.0.113.7');
  assert.equal(afterWindow.allowed, true);
});

test('limiteur de débit : borne mémoire via le balayage', () => {
  let now = 0;
  const limiter = new SlidingWindowRateLimiter({
    max: 1,
    windowMs: 100,
    now: () => now,
  });

  limiter.check('a');
  limiter.check('b');
  limiter.check('c');
  assert.equal(limiter.size, 3);

  now = 200;
  limiter.sweep();
  assert.equal(limiter.size, 0, 'les clés expirées doivent être supprimées');

  limiter.reset();
  assert.equal(limiter.size, 0);
});

test('limiteur de débit : configuration par variables d’environnement', () => {
  const defaults = rateLimitOptionsFromEnv({});
  assert.equal(defaults.max, 5);
  assert.equal(defaults.windowMs, 600_000);

  const configured = rateLimitOptionsFromEnv({
    CONTACT_RATE_LIMIT_MAX: '9',
    CONTACT_RATE_LIMIT_WINDOW_MS: '30000',
  });
  assert.equal(configured.max, 9);
  assert.equal(configured.windowMs, 30_000);

  const invalid = rateLimitOptionsFromEnv({ CONTACT_RATE_LIMIT_MAX: 'abc' });
  assert.equal(invalid.max, 5, 'une valeur invalide retombe sur le défaut');
});

test('IP cliente : extraction depuis les en-têtes de proxy', () => {
  const request = new Request('https://example.com/api/contact', {
    headers: { 'x-forwarded-for': '203.0.113.7, 10.0.0.1' },
  });
  assert.equal(getClientIp(request), '203.0.113.7');

  const realIpRequest = new Request('https://example.com/api/contact', {
    headers: { 'x-real-ip': '198.51.100.9' },
  });
  assert.equal(getClientIp(realIpRequest), '198.51.100.9');

  const anonymous = new Request('https://example.com/api/contact');
  assert.equal(getClientIp(anonymous), 'unknown');
});

test('contrat API : mapping des statuts HTTP', () => {
  assert.equal(httpStatusForContactOutcome('success'), 200);
  assert.equal(httpStatusForContactOutcome('invalidRequest'), 400);
  assert.equal(httpStatusForContactOutcome('validation'), 422);
  assert.equal(httpStatusForContactOutcome('rateLimited'), 429);
  assert.equal(httpStatusForContactOutcome('emailUnavailable'), 503);
  assert.equal(httpStatusForContactOutcome('internal'), 500);

  assert.deepEqual(
    { ...CONTACT_OUTCOME_STATUS },
    {
      success: 200,
      invalidRequest: 400,
      validation: 422,
      rateLimited: 429,
      emailUnavailable: 503,
      internal: 500,
    },
  );
});
