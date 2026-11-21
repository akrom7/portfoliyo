'use client';

import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, LayoutGrid, List, Star, X, ArrowUpRight, BarChart2 } from 'lucide-react';
import { useI18n } from '@/lib/i18n-context';
import { useProjects, useSettings } from '@/lib/hooks';
import { tr } from '@/lib/i18n';
import type { Project, ProjectTool, ProjectDomain } from '@/lib/types';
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

      {modalIndex !== null && (
        <ProjectModal
          projects={filtered}
          index={modalIndex}
          onClose={() => setModalIndex(null)}
          onNavigate={setModalIndex}
          allowlist={settings?.iframeAllowlist}
        />
      )}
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

function ProjectCard({ project, view, index, onOpen }: { project: Project; view: 'grid' | 'list'; index: number; onOpen: () => void }) {
  const { t, locale } = useI18n();
  const bannerVariant = index === 0 ? 'green' : index === 1 ? 'teal' : 'indigo';
  const categoryLabel = project.domains[0] ? t(`domainNames.${project.domains[0]}`) : 'Analytics';

  return (
    <motion.button
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.25, delay: index * 0.04 }}
      onClick={onOpen}
      className={cn(
        'group relative overflow-hidden rounded-3xl border bg-card text-left transition-all hover:-translate-y-1.5 hover:shadow-2xl hover:border-teal-600/40 focus:outline-none flex flex-col',
        view === 'list' && 'sm:flex-row'
      )}
    >
      {/* Top Graphic Showcase Header */}
      <div className={cn('relative overflow-hidden w-full', view === 'list' ? 'sm:w-80 sm:shrink-0 h-64' : 'h-64 sm:h-72')}>
        <ProjectBannerGraphic variant={bannerVariant} className="h-full w-full" />

        {/* Featured Pill */}
        {project.featured && (
          <div className="absolute left-4 top-4 z-10">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-600/95 px-3 py-1 text-xs font-semibold text-white shadow-md backdrop-blur-md">
              <Star className="h-3 w-3 fill-current" /> {t('projects.featured')}
            </span>
          </div>
        )}

        {/* Glassmorphism Key Metrics Overlay */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="absolute inset-x-4 bottom-4 z-10">
            <p className="text-[10px] font-bold uppercase tracking-wider text-white/80 mb-1.5 drop-shadow">
              KEY METRICS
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
              Explore the data
            </span>
          )}
        </div>
      </div>
    </motion.button>
  );
}
