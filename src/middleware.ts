import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

export default createMiddleware(routing);

export const config = {
  // Toutes les routes sauf les fichiers statiques, les routes API et les
  // ressources internes de Next.js.
  matcher: ['/((?!api|admin|_next|_vercel|.*\\..*).*)'],
};
