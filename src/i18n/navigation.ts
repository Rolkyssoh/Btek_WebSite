import { createNavigation } from 'next-intl/navigation';
import { routing } from './routing';

/**
 * Navigation localisée : `Link` traduit automatiquement les segments connus
 * (`/secteurs` → `/industries` en anglais) et `usePathname` renvoie le chemin
 * logique commun aux deux langues.
 */
export const { Link, redirect, usePathname, useRouter, getPathname } = createNavigation(routing);
