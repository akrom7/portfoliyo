'use client';

import { useI18n } from '@/lib/i18n-context';
import { useExperience } from '@/lib/hooks';
import { applyUzbekOrthography, tr, trArray } from '@/lib/i18n';
import { Container, Reveal, SectionHeading } from './primitives';
import { Badge } from '@/components/ui/badge';

function fmtDate(d: string, locale: string, present: string) {
  if (!d) return present;
  if (locale === 'uz') {
    const [year, month] = d.split('-');
    return month ? `${month}.${year}` : year;
  }
  try {
    return new Date(d).toLocaleDateString(locale === 'en' ? 'en-US' : locale === 'ru' ? 'ru-RU' : 'uz-UZ', { year: 'numeric', month: 'short' });
  } catch {
    return d;
  }
}

function fmtDateRange(startDate: string, endDate: string, locale: string, present: string) {
  const start = fmtDate(startDate, locale, '');
  if (locale === 'uz') {
    const range = endDate ? `${start}-${fmtDate(endDate, locale, '')} yy.` : `${start}- hozirgacha`;
    return applyUzbekOrthography(range);
  }
  return `${start} — ${fmtDate(endDate, locale, present)}`;
}

export function Experience() {
  const { t, locale } = useI18n();
  const items = useExperience().filter((e) => e.published);
  if (items.length === 0) return null;
  const sorted = [...items].sort((a, b) => (b.startDate || '').localeCompare(a.startDate || ''));

  return (
    <section id="experience" className="py-20 bg-muted/20">
      <Container>
        <SectionHeading eyebrow={t('nav.experience')} title={t('experience.title')} />
        <div className="relative space-y-8 before:absolute before:left-4 before:top-2 before:h-full before:w-px before:bg-border">
          {sorted.map((e, i) => (
            <Reveal key={e.id} delay={i * 0.09}>
              <div className="relative pl-12">
                <span className="absolute left-2.5 top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-background" />
                <div className="rounded-xl border bg-card p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold">{tr(e.role, locale)}</h3>
                    <Badge variant="outline">
                      {fmtDateRange(e.startDate, e.endDate, locale, t('experience.present'))}
                    </Badge>
                  </div>
                  <p className="mt-1 text-sm font-medium text-accent">{tr(e.company, locale)}</p>
                  {e.bullets && e.bullets.length > 0 && (
                    <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                      {trArray(e.bullets, locale).map((b, bi) => (
                        <li key={bi} className="flex gap-2">
                          <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-accent" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
