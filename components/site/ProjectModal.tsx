'use client';

import { useEffect, useRef, useState } from 'react';
import { animate, motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Github, Maximize2 } from 'lucide-react';
import { useI18n } from '@/lib/i18n-context';
import { localizeChartLabel, tr } from '@/lib/i18n';
import type { Locale, Project } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { InteractiveChart } from './InteractiveChart';
import { placeholderImage } from '@/lib/placeholder';
import { cn } from '@/lib/utils';

function CountUpValue({ value }: { value: string }) {
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    const numberPattern = /-?\d[\d,]*(?:\.\d+)?/g;
    const matches: Array<{ token: string; index: number; target: number; decimals: number }> = [];
    let match: RegExpExecArray | null;

    while ((match = numberPattern.exec(value)) !== null) {
      matches.push({
        token: match[0],
        index: match.index,
        target: Number(match[0].replace(/,/g, '')),
        decimals: match[0].split('.')[1]?.length ?? 0,
      });
    }

    if (matches.length === 0) {
      setDisplayValue(value);
      return;
    }

    const formatAt = (progress: number) => {
      let output = '';
      let cursor = 0;

      for (const item of matches) {
        output += value.slice(cursor, item.index);
        const current = progress <= 0 ? 0 : item.target * progress;
        output += new Intl.NumberFormat('en-US', {
          minimumFractionDigits: item.decimals,
          maximumFractionDigits: item.decimals,
        }).format(progress >= 1 ? item.target : current);
        cursor = item.index + item.token.length;
      }

      return output + value.slice(cursor);
    };

    setDisplayValue(formatAt(0));
    const controls = animate(0, 1, {
      duration: 1.15,
      ease: 'easeOut',
      onUpdate: (progress) => setDisplayValue(formatAt(progress)),
    });

    return () => controls.stop();
  }, [value]);

  return <span>{displayValue}</span>;
}

