'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShieldCheck, Award } from 'lucide-react';
import { useI18n } from '@/lib/i18n-context';
import { useCertificates } from '@/lib/hooks';
import { tr } from '@/lib/i18n';
import { Container, Reveal, SectionHeading } from './primitives';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { placeholderImage } from '@/lib/placeholder';

export function Certificates() {
  const { t, locale } = useI18n();
  const items = useCertificates().filter((c) => c.published);
  const [lightbox, setLightbox] = useState<string | null>(null);
  if (items.length === 0) return null;
  const sorted = [...items].sort((a, b) => (b.date || '').localeCompare(a.date || ''));

  return (
    <section id="certificates" className="py-20">
      <Container>
        <SectionHeading eyebrow={t('nav.certificates')} title={t('certificates.title')} subtitle={t('certificates.subtitle')} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {sorted.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.05}>
              <div className="group overflow-hidden rounded-xl border bg-card transition-all hover:-translate-y-1 hover:shadow-lg">
                <button onClick={() => setLightbox(c.fullImageURL || c.thumbnailURL || placeholderImage(tr(c.title, locale), { w: 800, h: 600 }))} className="block w-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={c.thumbnailURL || c.fullImageURL || placeholderImage(tr(c.title, locale), { w: 800, h: 600 })}
                    alt={tr(c.title, locale)}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </button>
                <div className="p-5">
                  <div className="mb-2 flex items-start gap-2">
                    <Award className="mt-0.5 h-5 w-5 flex-shrink-0 text-accent" />
                    <h3 className="font-display font-semibold leading-tight">{tr(c.title, locale)}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">{c.issuer}</p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">
                      {t('certificates.issued')}: {c.date ? new Date(c.date).toLocaleDateString(locale === 'en' ? 'en-US' : locale === 'ru' ? 'ru-RU' : 'uz-UZ', { year: 'numeric', month: 'short' }) : ''}
                    </span>
                    {c.verifyURL && (
                      <Button asChild size="sm" variant="ghost" className="h-7 gap-1 text-xs">
                        <a href={c.verifyURL} target="_blank" rel="noreferrer">
                          <ShieldCheck className="h-3.5 w-3.5" /> {t('certificates.verify')}
                        </a>
                      </Button>
                    )}
                  </div>
                  {c.credentialId && <p className="mt-2 text-xs text-muted-foreground">ID: {c.credentialId}</p>}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <Button variant="ghost" size="icon" className="absolute right-4 top-4 text-white" aria-label={t('projects.close')} onClick={() => setLightbox(null)}>
              <X className="h-5 w-5" />
            </Button>
            <motion.img
              src={lightbox}
              alt=""
              className="max-h-[90vh] max-w-[90vw] rounded-lg object-contain"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
