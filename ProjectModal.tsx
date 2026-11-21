'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Github, ExternalLink, Download, Star, Sparkles, CheckCircle2, TrendingUp, Maximize2 } from 'lucide-react';
import { useI18n } from '@/lib/i18n-context';
import { tr } from '@/lib/i18n';
import type { Project } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { InteractiveChart } from './InteractiveChart';
import { placeholderImage } from '@/lib/placeholder';
import { cn } from '@/lib/utils';

export function ProjectModal({
  projects,
  index,
  onClose,
  onNavigate,
  allowlist,
}: {
  projects: Project[];
  index: number;
  onClose: () => void;
  onNavigate: (i: number) => void;
  allowlist?: string[];
}) {
  const { t, locale } = useI18n();
  const project = projects[index];
  const dialogRef = useRef<HTMLDivElement>(null);
  const [activeImage, setActiveImage] = useState(0);
  const [isImageZoomed, setIsImageZoomed] = useState(false);

  // Focus trap + keyboard nav
  useEffect(() => {
    if (!project) return;
    const el = dialogRef.current;
    const focusables = () =>
      Array.from(
        el?.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        ) || []
      );
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        if (isImageZoomed) setIsImageZoomed(false);
        else onClose();
      } else if (e.key === 'ArrowRight' && !isImageZoomed) {
        e.preventDefault();
        onNavigate((index + 1) % projects.length);
      } else if (e.key === 'ArrowLeft' && !isImageZoomed) {
        e.preventDefault();
        onNavigate((index - 1 + projects.length) % projects.length);
      }
    };
    document.addEventListener('keydown', onKey);
    dialogRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [project, index, projects.length, onClose, onNavigate, isImageZoomed]);

  if (!project) return null;

  const gallery = project.gallery && project.gallery.length > 0
    ? project.gallery
    : project.coverURL
      ? [project.coverURL]
      : [placeholderImage(tr(project.title, locale), { w: 1200, h: 700 })];

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4 overflow-y-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Backdrop */}
        <div className="fixed inset-0 bg-black/75 backdrop-blur-md" onClick={onClose} />

        {/* Modal Dialog */}
        <motion.div
          ref={dialogRef}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-label={tr(project.title, locale)}
          className="relative z-10 flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border bg-background shadow-2xl focus:outline-none"
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 16 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Top sticky navigation bar */}
          <div className="flex items-center justify-between border-b bg-card/60 px-5 py-3.5 backdrop-blur-md shrink-0">
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                aria-label={t('projects.prev')}
                onClick={() => onNavigate((index - 1 + projects.length) % projects.length)}
                className="h-8 w-8 rounded-full"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <span className="text-xs font-semibold text-muted-foreground">
                {index + 1} / {projects.length}
              </span>
              <Button
                variant="ghost"
                size="icon"
                aria-label={t('projects.next')}
                onClick={() => onNavigate((index + 1) % projects.length)}
                className="h-8 w-8 rounded-full"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>

            <div className="flex items-center gap-2">
              {project.githubURL && (
                <Button asChild size="sm" variant="outline" className="h-8 text-xs gap-1.5 rounded-full">
                  <a href={project.githubURL} target="_blank" rel="noopener noreferrer">
                    <Github className="h-3.5 w-3.5" /> GitHub
                  </a>
                </Button>
              )}
              <Button
                variant="ghost"
                size="icon"
                aria-label={t('projects.close')}
                onClick={onClose}
                className="h-8 w-8 rounded-full hover:bg-muted"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Scrollable Content Body */}
          <div className="overflow-y-auto px-5 py-6 sm:px-8 space-y-8">
            {/* Header Title & Badges */}
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                {project.featured && (
                  <Badge className="bg-accent text-accent-foreground gap-1 text-xs px-2.5 py-0.5">
                    <Star className="h-3 w-3 fill-current" /> {t('projects.featured')}
                  </Badge>
                )}
                {project.date && (
                  <span className="text-xs font-medium text-muted-foreground">{project.date}</span>
                )}
              </div>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-foreground">
                {tr(project.title, locale)}
              </h2>
              <p className="mt-2.5 text-base sm:text-lg text-muted-foreground leading-relaxed">
                {tr(project.summary, locale)}
              </p>

              {/* Tools & domains */}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mr-1">Vositalar:</span>
                {project.tools.map((tool) => (
                  <Badge key={tool} variant="secondary" className="rounded-lg text-xs font-semibold px-2.5 py-1">
                    {t(`toolNames.${tool}`)}
                  </Badge>
                ))}
                {project.domains.map((d) => (
                  <Badge key={d} variant="outline" className="rounded-lg text-xs px-2.5 py-1 text-muted-foreground">
                    {t(`domainNames.${d}`)}
                  </Badge>
                ))}
              </div>
            </div>

            {/* UPPER 2-COLUMN SECTION: Left (APPROACH & RESULTS), Right (3 KPI CARDS) */}
            <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
              {/* Left Column: Approach & Results */}
              <div className="lg:col-span-7 space-y-5 flex flex-col justify-between">
                {/* Approach Box */}
                <div className="rounded-2xl border bg-card/60 p-5 shadow-sm space-y-2">
                  <div className="flex items-center gap-2 text-accent">
                    <Sparkles className="h-4 w-4" />
                    <h4 className="font-display text-xs font-bold uppercase tracking-wider">
                      APPROACH (Yondashuv)
                    </h4>
                  </div>
                  <p className="text-sm sm:text-base text-foreground leading-relaxed">
                    {tr(project.approach, locale)}
                  </p>
                </div>

                {/* Results Box */}
                <div className="rounded-2xl border bg-card/60 p-5 shadow-sm space-y-2">
                  <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
                    <CheckCircle2 className="h-4 w-4" />
                    <h4 className="font-display text-xs font-bold uppercase tracking-wider">
                      RESULTS (Natijalar)
                    </h4>
                  </div>
                  <p className="text-sm sm:text-base text-foreground leading-relaxed">
                    {project.results ? tr(project.results, locale) : tr(project.problem, locale)}
                  </p>
                </div>
              </div>

              {/* Right Column: 3 KPI Cards */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-3">
                {project.metrics && project.metrics.map((m, i) => (
                  <motion.div
                    key={i}
                    className="flex-1 rounded-2xl border bg-gradient-to-br from-card to-muted/30 p-5 shadow-sm flex flex-col justify-center"
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.08 }}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <div className="font-display text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
                        {m.value}
                      </div>
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent/10 text-accent">
                        <TrendingUp className="h-3.5 w-3.5" />
                      </span>
                    </div>
                    <div className="mt-1 text-sm font-semibold text-foreground">
                      {tr(m.label, locale)}
                    </div>
                    {m.delta && (
                      <div className="mt-1 text-xs text-muted-foreground font-medium">
                        {m.delta}
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>

            {/* INTERACTIVE EXPLORE THE DATA CHART SECTION */}
            {project.chart && (
              <div className="pt-2">
                <InteractiveChart chart={project.chart} />
              </div>
            )}

            {/* BOTTOM GALLERY SECTION */}
            <div className="pt-2 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-display text-base font-bold text-foreground">GALLERY</h4>
                  <p className="text-xs text-muted-foreground">Dashboardning to‘liq ko‘rinishi va skrinshotlari</p>
                </div>
                {gallery.length > 0 && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsImageZoomed(true)}
                    className="text-xs gap-1.5 rounded-full"
                  >
                    <Maximize2 className="h-3.5 w-3.5" /> Kattalashtirish
                  </Button>
                )}
              </div>

              {/* Main Gallery Showcase Frame */}
              <div
                className="group relative cursor-pointer overflow-hidden rounded-2xl border bg-card shadow-md transition-all hover:shadow-xl"
                onClick={() => setIsImageZoomed(true)}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={gallery[activeImage]}
                  alt={tr(project.title, locale)}
                  className="w-full max-h-[500px] object-contain bg-slate-950/5 transition-transform duration-500 group-hover:scale-[1.01]"
                  loading="lazy"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="rounded-full bg-background/90 px-4 py-2 text-xs font-semibold text-foreground shadow-lg backdrop-blur-sm flex items-center gap-1.5">
                    <Maximize2 className="h-3.5 w-3.5" /> To‘liq ekranda ochish
                  </span>
                </div>
              </div>

              {/* Multiple Thumbnails if available */}
              {gallery.length > 1 && (
                <div className="flex flex-wrap gap-2.5">
                  {gallery.map((g, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(i)}
                      className={cn(
                        'h-16 w-24 overflow-hidden rounded-xl border-2 transition-all',
                        i === activeImage ? 'border-accent shadow-sm scale-105' : 'border-transparent opacity-60 hover:opacity-100'
                      )}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={g} alt="" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Fullscreen Image Lightbox Zoom */}
        <AnimatePresence>
          {isImageZoomed && (
            <motion.div
              className="fixed inset-0 z-[120] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsImageZoomed(false)}
            >
              <button
                onClick={() => setIsImageZoomed(false)}
                className="absolute top-5 right-5 rounded-full bg-white/20 p-2.5 text-white hover:bg-white/30 transition-colors"
                aria-label="Close fullscreen"
              >
                <X className="h-6 w-6" />
              </button>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <motion.img
                src={gallery[activeImage]}
                alt=""
                className="max-h-[90vh] max-w-[95vw] rounded-2xl object-contain shadow-2xl"
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </AnimatePresence>
  );
}
