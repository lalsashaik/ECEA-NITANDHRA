import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Bell, Calendar, ChevronDown, ExternalLink } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { SearchFilterBar } from '@/components/common/SearchFilterBar';
import { EmptyState, ErrorState, LoadingState } from '@/components/common/EmptyState';
import { Badge } from '@/components/ui/badge';
import { useNotifications } from '@/hooks/useRtdb';
import { usePageMeta } from '@/hooks/usePageMeta';
import { formatShortDate } from '@/utils/date';
import { cn } from '@/lib/utils';

type NoticeFilter = 'all' | 'urgent' | 'announcement' | 'event';

export function NotificationsPage() {
  usePageMeta(
    'Notice Board & Notifications',
    'Official circulars, academic alerts, and event announcements from ECEA NIT Andhra Pradesh.',
  );

  const { data, loading, error } = useNotifications();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<NoticeFilter>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const prefersReduced = useReducedMotion();

  const notices = useMemo(() => {
    const q = search.trim().toLowerCase();
    return data
      .filter((n) => String(n.category || '').trim().toLowerCase() !== 'scrolling')
      .filter((n) => {
        const cat = (n.category || '').toLowerCase();
        const prio = (n.priority || '').toLowerCase();
        if (filter === 'urgent') {
          if (!(prio === 'high' || prio === 'urgent' || cat === 'urgent')) return false;
        } else if (filter === 'announcement') {
          if (!cat.includes('announcement') && !cat.includes('notice')) return false;
        } else if (filter === 'event') {
          if (!cat.includes('event') && !cat.includes('reg')) return false;
        }

        if (!q) return true;
        return (
          (n.title || '').toLowerCase().includes(q) ||
          (n.message || '').toLowerCase().includes(q) ||
          cat.includes(q)
        );
      });
  }, [data, search, filter]);

  return (
    <div>
      <PageHeader
        eyebrow="Circulars & Alerts"
        title="Notice Board"
        subtitle="Official departmental announcements, real-time academic alerts, and event bulletins."
      />

      <div className="mx-auto max-w-5xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        <SearchFilterBar
          value={search}
          onChange={setSearch}
          placeholder="Search notices by title, category, or keywords..."
          rightSlot={
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { key: 'all', label: 'All' },
                  { key: 'urgent', label: 'Important' },
                  { key: 'announcement', label: 'Announcements' },
                  { key: 'event', label: 'Events' },
                ] as const
              ).map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setFilter(item.key)}
                  className={cn(
                    'rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
                    filter === item.key
                      ? 'border-blue-600 bg-blue-50 text-blue-700 dark:border-cyan-400 dark:bg-cyan-400/15 dark:text-cyan-300'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300',
                  )}
                >
                  {item.label}
                </button>
              ))}
            </div>
          }
        />

        {loading && <LoadingState message="Loading official notice board..." />}
        {error && <ErrorState message={error} />}

        {!loading && !error && notices.length === 0 && (
          <EmptyState
            title="No notifications found"
            description="No bulletins matched your current filter or search query."
            icon={<Bell className="h-6 w-6" />}
          />
        )}

        {!loading && !error && notices.length > 0 && (
          <div className="space-y-3">
            {notices.map((notice, idx) => {
              const prio = (notice.priority || 'normal').toLowerCase().trim();
              const cat = (notice.category || '').trim();
              const isUrgent =
                prio === 'high' || prio === 'urgent' || cat.toLowerCase() === 'urgent';
              const isEvent =
                cat.toLowerCase().includes('event') || cat.toLowerCase().includes('reg');
              const label = cat || (prio === 'high' ? 'Urgent' : 'Notice');
              const message = (notice.message || '').trim();
              const hasBody = message.length > 0;
              const isOpen = expandedId === notice.id;

              return (
                <article
                  key={notice.id}
                  className={cn(
                    'surface-card overflow-hidden rounded-2xl transition-colors',
                    isUrgent &&
                      'border-l-4 border-l-rose-500 dark:border-l-rose-400',
                  )}
                >
                  <div
                    role={hasBody ? 'button' : undefined}
                    tabIndex={hasBody ? 0 : undefined}
                    aria-expanded={hasBody ? isOpen : undefined}
                    onClick={() => {
                      if (hasBody) setExpandedId(isOpen ? null : notice.id);
                    }}
                    onKeyDown={(e) => {
                      if (hasBody && (e.key === 'Enter' || e.key === ' ')) {
                        e.preventDefault();
                        setExpandedId(isOpen ? null : notice.id);
                      }
                    }}
                    className={cn(
                      'flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between',
                      hasBody && 'cursor-pointer hover:bg-slate-50/70 dark:hover:bg-slate-900/40',
                    )}
                  >
                    <div className="min-w-0 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge
                          variant={
                            isUrgent
                              ? 'destructive'
                              : isEvent
                                ? 'cyan'
                                : 'default'
                          }
                        >
                          {label}
                        </Badge>
                        {idx < 2 && <Badge variant="success">New</Badge>}
                        <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                          <Calendar className="h-3.5 w-3.5" />
                          {formatShortDate(notice.timestamp)}
                        </span>
                      </div>
                      <h2 className="font-display text-base font-bold text-slate-900 dark:text-white sm:text-lg">
                        {notice.title || 'Official Notice'}
                      </h2>
                    </div>

                    <div className="flex shrink-0 items-center gap-2.5">
                      {notice.link && (
                        <a
                          href={notice.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-50 dark:border-slate-700 dark:bg-slate-900 dark:text-cyan-300 dark:hover:bg-slate-800"
                        >
                          <span>Attachment</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {hasBody && (
                        <ChevronDown
                          className={cn(
                            'h-5 w-5 text-slate-400 transition-transform duration-200',
                            isOpen && 'rotate-180 text-blue-600 dark:text-cyan-400',
                          )}
                        />
                      )}
                    </div>
                  </div>

                  <AnimatePresence initial={false}>
                    {hasBody && isOpen && (
                      <motion.div
                        initial={prefersReduced ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={prefersReduced ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: 'easeOut' }}
                        className="overflow-hidden border-t border-slate-100 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-900/40"
                      >
                        <div className="whitespace-pre-wrap p-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                          {message}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
