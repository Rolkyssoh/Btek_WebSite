/**
 * Limitation de débit du formulaire de contact.
 *
 * Implémentation **en mémoire, par instance de serveur** : suffisante pour un
 * site vitrine mono-instance (V1). En cas de déploiement multi-instances ou
 * serverless à plusieurs régions, le compteur doit être déplacé vers un store
 * partagé (Redis, Upstash, etc.) : la limite est alors appliquée par instance.
 *
 * Algorithme : fenêtre glissante exacte par clé (adresse IP), avec purge des
 * horodatages sortis de la fenêtre et balayage périodique des clés inactives
 * pour borner la mémoire. Configuration :
 * - `CONTACT_RATE_LIMIT_MAX` (défaut 5) : nombre de demandes par fenêtre ;
 * - `CONTACT_RATE_LIMIT_WINDOW_MS` (défaut 600 000 = 10 min).
 */

const DEFAULT_MAX = 5;
const DEFAULT_WINDOW_MS = 10 * 60 * 1000;
const DEFAULT_SWEEP_INTERVAL = 64;
const DEFAULT_MAX_KEYS = 5_000;

export type RateLimitOptions = {
  max?: number;
  windowMs?: number;
  /** Horloge injectable, utile pour les tests (défaut : `Date.now`). */
  now?: () => number;
  /** Nombre de vérifications entre deux balayages des clés inactives. */
  sweepInterval?: number;
  /** Nombre maximal de clés suivies simultanément. */
  maxKeys?: number;
};

export type RateLimitDecision = {
  allowed: boolean;
  limit: number;
  remaining: number;
  /** Délai avant qu'une nouvelle demande soit acceptée (0 si autorisée). */
  retryAfterMs: number;
};

function positiveInt(value: number | undefined, fallback: number): number {
  if (value === undefined) return fallback;
  if (!Number.isFinite(value)) return fallback;
  const rounded = Math.floor(value);
  return rounded > 0 ? rounded : fallback;
}

function envInt(value: string | undefined, fallback: number): number {
  if (value === undefined || value.trim() === '') return fallback;
  const parsed = Number(value);
  return positiveInt(parsed, fallback);
}

export class SlidingWindowRateLimiter {
  private readonly max: number;
  private readonly windowMs: number;
  private readonly sweepInterval: number;
  private readonly maxKeys: number;
  private readonly readNow: () => number;
  private readonly hits = new Map<string, number[]>();
  private checks = 0;

  constructor(options: RateLimitOptions = {}) {
    this.max = positiveInt(options.max, DEFAULT_MAX);
    this.windowMs = positiveInt(options.windowMs, DEFAULT_WINDOW_MS);
    this.sweepInterval = positiveInt(options.sweepInterval, DEFAULT_SWEEP_INTERVAL);
    this.maxKeys = positiveInt(options.maxKeys, DEFAULT_MAX_KEYS);
    this.readNow = options.now ?? Date.now;
  }

  /** Vérifie et consomme une unité pour la clé donnée (IP). */
  check(key: string): RateLimitDecision {
    const now = this.readNow();
    this.checks += 1;
    if (this.checks % this.sweepInterval === 0) this.sweep(now);

    const recent = (this.hits.get(key) ?? []).filter((timestamp) => now - timestamp < this.windowMs);

    if (recent.length >= this.max) {
      this.hits.set(key, recent);
      const oldest = recent[0];
      return {
        allowed: false,
        limit: this.max,
        remaining: 0,
        retryAfterMs:
          oldest === undefined ? this.windowMs : Math.max(1, oldest + this.windowMs - now),
      };
    }

    recent.push(now);
    this.hits.set(key, recent);
    if (this.hits.size > this.maxKeys) this.evictOldestKey();

    return {
      allowed: true,
      limit: this.max,
      remaining: Math.max(0, this.max - recent.length),
      retryAfterMs: 0,
    };
  }

  /** Supprime les clés dont toutes les demandes sont sorties de la fenêtre. */
  sweep(now = this.readNow()): void {
    for (const [key, timestamps] of this.hits) {
      const recent = timestamps.filter((timestamp) => now - timestamp < this.windowMs);
      if (recent.length === 0) {
        this.hits.delete(key);
      } else {
        this.hits.set(key, recent);
      }
    }
  }

  /** Nombre de clés actuellement suivies (diagnostic et tests). */
  get size(): number {
    return this.hits.size;
  }

  reset(): void {
    this.hits.clear();
    this.checks = 0;
  }

  private evictOldestKey(): void {
    const oldest = this.hits.keys().next();
    if (!oldest.done) this.hits.delete(oldest.value);
  }
}

/** Lit la configuration depuis l'environnement, avec valeurs de repli sûres. */
export function rateLimitOptionsFromEnv(
  env: Record<string, string | undefined> = process.env,
): RateLimitOptions {
  return {
    max: envInt(env.CONTACT_RATE_LIMIT_MAX, DEFAULT_MAX),
    windowMs: envInt(env.CONTACT_RATE_LIMIT_WINDOW_MS, DEFAULT_WINDOW_MS),
  };
}

let contactRateLimiter: SlidingWindowRateLimiter | undefined;

/**
 * Instance partagée par les requêtes du Route Handler. Créée à la première
 * utilisation pour ne pas lire l'environnement au moment de l'import.
 */
export function getContactRateLimiter(): SlidingWindowRateLimiter {
  if (!contactRateLimiter) {
    contactRateLimiter = new SlidingWindowRateLimiter(rateLimitOptionsFromEnv());
  }
  return contactRateLimiter;
}

/**
 * Adresse IP de la requête. Derrière un proxy de confiance (Vercel, reverse
 * proxy), `x-forwarded-for` contient la chaîne client → proxy : on retient la
 * première adresse. En l'absence d'en-tête fiable, une clé commune est utilisée
 * (protection dégradée mais jamais silencieusement désactivée).
 */
export function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  const firstForwarded = forwarded?.split(',')[0]?.trim();
  if (firstForwarded) return firstForwarded;

  const realIp = request.headers.get('x-real-ip')?.trim();
  if (realIp) return realIp;

  return 'unknown';
}
