'use client';

import { MapPin, Globe2, Sparkles } from 'lucide-react';
import { useI18n } from '@/lib/i18n-context';
import { useProfile } from '@/lib/hooks';
import { tr } from '@/lib/i18n';
import { BlurRevealText, Container, Reveal, SectionHeading } from './primitives';
import type { Availability } from '@/lib/types';

export function About() {
  const { t, locale } = useI18n();
  const { profile } = useProfile();
  const bio = tr(profile?.bio, locale);
  const availability = profile?.availability ?? 'open';
  const location = {
    en: 'Tashkent, Uzbekistan',
    ru: 'Ташкент, Узбекистан',
    uz: 'Toshkent, O‘zbekiston',
  }[locale];
  const languages = [
    {
      name: { en: 'Uzbek', ru: 'Узбекский', uz: 'O‘zbek' },
      level: { en: 'Native', ru: 'Родной', uz: 'Ona tili' },
    },
    {
      name: { en: 'Russian', ru: 'Русский', uz: 'Rus' },
      level: { en: 'Fluent', ru: 'Свободно', uz: 'Erkin' },
    },
    {
      name: { en: 'English', ru: 'Английский', uz: 'Ingliz' },
      level: { en: 'B2', ru: 'B2', uz: 'B2' },
    },
  ];

  return (
    <section id="about" className="py-20">
      <Container>
        <SectionHeading
          eyebrow={t('nav.about')}
          title={<BlurRevealText text={t('about.title')} />}
        />
        <div className="grid gap-8 md:grid-cols-3">
          <Reveal className="md:col-span-2">
            <p className="whitespace-pre-line text-lg leading-relaxed text-muted-foreground">
              <BlurRevealText text={bio} />
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="space-y-5 rounded-2xl border bg-card p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{t('about.location')}</p>
                  <p className="mt-1 font-medium">{location}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Globe2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <div className="min-w-0">
                  <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">{t('about.languages')}</p>
                  <div className="flex flex-wrap gap-2">
                    {languages.map((language) => (
                      <span key={language.name.en} className="rounded-full border bg-muted px-3 py-1 text-sm">
                        {tr(language.name, locale)} ({tr(language.level, locale)})
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Sparkles className="h-5 w-5 shrink-0 text-accent" />
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{t('about.availability.label')}</p>
                  <p className="mt-1 font-medium">{t(`about.availability.${availability}`)}</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
