import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, Home, Radio } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePageMeta } from '@/hooks/usePageMeta';

export function NotFoundPage() {
  usePageMeta('404 — Page Not Found');
  const prefersReduced = useReducedMotion();

  return (
    <div className="relative flex min-h-[75vh] flex-col items-center justify-center overflow-hidden px-4 py-16 text-center">
      <div className="bg-circuit-grid pointer-events-none absolute inset-0 opacity-60" />

      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative z-10 max-w-lg space-y-6"
      >
        <motion.div
          animate={prefersReduced ? undefined : { y: [0, -8, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          className="mx-auto inline-flex h-20 w-20 items-center justify-center rounded-3xl border border-blue-200 bg-blue-50 text-blue-700 shadow-sm dark:border-cyan-400/30 dark:bg-cyan-400/10 dark:text-cyan-300"
        >
          <Radio className="h-10 w-10" />
        </motion.div>

        <div className="space-y-2">
          <div className="font-display text-6xl font-extrabold tracking-tight text-[#0a244d] dark:text-white sm:text-7xl">
            404
          </div>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
            Signal Lost — Page Not Found
          </h1>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
            The route you requested could not be located on the ECEA portal. It may have
            been moved or renamed.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Button asChild size="lg" variant="primary">
            <Link to="/">
              <Home className="h-4 w-4" />
              <span>Return to Homepage</span>
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link to="/events">
              <ArrowLeft className="h-4 w-4" />
              <span>Browse Events</span>
            </Link>
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
