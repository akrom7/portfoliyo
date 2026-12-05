'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  ChevronLeft,
  ChevronRight,
  Clock3,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n-context';
import { useCertificates } from '@/lib/hooks';
import { applyUzbekOrthography, tr } from '@/lib/i18n';
import { initialCertificates } from '@/lib/initial-data';
import type { Certificate } from '@/lib/types';
import { Container, SectionHeading } from './primitives';
import { Button } from '@/components/ui/button';
import { placeholderImage } from '@/lib/placeholder';

function getCertificateImage(certificate: Certificate, locale: 'en' | 'ru' | 'uz') {
  if (certificate.comingSoon) return null;
  return certificate.fullImageURL
    || certificate.thumbnailURL
    || placeholderImage(tr(certificate.title, locale), { w: 1000, h: 700 });
}

function formatCertificateDate(date: string, locale: 'en' | 'ru' | 'uz') {
  if (!date) return '';
  const parsedDate = new Date(`${date}T00:00:00`);
  if (locale === 'uz') {
    const months = [
      'yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun',
      'iyul', 'avgust', 'sentyabr', 'oktyabr', 'noyabr', 'dekabr',
    ];
    return applyUzbekOrthography(
      `${parsedDate.getDate()}-${months[parsedDate.getMonth()]} ${parsedDate.getFullYear()}`
    );
  }
  return parsedDate.toLocaleDateString(locale === 'en' ? 'en-US' : 'ru-RU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function Certificates() {
  const { t, locale } = useI18n();
  const liveCertificates = useCertificates();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [zoom, setZoom] = useState(1);
  const imageViewerRef = useRef<HTMLDivElement>(null);
  const localById = new Map(initialCertificates.map((certificate) => [certificate.id, certificate]));
  const liveIds = new Set(liveCertificates.map((certificate) => certificate.id));
  const certificates = [
    ...liveCertificates.map((certificate) => {
      const local = localById.get(certificate.id);
      if (!local) return certificate;
      if (local.comingSoon) return local;
      return {
        ...certificate,
        ...local,
        verifyURL: certificate.verifyURL || local.verifyURL,
        credentialId: certificate.credentialId || local.credentialId,
        thumbnailURL: local.thumbnailURL || certificate.thumbnailURL,
        fullImageURL: local.fullImageURL || certificate.fullImageURL,
      };
    }),
    ...initialCertificates.filter((certificate) => !liveIds.has(certificate.id)),
  ];
  const sorted = certificates
    .filter((certificate) => certificate.published)
    .sort((a, b) => {
      if (a.comingSoon) return 1;
      if (b.comingSoon) return -1;
      return (b.date || '').localeCompare(a.date || '');
    });
  const selected = selectedIndex === null ? null : sorted[selectedIndex] ?? null;

  const isLightboxOpen = selectedIndex !== null;

  useEffect(() => {
    if (!isLightboxOpen) return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousRootOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousRootOverflow;
    };
  }, [isLightboxOpen]);

  useEffect(() => {
    if (selectedIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedIndex(null);
      if (event.key === 'ArrowLeft') {
        setSelectedIndex((current) => current === null ? null : (current - 1 + sorted.length) % sorted.length);
        setZoom(1);
      }
      if (event.key === 'ArrowRight') {
        setSelectedIndex((current) => current === null ? null : (current + 1) % sorted.length);
        setZoom(1);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedIndex, sorted.length]);

  useEffect(() => {
    if (!isLightboxOpen || selected?.comingSoon) return;

    const viewer = imageViewerRef.current;
    if (!viewer) return;

    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      event.stopPropagation();
      if (event.deltaY !== 0) {
        setZoom((current) => Math.max(1, Math.min(2, current + (event.deltaY < 0 ? 0.1 : -0.1))));
      }
    };

    viewer.addEventListener('wheel', onWheel, { passive: false });
    return () => viewer.removeEventListener('wheel', onWheel);
  }, [isLightboxOpen, selected?.comingSoon]);

  if (sorted.length === 0) return null;

  const openCertificate = (index: number) => {
    setZoom(1);
    setSelectedIndex(index);
  };
  const navigate = (direction: -1 | 1) => {
    setSelectedIndex((current) => current === null ? null : (current + direction + sorted.length) % sorted.length);
    setZoom(1);
  };

  return (
    <section id="certificates" className="py-20">
      <Container>
        <SectionHeading eyebrow={t('nav.certificates')} title={t('certificates.title')} subtitle={t('certificates.subtitle')} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {sorted.map((certificate, index) => {
            const image = getCertificateImage(certificate, locale);
            const title = tr(certificate.title, locale);

            return (
              <motion.article
                key={certificate.id}
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.72, delay: Math.min(index * 0.09, 0.36), ease: 'easeOut' }}
                whileHover={{
                  y: -4,
                  scale: 1.015,
                  rotateX: 1.5,
                  rotateY: -1,
                  transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] },
                }}
                whileTap={{ scale: 0.99, transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] } }}
                style={{ transformPerspective: 1000 }}
                className="group relative overflow-hidden rounded-2xl border border-border/80 bg-card shadow-sm transition-shadow hover:shadow-xl"
              >
                <button
                  type="button"
                  onClick={() => openCertificate(index)}
                  aria-label={certificate.comingSoon ? t('certificates.openStatus') : t('certificates.viewDocument')}
                  className="relative block aspect-[4/3] w-full overflow-hidden bg-muted/40 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset"
                >
                  {certificate.comingSoon ? (
                    <div className="relative flex h-full flex-col items-center justify-center gap-4 overflow-hidden border-b border-dashed border-accent/40 bg-gradient-to-br from-accent/5 via-background to-accent/10 p-6 text-center">
                      <div className="absolute inset-3 rounded-xl border border-dashed border-accent/25" />
                      <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10 text-accent shadow-inner">
                        <Sparkles className="h-8 w-8" />
                      </span>
                      <span className="relative flex flex-wrap justify-center gap-2">
                        <span className="rounded-full border border-accent/20 bg-background/80 px-3 py-1 text-xs font-semibold text-accent">
                          {t('certificates.inProgress')}
                        </span>
                        <span className="rounded-full border border-dashed border-accent/30 bg-background/80 px-3 py-1 text-xs font-semibold text-muted-foreground">
                          {t('certificates.comingSoon')}
                        </span>
                      </span>
                    </div>
                  ) : (
                    <>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <motion.img
                        layoutId={`certificate-image-${certificate.id}`}
                        src={image!}
                        alt={title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        loading="lazy"
                      />
                      <span className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-100" />
                    </>
                  )}
                  <span className="pointer-events-none absolute inset-y-0 -left-1/2 z-10 w-1/2 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[300%]" />
                </button>

                <div className="p-5">
                  <div className="mb-2 flex items-start gap-2">
                    {certificate.comingSoon
                      ? <Clock3 className="mt-0.5 h-5 w-5 flex-shrink-0 text-accent" />
                      : <Award className="mt-0.5 h-5 w-5 flex-shrink-0 text-accent" />}
                    <h3 className="font-display font-semibold leading-tight">{title}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {tr(certificate.issuerLocalized, locale) || certificate.issuer}
                  </p>
                  <div className="mt-3 flex min-h-8 items-center justify-between gap-2">
                    {certificate.comingSoon ? (
                      <span className="text-xs font-medium text-accent">{t('certificates.comingSoon')}</span>
                    ) : (
                      <span className="text-xs text-muted-foreground">
                        {certificate.date
                          ? `${t('certificates.issued')}: ${formatCertificateDate(certificate.date, locale)}`
                          : ''}
                      </span>
                    )}
                    {certificate.verifyURL && (
                      <Button asChild size="sm" variant="ghost" className="h-7 gap-1 text-xs">
                        <a href={certificate.verifyURL} target="_blank" rel="noopener noreferrer">
                          <ShieldCheck className="h-3.5 w-3.5" /> {t('certificates.verify')}
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
                <span className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/0 transition duration-300 group-hover:ring-white/30" />
              </motion.article>
            );
          })}
        </div>
      </Container>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-[120] flex items-center justify-center overscroll-none bg-slate-950/85 p-3 backdrop-blur-md sm:p-6"
            initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            animate={{ opacity: 1, backdropFilter: 'blur(12px)' }}
            exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            onClick={() => setSelectedIndex(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={tr(selected.title, locale)}
              data-lenis-prevent
              className="relative flex max-h-[94vh] w-full max-w-6xl flex-col overscroll-contain overflow-y-auto rounded-2xl border border-white/15 bg-background/95 shadow-2xl"
              initial={{ opacity: 0, scale: 0.92, y: 18, rotateX: 2 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ type: 'spring', stiffness: 260, damping: 26, mass: 0.8 }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="sticky top-0 z-20 flex items-center justify-between border-b border-border/70 bg-background/80 px-4 py-3 backdrop-blur-md sm:px-6">
                <div className="min-w-0 pr-4">
                  <p className="truncate text-sm font-semibold text-foreground">{tr(selected.title, locale)}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {tr(selected.issuerLocalized, locale) || selected.issuer}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label={t('projects.close')}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border bg-background text-foreground transition hover:rotate-90 hover:bg-muted"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div
                ref={imageViewerRef}
                className="relative flex min-h-[280px] flex-1 items-center justify-center overscroll-none overflow-hidden bg-slate-950/5 p-3 sm:min-h-[420px] sm:p-6"
              >
                {selectedIndex !== null && sorted.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => navigate(-1)}
                      aria-label={t('certificates.previous')}
                      className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white shadow-lg backdrop-blur transition hover:scale-105 hover:bg-black/70"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate(1)}
                      aria-label={t('certificates.next')}
                      className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white shadow-lg backdrop-blur transition hover:scale-105 hover:bg-black/70"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}

                {selected.comingSoon ? (
                  <div className="flex max-w-lg flex-col items-center gap-5 px-10 py-12 text-center">
                    <span className="flex h-20 w-20 items-center justify-center rounded-3xl bg-accent/10 text-accent">
                      <Sparkles className="h-10 w-10" />
                    </span>
                    <div className="flex flex-wrap justify-center gap-2">
                      <span className="rounded-full border border-accent/20 bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
                        {t('certificates.inProgress')}
                      </span>
                      <span className="rounded-full border border-dashed border-accent/30 px-3 py-1 text-xs font-semibold text-muted-foreground">
                        {t('certificates.comingSoon')}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {tr(selected.description, locale) || t('certificates.comingSoonDescription')}
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="absolute left-1/2 top-4 z-10 flex -translate-x-1/2 items-center gap-1 rounded-full border border-white/20 bg-slate-950/70 p-1 shadow-lg backdrop-blur">
                      {[1, 1.5, 2].map((scale) => (
                        <button
                          key={scale}
                          type="button"
                          aria-pressed={zoom === scale}
                          onClick={() => setZoom(scale)}
                          className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                            zoom === scale ? 'bg-white text-slate-950' : 'text-white/80 hover:bg-white/15 hover:text-white'
                          }`}
                        >
                          {scale}x
                        </button>
                      ))}
                    </div>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={selected.id}
                        layoutId={`certificate-image-${selected.id}`}
                        src={getCertificateImage(selected, locale)!}
                        alt={tr(selected.title, locale)}
                        drag={zoom > 1}
                        dragConstraints={{ left: -260, right: 260, top: -180, bottom: 180 }}
                        dragElastic={0.08}
                        dragMomentum={false}
                        animate={{ scale: zoom, rotate: 0 }}
                        initial={{ opacity: 0, scale: 0.92, rotate: -1.5 }}
                        exit={{ opacity: 0, scale: 0.95, rotate: 1 }}
                        transition={{ type: 'spring', stiffness: 240, damping: 25 }}
                        className={`max-h-[68vh] max-w-full rounded-lg object-contain shadow-2xl ${
                          zoom > 1 ? 'cursor-grab active:cursor-grabbing' : 'cursor-zoom-in'
                        }`}
                      />
                    </AnimatePresence>
                  </>
                )}
              </div>

              <div className="border-t border-border/70 bg-background/90 px-5 py-4 sm:px-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="font-display text-sm font-semibold text-foreground">{tr(selected.title, locale)}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {tr(selected.issuerLocalized, locale) || selected.issuer}
                      {selected.date ? ` · ${formatCertificateDate(selected.date, locale)}` : ''}
                    </p>
                    {selected.description && (
                      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                        {tr(selected.description, locale)}
                      </p>
                    )}
                  </div>
                  {selectedIndex !== null && sorted.length > 1 && (
                    <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
                      {selectedIndex + 1} / {sorted.length}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
