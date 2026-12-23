'use client';

// Public site header: logo, nav (sections appear only when published),
// language + theme switchers, mobile slide-in drawer.

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { createPortal } from 'react-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useI18n } from '@/lib/i18n-context';
import {
  useSkills,
  useProjects,
  useExperience,
  useCertificates,
  useEducation,
  useSettings,
} from '@/lib/hooks';
import type { SectionKey } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ThemeToggle } from './ThemeToggle';
import { Container } from './primitives';
import { cn } from '@/lib/utils';

type NavLink = { href: string; key: string };

const baseLinks: NavLink[] = [
  { href: '/#about', key: 'nav.about' },
  { href: '/#contact', key: 'nav.contact' },
];

const sectionLinks: { href: string; key: string; section: SectionKey }[] = [
  { href: '/#skills', key: 'nav.skills', section: 'skills' },
  { href: '/#projects', key: 'nav.projects', section: 'projects' },
  { href: '/#experience', key: 'nav.experience', section: 'experience' },
  { href: '/#certificates', key: 'nav.certificates', section: 'certificates' },
  { href: '/#education', key: 'nav.education', section: 'education' },
];

export function Header() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  const skills = useSkills();
  const projects = useProjects();
  const experience = useExperience();
  const certificates = useCertificates();
  const education = useEducation();
  const { settings } = useSettings();

  const publishedCount: Partial<Record<SectionKey, number>> = {
    skills: skills.filter((s) => s.published).length,
    projects: projects.filter((p) => p.published).length,
    experience: experience.filter((e) => e.published).length,
    certificates: certificates.filter((c) => c.published).length,
    education: education.filter((e) => e.published).length,
  };

  const manual = settings?.manualSections ?? {};
  const links = [
    { href: '/#hero', key: 'nav.home' },
    ...baseLinks,
    ...sectionLinks.filter(
      (l) =>
        (publishedCount[l.section] ?? 0) > 0 &&
        manual[l.section] !== false
    ),
  ];

  useEffect(() => {
    setMounted(true);
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollableHeight > 0
        ? Math.min(100, (window.scrollY / scrollableHeight) * 100)
        : 0;
      progressRef.current?.style.setProperty('transform', `scaleX(${progress / 100})`);
      progressRef.current?.setAttribute('aria-valuenow', String(Math.round(progress)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll);
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousRootOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousRootOverflow;
    };
  }, [open]);

  return (
    <>
      <header
        data-scrolled={scrolled}
        className={cn(
          'site-header sticky top-0 z-40 w-full border-b transition-colors',
          scrolled ? 'border-border' : 'border-transparent'
        )}
      >
        <Container className="flex h-16 items-center justify-between gap-4">
          <Link href="/" aria-label={t('site.name')} className="flex items-center gap-2 font-display text-lg font-bold">
            <Image
              src="/analytics-logo.png"
              alt=""
              width={40}
              height={40}
              className="h-10 w-10 rounded-lg bg-white p-1 object-contain"
            />
            <span className="hidden sm:inline">{t('site.name')}</span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <Link
                key={l.key}
                href={l.href}
                className="rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                {t(l.key)}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <LanguageSwitcher />
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              aria-label={t('nav.menu')}
              onClick={() => setOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </Container>
        <div className="absolute inset-x-0 bottom-0 h-1 bg-border/50">
          <div
            ref={progressRef}
            role="progressbar"
            aria-label={t('accessibility.pageProgress')}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={0}
            className="h-full origin-left bg-orange-500 will-change-transform"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
      </header>

      {mounted && createPortal(
        <AnimatePresence>
          {open && (
            <motion.div
              className="fixed inset-0 z-[100] lg:hidden"
              data-lenis-prevent
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="absolute inset-0 bg-black/35 backdrop-blur-sm" onClick={() => setOpen(false)} />
              <motion.div
                className="absolute inset-y-0 right-0 h-[100dvh] w-72 max-w-[88vw] overflow-y-auto border-l border-white/30 bg-background/70 p-6 shadow-2xl backdrop-blur-2xl supports-[backdrop-filter]:bg-background/55"
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 26, stiffness: 240 }}
              >
                <div className="mb-6 flex items-center justify-between">
                  <span className="font-display text-lg font-bold">{t('nav.menu')}</span>
                  <Button variant="ghost" size="icon" aria-label={t('accessibility.close')} onClick={() => setOpen(false)}>
                    <X className="h-5 w-5" />
                  </Button>
                </div>
                <nav className="flex w-full flex-col items-stretch gap-1">
                  {links.map((l) => (
                    <Link
                      key={l.key}
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="w-full rounded-md px-3 py-2.5 text-left text-base font-medium text-muted-foreground transition-all duration-200 hover:translate-x-1 hover:bg-accent/10 hover:text-accent hover:shadow-sm focus-visible:bg-accent/10 focus-visible:text-accent"
                    >
                      {t(l.key)}
                    </Link>
                  ))}
                </nav>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}
