import { notFound } from 'next/navigation';

/**
 * Toute URL inconnue sous une langue connue (`/fr/...`, `/en/...`) est renvoyée
 * vers `not-found.tsx` du segment `[locale]`, afin d'afficher la 404 localisée
 * avec l'en-tête et le pied de page du site (CDC §14).
 */
export default function CatchAllPage() {
  notFound();
}
