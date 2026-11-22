'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useInView, useMotionValue, animate } from 'framer-motion';
import { ArrowRight, Download, Mail } from 'lucide-react';
import { useI18n } from '@/lib/i18n-context';
import { useProfile } from '@/lib/hooks';
import { tr } from '@/lib/i18n';
import { placeholderImage } from '@/lib/placeholder';
import { Button } from '@/components/ui/button';
import { Container } from './primitives';

function useTyping(text: string, speed = 70, pause = 1800) {
  const [out, setOut] = useState('');
  useEffect(() => {
    if (!text) return;
    let i = 0;
    let timer: ReturnType<typeof setTimeout>;
    let paused = false;
    const tick = () => {
      if (i <= text.length) {
        setOut(text.slice(0, i));
        i++;
        timer = setTimeout(tick, speed);
      } else {
        paused = true;
        timer = setTimeout(() => {
          i = 0;
          paused = false;
          tick();
        }, pause);
      }
    };
    tick();
    return () => clearTimeout(timer);
  }, [text, speed, pause]);
  return out;
}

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
  const { profile, loading } = useProfile();

  const name = tr(profile?.name, locale);
  const title = tr(profile?.title, locale) || (loading ? '' : t('site.role'));
  const tagline = tr(profile?.tagline, locale);
  const typed = useTyping(title);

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
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <span className="type-caret">{typed}</span>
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
            {profile?.cvURL && (
              <Button asChild size="lg" variant="ghost">
                <a href={profile.cvURL} target="_blank" rel="noreferrer" download>
                  <Download className="mr-1 h-4 w-4" /> {t('hero.downloadCv')}
                </a>
              </Button>
            )}
          </motion.div>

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
