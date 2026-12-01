export const BRAND_NAME = 'BANTU-TEK';

/**
 * Compatibilité avec les contenus historiques : les articles stockés avant le
 * rebranding peuvent encore contenir « Af-consulting » dans leur auteur ou
 * leurs métadonnées SEO. Le remplacement est appliqué à la lecture ; une
 * migration de données (`rebrand_bantu_tek`) normalise la base.
 */
const LEGACY_BRAND = /Af-consulting/g;

export function rebrandLegacyText(value: string): string {
  return value.replace(LEGACY_BRAND, BRAND_NAME);
}
