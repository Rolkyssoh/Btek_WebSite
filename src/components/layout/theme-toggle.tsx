'use client';

import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';

/**
 * Sélecteur de thème — CDC §08 : préférence système initiale, choix utilisateur
 * persistant, sans flash (le script inline de `layout.tsx` pose `data-theme`
 * avant le premier rendu).
 */
export function ThemeToggle({ className }: { className?: string }) {
  const t = useTranslations('theme');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const current = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
    setTheme(current);
    setMounted(true);
  }, []);

  function toggle() {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('af-theme', next);
    } catch {
      /* Navigation privée : le choix ne persiste pas, le thème reste appliqué. */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className={
        'inline-flex size-10 items-center justify-center rounded-full border border-line text-ink-soft transition-colors hover:border-line-strong hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ' +
        (className ?? '')
      }
      aria-label={t('toggle')}
      title={mounted && theme === 'dark' ? t('light') : t('dark')}
    >
      <Sun
        className={mounted && theme === 'dark' ? 'hidden' : 'size-[18px]'}
        strokeWidth={1.75}
        aria-hidden="true"
      />
      <Moon
        className={mounted && theme === 'dark' ? 'size-[18px]' : 'hidden'}
        strokeWidth={1.75}
        aria-hidden="true"
      />
    </button>
  );
}
