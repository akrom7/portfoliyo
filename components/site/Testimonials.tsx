'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { useI18n } from '@/lib/i18n-context';
import { useTestimonials } from '@/lib/hooks';
import { tr } from '@/lib/i18n';
import { Container, Reveal, SectionHeading } from './primitives';
import { Button } from '@/components/ui/button';
import { avatarPlaceholder } from '@/lib/placeholder';
import { cn } from '@/lib/utils';

export function Testimonials() {
  const { t, locale } = useI18n();
  const items = useTestimonials().filter((t2) => t2.published);
  const [index, setIndex] = useState(0);
  if (items.length === 0) return null;
  const sorted = [...items].sort((a, b) => a.order - b.order);
  const current = sorted[index % sorted.length];

  return (
    <section id="testimonials" className="py-20">
      <Container>
        <SectionHeading eyebrow={t('nav.testimonials')} title={t('testimonials.title')} subtitle={t('testimonials.subtitle')} />
        <Reveal>
          <div className="relative mx-auto max-w-3xl">
            <Quote className="absolute -left-2 -top-4 h-12 w-12 text-accent/20" />
            <div className="relative overflow-hidden rounded-2xl border bg-card p-8 sm:p-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {current.rating && (
                    <div className="mb-4 flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={cn('h-4 w-4', i < (current.rating || 0) ? 'fill-amber-400 text-amber-400' : 'text-muted-foreground/30')}
                        />
                      ))}
                    </div>
                  )}
                  <p className="font-display text-lg leading-relaxed sm:text-xl">&ldquo;{tr(current.quote, locale)}&rdquo;</p>
                  <div className="mt-6 flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={current.avatarURL || avatarPlaceholder(current.author)}
                      alt={current.author}
                      className="h-12 w-12 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-semibold">{current.author}</p>
                      {current.role && current.role.en && (
                        <p className="text-sm text-muted-foreground">{tr(current.role, locale)}</p>
                      )}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {sorted.length > 1 && (
              <div className="mt-6 flex items-center justify-center gap-2">
                <Button variant="outline" size="icon" aria-label={t('projects.prev')} onClick={() => setIndex((i) => (i - 1 + sorted.length) % sorted.length)}>
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <div className="flex gap-1.5">
                  {sorted.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setIndex(i)}
                      aria-label={`${t('testimonials.goTo')} ${i + 1}`}
                      className={cn('h-2 rounded-full transition-all', i === index % sorted.length ? 'w-6 bg-accent' : 'w-2 bg-muted-foreground/30')}
                    />
                  ))}
                </div>
                <Button variant="outline" size="icon" aria-label={t('projects.next')} onClick={() => setIndex((i) => (i + 1) % sorted.length)}>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
