'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useAnimationControls, useInView } from 'framer-motion';
import { useI18n } from '@/lib/i18n-context';
import { tr } from '@/lib/i18n';
import { initialSkills, initialSoftSkills } from '@/lib/initial-data';
import type { Locale, Skill } from '@/lib/types';
import { AnimatedNumber, Container, Reveal, SectionHeading } from './primitives';
import { cn } from '@/lib/utils';

type SkillFilter = 'all' | 'data' | 'finance' | 'soft';
type SkillSection = Exclude<SkillFilter, 'all'>;

const sectionKeys: SkillSection[] = ['data', 'finance', 'soft'];

function SkillCard({
  skill,
  index,
  locale,
  hasAnimatedProgress,
  onProgressComplete,
}: {
  skill: Skill;
  index: number;
  locale: Locale;
  hasAnimatedProgress: boolean;
  onProgressComplete: (skillId: string) => void;
}) {
  const progressTrackRef = useRef<HTMLDivElement>(null);
  const progressInView = useInView(progressTrackRef, { once: false, amount: 'some' });
  const progressControls = useAnimationControls();
  const firstEntry = useRef(true);
  const wasAlreadyAnimated = useRef(hasAnimatedProgress);
  const progressWidth = `${skill.proficiency}%`;

  useEffect(() => {
    if (!progressInView) return;

    if (firstEntry.current) {
      firstEntry.current = false;
      if (wasAlreadyAnimated.current) return;
    }

    progressControls.set({ width: 0 });
    const frame = requestAnimationFrame(() => {
      progressControls.start({
        width: progressWidth,
        transition: {
          duration: 0.85,
          delay: Math.min(index * 0.07, 0.35),
          ease: [0.22, 1, 0.36, 1],
        },
      });
    });

    return () => cancelAnimationFrame(frame);
  }, [index, progressControls, progressInView, progressWidth]);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0 }}
      viewport={{ once: false, amount: 'some' }}
      transition={{ duration: 0.6, delay: Math.min(index * 0.08, 0.24), ease: 'easeOut' }}
      className="flex h-full min-h-32 flex-col justify-between rounded-2xl border bg-card p-5 shadow-sm transition-shadow hover:border-accent/40 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-2.5">
          {skill.icon && <span className="shrink-0 text-xl leading-6">{skill.icon}</span>}
          <span className="min-w-0 text-sm font-semibold leading-5 text-foreground sm:text-base">
            {tr(skill.name, locale)}
          </span>
        </div>
        <AnimatedNumber
          value={skill.proficiency}
          suffix="%"
          className="shrink-0 gap-0.5 whitespace-nowrap text-sm font-semibold text-accent"
        />
      </div>

      <div className="mt-auto pt-5">
        <div
          ref={progressTrackRef}
          className="h-2 w-full overflow-hidden rounded-full bg-muted"
          role="progressbar"
          aria-label={tr(skill.name, locale)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={skill.proficiency}
        >
          <motion.div
            className="h-full rounded-full bg-accent"
            initial={{ width: hasAnimatedProgress ? progressWidth : 0 }}
            animate={progressControls}
            onAnimationComplete={() => {
              if (progressInView) onProgressComplete(skill.id);
            }}
          />
        </div>
      </div>
    </motion.article>
  );
}

export function Skills() {
  const { t, locale } = useI18n();
  const [active, setActive] = useState<SkillFilter>('all');
  const [animatedProgress, setAnimatedProgress] = useState<Set<string>>(() => new Set());
  const markProgressComplete = (skillId: string) => {
    setAnimatedProgress((current) => {
      if (current.has(skillId)) return current;
      const next = new Set(current);
      next.add(skillId);
      return next;
    });
  };
  const skills = initialSkills
    .filter((skill) => skill.published)
    .sort((a, b) => a.order - b.order);

  const sections: Record<SkillSection, { title: string; label: string; skills: Skill[] }> = {
    data: {
      title: 'skills.dataHeading',
      label: 'skills.dataAnalytics',
      skills: skills.filter((skill) => skill.category !== 'finance' && skill.category !== 'soft'),
    },
    finance: {
      title: 'skills.financeHeading',
      label: 'skills.finance',
      skills: skills.filter((skill) => skill.category === 'finance'),
    },
    soft: {
      title: 'skills.softHeading',
      label: 'skills.personalSkills',
      skills: [],
    },
  };
  const visibleSections = active === 'all' ? sectionKeys : [active];
  const filters: { key: SkillFilter; label: string }[] = [
    { key: 'all', label: t('skills.allSkills') },
    { key: 'data', label: t('skills.dataAnalytics') },
    { key: 'finance', label: t('skills.finance') },
    { key: 'soft', label: t('skills.personalSkills') },
  ];

  return (
    <section id="skills" className="bg-muted/20 py-20">
      <Container>
        <SectionHeading eyebrow={t('nav.skills')} title={t('skills.title')} subtitle={t('skills.subtitle')} />
        <Reveal>
          <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label={t('skills.title')}>
            {filters.map((filter) => (
              <button
                key={filter.key}
                type="button"
                aria-pressed={active === filter.key}
                onClick={() => setActive(filter.key)}
                className={cn(
                  'rounded-full border px-5 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2',
                  active === filter.key
                    ? 'border-accent bg-accent text-accent-foreground'
                    : 'border-border bg-background text-muted-foreground hover:border-accent/50 hover:text-foreground'
                )}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="space-y-8">
          <AnimatePresence mode="sync" initial={false}>
            {visibleSections.map((sectionKey, sectionIndex) => {
              const section = sections[sectionKey];

              return (
                <motion.section
                  key={sectionKey}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                  aria-labelledby={`skills-${sectionKey}-heading`}
                >
                  {active === 'all' && sectionIndex > 0 && (
                    <div className="mb-7 flex items-center gap-3" aria-hidden="true">
                      <span className="h-px flex-1 bg-border" />
                      <span className="rounded-full border border-border bg-background px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                        {t(section.label)}
                      </span>
                      <span className="h-px flex-1 bg-border" />
                    </div>
                  )}

                  <div className="mb-4 flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
                      {t(section.label)}
                    </span>
                    <h3
                      id={`skills-${sectionKey}-heading`}
                      className="font-display text-xl font-bold text-foreground"
                    >
                      {t(section.title)}
                    </h3>
                  </div>

                  {sectionKey === 'soft' ? (
                    <div className="grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {initialSoftSkills.map((skill, index) => (
                        <motion.article
                          key={skill.en}
                          initial={{ opacity: 0, y: 20, scale: 0.98 }}
                          whileInView={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0 }}
                          viewport={{ once: false, amount: 'some' }}
                          transition={{ duration: 0.6, delay: Math.min(index * 0.08, 0.24), ease: 'easeOut' }}
                          className="flex h-full min-h-32 items-start gap-2.5 rounded-2xl border bg-card p-5 shadow-sm transition-shadow hover:border-accent/40 hover:shadow-md"
                        >
                          <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-accent" />
                          <span className="text-sm font-semibold leading-5 text-foreground sm:text-base">
                            {tr(skill, locale)}
                          </span>
                        </motion.article>
                      ))}
                    </div>
                  ) : (
                    <div className="grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {section.skills.map((skill, index) => (
                        <SkillCard
                          key={skill.id}
                          skill={skill}
                          index={index}
                          locale={locale}
                          hasAnimatedProgress={animatedProgress.has(skill.id)}
                          onProgressComplete={markProgressComplete}
                        />
                      ))}
                    </div>
                  )}
                </motion.section>
              );
            })}
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}
