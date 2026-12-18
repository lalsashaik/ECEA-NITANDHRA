import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, Menu, X } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { cn } from '@/lib/utils';

interface NavSubItem {
  label: string;
  to: string;
  description?: string;
  faIcon: string;
}

interface NavGroup {
  label: string;
  faIcon: string;
  items: NavSubItem[];
}

const DROPDOWN_GROUPS: Record<string, NavGroup> = {
  Services: {
    label: 'Services',
    faIcon: 'fa-solid fa-gears',
    items: [
      {
        label: 'Component List',
        to: '/components',
        description: 'Live ECE lab hardware inventory',
        faIcon: 'fa-solid fa-list-check',
      },
      {
        label: 'Components Request',
        to: '/components/request',
        description: 'Request lab components for projects',
        faIcon: 'fa-solid fa-screwdriver-wrench',
      },
      {
        label: 'Suggestions',
        to: '/suggestions',
        description: 'Submit proposals & feedback',
        faIcon: 'fa-solid fa-lightbulb',
      },
      {
        label: 'Events Registration',
        to: '/events/register',
        description: 'Register for upcoming initiatives',
        faIcon: 'fa-solid fa-clipboard-list',
      },
    ],
  },
  Resources: {
    label: 'Resources',
    faIcon: 'fa-solid fa-folder-open',
    items: [
      {
        label: 'Downloads Center',
        to: '/downloads',
        description: 'Central hub for files & archives',
        faIcon: 'fa-solid fa-download',
      },
      {
        label: 'Forms & Applications',
        to: '/forms',
        description: 'Official association templates',
        faIcon: 'fa-solid fa-file-lines',
      },
      {
        label: 'Lab Manuals & Resources',
        to: '/resources',
        description: 'Courseware, syllabi & lab guides',
        faIcon: 'fa-solid fa-book-open',
      },
      {
        label: 'Campus Gallery',
        to: '/gallery',
        description: 'High-resolution event photo albums',
        faIcon: 'fa-solid fa-images',
      },
      {
        label: 'Notice Board',
        to: '/notifications',
        description: 'Official circulars & alerts',
        faIcon: 'fa-solid fa-bell',
      },
    ],
  },
  Association: {
    label: 'Association',
    faIcon: 'fa-solid fa-users',
    items: [
      {
        label: 'About Association',
        to: '/about/association',
        description: 'Vision, mission & student verticals',
        faIcon: 'fa-solid fa-circle-info',
      },
      {
        label: 'Association Members',
        to: '/association',
        description: 'Secretaries, coordinators & executives',
        faIcon: 'fa-solid fa-user-group',
      },
      {
        label: 'Faculty Advisors',
        to: '/faculty-advisors',
        description: 'Association mentorship & guidance',
        faIcon: 'fa-solid fa-user-graduate',
      },
    ],
  },
  Herald: {
    label: 'Herald',
    faIcon: 'fa-solid fa-leaf',
    items: [
      {
        label: 'About Herald',
        to: '/about/herald',
        description: 'History, vision & editorial motto',
        faIcon: 'fa-solid fa-circle-info',
      },
      {
        label: 'Herald Editorial Team',
        to: '/herald/team',
        description: 'Editors, writers & design team',
        faIcon: 'fa-solid fa-users-gear',
      },
      {
        label: 'News Letters',
        to: '/herald/newsletters',
        description: 'Monthly archive & inline reader',
        faIcon: 'fa-solid fa-newspaper',
      },
    ],
  },
  About: {
    label: 'About',
    faIcon: 'fa-solid fa-circle-info',
    items: [
      {
        label: 'About Institute',
        to: '/about/institute',
        description: 'NIT Andhra Pradesh overview',
        faIcon: 'fa-solid fa-building-columns',
      },
      {
        label: 'About Department',
        to: '/about/department',
        description: 'Labs, programs & research verticals',
        faIcon: 'fa-solid fa-microchip',
      },
      {
        label: 'About Association',
        to: '/about/association',
        description: 'Student leadership & initiatives',
        faIcon: 'fa-solid fa-handshake',
      },
      {
        label: 'About Herald',
        to: '/about/herald',
        description: 'Official departmental monthly press',
        faIcon: 'fa-solid fa-newspaper',
      },
      {
        label: 'Web Developer',
        to: '/developer',
        description: 'Platform engineering & credits',
        faIcon: 'fa-solid fa-code',
      },
    ],
  },
};

