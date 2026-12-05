'use client';

// Small layout + animation primitives used across the public site.

import { motion, useInView, type Variants } from 'framer-motion';
import { useRef, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8', className)}>{children}</div>;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  id,
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: string;
  id?: string;
}) {
  return (
    <motion.div
      id={id}
      className="section-heading mb-10 max-w-2xl scroll-mt-24"
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 'some' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {eyebrow && (
        <span className="mb-2 inline-block text-xs font-semibold uppercase tracking-[0.18em] text-accent">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-3 text-muted-foreground">{subtitle}</p>}
    </motion.div>
  );
}

export function AnimatedNumber({
  value,
  suffix = '',
  className,
}: {
  value: number;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: false, amount: 0.5 });
  const digits = String(Math.floor(Math.abs(value)));

  return (
    <span ref={ref} className={cn('inline-flex items-baseline gap-0.5 tabular-nums', className, 'leading-none')} aria-label={`${value}${suffix}`}>
      {digits.split('').map((digit, index) => {
        const place = digits.length - index - 1;
        const steps = Math.floor(Math.abs(value) / 10 ** place);
        const duration = Math.min(2.2, 0.8 + steps * 0.014);

        return (
          <span key={`${place}-${digit}`} className="relative inline-block h-[1em] overflow-hidden align-bottom" aria-hidden="true">
            <span className="invisible">{digit}</span>
            <motion.span
              className="absolute inset-x-0 top-0"
              initial={{ y: '0em' }}
              animate={{ y: inView ? `${-steps}em` : '0em' }}
              transition={{
                duration,
                delay: place * 0.045,
                ease: [0.12, 0.78, 0.18, 1],
              }}
            >
              {Array.from({ length: steps + 1 }, (_, step) => (
                <span key={step} className="block h-[1em] leading-[1em]">
                  {step % 10}
                </span>
              ))}
            </motion.span>
          </span>
        );
      })}
      {suffix && <span className="leading-none" aria-hidden="true">{suffix}</span>}
    </span>
  );
}

export function BlurRevealText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: false, amount: 0.08 });
  const parts = text.match(/\s+|[^\s]+/g) ?? [];

  return (
    <motion.span
      ref={ref}
      className={cn('inline', className)}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={{
        hidden: { transition: { staggerChildren: 0.025, staggerDirection: -1 } },
        visible: { transition: { delayChildren: 0.03, staggerChildren: 0.035 } },
      }}
    >
      {parts.map((part, index) =>
        /^\s+$/.test(part) ? (
          <span key={index}>{part}</span>
        ) : (
          <motion.span
            key={index}
            className="inline-block"
            variants={{
              hidden: { opacity: 0, y: 8, filter: 'blur(8px)' },
              visible: { opacity: 1, y: 0, filter: 'blur(0px)' },
            }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            {part}
          </motion.span>
        )
      )}
    </motion.span>
  );
}

export function Reveal({
  children,
  className,
  delay = 0,
  repeat = true,
  amount = 'some',
  duration = 0.6,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  repeat?: boolean;
  amount?: number | 'some' | 'all';
  duration?: number;
}) {
  const variants: Variants = {
    hidden: { opacity: 0, y: 20, scale: 0.98 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration, delay, ease: 'easeOut' },
    },
  };

  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: !repeat, amount: repeat ? amount : undefined, margin: repeat ? '0px' : '-60px' }}
    >
      {children}
    </motion.div>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn('skeleton rounded-md', className)} />;
}
