'use client';

import { useState } from 'react';
import {
  BarChart, Bar, LineChart, Line, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart3, LineChart as LineIcon, AreaChart as AreaIcon, PieChart, Layers } from 'lucide-react';
import { useI18n } from '@/lib/i18n-context';
import { localizeChartLabel, tr } from '@/lib/i18n';
import type { ProjectChart } from '@/lib/types';
import { cn } from '@/lib/utils';

export function InteractiveChart({ chart }: { chart: ProjectChart }) {
  const { t, locale } = useI18n();
  const [type, setType] = useState<'bar' | 'line' | 'area'>(chart.type || 'bar');
  const [activeTab, setActiveTab] = useState<'monthly' | 'products' | 'regions' | 'clients'>('monthly');
  const [enabled, setEnabled] = useState<Record<string, boolean>>(
    () => Object.fromEntries(chart.series.map((s) => [s.key, true]))
  );

  const toggle = (key: string) => setEnabled((p) => ({ ...p, [key]: !p[key] }));
  const activeSeries = chart.series.filter((s) => enabled[s.key]);
  const activeTabClasses = {
    monthly: 'from-emerald-500 to-teal-500',
    products: 'from-sky-500 to-blue-600',
    regions: 'from-violet-500 to-purple-600',
    clients: 'from-amber-500 to-orange-500',
  }[activeTab];
  const chartData = chart.data.map((point) => ({
    ...point,
    name: localizeChartLabel(point.name, locale),
  }));

  const common = {
    data: chartData,
    margin: { top: 12, right: 12, bottom: 8, left: -10 },
  };

  // Custom polished tooltip
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <motion.div
          initial={{ opacity: 0, y: 4, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="rounded-xl border border-border/80 bg-background/95 p-3 shadow-xl backdrop-blur-md"
        >
          <p className="font-display text-xs font-semibold text-foreground mb-1.5">{label} 2025</p>
          <div className="space-y-1">
            {payload.map((item: any) => (
              <div key={item.dataKey} className="flex items-center justify-between gap-4 text-xs">
                <span className="flex items-center gap-1.5 text-muted-foreground">
                  <span className="h-2 w-2 rounded-full" style={{ background: item.color }} />
                  {item.name}:
                </span>
                <span className="font-semibold text-foreground">
                  {item.value} {item.dataKey === 'amount'
                    ? t('projects.charts.millionUnit')
                    : item.dataKey === 'yieldIndex'
                      ? '%'
                      : t('projects.charts.clientUnit')}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      );
    }
    return null;
  };

  return (
    <div className="rounded-2xl border bg-card p-5 sm:p-6 shadow-sm">
      {/* Header controls */}
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h4 className="font-display text-base font-bold text-foreground">{t('projects.exploreData')}</h4>
          <p className="text-xs text-muted-foreground">{t('projects.charts.subtitle')}</p>
        </div>

        {/* View mode switcher */}
        <div role="tablist" className="flex flex-wrap items-center gap-1 rounded-xl border bg-muted/40 p-1 self-start sm:self-auto">
          <motion.button
            type="button"
            role="tab"
            aria-selected={activeTab === 'monthly'}
            onClick={() => setActiveTab('monthly')}
            whileTap={{ scale: 0.96 }}
            className={cn(
              'relative rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors',
              activeTab === 'monthly' ? 'text-white' : 'text-muted-foreground hover:text-foreground'
            )}
          >
            {activeTab === 'monthly' && (
              <motion.span
                layoutId="project-chart-active-tab"
                className={cn('absolute inset-0 rounded-lg bg-gradient-to-r shadow-md', activeTabClasses)}
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              />
            )}
            <span className="relative z-10">{t('projects.charts.monthly')}</span>
          </motion.button>
          {chart.productsShare && (
            <motion.button
              type="button"
              role="tab"
              aria-selected={activeTab === 'products'}
              onClick={() => setActiveTab('products')}
              whileTap={{ scale: 0.96 }}
              className={cn(
                'relative rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors',
                activeTab === 'products' ? 'text-white' : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {activeTab === 'products' && (
                <motion.span
                  layoutId="project-chart-active-tab"
                  className={cn('absolute inset-0 rounded-lg bg-gradient-to-r shadow-md', activeTabClasses)}
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                />
              )}
              <span className="relative z-10">{t('projects.charts.products')}</span>
            </motion.button>
          )}
          {chart.regionsShare && (
            <motion.button
              type="button"
              role="tab"
              aria-selected={activeTab === 'regions'}
              onClick={() => setActiveTab('regions')}
              whileTap={{ scale: 0.96 }}
              className={cn(
                'relative rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors',
                activeTab === 'regions' ? 'text-white' : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {activeTab === 'regions' && (
                <motion.span
                  layoutId="project-chart-active-tab"
                  className={cn('absolute inset-0 rounded-lg bg-gradient-to-r shadow-md', activeTabClasses)}
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                />
              )}
              <span className="relative z-10">{t('projects.charts.regions')}</span>
            </motion.button>
          )}
          {chart.clientsDistribution && (
            <motion.button
              type="button"
              role="tab"
              aria-selected={activeTab === 'clients'}
              onClick={() => setActiveTab('clients')}
              whileTap={{ scale: 0.96 }}
              className={cn(
                'relative rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors',
                activeTab === 'clients' ? 'text-white' : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {activeTab === 'clients' && (
                <motion.span
                  layoutId="project-chart-active-tab"
                  className={cn('absolute inset-0 rounded-lg bg-gradient-to-r shadow-md', activeTabClasses)}
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                />
              )}
              <span className="relative z-10">{t('projects.charts.clients')}</span>
            </motion.button>
          )}
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={activeTab}
          role="tabpanel"
          initial={{ opacity: 0, y: 16, scale: 0.985, filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -10, scale: 0.99, filter: 'blur(2px)' }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
      {activeTab === 'monthly' ? (
        <>
          {/* Sub-controls: Chart Type + Series filters */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2.5 border-b pb-3">
            {/* Series toggles */}
            <div className="flex flex-wrap gap-1.5">
              {chart.series.map((s) => (
                <button
                  key={s.key}
                  onClick={() => toggle(s.key)}
                  className={cn(
                    'flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-all',
                    enabled[s.key]
                      ? 'border-transparent bg-muted/80 text-foreground shadow-sm'
                      : 'border-dashed border-border opacity-40 hover:opacity-70'
                  )}
                >
                  <span className="h-2 w-2 rounded-full" style={{ background: s.color }} />
                  {tr(s.label, locale)}
                </button>
              ))}
            </div>

            {/* Chart type icons */}
            <div className="flex items-center gap-1 rounded-xl border border-emerald-900/10 bg-[#edf3ef] p-1 shadow-sm dark:border-white/10 dark:bg-muted/50">
              <motion.button
                onClick={() => setType('bar')}
                title={t('projects.charts.barChart')}
                aria-label={t('projects.charts.barChart')}
                aria-pressed={type === 'bar'}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className={cn('relative rounded-lg p-2.5 text-xs transition-colors', type === 'bar' ? 'text-white' : 'text-foreground/70 hover:text-emerald-700 dark:hover:text-emerald-300')}
              >
                {type === 'bar' && <motion.span layoutId="chart-type-active" className="absolute inset-0 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 shadow-md shadow-emerald-900/20" transition={{ type: 'spring', stiffness: 420, damping: 32 }} />}
                <BarChart3 className="relative z-10 h-4 w-4" />
              </motion.button>
              <motion.button
                onClick={() => setType('line')}
                title={t('projects.charts.lineChart')}
                aria-label={t('projects.charts.lineChart')}
                aria-pressed={type === 'line'}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className={cn('relative rounded-lg p-2.5 text-xs transition-colors', type === 'line' ? 'text-white' : 'text-foreground/70 hover:text-emerald-700 dark:hover:text-emerald-300')}
              >
                {type === 'line' && <motion.span layoutId="chart-type-active" className="absolute inset-0 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 shadow-md shadow-emerald-900/20" transition={{ type: 'spring', stiffness: 420, damping: 32 }} />}
                <LineIcon className="relative z-10 h-4 w-4" />
              </motion.button>
              <motion.button
                onClick={() => setType('area')}
                title={t('projects.charts.areaChart')}
                aria-label={t('projects.charts.areaChart')}
                aria-pressed={type === 'area'}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className={cn('relative rounded-lg p-2.5 text-xs transition-colors', type === 'area' ? 'text-white' : 'text-foreground/70 hover:text-emerald-700 dark:hover:text-emerald-300')}
              >
                {type === 'area' && <motion.span layoutId="chart-type-active" className="absolute inset-0 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 shadow-md shadow-emerald-900/20" transition={{ type: 'spring', stiffness: 420, damping: 32 }} />}
                <AreaIcon className="relative z-10 h-4 w-4" />
              </motion.button>
            </div>
          </div>

          {/* Chart Container */}
          <motion.div
            key={type}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="h-72 w-full"
          >
            <ResponsiveContainer width="100%" height="100%">
              {type === 'bar' ? (
                <BarChart {...common}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.6} />
                  <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} />
                  <YAxis domain={[0, 'auto']} stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip cursor={false} content={<CustomTooltip />} />
                  {activeSeries.map((s) => (
                    <Bar
                      key={s.key}
                      dataKey={s.key}
                      name={tr(s.label, locale)}
                      fill={s.color}
                      radius={[6, 6, 0, 0]}
                      activeBar={false}
                      animationDuration={700}
                    />
                  ))}
                </BarChart>
              ) : type === 'line' ? (
                <LineChart {...common}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.6} />
                  <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} />
                  <YAxis domain={[0, 'auto']} stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip cursor={false} content={<CustomTooltip />} />
                  {activeSeries.map((s) => (
                    <Line
                      key={s.key}
                      type="monotone"
                      dataKey={s.key}
                      name={tr(s.label, locale)}
                      stroke={s.color}
                      strokeWidth={3}
                      dot={{ r: 3, fill: s.color }}
                      activeDot={{ r: 6 }}
                      animationDuration={700}
                    />
                  ))}
                </LineChart>
              ) : (
                <AreaChart {...common}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.6} />
                  <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} />
                  <YAxis domain={[0, 'auto']} stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip cursor={false} content={<CustomTooltip />} />
                  {activeSeries.map((s) => (
                    <Area
                      key={s.key}
                      type="monotone"
                      dataKey={s.key}
                      name={tr(s.label, locale)}
                      stroke={s.color}
                      fill={s.color}
                      fillOpacity={0.25}
                      strokeWidth={2.5}
                      animationDuration={700}
                    />
                  ))}
                </AreaChart>
              )}
            </ResponsiveContainer>
          </motion.div>
        </>
      ) : activeTab === 'products' && chart.productsShare ? (
        <motion.div
          key="products"
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="py-4"
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{t('projects.charts.creditProductShare')}</p>
          <div className="space-y-3">
            {chart.productsShare.map((item, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <span className="font-medium text-foreground">{tr(item.name, locale)}</span>
                  <span className="font-bold" style={{ color: item.color }}>{item.value}%</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted/60">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: item.color || '#0d9488' }}
                    initial={{ width: 0 }}
                    animate={{ width: `${item.value}%` }}
                    transition={{ duration: 0.8, delay: idx * 0.08 }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      ) : activeTab === 'regions' && chart.regionsShare ? (
        <motion.div
          key="regions"
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="py-4"
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{t('projects.charts.regionalRevenue')}</p>
          <div className="space-y-3">
            {chart.regionsShare.map((item, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <span className="font-medium text-foreground">{tr(item.name, locale)}</span>
                  <span className="font-bold" style={{ color: item.color }}>{item.value}%</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted/60">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: item.color || '#0284c7' }}
                    initial={{ width: 0 }}
                    animate={{ width: `${item.value}%` }}
                    transition={{ duration: 0.8, delay: idx * 0.08 }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      ) : activeTab === 'clients' && chart.clientsDistribution ? (
        <motion.div
          key="clients"
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="py-4"
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{t('projects.charts.clientsByProduct')}</p>
          <div className="space-y-3">
            {chart.clientsDistribution.map((item, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <span className="font-medium text-foreground">{tr(item.name, locale)}</span>
                  <span className="font-bold" style={{ color: item.color }}>{item.value} {t('projects.charts.clientUnit')}</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted/60">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: item.color || '#0d9488' }}
                    initial={{ width: 0 }}
                    animate={{ width: `${(item.value / 50) * 100}%` }}
                    transition={{ duration: 0.8, delay: idx * 0.08 }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      ) : null}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
