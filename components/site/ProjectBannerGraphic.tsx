'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useI18n } from '@/lib/i18n-context';
import { tr } from '@/lib/i18n';

interface BannerProps {
  variant?: 'green' | 'teal' | 'indigo';
  className?: string;
  dashboard?: 'aviatickets' | 'employee-kpi';
  imageURL?: string;
}

const colorVariants = {
  green: {
    bg: 'from-[#344624] via-[#213015] to-[#131d0b]',
    glow: 'rgba(90, 125, 60, 0.35)',
    barColor: '#ede2ca',
    barOpacity: 'rgba(237, 226, 202, 0.75)',
  },
  teal: {
    bg: 'from-[#144243] via-[#0d2a2b] to-[#061617]',
    glow: 'rgba(20, 110, 112, 0.35)',
    barColor: '#d1ebeb',
    barOpacity: 'rgba(209, 235, 235, 0.75)',
  },
  indigo: {
    bg: 'from-[#2b1f47] via-[#1a122e] to-[#0c0817]',
    glow: 'rgba(95, 65, 160, 0.35)',
    barColor: '#e5dcfa',
    barOpacity: 'rgba(229, 220, 250, 0.75)',
  },
};

const barHeights = [54, 32, 68, 42, 92, 36, 62, 76, 28];

