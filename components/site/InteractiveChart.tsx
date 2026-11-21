'use client';

import { useState } from 'react';
import {
  BarChart, Bar, LineChart, Line, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { useI18n } from '@/lib/i18n-context';
import { tr } from '@/lib/i18n';
import type { ProjectChart } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const palette = ['hsl(var(--chart-1))', 'hsl(var(--chart-2))', 'hsl(var(--chart-3))', 'hsl(var(--chart-4))', 'hsl(var(--chart-5))'];

export function InteractiveChart({ chart }: { chart: ProjectChart }) {
  const { t, locale } = useI18n();
  const [type, setType] = useState<'bar' | 'line' | 'area'>(chart.type || 'bar');
  const [enabled, setEnabled] = useState<Record<string, boolean>>(
    () => Object.fromEntries(chart.series.map((s) => [s.key, true]))
  );

  const toggle = (key: string) => setEnabled((p) => ({ ...p, [key]: !p[key] }));
  const activeSeries = chart.series.filter((s) => enabled[s.key]);

  const common = {
    data: chart.data,
    margin: { top: 8, right: 12, bottom: 8, left: 0 },
  };

  return (
    <div className="rounded-xl border bg-card p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h4 className="font-display text-sm font-semibold">{t('projects.chart')}</h4>
        <div className="flex gap-1 rounded-lg border bg-muted/50 p-1">
          {(['bar', 'line', 'area'] as const).map((ct) => (
            <button
              key={ct}
              onClick={() => setType(ct)}
              className={cn(
                'rounded-md px-2.5 py-1 text-xs font-medium capitalize transition-colors',
                type === ct ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {ct}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-3 flex flex-wrap gap-2">
        {chart.series.map((s, i) => (
          <button
            key={s.key}
            onClick={() => toggle(s.key)}
            className={cn(
              'flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-opacity',
              enabled[s.key] ? 'opacity-100' : 'opacity-40'
            )}
          >
            <span className="h-2 w-2 rounded-full" style={{ background: s.color || palette[i % palette.length] }} />
            {tr(s.label, locale)}
          </button>
        ))}
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          {type === 'bar' ? (
            <BarChart {...common}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8, color: 'hsl(var(--foreground))' }} />
              <Legend />
              {activeSeries.map((s, i) => (
                <Bar key={s.key} dataKey={s.key} name={tr(s.label, locale)} fill={s.color || palette[i % palette.length]} radius={[4, 4, 0, 0]} />
              ))}
            </BarChart>
          ) : type === 'line' ? (
            <LineChart {...common}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8, color: 'hsl(var(--foreground))' }} />
              <Legend />
              {activeSeries.map((s, i) => (
                <Line key={s.key} type="monotone" dataKey={s.key} name={tr(s.label, locale)} stroke={s.color || palette[i % palette.length]} strokeWidth={2} dot={false} />
              ))}
            </LineChart>
          ) : (
            <AreaChart {...common}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8, color: 'hsl(var(--foreground))' }} />
              <Legend />
              {activeSeries.map((s, i) => (
                <Area key={s.key} type="monotone" dataKey={s.key} name={tr(s.label, locale)} stroke={s.color || palette[i % palette.length]} fill={s.color || palette[i % palette.length]} fillOpacity={0.2} strokeWidth={2} />
              ))}
            </AreaChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
}
