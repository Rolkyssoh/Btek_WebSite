'use client';

import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useId, useRef, useState } from 'react';
import { Logo } from '@/components/brand/logo';
import { Icon, hasIcon } from '@/components/ui/icon';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { AlternateMap } from '@/lib/alternates';
import { LocaleSwitcher } from './locale-switcher';
import { ThemeToggle } from './theme-toggle';

export type NavChild = {
  href: string;
  label: string;
  summary?: string;
  icon?: string;
};

export type NavItem = {
  key: string;
  label: string;
  href: string;
  children?: NavChild[];
  allHref?: string;
  allLabel?: string;
};

type Labels = {
  navigation: string;
  cta: string;
  contact: string;
  insights: string;
  renfort?: string;
  allLinks: string;
};

export function HeaderClient({
  locale,
  items,
  alternates,
  labels,
  contactHref,
  insightsHref,
  renfortHref,
}: {
  locale: string;
  items: NavItem[];
  alternates: AlternateMap;
  labels: Labels;
  contactHref: string;
  insightsHref: string;
  renfortHref?: string;
}) {
  const pathname = usePathname() ?? `/${locale}`;
  const [openKey, setOpenKey] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navRef = useRef<HTMLDivElement | null>(null);
  const panelIdBase = useId();
  const reduceMotion = useReducedMotion();

  const hasMega = items.some((item) => item.children && item.children.length > 0);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpenKey(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!openKey && !mobileOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpenKey(null);
        setMobileOpen(false);
      }
    }
    function onPointerDown(event: PointerEvent) {
      if (!navRef.current) return;
      if (!navRef.current.contains(event.target as Node)) setOpenKey(null);
    }
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [openKey, mobileOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  function scheduleClose() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenKey(null), 140);
  }

  function cancelClose() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  }

  function isActive(item: NavItem) {
    const base = item.href;
    if (base === `/${locale}`) return pathname === base;
    return pathname === base || pathname.startsWith(`${base}/`) || pathname.startsWith(item.allHref ?? base);
  }

  return (
    <>
      <header
        className={cn(
        'sticky top-0 z-50 bg-bg/92 backdrop-blur-md transition-shadow',
        scrolled ? 'border-b border-line shadow-[0_10px_30px_-24px_rgb(23_21_63/0.55)]' : 'border-b border-transparent',
      )}
    >
      <div className="container-page flex h-[var(--header-height)] items-center gap-3 xl:gap-6">
        <Link
          href={`/${locale}`}
          className="flex shrink-0 items-center rounded-md py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          aria-label="Af-consulting"
        >
          <Logo />
        </Link>

        <span className="mx-1 hidden h-8 w-px bg-line lg:block" aria-hidden="true" />

        <nav
          ref={navRef}
          aria-label={labels.navigation}
          className="hidden min-w-0 flex-1 items-center gap-0 lg:flex"
        >
          {items.map((item, index) => {
            const open = openKey === item.key;
            const panelId = `${panelIdBase}-panel-${index}`;
            const active = isActive(item);
            if (!item.children || item.children.length === 0) {
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  className={cn(
                    'relative whitespace-nowrap rounded-md px-2 py-2 text-[0.9rem] font-medium transition-colors hover:text-brand xl:px-2.5',
                    active ? 'text-brand' : 'text-ink-soft',
                  )}
                  aria-current={active ? 'page' : undefined}
                >
                  {item.label}
                  {active ? (
                    <span
                      className="absolute inset-x-3 -bottom-[26px] h-[3px] rounded-full bg-gold xl:inset-x-4"
                      aria-hidden="true"
                    />
                  ) : null}
                </Link>
              );
            }
            return (
              <div
                key={item.key}
                className="relative"
                onMouseEnter={() => {
                  if (!hasMega) return;
                  cancelClose();
                  setOpenKey(item.key);
                }}
                onMouseLeave={scheduleClose}
              >
                <button
                  type="button"
                  className={cn(
                    'relative inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-2 py-2 text-[0.9rem] font-medium transition-colors hover:text-brand xl:px-2.5',
                    open || active ? 'text-brand' : 'text-ink-soft',
                  )}
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => setOpenKey(open ? null : item.key)}
                  onFocus={() => cancelClose()}
                >
                  {item.label}
                  <ChevronDown
                    className={cn('size-4 transition-transform duration-200', open && 'rotate-180')}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  {active && !open ? (
                    <span
                      className="absolute inset-x-3 -bottom-[26px] h-[3px] rounded-full bg-gold xl:inset-x-4"
                      aria-hidden="true"
                    />
                  ) : null}
                </button>

                <div
                  id={panelId}
                  className={cn(
                    'absolute left-0 top-[calc(100%+20px)] z-50 w-[min(46rem,calc(100vw-2rem))] origin-top-left transition-all duration-200',
                    open
                      ? 'pointer-events-auto translate-y-0 opacity-100'
                      : 'pointer-events-none -translate-y-1 opacity-0',
                  )}
                >
                  <div className="card-surface overflow-hidden p-3 shadow-[0_30px_70px_-40px_rgb(23_21_63/0.6)]">
                    <div className="grid gap-1 sm:grid-cols-2">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="group flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-bg-alt focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                          onClick={() => setOpenKey(null)}
                        >
                          <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
                            <Icon
                              name={child.icon && hasIcon(child.icon) ? child.icon : 'sparkles'}
                              className="size-[18px]"
                            />
                          </span>
                          <span className="min-w-0">
                            <span className="block text-sm font-semibold text-ink group-hover:text-brand">
                              {child.label}
                            </span>
                            {child.summary ? (
                              <span className="mt-0.5 line-clamp-2 block text-xs leading-relaxed text-muted">
                                {child.summary}
                              </span>
                            ) : null}
                          </span>
                        </Link>
                      ))}
                    </div>
                    {item.allHref && item.allLabel ? (
                      <div className="mt-2 flex items-center justify-between gap-3 border-t border-line px-3 pt-3">
                        <p className="text-xs text-muted">{labels.allLinks}</p>
                        <Link
                          href={item.allHref}
                          className="link-arrow text-sm"
                          onClick={() => setOpenKey(null)}
                        >
                          {item.allLabel}
                          <ArrowRight className="size-4" aria-hidden="true" />
                        </Link>
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>
            );
          })}

          <Link
            href={insightsHref}
            className="hidden whitespace-nowrap rounded-md px-2 py-2 text-[0.9rem] font-medium text-ink-soft transition-colors hover:text-brand 2xl:inline-flex 2xl:px-2.5"
          >
            {labels.insights}
          </Link>
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2 lg:gap-3">
          <LocaleSwitcher alternates={alternates} className="hidden sm:inline-flex" />
          <ThemeToggle className="hidden sm:inline-flex" />
          <Button asChild size="sm" className="hidden md:inline-flex">
            <Link href={contactHref}>
              {labels.cta}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-lg border border-line text-ink lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            onClick={() => setMobileOpen((value) => !value)}
          >
            {mobileOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
      {/* Menu mobile : accordéon accessible, animé par Motion (le mouvement est
          désactivé si l'utilisateur préfère réduire les animations). */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-navigation"
            key="mobile-navigation"
            initial={reduceMotion ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: reduceMotion ? 0 : 0.2, ease: 'easeOut' }}
            className="fixed inset-x-0 bottom-0 top-[var(--header-height)] z-40 overflow-y-auto bg-bg lg:hidden"
          >
        <nav aria-label={labels.navigation} className="container-page flex flex-col gap-1 py-5">
          {items.map((item) => (
            <MobileGroup key={item.key} item={item} onNavigate={() => setMobileOpen(false)} />
          ))}
          <Link
            href={insightsHref}
            onClick={() => setMobileOpen(false)}
            className="rounded-lg px-3 py-3 text-base font-medium text-ink"
          >
            {labels.insights}
          </Link>
          {renfortHref ? (
            <Link
              href={renfortHref}
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-3 text-base font-medium text-brand"
            >
              {labels.renfort}
            </Link>
          ) : null}
          <div className="mt-4 flex items-center gap-3">
            <LocaleSwitcher alternates={alternates} />
            <ThemeToggle />
          </div>
          <Button asChild className="mt-4 w-full" size="lg">
            <Link href={contactHref} onClick={() => setMobileOpen(false)}>
              {labels.cta}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>
          </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

function MobileGroup({ item, onNavigate }: { item: NavItem; onNavigate: () => void }) {
  const [open, setOpen] = useState(false);
  if (!item.children || item.children.length === 0) {
    return (
      <Link
        href={item.href}
        onClick={onNavigate}
        className="rounded-lg px-3 py-3 text-base font-medium text-ink"
      >
        {item.label}
      </Link>
    );
  }
  return (
    <div className="border-b border-line/70 pb-1">
      <button
        type="button"
        className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-left text-base font-medium text-ink"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {item.label}
        <ChevronDown
          className={cn('size-5 text-muted transition-transform', open && 'rotate-180')}
          aria-hidden="true"
        />
      </button>
      {open ? (
        <div className="pb-2">
          <Link
            href={item.href}
            onClick={onNavigate}
            className="block px-3 py-2 text-sm font-semibold text-brand"
          >
            {item.allLabel ?? item.label}
          </Link>
          {item.children.map((child) => (
            <Link
              key={child.href}
              href={child.href}
              onClick={onNavigate}
              className="flex items-center gap-3 px-3 py-2 text-sm text-ink-soft"
            >
              <span className="inline-flex size-8 items-center justify-center rounded-md bg-brand-soft text-brand">
                <Icon
                  name={child.icon && hasIcon(child.icon) ? child.icon : 'sparkles'}
                  className="size-4"
                />
              </span>
              {child.label}
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}
