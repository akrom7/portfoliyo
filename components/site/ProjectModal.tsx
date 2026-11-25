'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Github, Maximize2 } from 'lucide-react';
import { useI18n } from '@/lib/i18n-context';
import { tr } from '@/lib/i18n';
import type { Project } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { InteractiveChart } from './InteractiveChart';
import { ProjectBannerGraphic } from './ProjectBannerGraphic';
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

  const bannerVariant = index === 0 ? 'green' : index === 1 ? 'teal' : 'indigo';
  const categoryLabel = project?.domains[0] ? t(`domainNames.${project.domains[0]}`) : t('projects.analytics');

  // Focus trap + keyboard navigation
  useEffect(() => {
    if (!project) return;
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
        className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-y-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Backdrop */}
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md" onClick={onClose} />

        {/* Modal Window Container */}
        <motion.div
          ref={dialogRef}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-label={tr(project.title, locale)}
          className="relative z-10 flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-[28px] border border-border/70 bg-background shadow-2xl focus:outline-none"
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Scrollable Container enclosing Banner & Content */}
          <div className="overflow-y-auto">
            {/* Top Showcase Graphic Banner */}
            <div className="relative h-60 sm:h-72 w-full overflow-hidden shrink-0">
              <ProjectBannerGraphic
                variant={bannerVariant}
                dashboard={project.id === 'project-aviatickets' ? 'aviatickets' : project.id === 'project-employee-kpi' ? 'employee-kpi' : undefined}
                imageURL={project.id === 'project-credit-portfolio' ? project.coverURL : undefined}
                className="h-full w-full"
              />

              {/* Floating Meta Pills on Banner */}
              <div className="absolute left-5 top-5 z-20 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-black/40 border border-white/20 px-3 py-1 text-xs font-medium text-white/95 backdrop-blur-md">
                  {categoryLabel}
                </span>
                {project.date && (
                  <span className="text-xs font-medium text-white/85 px-1 drop-shadow">
                    {project.date.slice(0, 7)}
                  </span>
                )}
              </div>

              {/* Top-Right Action Controls (Nav, GitHub, Close) */}
              <div className="absolute right-5 top-5 z-20 flex items-center gap-2">
                <div className="hidden sm:flex items-center gap-1 rounded-full bg-black/40 border border-white/20 px-2 py-1 backdrop-blur-md text-white text-xs">
                  <button
                    onClick={() => onNavigate((index - 1 + projects.length) % projects.length)}
                    aria-label={t('projects.prev')}
                    className="hover:text-teal-300 transition-colors p-0.5"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <span className="px-1 text-[11px] font-semibold">{index + 1} / {projects.length}</span>
                  <button
                    onClick={() => onNavigate((index + 1) % projects.length)}
                    aria-label={t('projects.next')}
                    className="hover:text-teal-300 transition-colors p-0.5"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                {project.githubURL && (
                  <a
                    href={project.githubURL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-black/40 border border-white/20 text-white backdrop-blur-md hover:bg-black/60 hover:scale-105 transition-all shadow-md"
                    aria-label={t('contact.github')}
                  >
                    <Github className="h-4 w-4" />
                  </a>
                )}

                <button
                  onClick={onClose}
                  aria-label={t('projects.close')}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-black/50 border border-white/20 text-white backdrop-blur-md hover:bg-black/80 hover:scale-105 transition-all shadow-md"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>
            </div>

            {/* Modal Body Content */}
            <div className="px-6 py-8 sm:px-10 space-y-8">
              {/* Title & Summary */}
              <div>
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-foreground">
                  {tr(project.title, locale)}
                </h2>
                <p className="mt-2.5 text-base sm:text-lg text-muted-foreground leading-relaxed">
                  {tr(project.summary, locale)}
                </p>

                {/* Tool Badges */}
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className={cn(
                        'rounded-full px-3.5 py-1 text-xs font-semibold border transition-colors',
                        tool === 'powerbi'
                          ? 'bg-amber-100 text-amber-900 border-amber-200/90 dark:bg-amber-950/40 dark:text-amber-200 dark:border-amber-900/40'
                          : tool === 'sql'
                          ? 'bg-sky-100 text-sky-900 border-sky-200/90 dark:bg-sky-950/40 dark:text-sky-200 dark:border-sky-900/40'
                          : tool === 'excel'
                          ? 'bg-emerald-100 text-emerald-900 border-emerald-200/90 dark:bg-emerald-950/40 dark:text-emerald-200 dark:border-emerald-900/40'
                          : 'bg-muted text-muted-foreground border-border'
                      )}
                    >
                      {t(`toolNames.${tool}`)}
                    </span>
                  ))}
                </div>
              </div>

              {/* TWO-COLUMN LAYOUT: Left (Problem / Approach / Results) vs Right (Results KPI Cards) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Column: Problem, Approach, Results */}
                <div className="lg:col-span-7 space-y-6">
                  {project.problem && (
                    <div>
                      <h4 className="font-display text-xs font-bold tracking-wider text-teal-700 dark:text-teal-400 uppercase mb-2">
                        {t('projects.problem')}
                      </h4>
                      <p className="text-sm sm:text-base text-foreground/90 leading-relaxed">
                        {tr(project.problem, locale)}
                      </p>
                    </div>
                  )}

                  {project.approach && (
                    <div>
                      <h4 className="font-display text-xs font-bold tracking-wider text-teal-700 dark:text-teal-400 mb-2">
                        {t('projects.approach')}
                      </h4>
                      <p className="text-sm sm:text-base text-foreground/90 leading-relaxed">
                        {tr(project.approach, locale)}
                      </p>
                    </div>
                  )}

                  {project.results && (
                    <div>
                      <h4 className="font-display text-xs font-bold tracking-wider text-teal-700 dark:text-teal-400 mb-2">
                        {t('projects.metrics')}
                      </h4>
                      <p className="text-sm sm:text-base text-foreground/90 leading-relaxed">
                        {tr(project.results, locale)}
                      </p>
                    </div>
                  )}
                </div>

                {/* Right Column: Results Heading + 3 KPI Cards */}
                <div className="lg:col-span-5 space-y-4">
                  <h4 className="font-display text-xs font-bold tracking-wider text-teal-700 dark:text-teal-400 uppercase">
                    {t('projects.metrics')}
                  </h4>

                  {project.metrics?.map((m, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: 0.12 + i * 0.08 }}
                      className="rounded-2xl border border-border/80 bg-slate-50/70 dark:bg-card/60 p-5 sm:p-6 shadow-sm hover:border-teal-600/40 hover:shadow-md transition-all"
                    >
                      <div className="font-display text-3xl sm:text-4xl font-black tracking-tight text-teal-900 dark:text-teal-300">
                        {m.value}
                      </div>
                      <div className="mt-2 text-sm font-semibold text-foreground">
                        {tr(m.label, locale)}
                      </div>
                      {(tr(m.deltaLocalized, locale) || m.delta) && (
                        <div className="mt-0.5 text-xs text-muted-foreground">
                          {tr(m.deltaLocalized, locale) || m.delta}
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* INTERACTIVE EXPLORE THE DATA CHART SECTION */}
              {project.chart && (
                <div className="pt-2 border-t">
                  <InteractiveChart chart={project.chart} />
                </div>
              )}

              {/* BOTTOM GALLERY SECTION */}
              <div className="pt-2 border-t space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-display text-base font-bold text-foreground">{t('projects.gallery')}</h4>
                    <p className="text-xs text-muted-foreground">{t('projects.galleryDescription')}</p>
                  </div>
                  {gallery.length > 0 && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setIsImageZoomed(true)}
                      className="text-xs gap-1.5 rounded-full"
                    >
                      <Maximize2 className="h-3.5 w-3.5" /> {t('projects.enlarge')}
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
                    className="w-full max-h-[520px] object-contain bg-slate-950/5 transition-transform duration-500 group-hover:scale-[1.01]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="rounded-full bg-background/90 px-4 py-2 text-xs font-semibold text-foreground shadow-lg backdrop-blur-sm flex items-center gap-1.5">
                      <Maximize2 className="h-3.5 w-3.5" /> {t('projects.openFullscreen')}
                    </span>
                  </div>
                </div>

                {/* Thumbnails */}
                {gallery.length > 1 && (
                  <div className="flex flex-wrap gap-2.5">
                    {gallery.map((g, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveImage(i)}
                        className={cn(
                          'h-16 w-24 overflow-hidden rounded-xl border-2 transition-all',
                          i === activeImage ? 'border-teal-600 shadow-sm scale-105' : 'border-transparent opacity-60 hover:opacity-100'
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
                aria-label={t('accessibility.closeFullscreen')}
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