function ProjectModalDashboard({
  project,
  locale,
  variant,
}: {
  project: Project;
  locale: Locale;
  variant: 'green' | 'teal' | 'indigo';
}) {
  const [activePoint, setActivePoint] = useState<number | null>(null);
  const series = project.chart?.series[0];
  const chartPoints = (project.chart?.data ?? []).flatMap((point) => {
    const value = series ? point[series.key] : undefined;
    return typeof value === 'number'
      ? [{ name: localizeChartLabel(point.name, locale), value }]
      : [];
  });
  const maxValue = Math.max(1, ...chartPoints.map((point) => Math.abs(point.value)));
  const colors = {
    green: {
      background: 'from-[#344624] via-[#213015] to-[#131d0b]',
      glow: 'bg-lime-300/15',
    },
    teal: {
      background: 'from-[#144243] via-[#0d2a2b] to-[#061617]',
      glow: 'bg-cyan-300/15',
    },
    indigo: {
      background: 'from-[#2b1f47] via-[#1a122e] to-[#0c0817]',
      glow: 'bg-violet-300/15',
    },
  }[variant];

  const columnsVariants = {
    hidden: { opacity: 1 },
    visible: { opacity: 1, transition: { delayChildren: 0.08, staggerChildren: 0.06 } },
  };
  const columnVariants = {
    hidden: { opacity: 0, y: 8 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
  };
  const barVariants = {
    hidden: { scaleY: 0, opacity: 0.35 },
    visible: { scaleY: 1, opacity: 0.9, transition: { duration: 0.7, ease: 'easeOut' as const } },
  };

  return (
    <div className={`relative h-full w-full overflow-hidden bg-gradient-to-br ${colors.background}`}>
      <div className={`pointer-events-none absolute -right-10 -top-14 h-56 w-56 rounded-full blur-3xl ${colors.glow}`} />
      <div className={`pointer-events-none absolute -bottom-24 -left-10 h-56 w-56 rounded-full blur-3xl ${colors.glow}`} />
      <div className="pointer-events-none absolute inset-0 opacity-[0.09] [background-image:linear-gradient(rgba(255,255,255,.55)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.55)_1px,transparent_1px)] [background-size:28px_28px]" />

      {chartPoints.length > 0 && series && (
        <motion.div
          variants={columnsVariants}
          initial="hidden"
          animate="visible"
          className="absolute inset-x-5 bottom-3 top-14 z-10 flex flex-col sm:top-16"
        >
          <div className="flex min-h-0 flex-1 items-end gap-1.5 border-b border-white/20 sm:gap-2">
            {chartPoints.map((point, index) => {
              const height = Math.max(12, (Math.abs(point.value) / maxValue) * 100);
              const isActive = activePoint === index;

              return (
                <motion.div
                  key={`${point.name}-${index}`}
                  variants={columnVariants}
                  className="relative flex h-full min-w-0 flex-1 items-end justify-center"
                >
                  <motion.button
                    type="button"
                    variants={barVariants}
                    style={{
                      height: `${height}%`,
                      transformOrigin: 'bottom',
                      background: `linear-gradient(to top, ${series.color}, rgba(255,255,255,0.9))`,
                      boxShadow: `0 0 18px ${series.color}55`,
                    }}
                    whileHover={{ y: -5, filter: 'brightness(1.25)' }}
                    whileTap={{ scale: 0.96 }}
                    onMouseEnter={() => setActivePoint(index)}
                    onMouseLeave={() => setActivePoint(null)}
                    onFocus={() => setActivePoint(index)}
                    onBlur={() => setActivePoint(null)}
                    onClick={() => setActivePoint(isActive ? null : index)}
                    aria-label={`${point.name}: ${point.value} ${tr(series.label, locale)}`}
                    aria-pressed={isActive}
                    className="relative w-full max-w-12 rounded-t-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                  >
                    {isActive && (
                      <motion.span
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="absolute bottom-full left-1/2 z-20 mb-1 -translate-x-1/2 whitespace-nowrap rounded-md border border-white/15 bg-slate-950/95 px-2 py-1 text-[9px] font-semibold text-white shadow-xl"
                      >
                        {point.name}: {point.value} {tr(series.label, locale)}
                      </motion.span>
                    )}
                  </motion.button>
                </motion.div>
              );
            })}
          </div>
          <div className="mt-1 flex h-4 gap-1.5 sm:gap-2">
            {chartPoints.map((point, index) => (
              <span
                key={`${point.name}-label-${index}`}
                className="min-w-0 flex-1 truncate text-center text-[7px] text-white/60 sm:text-[9px]"
              >
                {point.name}
              </span>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}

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
  const [imageZoom, setImageZoom] = useState(1);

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
      <motion.div
        className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4 md:p-6"
        initial={{ opacity: 0, backdropFilter: 'blur(0px)', backgroundColor: 'rgba(0,0,0,0)' }}
        animate={{ opacity: 1, backdropFilter: 'blur(12px)', backgroundColor: 'rgba(0,0,0,0.72)' }}
        exit={{ opacity: 0, backdropFilter: 'blur(0px)', backgroundColor: 'rgba(0,0,0,0)' }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onClick={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        {/* Modal Window Container */}
        <motion.div
          ref={dialogRef}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-label={tr(project.title, locale)}
          data-lenis-prevent
          onClick={(event) => event.stopPropagation()}
          className="relative z-10 max-h-[92vh] w-full max-w-4xl touch-pan-y overflow-y-auto overscroll-contain rounded-[28px] border border-border/70 bg-background shadow-2xl focus:outline-none"
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 16 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Top Showcase Graphic Banner */}
          <div className="relative h-60 w-full shrink-0 overflow-hidden sm:h-72">
            <ProjectModalDashboard project={project} locale={locale} variant={bannerVariant} />

              {/* Floating Meta Pills on Banner */}
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.08 }}
                className="absolute left-5 top-5 z-20 flex flex-wrap items-center gap-2"
              >
                <span className="rounded-full border border-white/20 bg-black/40 px-3 py-1 text-xs font-medium text-white/95 backdrop-blur-md">
                  {categoryLabel}
                </span>
                {project.date && (
                  <span className="text-xs font-medium text-white/85 px-1 drop-shadow">
                    {project.date.slice(0, 7)}
                  </span>
                )}
              </motion.div>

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
                  <motion.a
                    href={project.githubURL}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.08, color: '#5eead4', backgroundColor: 'rgba(0,0,0,0.65)' }}
                    whileTap={{ scale: 0.96 }}
                    transition={{ duration: 0.16, ease: 'easeOut', delay: 0 }}
                    className="group relative flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white shadow-md backdrop-blur-md"
                    aria-label="GitHub"
                  >
                    <Github className="h-4 w-4" />
                    <span className="pointer-events-none absolute right-0 top-full mt-2 translate-y-1 whitespace-nowrap rounded-md border border-white/15 bg-slate-950/95 px-2 py-1 text-[11px] font-medium text-white opacity-0 shadow-lg transition duration-150 ease-out group-hover:translate-y-0 group-hover:opacity-100">
                      GitHub
                    </span>
                  </motion.a>
                )}

                <motion.button
                  onClick={onClose}
                  aria-label={t('projects.close')}
                  whileHover={{ rotate: 90, scale: 1.05 }}
                  whileTap={{ scale: 0.94 }}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white shadow-md backdrop-blur-md hover:bg-black/80"
                >
                  <X className="h-4.5 w-4.5" />
                </motion.button>
              </div>
          </div>

          {/* Modal Body Content */}
          <div className="space-y-8 px-6 py-8 sm:px-10">
              {/* Title & Summary */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.12 }}
              >
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-foreground">
                  {tr(project.title, locale)}
                </h2>
                <p className="mt-2.5 text-base sm:text-lg text-muted-foreground leading-relaxed">
                  {tr(project.summary, locale)}
                </p>

                {/* Tool Badges */}
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {project.tools.map((tool, toolIndex) => (
                    <motion.span
                      key={tool}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.2 + toolIndex * 0.08 }}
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
                    </motion.span>
                  ))}
                </div>
              </motion.div>

              {/* TWO-COLUMN LAYOUT: Left (Problem / Approach / Results) vs Right (Results KPI Cards) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Column: Problem, Approach, Results */}
                <div className="lg:col-span-7 space-y-6">
                  {project.problem && (
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: 0.2 }}
                    >
                      <h4 className="font-display text-xs font-bold tracking-wider text-teal-700 dark:text-teal-400 uppercase mb-2">
                        {t('projects.problem')}
                      </h4>
                      <p className="text-sm sm:text-base text-foreground/90 leading-relaxed">
                        {tr(project.problem, locale)}
                      </p>
                    </motion.div>
                  )}

                  {project.approach && (
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: 0.28 }}
                    >
                      <h4 className="font-display text-xs font-bold tracking-wider text-teal-700 dark:text-teal-400 mb-2">
                        {t('projects.approach')}
                      </h4>
                      <p className="text-sm sm:text-base text-foreground/90 leading-relaxed">
                        {tr(project.approach, locale)}
                      </p>
                    </motion.div>
                  )}

                  {project.results && (
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: 0.36 }}
                    >
                      <h4 className="font-display text-xs font-bold tracking-wider text-teal-700 dark:text-teal-400 mb-2">
                        {t('projects.metrics')}
                      </h4>
                      <p className="text-sm sm:text-base text-foreground/90 leading-relaxed">
                        {tr(project.results, locale)}
                      </p>
                    </motion.div>
                  )}
                </div>

                {/* Right Column: Results Heading + 3 KPI Cards */}
                <div className="lg:col-span-5 space-y-4">
                  <motion.h4
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: 0.2 }}
                    className="font-display text-xs font-bold tracking-wider text-teal-700 dark:text-teal-400 uppercase"
                  >
                    {t('projects.metrics')}
                  </motion.h4>

                  {project.metrics?.map((m, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: 0.3 + i * 0.08 }}
                      whileHover={{
                        y: -3,
                        borderColor: 'rgba(13, 148, 136, 0.38)',
                        boxShadow: '0 10px 20px -15px rgba(13, 148, 136, 0.45)',
                        transition: { duration: 0.18, ease: 'easeOut', delay: 0 },
                      }}
                      whileTap={{ scale: 0.995 }}
                      className="rounded-2xl border border-[#dfe8e3] bg-[#f5f8f6] p-5 shadow-sm dark:border-border/80 dark:bg-card/60 sm:p-6"
                    >
                      <div className="font-display text-3xl sm:text-4xl font-black tracking-tight text-teal-900 dark:text-teal-300">
                        <CountUpValue value={m.value} />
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

                  {project.githubURL && (
                    <motion.a
                      href={project.githubURL}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{
                        y: -3,
                        borderColor: 'rgba(13, 148, 136, 0.38)',
                        boxShadow: '0 10px 20px -15px rgba(13, 148, 136, 0.45)',
                      }}
                      whileTap={{ scale: 0.99 }}
                      transition={{ duration: 0.16, ease: 'easeOut', delay: 0 }}
                      className="flex w-full items-center gap-2.5 rounded-2xl border border-[#dfe8e3] bg-[#f5f8f6] px-4 py-3 text-sm font-medium text-foreground shadow-sm dark:border-border/80 dark:bg-card/60"
                    >
                      <Github className="h-4 w-4" />
                      <span>GitHub</span>
                    </motion.a>
                  )}
                </div>
              </div>

              {/* INTERACTIVE EXPLORE THE DATA CHART SECTION */}
              {project.chart && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.44 }}
                  className="border-t pt-2"
                >
                  <InteractiveChart chart={project.chart} />
                </motion.div>
              )}

              {/* BOTTOM GALLERY SECTION */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.52 }}
                className="space-y-4 border-t pt-2"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-display text-base font-bold text-foreground">{t('projects.gallery')}</h4>
                    <p className="text-xs text-muted-foreground">{t('projects.galleryDescription')}</p>
                  </div>
                  {gallery.length > 0 && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setImageZoom(1);
                        setIsImageZoomed(true);
                      }}
                      className="text-xs gap-1.5 rounded-full"
                    >
                      <Maximize2 className="h-3.5 w-3.5" /> {t('projects.enlarge')}
                    </Button>
                  )}
                </div>

                {/* Main Gallery Showcase Frame */}
                <div
                  className="group relative cursor-pointer overflow-hidden rounded-2xl border bg-card shadow-md transition-all hover:shadow-xl"
                  onClick={() => {
                    setImageZoom(1);
                    setIsImageZoomed(true);
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={gallery[activeImage]}
                    alt={tr(project.title, locale)}
                    className="w-full max-h-[520px] object-contain bg-slate-950/5 transition-transform duration-500 group-hover:scale-[1.01]"
                    loading="lazy"
                  />
                  <div className="pointer-events-none absolute bottom-3 right-3 translate-y-1 rounded-full border border-white/30 bg-slate-950/65 p-2 text-white opacity-0 shadow-md backdrop-blur-sm transition duration-150 ease-out group-hover:translate-y-0 group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4" />
                  </div>
                </div>

                {/* Thumbnails */}
                {gallery.length > 1 && (
                  <div className="flex flex-wrap gap-2.5">
                    {gallery.map((g, i) => (
                      <button
                        key={i}
                        onClick={() => {
                          setActiveImage(i);
                          setImageZoom(1);
                        }}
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
              </motion.div>
          </div>
        </motion.div>

        {/* Fullscreen Image Lightbox Zoom */}
        <AnimatePresence>
          {isImageZoomed && (
            <motion.div
              className="fixed inset-0 z-[120] flex items-center justify-center overflow-hidden bg-black/90 p-4 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsImageZoomed(false)}
            >
              <div
                className="absolute left-1/2 top-5 z-10 flex -translate-x-1/2 items-center gap-1 rounded-full border border-white/20 bg-black/50 p-1 backdrop-blur-md"
                onClick={(event) => event.stopPropagation()}
                role="group"
                aria-label={t('projects.zoomControls')}
              >
                {[1, 1.5, 2].map((zoom) => (
                  <button
                    key={zoom}
                    type="button"
                    onClick={() => setImageZoom(zoom)}
                    aria-pressed={imageZoom === zoom}
                    className={cn(
                      'rounded-full px-3 py-1.5 text-xs font-semibold transition-colors',
                      imageZoom === zoom ? 'bg-white text-slate-900' : 'text-white/80 hover:bg-white/15 hover:text-white'
                    )}
                  >
                    {zoom}x
                  </button>
                ))}
              </div>
              <button
                onClick={() => setIsImageZoomed(false)}
                className="absolute top-5 right-5 rounded-full bg-white/20 p-2.5 text-white hover:bg-white/30 transition-colors"
                aria-label={t('accessibility.closeFullscreen')}
              >
                <X className="h-6 w-6" />
              </button>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <motion.img
                key={`${activeImage}-${imageZoom}`}
                src={gallery[activeImage]}
                alt={tr(project.title, locale)}
                drag={imageZoom > 1}
                dragMomentum={false}
                dragElastic={0.08}
                onClick={(event) => event.stopPropagation()}
                className={cn(
                  'max-h-[85vh] max-w-[95vw] rounded-2xl object-contain shadow-2xl',
                  imageZoom > 1 ? 'cursor-grab active:cursor-grabbing' : 'cursor-default'
                )}
                initial={{ scale: 0.9 }}
                animate={{ scale: imageZoom }}
                exit={{ scale: 0.9 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
  );
}
