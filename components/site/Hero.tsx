'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useInView, useMotionValue, animate } from 'framer-motion';
import { ArrowRight, Download, Eye, FileText, Mail } from 'lucide-react';
import { useI18n } from '@/lib/i18n-context';
import { useProfile } from '@/lib/hooks';
import { tr } from '@/lib/i18n';
import { placeholderImage } from '@/lib/placeholder';
import { Button } from '@/components/ui/button';
import { Container } from './primitives';

function Counter({ value, label }: { value: number; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const mv = useMotionValue(0);
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    if (inView) {
      const controls = animate(mv, value, {
        duration: 1.4,
        ease: 'easeOut',
        onUpdate: (v) => setDisplay(Math.floor(v)),
      });
      return controls.stop;
    }
  }, [inView, value, mv]);
  return (
    <div ref={ref} className="text-center">
      <div className="font-display text-3xl font-bold sm:text-4xl">
        {display}
        <span className="text-accent">+</span>
      </div>
      <div className="mt-1 text-xs uppercase tracking-wide text-muted-foreground sm:text-sm">
        {label}
      </div>
    </div>
  );
}

export function Hero() {
  const { t, locale } = useI18n();
  const { profile } = useProfile();

  const name = tr(profile?.name, locale);
  const title = 'Data Analyst, Financier, BI Analyst, Business Administration Specialist';
  const tagline = tr(profile?.tagline, locale);
  const titleWords = title.split(' ');

  const counters = useMemo(() => {
    const list: { value: number; label: string }[] = [];
    if (profile?.counterProjects && profile.counterProjects > 0)
      list.push({ value: profile.counterProjects, label: t('hero.projects') });
    if (profile?.counterYears && profile.counterYears > 0)
      list.push({ value: profile.counterYears, label: t('hero.years') });
    if (profile?.counterTools && profile.counterTools > 0)
      list.push({ value: profile.counterTools, label: t('hero.tools') });
    if (profile?.counterStudents && profile.counterStudents > 0)
      list.push({ value: profile.counterStudents, label: t('hero.students') });
    return list;
  }, [profile, t]);

  return (
    <section id="hero" className="site-hero hero-mesh grain relative overflow-hidden">
      <Container className="grid min-h-[88vh] grid-cols-1 items-center gap-10 py-20 lg:grid-cols-2 lg:py-28">
        <div>
          <motion.p
            className="mb-3 text-sm font-medium text-muted-foreground"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            {t('hero.greeting')}{' '}
            <span className="font-semibold text-foreground">{name}</span>
          </motion.p>
          <motion.h1
            className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl"
            initial={{ y: 16 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {titleWords.map((word, index) => (
              <motion.span
                key={`${word}-${index}`}
                className={`inline-block ${
                  index >= 2
                    ? 'bg-gradient-to-r from-accent via-fuchsia-500 to-rose-400 bg-clip-text text-transparent'
                    : ''
                }`}
                initial={{ opacity: 0, y: 8, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.45, delay: 0.2 + index * 0.07, ease: 'easeOut' }}
              >
                {word}{index < titleWords.length - 1 ? '\u00a0' : ''}
              </motion.span>
            ))}
          </motion.h1>
          {tagline && (
            <motion.p
              className="mt-5 max-w-xl text-lg text-muted-foreground"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
            >
              {tagline}
            </motion.p>
          )}
          <motion.div
            className="mt-8 flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Button asChild size="lg">
              <Link href="/#projects">
                {t('hero.viewProjects')} <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/#contact">
                <Mail className="mr-1 h-4 w-4" /> {t('hero.contact')}
              </Link>
            </Button>
          </motion.div>

          {profile?.cvURL && (
            <motion.div
              className="mt-5 flex flex-col gap-4 rounded-2xl border bg-card/85 p-4 shadow-sm backdrop-blur sm:flex-row sm:items-center sm:justify-between"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.5 }}
            >
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
                  <FileText className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold">{t('hero.cvTitle')}</p>
                  <p className="text-sm text-muted-foreground">{t('hero.cvDescription')}</p>
                </div>
              </div>
              <div className="flex shrink-0 gap-2">
                <Button asChild size="sm">
                  <a href={profile.cvURL} target="_blank" rel="noopener noreferrer">
                    <Eye className="mr-1.5 h-4 w-4" /> {t('hero.viewCv')}
                  </a>
                </Button>
                <Button asChild size="sm" variant="outline">
                  <a href={profile.cvURL} target="_blank" rel="noopener noreferrer" download>
                    <Download className="mr-1.5 h-4 w-4" /> {t('hero.downloadCv')}
                  </a>
                </Button>
              </div>
            </motion.div>
          )}
          {!profile?.cvURL && (
            <motion.div
              className="mt-5 flex flex-col gap-4 rounded-2xl border bg-card/85 p-4 shadow-sm backdrop-blur sm:flex-row sm:items-center sm:justify-between"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.5 }}
            >
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
                  <FileText className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold">{t('hero.cvTitle')}</p>
                  <p className="text-sm text-muted-foreground">{t('hero.cvRequestDescription')}</p>
                </div>
              </div>
              <Button asChild size="sm" variant="outline" className="shrink-0">
                <Link href="/#contact">{t('hero.requestCv')}</Link>
              </Button>
            </motion.div>
          )}

          {counters.length > 0 && (
            <motion.div
              className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              {counters.map((c) => (
                <Counter key={c.label} value={c.value} label={c.label} />
              ))}
            </motion.div>
          )}
        </div>

        <motion.div
          className="relative isolate mx-auto w-full max-w-sm lg:max-w-md"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-5 -z-10 rounded-[2.5rem] bg-gradient-to-br from-accent/20 via-chart-2/10 to-transparent blur-2xl"
            animate={{ opacity: [0.55, 0.9, 0.55], scale: [0.98, 1.03, 0.98] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute -right-7 top-8 -z-10 h-24 w-24 rounded-full border border-accent/20"
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          />
          <div className="hero-portrait-frame group relative z-10 overflow-hidden rounded-3xl border bg-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={profile?.photoURL || '/profile.jpg'}
              alt={name}
              className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]"
            />
          </div>
          <div className="absolute -bottom-4 -left-4 z-20 hidden rounded-2xl border bg-background/90 p-3 shadow-lg backdrop-blur sm:block">
            <p className="font-display text-sm font-semibold">{t('site.role')}</p>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
