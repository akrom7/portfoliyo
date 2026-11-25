'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useI18n } from '@/lib/i18n-context';
import { tr } from '@/lib/i18n';
import { initialSkills, initialSoftSkills } from '@/lib/initial-data';
import { AnimatedNumber, Container, Reveal, SectionHeading } from './primitives';
import { cn } from '@/lib/utils';

type SkillTrack = 'data' | 'finance';

function Bar({ value, delay }: { value: number; delay: number }) {
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
      <motion.div
        className="h-full rounded-full bg-accent"
        initial={{ width: 0 }}
        whileInView={{ width: `${value}%` }}
        viewport={{ once: false }}
        transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}

export function Skills() {
  const { t, locale } = useI18n();
  const [active, setActive] = useState<SkillTrack>('data');
  const filtered = initialSkills
    .filter((skill) => skill.published && (active === 'finance' ? skill.category === 'finance' : skill.category !== 'finance'))
    .sort((a, b) => a.order - b.order);

  return (
    <section id="skills" className="bg-muted/20 py-20">
      <Container>
        <SectionHeading eyebrow={t('nav.skills')} title={t('skills.title')} subtitle={t('skills.subtitle')} />
        <Reveal>
          <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label={t('skills.title')}>
            {([
              { key: 'data', label: t('skills.dataAnalytics') },
              { key: 'finance', label: t('skills.finance') },
            ] as const).map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active === tab.key}
                onClick={() => setActive(tab.key)}
                className={cn(
                  'rounded-full border px-5 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2',
                  active === tab.key
                    ? 'border-accent bg-accent text-accent-foreground'
                    : 'border-border bg-background text-muted-foreground hover:border-accent/50 hover:text-foreground'
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </Reveal>

        <h3 className="mb-4 font-display text-xl font-bold">
          {t(active === 'finance' ? 'skills.financeHeading' : 'skills.dataHeading')}
        </h3>
        <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((skill, index) => (
              <motion.div
                key={skill.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25, delay: index * 0.03 }}
                className="rounded-xl border bg-card p-5"
              >
                <div className="mb-3 flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-2">
                    {skill.icon && <span className="text-xl">{skill.icon}</span>}
                    <span className="font-medium">{tr(skill.name, locale)}</span>
                  </div>
                  <AnimatedNumber
                    value={skill.proficiency}
                    suffix="%"
                    className="shrink-0 text-sm font-semibold text-accent"
                  />
                </div>
                <Bar value={skill.proficiency} delay={index * 0.05} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {active === 'finance' && (
          <div className="mt-8">
            <h4 className="mb-3 font-display text-lg font-semibold">{t('skills.softSkills')}</h4>
            <div className="flex flex-wrap gap-2">
              {initialSoftSkills.map((skill) => (
                <span key={skill.en} className="rounded-full border bg-card px-4 py-2 text-sm font-medium">
                  {tr(skill, locale)}
                </span>
              ))}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
