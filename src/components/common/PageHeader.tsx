import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle: string;
  actions?: React.ReactNode;
}

export function PageHeader({ eyebrow, title, subtitle, actions }: PageHeaderProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-slate-200/60 bg-transparent dark:border-slate-800/60">
      <div className="pointer-events-none absolute -top-24 right-0 h-64 w-64 rounded-full bg-sky-300/10 blur-3xl dark:bg-cyan-500/10" />

      <div className="relative mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-3xl space-y-2">
            {eyebrow && (
              <Badge variant="cyan" className="uppercase tracking-wider">
                {eyebrow}
              </Badge>
            )}
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-[#0a244d] dark:text-white sm:text-3xl lg:text-4xl">
              {title}
            </h1>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
              {subtitle}
            </p>
          </div>
          {actions && <div className="flex shrink-0 flex-wrap gap-3">{actions}</div>}
        </motion.div>
      </div>
    </section>
  );
}