const MENU_SEQUENCE = [
  { type: 'link' as const, label: 'Home', to: '/', faIcon: 'fa-solid fa-house' },
  { type: 'dropdown' as const, key: 'Services' },
  { type: 'dropdown' as const, key: 'Resources' },
  {
    type: 'link' as const,
    label: 'Faculty Directory',
    shortLabel: 'Faculty',
    to: '/faculty',
    faIcon: 'fa-solid fa-user-tie',
  },
  {
    type: 'link' as const,
    label: 'Projects',
    to: '/projects',
    faIcon: 'fa-solid fa-diagram-project',
  },
  { type: 'dropdown' as const, key: 'Association' },
  { type: 'dropdown' as const, key: 'Herald' },
  {
    type: 'link' as const,
    label: 'Events',
    to: '/events',
    faIcon: 'fa-solid fa-calendar-check',
  },
  { type: 'dropdown' as const, key: 'About' },
];

export function Navbar() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const location = useLocation();
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      {/* Tier 1: Institutional 3-Column Branding Header Banner */}
      <header className="relative z-30 w-full overflow-hidden border-b border-slate-200/90 bg-gradient-to-r from-[#f8fbff] via-white to-[#eef5ff] transition-colors dark:border-cyan-500/15 dark:bg-none dark:bg-[#000b18]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_50%,rgba(29,78,216,0.06),transparent_45%),radial-gradient(circle_at_85%_50%,rgba(8,145,178,0.06),transparent_45%)] dark:bg-[radial-gradient(circle_at_18%_50%,rgba(0,212,255,0.12),transparent_42%),radial-gradient(circle_at_82%_50%,rgba(59,130,246,0.12),transparent_42%)]"
        />

        <div className="relative mx-auto grid max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-2 px-3 py-2.5 sm:gap-3 sm:px-6 sm:py-3 lg:px-8 lg:py-3.5">
          {/* Left: ECEA Logo */}
          <div className="flex items-center justify-start">
            <Link to="/" className="group inline-flex items-center">
              <img
                src="/assets/ecea-logo2.png"
                alt="ECEA Logo"
                className="h-9 w-auto rounded-full bg-white/95 p-0.5 shadow-xs transition-transform duration-200 group-hover:scale-105 sm:h-12 dark:bg-transparent dark:p-0 dark:shadow-none"
              />
            </Link>
          </div>

          {/* Center: Institutional Title Stack */}
          <div className="min-w-0 px-1 text-center sm:px-2">
            <Link to="/" className="inline-block max-w-full">
              <div className="font-emblem truncate bg-gradient-to-r from-[#0a244d] via-[#1d4ed8] to-[#0891b2] bg-clip-text text-[14px] font-extrabold tracking-[0.06em] text-transparent sm:text-xl sm:tracking-[0.12em] lg:text-[26px] dark:from-white dark:via-cyan-100 dark:to-cyan-300 dark:drop-shadow-[0_0_14px_rgba(0,212,255,0.28)]">
                ECEA-NIT ANDHRA
              </div>
            </Link>
            <div className="mt-0.5 text-[10px] font-bold leading-tight tracking-wide text-amber-700 sm:text-xs dark:text-[#d4af37]">
              Department of Electronics and Communication Engineering
            </div>
            <div className="text-[10px] font-semibold text-slate-600 sm:text-xs dark:text-slate-200">
              NIT Andhra Pradesh
            </div>
          </div>

          {/* Right: NIT & Decade Logos */}
          <div className="flex items-center justify-end">
            <a
              href="https://nitandhra.ac.in/main/"
              target="_blank"
              rel="noopener noreferrer"
              title="NIT Andhra Pradesh Official Website"
              className="inline-flex items-center gap-2 sm:gap-2.5"
            >
              <img
                src="/assets/nit-logo.png"
                alt="NIT Andhra Pradesh"
                className="h-9 w-auto rounded-full bg-white/90 p-0.5 object-contain sm:h-11 dark:bg-white/95"
              />
              <img
                src="/assets/decade-logo.png"
                alt="NIT Andhra Decade Logo"
                className="hidden h-8 w-auto border-l border-slate-300 pl-2.5 object-contain sm:block sm:h-10 dark:border-white/25"
              />
            </a>
          </div>
        </div>
      </header>

      {/* Tier 2: Sticky Navigation Bar */}
      <nav
        ref={navRef}
        aria-label="Main navigation"
        className="sticky top-0 z-40 w-full border-b border-slate-200/90 bg-white/95 shadow-xs backdrop-blur-md transition-colors dark:border-cyan-500/20 dark:bg-[#020f20]/95 dark:shadow-[0_4px_20px_rgba(0,0,0,0.45)]"
      >
        {/* Desktop Navigation Row */}
        <div className="mx-auto hidden h-12 max-w-7xl items-center justify-center gap-0.5 px-3 lg:flex xl:gap-1.5 xl:px-4">
          {MENU_SEQUENCE.map((entry) => {
            if (entry.type === 'link') {
              return (
                <NavLink
                  key={entry.to}
                  to={entry.to}
                  end={entry.to === '/'}
                  className={({ isActive }) =>
                    cn(
                      'inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2 py-1.5 text-[12px] font-semibold transition-colors xl:px-3 xl:text-[13px]',
                      isActive
                        ? 'bg-blue-50 text-blue-700 dark:bg-cyan-400/15 dark:text-cyan-300'
                        : 'text-slate-700 hover:bg-slate-100 hover:text-blue-700 dark:text-slate-100 dark:hover:bg-white/10 dark:hover:text-cyan-300',
                    )
                  }
                >
                  <i className={cn(entry.faIcon, 'text-[11px]')} aria-hidden="true" />
                  {entry.shortLabel ? (
                    <>
                      <span className="xl:hidden">{entry.shortLabel}</span>
                      <span className="hidden xl:inline">{entry.label}</span>
                    </>
                  ) : (
                    <span>{entry.label}</span>
                  )}
                </NavLink>
              );
            }

            const group = DROPDOWN_GROUPS[entry.key];
            const isOpen = openDropdown === group.label;
            const isActiveGroup = group.items.some((i) => location.pathname === i.to);

            return (
              <div key={group.label} className="relative">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenDropdown(isOpen ? null : group.label)}
                  className={cn(
                    'inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2 py-1.5 text-[12px] font-semibold transition-colors cursor-pointer xl:px-3 xl:text-[13px]',
                    isOpen || isActiveGroup
                      ? 'bg-blue-50 text-blue-700 dark:bg-cyan-400/15 dark:text-cyan-300'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-blue-700 dark:text-slate-100 dark:hover:bg-white/10 dark:hover:text-cyan-300',
                  )}
                >
                  <i className={cn(group.faIcon, 'text-[11px]')} aria-hidden="true" />
                  <span>{group.label}</span>
                  <ChevronDown
                    className={cn(
                      'h-3 w-3 transition-transform duration-200',
                      isOpen && 'rotate-180',
                    )}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={prefersReduced ? false : { opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={prefersReduced ? undefined : { opacity: 0, y: 6, scale: 0.98 }}
                      transition={{ duration: 0.16, ease: 'easeOut' }}
                      className="absolute left-0 top-full z-50 w-72 pt-1.5"
                    >
                      <div className="rounded-2xl border border-slate-200/90 bg-white p-2 shadow-xl dark:border-cyan-500/20 dark:bg-[#001226]">
                        {group.items.map((item) => {
                          const active = location.pathname === item.to;
                          return (
                            <Link
                              key={`${group.label}-${item.to}`}
                              to={item.to}
                              onClick={() => setOpenDropdown(null)}
                              className={cn(
                                'flex items-start gap-3 rounded-xl p-2.5 transition-colors',
                                active
                                  ? 'bg-blue-50 text-blue-800 dark:bg-cyan-400/15 dark:text-cyan-300'
                                  : 'text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-white/10',
                              )}
                            >
                              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-blue-700 dark:bg-slate-800/90 dark:text-cyan-400">
                                <i className={cn(item.faIcon, 'text-xs')} aria-hidden="true" />
                              </div>
                              <div className="min-w-0">
                                <div className="text-sm font-semibold leading-tight">
                                  {item.label}
                                </div>
                                {item.description && (
                                  <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                                    {item.description}
                                  </div>
                                )}
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}

          <div className="ml-2 flex items-center gap-2 border-l border-slate-200 pl-3 dark:border-white/15">
            <ThemeToggle />

            <a
              href="/portal/login.html"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-emerald-600/80 bg-emerald-50 px-3 py-1.5 text-xs font-extrabold tracking-wider text-emerald-800 transition-all hover:bg-emerald-600 hover:text-white dark:border-emerald-400/80 dark:bg-emerald-500/15 dark:text-emerald-300 dark:hover:bg-emerald-500 dark:hover:text-slate-950"
            >
              <i className="fa-solid fa-user-shield text-xs" aria-hidden="true" />
              <span>LOGIN</span>
            </a>
          </div>
        </div>

        {/* Mobile Nav Bar Strip */}
        <div className="flex h-12 items-center justify-between px-3 sm:px-4 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold tracking-wider text-slate-800 dark:border-cyan-500/30 dark:bg-cyan-500/10 dark:text-cyan-300 cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            <span>MENU</span>
          </button>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href="/portal/login.html"
              className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-emerald-600/80 bg-emerald-50 px-3 py-1.5 text-xs font-extrabold tracking-wider text-emerald-800 dark:border-emerald-400/80 dark:bg-emerald-500/15 dark:text-emerald-300"
            >
              <i className="fa-solid fa-user-shield text-xs" aria-hidden="true" />
              <span>LOGIN</span>
            </a>
          </div>
        </div>
      </nav>

      {/* Fullscreen Portal-backed Mobile Navigation Sheet */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={prefersReduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={prefersReduced ? undefined : { opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="fixed inset-0 z-[95] flex flex-col bg-slate-950/60 backdrop-blur-xs lg:hidden"
                onClick={() => setMobileOpen(false)}
              >
                <motion.div
                  initial={prefersReduced ? false : { x: '-100%' }}
                  animate={{ x: 0 }}
                  exit={prefersReduced ? undefined : { x: '-100%' }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="flex h-[100dvh] w-[86%] max-w-sm flex-col border-r border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#020f20]"
                >
                  {/* Drawer Brand Header */}
                  <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3.5 dark:border-slate-800">
                    <div className="flex items-center gap-2.5">
                      <img
                        src="/assets/ecea-logo2.png"
                        alt="ECEA Logo"
                        className="h-8 w-8 rounded-full bg-white p-0.5 object-contain dark:bg-transparent"
                      />
                      <div>
                        <div className="font-emblem text-sm font-extrabold tracking-wider text-[#0a244d] dark:text-white">
                          ECEA-NIT ANDHRA
                        </div>
                        <div className="text-[10px] font-medium text-slate-500 dark:text-cyan-300">
                          Navigation Menu
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setMobileOpen(false)}
                      aria-label="Close navigation menu"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:bg-rose-50 hover:text-rose-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  {/* Scrollable Links */}
                  <div className="flex-1 space-y-2 overflow-y-auto px-4 py-4">
                    {MENU_SEQUENCE.map((entry) => {
                      if (entry.type === 'link') {
                        return (
                          <Link
                            key={entry.to}
                            to={entry.to}
                            onClick={() => setMobileOpen(false)}
                            className="flex min-h-11 items-center gap-3 rounded-xl border border-slate-200/80 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-900 active:bg-blue-50 dark:border-slate-800 dark:bg-slate-900/70 dark:text-white"
                          >
                            <i
                              className={cn(
                                entry.faIcon,
                                'w-4 text-center text-blue-700 dark:text-cyan-400',
                              )}
                              aria-hidden="true"
                            />
                            <span>{entry.label}</span>
                          </Link>
                        );
                      }

                      const group = DROPDOWN_GROUPS[entry.key];
                      const expanded = mobileExpanded === group.label;
                      return (
                        <div
                          key={group.label}
                          className="overflow-hidden rounded-xl border border-slate-200/80 dark:border-slate-800"
                        >
                          <button
                            type="button"
                            onClick={() =>
                              setMobileExpanded(expanded ? null : group.label)
                            }
                            aria-expanded={expanded}
                            className="flex min-h-11 w-full items-center justify-between bg-slate-50/70 px-4 py-2.5 text-left text-sm font-semibold text-slate-900 dark:bg-slate-900/50 dark:text-white cursor-pointer"
                          >
                            <span className="inline-flex items-center gap-3">
                              <i
                                className={cn(
                                  group.faIcon,
                                  'w-4 text-center text-blue-700 dark:text-cyan-400',
                                )}
                                aria-hidden="true"
                              />
                              <span>{group.label}</span>
                            </span>
                            <ChevronDown
                              className={cn(
                                'h-4 w-4 transition-transform duration-200',
                                expanded && 'rotate-180',
                              )}
                            />
                          </button>
                          <AnimatePresence initial={false}>
                            {expanded && (
                              <motion.div
                                initial={prefersReduced ? false : { opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
                                transition={{ duration: 0.18 }}
                                className="divide-y divide-slate-100 bg-white dark:divide-slate-800/70 dark:bg-[#0d1628]"
                              >
                                {group.items.map((item) => (
                                  <Link
                                    key={`${group.label}-${item.to}`}
                                    to={item.to}
                                    onClick={() => setMobileOpen(false)}
                                    className="flex min-h-11 items-center gap-3 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800/50"
                                  >
                                    <i
                                      className={cn(
                                        item.faIcon,
                                        'w-4 text-center text-blue-700 dark:text-cyan-400',
                                      )}
                                      aria-hidden="true"
                                    />
                                    <span>{item.label}</span>
                                  </Link>
                                ))}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>

                  {/* Drawer Footer: Theme & Portal Login */}
                  <div className="space-y-3 border-t border-slate-200 p-4 dark:border-slate-800">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Theme
                      </span>
                      <ThemeToggle showSystemOption />
                    </div>
                    <a
                      href="/portal/login.html"
                      className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-emerald-600/80 bg-emerald-50 px-4 py-2.5 text-sm font-extrabold tracking-wider text-emerald-800 dark:border-emerald-400/80 dark:bg-emerald-500/15 dark:text-emerald-300"
                    >
                      <i className="fa-solid fa-user-shield" aria-hidden="true" />
                      <span>PORTAL LOGIN</span>
                    </a>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