export function ProjectBannerGraphic({ variant = 'green', className = '', dashboard, imageURL }: BannerProps) {
  if (dashboard) return <DataDashboardBanner dashboard={dashboard} className={className} />;

  if (imageURL) {
    return (
      <div className={`relative w-full overflow-hidden bg-slate-950 ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={imageURL} alt="" className="h-full w-full object-cover" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />
      </div>
    );
  }

  const scheme = colorVariants[variant] || colorVariants.green;

  return (
    <div className={`relative w-full overflow-hidden bg-gradient-to-br ${scheme.bg} ${className}`}>
      {/* Decorative radial ambient glow */}
      <div
        className="pointer-events-none absolute -right-10 -top-10 h-72 w-72 rounded-full blur-3xl"
        style={{ background: scheme.glow }}
      />
      <div
        className="pointer-events-none absolute -left-10 -bottom-10 h-60 w-60 rounded-full blur-2xl opacity-40"
        style={{ background: scheme.glow }}
      />

      {/* Grid Pattern Overlay */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.12]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id={`grid-${variant}`} width="36" height="36" patternUnits="userSpaceOnUse">
            <path d="M 36 0 L 0 0 0 36" fill="none" stroke="currentColor" strokeWidth="1" className="text-white" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${variant})`} />
      </svg>

      {/* Stylized Animated Bar Chart Graphic */}
      <div className="absolute inset-x-6 bottom-0 top-6 flex items-end justify-between gap-2.5 sm:gap-3 px-2 sm:px-6">
        {barHeights.map((h, i) => (
          <motion.div
            key={i}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: `${h}%`, opacity: 1 }}
            transition={{
              duration: 0.8,
              delay: 0.08 + i * 0.04,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="w-full max-w-[42px] rounded-t-xl"
            style={{
              backgroundColor: scheme.barColor,
              opacity: i === 4 ? 0.95 : i % 2 === 0 ? 0.78 : 0.62,
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            }}
          />
        ))}
      </div>
    </div>
  );
}

const dashboardData = {
  aviatickets: [
    { label: { en: 'UzAir', ru: 'UzAir', uz: 'UzAir' }, value: '$1.4M', height: 56, detail: { en: 'Sales shown: $1.4M', ru: 'Продажи на изображении: $1.4M', uz: 'Rasmda ko‘rsatilgan sotuv: $1.4M' } },
    { label: { en: 'Aeroflot', ru: 'Аэрофлот', uz: 'Aeroflot' }, value: '$1.9M', height: 76, detail: { en: 'Sales shown: $1.9M', ru: 'Продажи на изображении: $1.9M', uz: 'Rasmda ko‘rsatilgan sotuv: $1.9M' } },
    { label: { en: 'Air Astana', ru: 'Air Astana', uz: 'Air Astana' }, value: '$2.5M', height: 100, detail: { en: 'Sales shown: $2.5M', ru: 'Продажи на изображении: $2.5M', uz: 'Rasmda ko‘rsatilgan sotuv: $2.5M' } },
  ],
  'employee-kpi': [
    { label: { en: 'Sales plan', ru: 'План продаж', uz: 'Sotuv rejasi' }, value: '72%', height: 97, detail: { en: '1,133,739 actual / 1,575,000 planned', ru: 'Факт: 1 133 739 / план: 1 575 000', uz: '1 133 739 fakt / 1 575 000 reja' } },
    { label: { en: 'Visit plan', ru: 'План визитов', uz: 'Tashrif rejasi' }, value: '74%', height: 100, detail: { en: '10,925 actual / 14,777 planned', ru: 'Факт: 10 925 / план: 14 777', uz: '10 925 fakt / 14 777 reja' } },
  ],
} as const;

function DataDashboardBanner({
  dashboard,
  className,
}: {
  dashboard: NonNullable<BannerProps['dashboard']>;
  className: string;
}) {
  const { t, locale } = useI18n();
  const [activeBar, setActiveBar] = useState<number | null>(null);
  const isAviatickets = dashboard === 'aviatickets';
  const data = dashboardData[dashboard];

  return (
    <div
      className={`pointer-events-none relative w-full overflow-hidden bg-gradient-to-br ${
        isAviatickets
          ? 'from-[#16394e] via-[#102b40] to-[#081a2b]'
          : 'from-[#16463e] via-[#10352f] to-[#081d1b]'
      } ${className}`}
    >
      <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-cyan-400/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-16 -left-8 h-48 w-48 rounded-full bg-emerald-400/15 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 opacity-10 [background-image:linear-gradient(rgba(255,255,255,.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.5)_1px,transparent_1px)] [background-size:28px_28px]" />

      <div className="absolute left-5 right-5 top-4 z-10 flex items-start justify-between gap-2 text-white">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/60">
            {t(isAviatickets ? 'projects.dashboard.airlineSales' : 'projects.dashboard.employeeKpi')}
          </p>
          <p className="mt-1 font-display text-xl font-black tracking-tight sm:text-2xl">
            {isAviatickets ? '$5.8 mln' : '72% · 74%'}
          </p>
        </div>
        <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[10px] font-medium text-white/80 backdrop-blur">
          {t(isAviatickets ? 'projects.dashboard.totalSales' : 'projects.dashboard.salesVisits')}
        </span>
      </div>

      <div className="absolute inset-x-5 bottom-8 top-[5.5rem] z-10 flex items-end justify-center gap-4 sm:gap-8">
        {data.map((item, index) => (
          <button
            key={item.value}
            type="button"
            className="pointer-events-auto group relative flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1.5 text-white focus:outline-none"
            aria-label={`${tr(item.label, locale)}: ${tr(item.detail, locale)}`}
            onMouseEnter={() => setActiveBar(index)}
            onMouseLeave={() => setActiveBar(null)}
            onFocus={() => setActiveBar(index)}
            onBlur={() => setActiveBar(null)}
          >
            {activeBar === index && (
              <motion.span
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute top-0 z-20 max-w-[11rem] whitespace-nowrap rounded-lg border border-white/15 bg-slate-950/90 px-2.5 py-1.5 text-[10px] font-medium text-white shadow-xl"
              >
                {tr(item.detail, locale)}
              </motion.span>
            )}
            <span className="text-xs font-bold text-white drop-shadow">{item.value}</span>
            <div className="flex h-[72%] w-full items-end justify-center border-b border-white/20 px-1">
              <motion.div
                initial={{ height: 0, opacity: 0.4 }}
                animate={{ height: `${item.height}%`, opacity: activeBar === index ? 1 : 0.82 }}
                transition={{ duration: 0.75, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className={`w-full max-w-14 rounded-t-lg shadow-[0_0_24px_rgba(45,212,191,0.2)] ${
                  isAviatickets
                    ? 'bg-gradient-to-t from-amber-500/80 to-amber-200'
                    : 'bg-gradient-to-t from-teal-500/80 to-emerald-200'
                }`}
              />
            </div>
            <span className="max-w-full truncate text-[10px] font-medium text-white/75">{tr(item.label, locale)}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
