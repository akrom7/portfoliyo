'use client';

import { motion } from 'framer-motion';

interface BannerProps {
  variant?: 'green' | 'teal' | 'indigo';
  className?: string;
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

export function ProjectBannerGraphic({ variant = 'green', className = '' }: BannerProps) {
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
