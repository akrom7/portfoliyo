'use client';

import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, LayoutGrid, List, Star, X } from 'lucide-react';
import { useI18n } from '@/lib/i18n-context';
import { useProjects, useSettings } from '@/lib/hooks';
import { tr } from '@/lib/i18n';
import type { Project, ProjectTool, ProjectDomain } from '@/lib/types';
import { Container, Reveal, SectionHeading } from './primitives';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ProjectModal } from './ProjectModal';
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
          <motion.div layout className={cn('grid gap-5', view === 'grid' ? 'sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1')}>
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
  return (
    <motion.button
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.25, delay: index * 0.04 }}
      onClick={onOpen}
      className={cn(
        'group relative overflow-hidden rounded-2xl border bg-card text-left transition-all hover:-translate-y-1.5 hover:shadow-xl hover:border-accent/40',
        view === 'list' && 'flex flex-col sm:flex-row',
        project.featured && 'featured-glow'
      )}
    >
      <div className={cn('relative overflow-hidden bg-muted/30', view === 'list' ? 'sm:w-64 sm:flex-shrink-0' : '')}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.coverURL || placeholderImage(tr(project.title, locale), { w: 800, h: 500 })}
          alt={tr(project.title, locale)}
          className={cn('w-full object-cover transition-transform duration-500 group-hover:scale-105', view === 'grid' ? 'aspect-video' : 'aspect-video sm:h-full')}
          loading="lazy"
        />
        {project.featured && (
          <Badge className="absolute left-3 top-3 gap-1 bg-accent text-accent-foreground text-xs shadow-sm">
            <Star className="h-3 w-3 fill-current" /> {t('projects.featured')}
          </Badge>
        )}
      </div>
      <div className="flex-1 p-5 flex flex-col justify-between">
        <div>
          <h3 className="font-display text-lg font-bold leading-tight group-hover:text-accent transition-colors">
            {tr(project.title, locale)}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm text-muted-foreground leading-relaxed">
            {tr(project.summary, locale)}
          </p>
          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {project.tools.slice(0, 4).map((tool) => (
              <Badge key={tool} variant="secondary" className="text-xs rounded-md">
                {t(`toolNames.${tool}`)}
              </Badge>
            ))}
          </div>
        </div>

        {/* Highlight KPI metrics */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="mt-4 pt-3 border-t grid grid-cols-3 gap-2">
            {project.metrics.slice(0, 3).map((m, i) => (
              <div key={i} className="text-left">
                <div className="font-display font-extrabold text-sm sm:text-base text-foreground">
                  {m.value}
                </div>
                <div className="text-[11px] text-muted-foreground truncate">
                  {tr(m.label, locale)}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.button>
  );
}
