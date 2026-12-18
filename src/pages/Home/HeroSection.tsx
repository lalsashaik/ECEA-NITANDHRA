import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Bell,
  BookOpen,
  Calendar,
  Cpu,
  GraduationCap,
  Newspaper,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export function HeroSection() {
  const prefersReduced = useReducedMotion();

  const quickAccess = [
    { label: 'Lab Manuals', to: '/resources', icon: BookOpen, meta: 'Syllabi & guides' },
    { label: 'Hardware Lab', to: '/components', icon: Cpu, meta: 'Live inventory' },
    { label: 'Faculty', to: '/faculty', icon: GraduationCap, meta: 'ECE directory' },
    { label: 'Projects', to: '/projects', icon: Newspaper, meta: 'Student R&D' },
    { label: 'Notices', to: '/notifications', icon: Bell, meta: 'Circulars' },
  ];

  return (
    <section className="relative overflow-hidden border-b border-slate-200/50 bg-transparent dark:border-slate-800/50">
      <div className="mx-auto max-w-7xl px-4 pt-5 pb-10 sm:px-6 lg:px-8 lg:pt-7 lg:pb-12">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Hero Copy */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-5 lg:col-span-7"
          >
            {/* Institutional Crests */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/95 px-3 py-1 shadow-xs dark:border-slate-700/80 dark:bg-slate-900/90">
                <img
                  src="/assets/nit-logo.png"
                  alt="NIT Andhra Pradesh"
                  className="h-5 w-auto object-contain"
                />
                <span className="text-xs font-bold text-[#0a244d] dark:text-slate-100">
                  NIT Andhra Pradesh
                </span>
              </div>
              <Badge variant="cyan" className="px-3 py-1 shadow-xs">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Department of ECE · Est. 2015</span>
              </Badge>
            </div>

            <h1 className="font-display text-[1.7rem] font-extrabold leading-[1.15] tracking-tight text-[#0a244d] dark:text-white sm:text-5xl lg:text-[3.2rem] lg:leading-[1.08]">
              Electronics &amp; Communication{' '}
              <span className="bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-600 bg-clip-text text-transparent dark:from-blue-400 dark:via-cyan-300 dark:to-teal-300">
                Engineering Association
              </span>
            </h1>

            <p className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
              The official academic and innovation hub for ECE at NIT Andhra Pradesh.
              Connecting students and faculty across VLSI, Embedded IoT, Signal
              Processing, and Wireless Communications through workshops, projects, and{' '}
              <em>The ECE Herald</em>.
            </p>

            <div className="grid grid-cols-2 gap-2.5 pt-0.5 sm:flex sm:flex-wrap sm:items-center">
              <Button asChild size="default" variant="default" className="w-full shadow-md sm:h-11 sm:w-auto sm:px-6 sm:text-base">
                <Link to="/about/association">
                  <span>Explore ECEA</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="default" variant="primary" className="w-full shadow-md sm:h-11 sm:w-auto sm:px-6 sm:text-base">
                <Link to="/events">
                  <Calendar className="h-4 w-4" />
                  <span>Upcoming Events</span>
                </Link>
              </Button>
              <Button asChild size="default" variant="outline" className="w-full sm:h-11 sm:w-auto sm:px-6 sm:text-base">
                <Link to="/events/register">Register Events</Link>
              </Button>
              <Button asChild size="default" variant="outline" className="w-full sm:h-11 sm:w-auto sm:px-6 sm:text-base">
                <a href="/portal/login.html">
                  <ShieldCheck className="h-4 w-4" />
                  <span>Portal Login</span>
                </a>
              </Button>
            </div>

            {/* Quick Access Tiles */}
            <div className="grid grid-cols-2 gap-2.5 pt-1 sm:grid-cols-5">
              {quickAccess.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="group rounded-xl border border-slate-200/90 bg-white/95 p-3 shadow-xs transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md dark:border-slate-800 dark:bg-[#0d1628]/90 dark:hover:border-cyan-400/40"
                  >
                    <div className="mb-1.5 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-700 transition-colors group-hover:bg-blue-700 group-hover:text-white dark:bg-cyan-400/10 dark:text-cyan-300 dark:group-hover:bg-cyan-400 dark:group-hover:text-slate-950">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="text-xs font-bold text-slate-900 dark:text-white">
                      {item.label}
                    </div>
                    <div className="mt-0.5 text-[10px] text-slate-500 dark:text-slate-400">
                      {item.meta}
                    </div>
                  </Link>
                );
              })}
            </div>
          </motion.div>

          {/* Right Departmental Feature Showcase */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white/90 p-3 shadow-2xl backdrop-blur-sm dark:border-slate-800 dark:bg-[#0d1628]/90">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                <img
                  src="/assets/ece-hero-showcase.jpg"
                  alt="Silicon Microchip, Wireless Signal Waves, Fiber Optics and Satellite Antenna representing Electronics and Communication Engineering"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061226]/85 via-transparent to-transparent" />
                <div className="absolute bottom-3.5 left-4 right-4 text-white">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-cyan-300">
                    Silicon · Wireless · Photonics
                  </div>
                  <div className="font-display mt-0.5 text-base font-bold leading-snug sm:text-lg">
                    VLSI, Embedded IoT &amp; RF Communications
                  </div>
                </div>
              </div>

              <div className="mt-2.5 grid grid-cols-3 gap-2">
                <Link
                  to="/about/department"
                  className="rounded-xl border border-slate-100 bg-slate-50 px-2.5 py-2 text-center transition-colors hover:border-blue-200 hover:bg-blue-50 dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-cyan-400/30 dark:hover:bg-slate-800"
                >
                  <div className="font-display text-xs font-extrabold text-[#0a244d] dark:text-cyan-300 sm:text-sm">
                    3 Core Labs
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">
                    VLSI · IoT · RF
                  </div>
                </Link>
                <Link
                  to="/projects"
                  className="rounded-xl border border-slate-100 bg-slate-50 px-2.5 py-2 text-center transition-colors hover:border-blue-200 hover:bg-blue-50 dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-cyan-400/30 dark:hover:bg-slate-800"
                >
                  <div className="font-display text-xs font-extrabold text-[#0a244d] dark:text-cyan-300 sm:text-sm">
                    Projects
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">
                    Student R&amp;D
                  </div>
                </Link>
                <Link
                  to="/herald/newsletters"
                  className="rounded-xl border border-slate-100 bg-slate-50 px-2.5 py-2 text-center transition-colors hover:border-blue-200 hover:bg-blue-50 dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-cyan-400/30 dark:hover:bg-slate-800"
                >
                  <div className="font-display text-xs font-extrabold text-[#0a244d] dark:text-cyan-300 sm:text-sm">
                    ECE Herald
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">
                    Monthly Press
                  </div>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
