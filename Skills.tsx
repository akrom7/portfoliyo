'use client';

import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useI18n } from '@/lib/i18n-context';
import { useSkills } from '@/lib/hooks';
import { tr } from '@/lib/i18n';
import type { SkillCategory } from '@/lib/types';
import { Container, Reveal, SectionHeading } from './primitives';
import { cn } from '@/lib/utils';

const categories: { key: SkillCategory | 'all'; labelKey: string }[] = [
  { key: 'all', labelKey: 'skills.categories.all' },
  { key: 'bi', labelKey: 'skills.categories.bi' },
  { key: 'databases', labelKey: 'skills.categories.databases' },
  { key: 'programming', labelKey: 'skills.categories.programming' },
  { key: 'soft', labelKey: 'skills.categories.soft' },
];

export function Skills() {
  const { t, locale } = useI18n();
  const skills = useSkills().filter((s) => s.published);
  const [active, setActive] = useState<SkillCategory | 'all'>('all');

  const filtered = useMemo(() => {
    const list = active === 'all' ? skills : skills.filter((s) => s.category === active);
    return [...list].sort((a, b) => a.order - b.order);
  }, [skills, active]);

  if (skills.length === 0) return null;

  return (
    <section id="skills" className="py-20 bg-muted/20">
      <Container>
        <SectionHeading eyebrow={t('nav.skills')} title={t('skills.title')} subtitle={t('skills.subtitle')} />
        <Reveal>
          <div className="mb-8 flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c.key}
                onClick={() => setActive(c.key)}
                className={cn(
                  'rounded-full border px-4 py-1.5 text-sm font-medium transition-colors',
                  active === c.key
                    ? 'border-accent bg-accent text-accent-foreground'
                    : 'border-border bg-background text-muted-foreground hover:border-accent/50 hover:text-foreground'
                )}
              >
                {t(c.labelKey)}
              </button>
            ))}
          </div>
        </Reveal>

        <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((s, i) => (
              <motion.div
                key={s.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25, delay: i * 0.03 }}
                className="flex items-center gap-3.5 rounded-2xl border bg-card p-4 shadow-sm transition-all hover:shadow-md hover:border-accent/40"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-muted/60 text-2xl shadow-inner">
                  {s.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-semibold text-sm sm:text-base text-foreground truncate">
                      {tr(s.name, locale)}
                    </span>
                    <span className="text-xs font-semibold text-muted-foreground ml-2">
                      {s.proficiency}%
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-muted/70">
                    <motion.div
                      className="h-full rounded-full bg-teal-600 dark:bg-teal-500"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${s.proficiency}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: i * 0.03, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </Container>
    </section>
  );
}
