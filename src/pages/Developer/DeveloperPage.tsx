import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Cpu,
  Database,
  Globe,
  GraduationCap,
  IdCard,
  Landmark,
  Layers,
  Linkedin,
  Mail,
  ShieldCheck,
  Sparkles,
  Twitter,
  X,
  ZoomIn,
} from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { FadeInSection, StaggerGrid, StaggerItem } from '@/components/common/MotionPrimitives';
import { usePageMeta } from '@/hooks/usePageMeta';

export function DeveloperPage() {
  usePageMeta(
    'Web Developer',
    'Shaik Lalsa — Web Developer & Architect of the ECEA NIT Andhra Pradesh Portal.',
  );

  const [photoOpen, setPhotoOpen] = useState(false);

  useEffect(() => {
    if (!photoOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPhotoOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [photoOpen]);

  const skillGroups = [
    {
      title: 'Frontend Architecture',
      icon: Globe,
      items: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'HTML5 / CSS3', 'JavaScript'],
    },
    {
      title: 'Backend & Realtime Cloud',
      icon: Database,
      items: ['Firebase Modular SDK', 'Realtime Database', 'Firebase Auth', 'Firebase Hosting', 'Zod Validation'],
    },
    {
      title: 'Core ECE & Embedded IoT',
      icon: Cpu,
      items: ['ESP32 / ESP32-CAM', 'Embedded C', 'IoT Systems', 'Sensors & Actuators', 'Hardware Co-Design'],
    },
  ];

  const contributions = [
    {
      title: 'End-to-End Platform Architecture',
      description:
        'Designed and built the complete ECEA NIT Andhra Pradesh web platform from the ground up using React, TypeScript, Tailwind CSS, and Framer Motion with light/dark themes.',
      icon: Layers,
    },
    {
      title: 'Realtime Firebase Ecosystem',
      description:
        'Architected live Firebase Realtime Database and Storage workflows powering events, registrations, notices, faculty directories, projects, gallery albums, and lab inventory.',
      icon: Database,
    },
    {
      title: 'Unified Public & Admin Portal',
      description:
        'Created both the public-facing association portal and the role-based administrative portal working seamlessly together for department operations.',
      icon: ShieldCheck,
    },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Platform Engineering"
        title="Web Developer"
        subtitle="Architecture, engineering, and digital craftsmanship behind the ECEA NIT Andhra Pradesh Portal."
      />

      <div className="mx-auto max-w-6xl space-y-9 px-4 py-7 sm:px-6 lg:px-8">
        {/* Executive Profile Card */}
        <FadeInSection>
          <div className="surface-card overflow-hidden rounded-3xl">
            <div className="relative h-28 bg-gradient-to-r from-[#0a244d] via-[#154288] to-[#0891b2] sm:h-36 dark:from-[#061326] dark:via-[#0f2b57] dark:to-[#0c5670]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,rgba(56,189,248,0.28),transparent_45%)]"
              />
            </div>

            <div className="px-5 pb-7 sm:px-9 sm:pb-9">
              <div className="flex flex-col gap-5 md:flex-row md:items-end md:gap-7">
                {/* High-Clarity Enlarged Portrait Frame */}
                <button
                  type="button"
                  onClick={() => setPhotoOpen(true)}
                  title="View full-resolution photo"
                  className="group relative -mt-20 w-40 shrink-0 self-center overflow-hidden rounded-2xl bg-white p-1.5 shadow-2xl ring-1 ring-slate-200/90 transition-transform duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 sm:-mt-24 sm:w-48 md:self-auto lg:w-52 dark:bg-[#0d1628] dark:ring-cyan-400/25 cursor-pointer"
                >
                  <div className="relative aspect-[9/10] w-full overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-900">
                    <img
                      src="/assets/lalsa-profile.jpeg"
                      alt="Shaik Lalsa — Lead Portal Developer"
                      decoding="sync"
                      className="h-full w-full object-cover object-[50%_12%] contrast-[1.03] saturate-[1.04] brightness-[1.01] transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="pointer-events-none absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-slate-950/70 px-2.5 py-1 text-[10px] font-semibold text-white opacity-90 backdrop-blur-xs transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
                      <ZoomIn className="h-3 w-3" />
                      <span>View</span>
                    </span>
                  </div>
                </button>

                {/* Name, Credentials & Social Actions */}
                <div className="flex min-w-0 flex-1 flex-col justify-between gap-4 pt-1 text-center md:pt-4 md:text-left xl:flex-row xl:items-end">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-center gap-2 md:justify-start">
                      <Badge variant="cyan" className="px-3 py-1 text-xs">
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>Creator &amp; Portal Developer</span>
                      </Badge>
                      <Badge variant="default" className="px-3 py-1 text-xs">
                        ECE Batch 2023–2027
                      </Badge>
                    </div>
                    <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#0a244d] sm:text-3xl lg:text-[34px] dark:text-white">
                      SHAIK LALSA
                    </h2>
                    <p className="text-sm font-medium text-slate-600 sm:text-base dark:text-slate-300">
                      B.Tech in Electronics &amp; Communication Engineering · NIT Andhra Pradesh
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-2 md:justify-start xl:shrink-0">
                    <Button asChild size="sm" variant="outline">
                      <a
                        href="https://in.linkedin.com/in/lalsashaik"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Linkedin className="h-4 w-4 text-blue-700 dark:text-cyan-400" />
                        <span>LinkedIn</span>
                      </a>
                    </Button>
                    <Button asChild size="sm" variant="outline">
                      <a
                        href="https://twitter.com/lalsashaik"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Twitter className="h-4 w-4 text-blue-600 dark:text-cyan-400" />
                        <span>Twitter</span>
                      </a>
                    </Button>
                    <Button asChild size="sm" variant="primary">
                      <a href="mailto:623174@nitandhra.ac.in">
                        <Mail className="h-4 w-4" />
                        <span>Contact</span>
                      </a>
                    </Button>
                  </div>
                </div>
              </div>

              <div className="mt-7 grid gap-6 border-t border-slate-100 pt-7 dark:border-slate-800 lg:grid-cols-12">
                <div className="space-y-3 lg:col-span-7">
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-white sm:text-lg">
                    About the Developer
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                    A passionate Electronics and Communication Engineering undergraduate
                    specializing in full-stack web architectures, cloud-backed realtime
                    portals, and IoT systems integration. As the original creator and
                    developer of the <strong>ECEA Portal</strong>, my focus is building
                    fast, accessible, institutional-grade software that empowers students,
                    faculty, and departmental clubs across NIT Andhra Pradesh.
                  </p>
                </div>
                <div className="space-y-3 rounded-2xl border border-slate-200/80 bg-slate-50/90 p-5 text-xs sm:text-sm dark:border-slate-800 dark:bg-slate-900/70 lg:col-span-5">
                  <div className="flex items-center gap-3 text-slate-700 dark:text-slate-200">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-100/80 text-blue-700 dark:bg-cyan-400/10 dark:text-cyan-400">
                      <Landmark className="h-4 w-4" />
                    </span>
                    <span className="font-medium">National Institute of Technology, Andhra Pradesh</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-700 dark:text-slate-200">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-100/80 text-blue-700 dark:bg-cyan-400/10 dark:text-cyan-400">
                      <GraduationCap className="h-4 w-4" />
                    </span>
                    <span className="font-medium">Department of ECE (2023–2027)</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-700 dark:text-slate-200">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-100/80 text-blue-700 dark:bg-cyan-400/10 dark:text-cyan-400">
                      <IdCard className="h-4 w-4" />
                    </span>
                    <span className="font-medium">Roll Number: 623174</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FadeInSection>

        {/* Portal Architecture Contributions */}
        <section className="space-y-5">
          <FadeInSection>
            <h3 className="font-display text-xl font-bold text-[#0a244d] dark:text-white">
              Portal Engineering Contributions
            </h3>
          </FadeInSection>
          <StaggerGrid className="grid gap-6 md:grid-cols-3">
            {contributions.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title}>
                  <div className="surface-card surface-card-hover h-full rounded-2xl p-6">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-cyan-400/10 dark:text-cyan-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </section>

        {/* Technical Stack Matrix */}
        <section className="space-y-5">
          <FadeInSection>
            <h3 className="font-display text-xl font-bold text-[#0a244d] dark:text-white">
              Technical Stack &amp; Capabilities
            </h3>
          </FadeInSection>
          <div className="grid gap-6 md:grid-cols-3">
            {skillGroups.map((grp) => {
              const Icon = grp.icon;
              return (
                <div key={grp.title} className="surface-card rounded-2xl p-6">
                  <div className="mb-4 flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-700 dark:bg-cyan-400/10 dark:text-cyan-300">
                      <Icon className="h-4 w-4" />
                    </span>
                    <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                      {grp.title}
                    </h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {grp.items.map((skill) => (
                      <Badge key={skill} variant="neutral" className="px-2.5 py-1 text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Featured Work Link */}
        <FadeInSection>
          <div className="surface-card flex flex-col items-start justify-between gap-4 rounded-2xl border-l-4 border-l-blue-700 p-6 dark:border-l-cyan-400 sm:flex-row sm:items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-cyan-400">
                Featured Research &amp; Engineering
              </span>
              <h4 className="font-display mt-1 text-lg font-bold text-slate-900 dark:text-white">
                Explore Student Projects &amp; Feedback
              </h4>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                View departmental prototypes or submit suggestions to improve the ECEA portal.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2.5">
              <Button asChild variant="outline" size="sm">
                <Link to="/projects">
                  <span>View Projects</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
              <Button asChild variant="primary" size="sm">
                <Link to="/suggestions">Share Feedback</Link>
              </Button>
            </div>
          </div>
        </FadeInSection>
      </div>

      {/* Full-Resolution Photo Modal */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {photoOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-slate-950/90 p-4 backdrop-blur-md"
                onClick={() => setPhotoOpen(false)}
              >
                <div className="mb-3 flex w-full max-w-lg items-center justify-between text-white">
                  <div>
                    <div className="font-display text-sm font-bold">SHAIK LALSA</div>
                    <div className="text-xs text-slate-300">
                      Creator &amp; Portal Developer · ECE Batch 2023–2027
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPhotoOpen(false)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-rose-500/80 cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                    <span>Close</span>
                  </button>
                </div>
                <motion.div
                  initial={{ scale: 0.94, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.94, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  onClick={(e) => e.stopPropagation()}
                  className="max-h-[82vh] max-w-lg overflow-hidden rounded-2xl border border-white/15 bg-slate-900 shadow-2xl"
                >
                  <img
                    src="/assets/lalsa-profile.jpeg"
                    alt="Shaik Lalsa — Lead Portal Developer"
                    className="max-h-[82vh] w-auto object-contain"
                  />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </div>
  );
}
