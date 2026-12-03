'use client';

import { usePathname } from 'next/navigation';
import { DemoNotice } from '@/components/ui/demo-badge';

const LEGAL_PATHS =
  /^\/(fr|en)\/(mentions-legales|confidentialite|legal-notice|privacy)\/?$/;

/**
 * La mention de bas de page « site de démonstration » est masquée sur les
 * pages légales, qui sont des versions finalisées et validées.
 */
export function FooterDemoNotice({ className }: { className?: string }) {
  const pathname = usePathname() ?? '';
  if (LEGAL_PATHS.test(pathname)) return null;

  return <DemoNotice className={className} />;
}
