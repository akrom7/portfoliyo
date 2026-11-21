'use client';

import { MapPin, Languages as LangIcon, Circle } from 'lucide-react';
import { useI18n } from '@/lib/i18n-context';
import { useProfile } from '@/lib/hooks';
import { tr } from '@/lib/i18n';
import { Container, Reveal, SectionHeading } from './primitives';
import { Badge } from '@/components/ui/badge';
import type { Availability } from '@/lib/types';

const availabilityStyle: Record<Availability, { dot: string; cls: string }> = {
  open: { dot: 'bg-green-500', cls: 'border-green-500/30 bg-green-500/10 text-green-700 dark:text-green-400' },
  freelance: { dot: 'bg-amber-500', cls: 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400' },
  unavailable: { dot: 'bg-red-500', cls: 'border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-400' },
};

export function About() {
  const { t, locale } = useI18n();
  const { profile } = useProfile();
  const bio = tr(profile?.bio, locale);
  const availability = profile?.availability ?? 'open';
  const av = availabilityStyle[availability];

  return (
    <section id="about" className="py-20">
      <Container>
        <SectionHeading eyebrow={t('nav.about')} title={t('about.title')} />
        <Reveal>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="md:col-span-2">
              <p className="whitespace-pre-line text-lg leading-relaxed text-muted-foreground">
                {bio}
              </p>
            </div>
            <div className="space-y-4">
              {profile?.location && (
                <div className="flex items-start gap-3 rounded-xl border bg-card p-4">
                  <MapPin className="mt-0.5 h-5 w-5 text-accent" />
                  <div>
                    <p className="text-xs uppercase tracking-wide text-muted-foreground">{t('about.location')}</p>
                    <p className="font-medium">{profile.location}</p>
                  </div>
                </div>
              )}
              {profile?.languages && profile.languages.length > 0 && (
                <div className="rounded-xl border bg-card p-4">
                  <div className="mb-2 flex items-center gap-2">
                    <LangIcon className="h-5 w-5 text-accent" />
                    <p className="text-xs uppercase tracking-wide text-muted-foreground">{t('about.languages')}</p>
                  </div>
                  <ul className="space-y-1.5">
                    {profile.languages.map((l, i) => (
                      <li key={i} className="flex items-center justify-between text-sm">
                        <span>{tr(l.name, locale)}</span>
                        {l.level && <span className="text-muted-foreground">{l.level}</span>}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <Badge variant="outline" className={`flex w-fit items-center gap-2 px-3 py-1.5 ${av.cls}`}>
                <Circle className={`h-2 w-2 fill-current ${av.dot}`} />
                {t(`about.availability.${availability}`)}
              </Badge>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
