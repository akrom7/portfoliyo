'use client';

import { forwardRef, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, LayoutGrid, List, X, ArrowUpRight, BarChart2, Github } from 'lucide-react';
import { useI18n } from '@/lib/i18n-context';
import { useProjects, useSettings } from '@/lib/hooks';
import { localizeChartLabel, tr } from '@/lib/i18n';
import type { Locale, Project, ProjectTool, ProjectDomain } from '@/lib/types';
import { Container, Reveal, SectionHeading } from './primitives';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ProjectModal } from './ProjectModal';
import { ProjectBannerGraphic } from './ProjectBannerGraphic';
import { placeholderImage } from '@/lib/placeholder';
import { cn } from '@/lib/utils';

const tools: ProjectTool[] = ['excel', 'powerbi', 'sql', 'python', 'tableau', 'sheets'];
const domains: ProjectDomain[] = ['finance', 'retail', 'hr', 'education', 'marketing'];

export function Projects() {
  const { t, locale } = useI18n();
  const all = useProjects().filter((p) => p.published);
  const { settings } = useSettings();

  const [query, setQuery] = useState('');
  const [toolFilter, setToolFilter] = useState<ProjectTool[]>([]);
  const [domainFilter, setDomainFilter] = useState<ProjectDomain[]>([]);
  const [sort, setSort] = useState<'newest' | 'impact' | 'az'>('newest');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [modalIndex, setModalIndex] = useState<number | null>(null);

  const filtered = useMemo(() => {
    let list = [...all];
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter((p) =>
        tr(p.title, locale).toLowerCase().includes(q) ||
        tr(p.summary, locale).toLowerCase().includes(q) ||
        p.tools.some((tool) => t(`toolNames.${tool}`).toLowerCase().includes(q))
      );
    }
    if (toolFilter.length) list = list.filter((p) => toolFilter.some((tt) => p.tools.includes(tt)));
    if (domainFilter.length) list = list.filter((p) => domainFilter.some((d) => p.domains.includes(d)));
    if (sort === 'newest') list.sort((a, b) => (b.date || '').localeCompare(a.date || '') || a.order - b.order);
    else if (sort === 'impact') list.sort((a, b) => (b.impactScore || 0) - (a.impactScore || 0) || a.order - b.order);
    else list.sort((a, b) => tr(a.title, locale).localeCompare(tr(b.title, locale)));
    // featured always first
    list.sort((a, b) => Number(b.featured ?? false) - Number(a.featured ?? false));
    return list;
  }, [all, query, toolFilter, domainFilter, sort, locale, t]);

  if (all.length === 0) return null;

  const toggle = <T,>(arr: T[], v: T): T[] => arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v];
  const clearFilters = () => { setQuery(''); setToolFilter([]); setDomainFilter([]); };
  const hasFilters = query || toolFilter.length || domainFilter.length;

  return (
    <section id="projects" className="py-20">
      <Container>
        <SectionHeading eyebrow={t('nav.projects')} title={t('projects.title')} subtitle={t('projects.subtitle')} />

        {/* Controls */}
        <Reveal>
          <div className="mb-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative max-w-sm flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('projects.search')}
                className="pl-9"
                aria-label={t('projects.search')}
              />
            </div>
            <div className="flex items-center gap-2">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as typeof sort)}
                aria-label={t('projects.sort')}
                className="h-9 rounded-md border bg-background px-3 text-sm"
              >
                <option value="newest">{t('projects.sortNewest')}</option>
                <option value="impact">{t('projects.sortImpact')}</option>
                <option value="az">{t('projects.sortAz')}</option>
              </select>
              <div className="flex rounded-md border">
                <Button variant={view === 'grid' ? 'secondary' : 'ghost'} size="icon" aria-label={t('projects.gridView')} onClick={() => setView('grid')} className="rounded-r-none">
                  <LayoutGrid className="h-4 w-4" />
                </Button>
                <Button variant={view === 'list' ? 'secondary' : 'ghost'} size="icon" aria-label={t('projects.listView')} onClick={() => setView('list')} className="rounded-l-none">
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Filter chips */}
        <Reveal delay={0.05}>
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-muted-foreground">{t('projects.filterTools')}:</span>
            {tools.map((tt) => (
              <Chip key={tt} active={toolFilter.includes(tt)} onClick={() => setToolFilter((p) => toggle(p, tt))}>
                {t(`toolNames.${tt}`)}
              </Chip>
            ))}
          </div>
          <div className="mb-6 flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-muted-foreground">{t('projects.filterDomains')}:</span>
            {domains.map((d) => (
              <Chip key={d} active={domainFilter.includes(d)} onClick={() => setDomainFilter((p) => toggle(p, d))}>
                {t(`domainNames.${d}`)}
              </Chip>
            ))}
            {hasFilters && (
              <Button variant="ghost" size="sm" onClick={clearFilters} className="ml-2 h-7 gap-1 text-xs">
                <X className="h-3 w-3" /> {t('projects.clearFilters')}
              </Button>
            )}
          </div>
        </Reveal>

        {filtered.length === 0 ? (
          <p className="py-12 text-center text-muted-foreground">{t('projects.noResults')}</p>
        ) : (
          <motion.div layout className={cn('grid gap-6', view === 'grid' ? 'sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1')}>
            <AnimatePresence mode="popLayout">
              {filtered.map((p, i) => (
                <ProjectCard
                  key={p.id}
                  project={p}
                  view={view}
                  index={i}
                  onOpen={() => setModalIndex(i)}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </Container>

      <AnimatePresence>
        {modalIndex !== null && (
          <ProjectModal
            key="project-modal"
            projects={filtered}
            index={modalIndex}
            onClose={() => setModalIndex(null)}
            onNavigate={setModalIndex}
            allowlist={settings?.iframeAllowlist}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'rounded-full border px-3 py-1 text-xs font-medium transition-colors',
        active ? 'border-accent bg-accent text-accent-foreground' : 'border-border bg-background text-muted-foreground hover:border-accent/50 hover:text-foreground'
      )}
    >
      {children}
    </button>
  );
}

const ProjectCard = forwardRef<
  HTMLDivElement,
  { project: Project; view: 'grid' | 'list'; index: number; onOpen: () => void }
>(function ProjectCard({ project, view, index, onOpen }, ref) {
  const { t, locale } = useI18n();
  const bannerVariant = index === 0 ? 'green' : index === 1 ? 'teal' : 'indigo';
  const categoryLabel = project.domains[0] ? t(`domainNames.${project.domains[0]}`) : t('projects.analytics');
  return (
    <motion.div
      ref={ref}
      layout
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 'some' }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2, ease: 'easeOut' } }}
      transition={{
        opacity: { duration: 0.6, delay: Math.min(index * 0.08, 0.24), ease: 'easeOut' },
        y: { duration: 0.6, delay: Math.min(index * 0.08, 0.24), ease: 'easeOut' },
        scale: { duration: 0.6, delay: Math.min(index * 0.08, 0.24), ease: 'easeOut' },
        layout: { duration: 0.25, ease: 'easeOut' },
      }}
      className={cn(
        'project-card group relative overflow-hidden rounded-3xl border bg-card text-left transition-all hover:-translate-y-1.5 hover:shadow-2xl hover:border-teal-600/40 flex flex-col',
        view === 'list' && 'sm:flex-row'
      )}
    >
      <button
        type="button"
        onClick={onOpen}
        aria-label={`${t('projects.openProject')}: ${tr(project.title, locale)}`}
        className="absolute inset-0 z-10 rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-600"
      />
      <div className="pointer-events-none relative z-20 flex flex-1 flex-col">
        {/* Top Graphic Showcase Header */}
        <div className={cn('relative overflow-hidden w-full', view === 'list' ? 'sm:w-80 sm:shrink-0 h-64' : 'h-64 sm:h-72')}>
          <ProjectBannerGraphic
            variant={bannerVariant}
            imageURL={project.coverURL}
            className="h-full w-full"
          />
          <ProjectDashboardPreview project={project} locale={locale} onOpen={onOpen} />

          {project.metrics && project.metrics.length > 0 && (
            <div className="absolute inset-x-4 bottom-4 z-10">
              <p className="text-[10px] font-bold uppercase tracking-wider text-white/80 mb-1.5 drop-shadow">
                {t('projects.keyMetrics')}
              </p>
              <div className="grid grid-cols-3 gap-2">
                {project.metrics.slice(0, 3).map((m, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-white/20 bg-black/45 p-2.5 backdrop-blur-md text-white shadow-sm"
                  >
                    <div className="font-display text-sm sm:text-base font-extrabold text-white leading-tight">
                      {m.value}
                    </div>
                    <div className="text-[10px] text-white/80 truncate mt-0.5">
                      {tr(m.label, locale)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Bottom Info Section */}
        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 bg-card">
          <div>
            {/* Category, Date & Arrow Button */}
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-muted-foreground">
                {categoryLabel} {project.date ? `· ${project.date.slice(0, 7)}` : ''}
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-700 text-white shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:bg-teal-600">
                <ArrowUpRight className="h-5 w-5" />
              </span>
            </div>

            {/* Project Title */}
            <h3 className="font-display text-xl sm:text-2xl font-bold leading-tight text-foreground mt-2 group-hover:text-teal-700 dark:group-hover:text-teal-400 transition-colors">
              {tr(project.title, locale)}
            </h3>

            {/* Summary */}
            <p className="mt-2 line-clamp-2 text-sm text-muted-foreground leading-relaxed">
              {tr(project.summary, locale)}
            </p>
          </div>

          {/* Tool Badges + Explore Pill */}
          <div className="mt-4 flex flex-wrap items-center gap-2 pt-2 border-t">
            {project.tools.slice(0, 3).map((tool) => (
              <span
                key={tool}
                className={cn(
                  'rounded-full px-3 py-1 text-xs font-medium border',
                  tool === 'powerbi'
                    ? 'bg-amber-100 text-amber-900 border-amber-200/80 dark:bg-amber-950/40 dark:text-amber-200 dark:border-amber-900/40'
                    : tool === 'sql'
                    ? 'bg-sky-100 text-sky-900 border-sky-200/80 dark:bg-sky-950/40 dark:text-sky-200 dark:border-sky-900/40'
                    : 'bg-emerald-100 text-emerald-900 border-emerald-200/80 dark:bg-emerald-950/40 dark:text-emerald-200 dark:border-emerald-900/40'
                )}
              >
                {t(`toolNames.${tool}`)}
              </span>
            ))}

            {project.chart && (
              <span className="rounded-full bg-teal-50 text-teal-800 dark:bg-teal-950/60 dark:text-teal-200 border border-teal-200 dark:border-teal-900 px-3 py-1 text-xs font-semibold flex items-center gap-1.5 shadow-sm">
                <BarChart2 className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
                {t('projects.exploreData')}
              </span>
            )}
            {project.githubURL && (
              <a
                href={project.githubURL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="pointer-events-auto relative z-30 inline-flex items-center gap-1.5 rounded-full border bg-background px-3 py-1 text-xs font-semibold text-foreground shadow-sm transition-colors hover:border-teal-600/50 hover:text-teal-700 dark:hover:text-teal-300"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
});

function ProjectDashboardPreview({
  project,
  locale,
  onOpen,
}: {
  project: Project;
  locale: Locale;
  onOpen: () => void;
}) {
  const series = project.chart?.series[0];
  const chartPoints = (project.chart?.data ?? []).flatMap((point) => {
    const value = series ? point[series.key] : undefined;
    return typeof value === 'number'
      ? [{ name: localizeChartLabel(point.name, locale), value }]
      : [];
  });
  const maxValue = Math.max(1, ...chartPoints.map((point) => Math.abs(point.value)));
  const { t } = useI18n();

  return (
    <div
      className="project-dashboard-preview pointer-events-none absolute inset-0 z-30 overflow-hidden rounded-t-[inherit] border border-white/10 bg-[#071b1a]/95 p-4 text-white shadow-inner backdrop-blur-md sm:p-5"
      aria-label={t('projects.dashboardPreview')}
    >
      <div className="pointer-events-none absolute -right-12 -top-20 h-48 w-48 rounded-full bg-teal-400/20 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.5)_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="relative flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-teal-200/80">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal-300" />
            {t('projects.dashboardPreview')}
          </p>
          <h4 className="mt-1 truncate font-display text-sm font-bold sm:text-base">
            {tr(project.title, locale)}
          </h4>
        </div>
        {series && (
          <span className="max-w-[35%] truncate rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[9px] font-medium text-white/75">
            {tr(series.label, locale)}
          </span>
        )}
      </div>

      {project.metrics.length > 0 && (
        <div className="relative mt-3 grid grid-cols-3 gap-2">
          {project.metrics.slice(0, 3).map((metric, metricIndex) => (
            <div
              key={`${metric.label.en}-${metricIndex}`}
              className="project-dashboard-metric min-w-0 rounded-xl border border-white/10 bg-white/[0.07] px-2 py-2 backdrop-blur"
              style={{ transitionDelay: `${metricIndex * 45}ms` }}
            >
              <p className="truncate font-display text-xs font-extrabold sm:text-sm">{metric.value}</p>
              <p className="mt-0.5 truncate text-[8px] leading-tight text-white/60 sm:text-[9px]">
                {tr(metric.label, locale)}
              </p>
            </div>
          ))}
        </div>
      )}

      {chartPoints.length > 0 && series && (
        <div className="relative mt-3 flex h-[96px] items-end gap-1.5 border-b border-white/15 pb-4 sm:h-[132px]">
          {chartPoints.map((point, pointIndex) => {
            const height = Math.max(8, (Math.abs(point.value) / maxValue) * 100);
            return (
              <button
                key={`${point.name}-${pointIndex}`}
                type="button"
                onClick={onOpen}
                title={`${point.name}: ${point.value} ${tr(series.label, locale)}`}
                aria-label={`${point.name}: ${point.value} ${tr(series.label, locale)}. ${t('projects.openProjectDetails')}`}
                className="group/bar pointer-events-auto relative flex h-full min-w-0 flex-1 flex-col items-center justify-end focus-visible:outline-none"
              >
                <span className="pointer-events-none absolute bottom-full z-10 mb-1 whitespace-nowrap rounded-md border border-white/10 bg-slate-950/95 px-2 py-1 text-[9px] font-semibold text-white opacity-0 shadow-xl transition-all group-hover/bar:-translate-y-0.5 group-hover/bar:opacity-100 group-focus-visible/bar:opacity-100">
                  {point.value}
                </span>
                <span
                  style={{ height: `${height}%`, transitionDelay: `${pointIndex * 28}ms` }}
                  className="project-dashboard-bar w-full max-w-10 rounded-t-md bg-gradient-to-t from-teal-600 to-teal-200 transition-[filter] group-hover/bar:brightness-125"
                />
                <span className="absolute top-full mt-1 w-full truncate text-center text-[7px] text-white/55 sm:text-[8px]">
                  {point.name}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
