'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Github, ExternalLink, Download, Star } from 'lucide-react';
import { useI18n } from '@/lib/i18n-context';
import { tr, trArray } from '@/lib/i18n';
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

  // Focus trap + keyboard nav.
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
        onClose();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        onNavigate((index + 1) % projects.length);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onNavigate((index - 1 + projects.length) % projects.length);
      } else if (e.key === 'Tab') {
        const f = focusables();
        if (f.length === 0) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    // focus the dialog container
    dialogRef.current?.focus();
    // lock body scroll
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [project, index, projects.length, onClose, onNavigate]);

  if (!project) return null;

  const gallery = project.gallery && project.gallery.length > 0
    ? project.gallery
    : project.coverURL
      ? [project.coverURL]
      : [placeholderImage(tr(project.title, locale), { w: 1200, h: 700 })];

  const embedAllowed = (url: string) => {
    if (!allowlist || allowlist.length === 0) return true;
    try {
      const host = new URL(url).hostname;
      return allowlist.some((d) => host === d || host.endsWith(`.${d}`));
    } catch {
      return false;
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
        <motion.div
          ref={dialogRef}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-label={tr(project.title, locale)}
          className="relative z-10 flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border bg-background shadow-2xl focus:outline-none"
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          transition={{ duration: 0.25 }}
        >
          {/* Top bar */}
          <div className="flex items-center justify-between border-b px-4 py-3">
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" aria-label={t('projects.prev')} onClick={() => onNavigate((index - 1 + projects.length) % projects.length)}>
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <span className="text-sm text-muted-foreground">{index + 1} / {projects.length}</span>
              <Button variant="ghost" size="icon" aria-label={t('projects.next')} onClick={() => onNavigate((index + 1) % projects.length)}>
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
            <Button variant="ghost" size="icon" aria-label={t('projects.close')} onClick={onClose}>
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Scrollable body */}
          <div className="overflow-y-auto px-4 py-6 sm:px-6">
            {/* Cover */}
            <div className="relative mb-6 overflow-hidden rounded-xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={gallery[activeImage]} alt={tr(project.title, locale)} className="aspect-video w-full object-cover" />
              {project.featured && (
                <Badge className="absolute left-3 top-3 gap-1">
                  <Star className="h-3 w-3 fill-current" /> {t('projects.featured')}
                </Badge>
              )}
            </div>

            {gallery.length > 1 && (
              <div className="mb-6 flex flex-wrap gap-2">
                {gallery.map((g, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={cn('h-16 w-24 overflow-hidden rounded-md border-2 transition-colors', i === activeImage ? 'border-accent' : 'border-transparent opacity-70 hover:opacity-100')}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={g} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            <h3 className="font-display text-2xl font-bold sm:text-3xl">{tr(project.title, locale)}</h3>
            <p className="mt-2 text-muted-foreground">{tr(project.summary, locale)}</p>

            {/* Tool + domain badges */}
            <div className="mt-4 flex flex-wrap gap-2">
              {project.tools.map((tool) => (
                <Badge key={tool} variant="secondary">{t(`toolNames.${tool}`)}</Badge>
              ))}
              {project.domains.map((d) => (
                <Badge key={d} variant="outline">{t(`domainNames.${d}`)}</Badge>
              ))}
            </div>

            {/* Metrics */}
            {project.metrics && project.metrics.length > 0 && (
              <div className="mt-6">
                <h4 className="mb-3 font-display text-sm font-semibold uppercase tracking-wide text-muted-foreground">{t('projects.metrics')}</h4>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {project.metrics.map((m, i) => (
                    <motion.div
                      key={i}
                      className="rounded-xl border bg-card p-4 text-center"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + i * 0.08 }}
                    >
                      <div className="font-display text-2xl font-bold text-accent">{m.value}</div>
                      <div className="mt-1 text-xs text-muted-foreground">{tr(m.label, locale)}</div>
                      {m.delta && <div className="mt-1 text-xs font-medium text-green-600 dark:text-green-400">{m.delta}</div>}
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* Problem / Approach */}
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div>
                <h4 className="mb-2 font-display text-sm font-semibold uppercase tracking-wide text-muted-foreground">{t('projects.problem')}</h4>
                <p className="text-sm leading-relaxed text-muted-foreground">{tr(project.problem, locale)}</p>
              </div>
              <div>
                <h4 className="mb-2 font-display text-sm font-semibold uppercase tracking-wide text-muted-foreground">{t('projects.approach')}</h4>
                <p className="text-sm leading-relaxed text-muted-foreground">{tr(project.approach, locale)}</p>
              </div>
            </div>

            {/* Interactive chart */}
            {project.chart && project.chart.data && project.chart.series && project.chart.series.length > 0 && (
              <div className="mt-6">
                <InteractiveChart chart={project.chart} />
              </div>
            )}

            {/* Embed */}
            {project.embedURL && embedAllowed(project.embedURL) && (
              <div className="mt-6">
                <h4 className="mb-3 font-display text-sm font-semibold uppercase tracking-wide text-muted-foreground">{t('projects.dashboard')}</h4>
                <div className="aspect-video w-full overflow-hidden rounded-xl border">
                  <iframe src={project.embedURL} title={tr(project.title, locale)} className="h-full w-full" loading="lazy" />
                </div>
              </div>
            )}

            {/* Action buttons */}
            <div className="mt-8 flex flex-wrap gap-3">
              {project.githubURL && (
                <Button asChild variant="outline">
                  <a href={project.githubURL} target="_blank" rel="noreferrer">
                    <Github className="mr-1 h-4 w-4" /> {t('projects.github')}
                  </a>
                </Button>
              )}
              {project.liveURL && (
                <Button asChild>
                  <a href={project.liveURL} target="_blank" rel="noreferrer">
                    <ExternalLink className="mr-1 h-4 w-4" /> {t('projects.liveDemo')}
                  </a>
                </Button>
              )}
              {project.fileURL && (
                <Button asChild variant="outline">
                  <a href={project.fileURL} target="_blank" rel="noreferrer" download>
                    <Download className="mr-1 h-4 w-4" /> {t('projects.downloadFile')}
                  </a>
                </Button>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
