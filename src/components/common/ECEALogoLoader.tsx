import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface ECEALogoLoaderProps {
  message?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function ECEALogoLoader({
  message = 'Loading...',
  size = 'md',
  className,
}: ECEALogoLoaderProps) {
  const prefersReduced = useReducedMotion();

  const dimensions =
    size === 'sm'
      ? { box: 'h-16 w-16', logo: 'h-9 w-9', ring1: 'inset-0', ring2: 'inset-1.5' }
      : size === 'lg'
        ? { box: 'h-28 w-28', logo: 'h-16 w-16', ring1: 'inset-0', ring2: 'inset-2' }
        : { box: 'h-22 w-22', logo: 'h-12 w-12', ring1: 'inset-0', ring2: 'inset-1.5' };

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'flex flex-col items-center justify-center py-14 text-center',
        className,
      )}
    >
      <div className={cn('relative flex items-center justify-center', dimensions.box)}>
        {/* Ambient radial glow */}
        <motion.div
          animate={
            prefersReduced
              ? undefined
              : { scale: [0.92, 1.08, 0.92], opacity: [0.45, 0.85, 0.45] }
          }
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-1 rounded-full bg-blue-500/15 blur-md dark:bg-cyan-400/20"
        />

        {/* Outer rotating orbital arc */}
        <motion.div
          animate={prefersReduced ? undefined : { rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
          className={cn(
            'absolute rounded-full border-2 border-transparent border-t-blue-700 border-r-cyan-500 dark:border-t-cyan-400 dark:border-r-blue-400',
            dimensions.ring1,
          )}
        />

        {/* Inner counter-rotating dashed arc */}
        <motion.div
          animate={prefersReduced ? undefined : { rotate: -360 }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
          className={cn(
            'absolute rounded-full border-2 border-dashed border-blue-400/45 border-b-blue-600 dark:border-cyan-400/35 dark:border-b-cyan-300',
            dimensions.ring2,
          )}
        />

        {/* Center ECEA Logo */}
        <motion.div
          animate={prefersReduced ? undefined : { scale: [1, 1.05, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="relative z-10 flex items-center justify-center rounded-full bg-white p-2 shadow-sm ring-1 ring-slate-200/80 dark:bg-[#0d1628] dark:ring-slate-700/80"
        >
          <img
            src="/assets/ecea-logo2.png"
            alt="ECEA Loading"
            className={cn('object-contain', dimensions.logo)}
          />
        </motion.div>
      </div>

      {message && (
        <p className="mt-4 text-sm font-semibold tracking-wide text-slate-600 dark:text-slate-300">
          {message}
        </p>
      )}
    </div>
  );
}
