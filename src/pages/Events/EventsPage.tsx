import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Calendar,
  Clock,
  Image as ImageIcon,
  MapPin,
  UserPlus,
} from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { SearchFilterBar } from '@/components/common/SearchFilterBar';
import { EmptyState, ErrorState, LoadingState } from '@/components/common/EmptyState';
import { SmartMediaImage } from '@/components/common/SmartMediaImage';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { StaggerGrid, StaggerItem } from '@/components/common/MotionPrimitives';
import { useRtdbList } from '@/hooks/useRtdb';
import { usePageMeta } from '@/hooks/usePageMeta';
import type { EventItem } from '@/types/ecea';
import { isUpcomingEventDate } from '@/utils/date';
import { cn } from '@/lib/utils';

type StatusFilter = 'all' | 'upcoming' | 'past';
type CategoryFilter = 'all' | 'Branch Specific' | 'Open Event';

export function EventsPage() {
  usePageMeta(
    'Events & Workshops',
    'Browse upcoming and past ECEA workshops, symposiums, guest lectures, and technical meetups at NIT Andhra Pradesh.',
  );

  const { data, loading, error } = useRtdbList('event-management');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);

  const filteredEvents = useMemo(() => {
    const q = search.trim().toLowerCase();
    return data.filter((evt) => {
      const upcoming = isUpcomingEventDate(evt.date);
      if (statusFilter === 'upcoming' && !upcoming) return false;
      if (statusFilter === 'past' && upcoming) return false;

      const evtType = evt.eventType || 'Branch Specific';
      if (categoryFilter !== 'all' && evtType !== categoryFilter) return false;

      if (!q) return true;
      return (
        (evt.title || '').toLowerCase().includes(q) ||
        (evt.venue || '').toLowerCase().includes(q) ||
        (evt.highlights || '').toLowerCase().includes(q) ||
        (evt.desc || '').toLowerCase().includes(q)
      );
    });
  }, [data, search, statusFilter, categoryFilter]);

  const upcomingList = useMemo(
    () =>
      filteredEvents
        .filter((e) => isUpcomingEventDate(e.date))
        .sort((a, b) => new Date(a.date || 0).getTime() - new Date(b.date || 0).getTime()),
    [filteredEvents],
  );

  const pastList = useMemo(
    () =>
      filteredEvents
        .filter((e) => !isUpcomingEventDate(e.date))
        .sort((a, b) => new Date(b.date || 0).getTime() - new Date(a.date || 0).getTime()),
    [filteredEvents],
  );

  const renderEventCard = (evt: EventItem, upcoming: boolean) => {
    const d = evt.date ? new Date(evt.date) : null;
    const validDate = d && !Number.isNaN(d.getTime());
    const day = validDate ? String(d.getDate()).padStart(2, '0') : '--';
    const month = validDate
      ? d.toLocaleString('en-US', { month: 'short' }).toUpperCase()
      : 'TBA';
    const tags = evt.highlights
      ? evt.highlights
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean)
      : [];

    return (
      <StaggerItem key={evt.id}>
        <article className="surface-card surface-card-hover flex h-full flex-col overflow-hidden rounded-2xl">
          <div className="relative h-44 overflow-hidden">
            <SmartMediaImage
              primaryUrl={evt.thumbnail}
              fallbackAsset="/assets/event1.jpg"
              alt={evt.title || 'Event banner'}
              size="w800"
              className="object-cover"
            />
            <div className="absolute left-3 top-3 flex flex-col items-center rounded-xl bg-white/95 px-2.5 py-1.5 text-center shadow-sm dark:bg-slate-900/95">
              <span className="font-display text-base font-extrabold leading-none text-[#0a244d] dark:text-white">
                {day}
              </span>
              <span className="mt-0.5 text-[10px] font-bold uppercase text-blue-700 dark:text-cyan-400">
                {month}
              </span>
            </div>
            <div className="absolute right-3 top-3">
              <Badge variant={upcoming ? 'success' : 'neutral'}>
                {upcoming ? 'Upcoming' : 'Completed'}
              </Badge>
            </div>
          </div>

          <div className="flex flex-1 flex-col p-5">
            <div className="mb-2">
              <Badge variant="default">{evt.eventType || 'Branch Specific'}</Badge>
            </div>
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              {evt.title || 'Untitled Event'}
            </h3>

            {tags.length > 0 && (
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {tags.slice(0, 4).map((tag) => (
                  <Badge key={tag} variant="cyan" className="text-[11px]">
                    {tag}
                  </Badge>
                ))}
              </div>
            )}

            <div className="mt-4 space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
              <div className="flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 shrink-0 text-blue-600 dark:text-cyan-400" />
                <span>
                  {evt.date || 'TBA'} · {evt.time || '10:00 AM'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-blue-600 dark:text-cyan-400" />
                <span className="truncate">{evt.venue || 'ECE Department'}</span>
              </div>
            </div>

            <div className="mt-5 flex gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="flex-1"
                onClick={() => setSelectedEvent(evt)}
              >
                <span>Details</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Button>
              {upcoming && (
                <Button asChild variant="primary" size="sm" className="flex-1">
                  <Link to={`/events/register?id=${evt.id}`}>Register</Link>
                </Button>
              )}
            </div>
          </div>
        </article>
      </StaggerItem>
    );
  };

  return (
    <div>
      <PageHeader
        eyebrow="Calendar & Registrations"
        title="Event Timeline"
        subtitle="Workshops, symposiums, expert talks, and technical meetups hosted by ECEA."
        actions={
          <Button asChild variant="primary">
            <Link to="/events/register">
              <UserPlus className="h-4 w-4" />
              <span>Register for an Event</span>
            </Link>
          </Button>
        }
      />

      <div className="mx-auto max-w-7xl space-y-7 px-4 py-6 sm:px-6 lg:px-8">
        <SearchFilterBar
          value={search}
          onChange={setSearch}
          placeholder="Search events by title, venue, or topic..."
          rightSlot={
            <div className="flex flex-wrap items-center gap-2">
              {(['all', 'upcoming', 'past'] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={cn(
                    'rounded-lg border px-3 py-1.5 text-xs font-semibold capitalize transition-colors cursor-pointer',
                    statusFilter === status
                      ? 'border-blue-600 bg-blue-50 text-blue-700 dark:border-cyan-400 dark:bg-cyan-400/15 dark:text-cyan-300'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300',
                  )}
                >
                  {status}
                </button>
              ))}
              {(['all', 'Branch Specific', 'Open Event'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={cn(
                    'rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
                    categoryFilter === cat
                      ? 'border-[#0a244d] bg-[#0a244d] text-white dark:border-blue-500 dark:bg-blue-600'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300',
                  )}
                >
                  {cat === 'all' ? 'All Categories' : cat}
                </button>
              ))}
            </div>
          }
        />

        {loading && <LoadingState message="Loading event timeline..." />}
        {error && <ErrorState message={error} />}

        {!loading && !error && filteredEvents.length === 0 && (
          <EmptyState
            title="No matching events found"
            description="Adjust your filters or check back soon for upcoming association events."
            icon={<Calendar className="h-6 w-6" />}
          />
        )}

        {!loading && !error && upcomingList.length > 0 && (
          <section className="space-y-5">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
              <h2 className="font-display text-xl font-bold text-[#0a244d] dark:text-white">
                Upcoming Events
              </h2>
              <Badge variant="success">{upcomingList.length}</Badge>
            </div>
            <StaggerGrid className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {upcomingList.map((evt) => renderEventCard(evt, true))}
            </StaggerGrid>
          </section>
        )}

        {!loading && !error && pastList.length > 0 && (
          <section className="space-y-5">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
              <h2 className="font-display text-xl font-bold text-[#0a244d] dark:text-white">
                Past Highlights
              </h2>
              <Badge variant="neutral">{pastList.length}</Badge>
            </div>
            <StaggerGrid className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {pastList.map((evt) => renderEventCard(evt, false))}
            </StaggerGrid>
          </section>
        )}
      </div>

      {/* Event Detail Modal */}
      <Dialog
        open={Boolean(selectedEvent)}
        onOpenChange={(open) => {
          if (!open) setSelectedEvent(null);
        }}
      >
        <DialogContent className="max-h-[90dvh] overflow-y-auto">
          {selectedEvent && (
            <>
              <DialogHeader>
                <div className="mb-2 flex flex-wrap gap-2">
                  <Badge variant="cyan">
                    {selectedEvent.eventType || 'Branch Specific'}
                  </Badge>
                  <Badge
                    variant={
                      isUpcomingEventDate(selectedEvent.date) ? 'success' : 'neutral'
                    }
                  >
                    {isUpcomingEventDate(selectedEvent.date) ? 'Upcoming' : 'Completed'}
                  </Badge>
                </div>
                <DialogTitle>{selectedEvent.title || 'Event Details'}</DialogTitle>
                <DialogDescription>
                  {selectedEvent.date || 'TBA'} · {selectedEvent.time || 'TBA'} ·{' '}
                  {selectedEvent.venue || 'ECE Department'}
                </DialogDescription>
              </DialogHeader>

              <div className="h-56 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
                <SmartMediaImage
                  primaryUrl={selectedEvent.thumbnail}
                  fallbackAsset="/assets/event1.jpg"
                  alt={selectedEvent.title || 'Event'}
                  size="w1200"
                  className="object-cover"
                />
              </div>

              {selectedEvent.highlights && (
                <div className="flex flex-wrap gap-1.5">
                  {selectedEvent.highlights
                    .split(',')
                    .map((t) => t.trim())
                    .filter(Boolean)
                    .map((tag) => (
                      <Badge key={tag} variant="default">
                        {tag}
                      </Badge>
                    ))}
                </div>
              )}

              <div className="whitespace-pre-wrap text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {selectedEvent.desc || 'No additional description provided.'}
              </div>

              <div className="flex flex-wrap justify-end gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                {isUpcomingEventDate(selectedEvent.date) ? (
                  <Button asChild variant="primary">
                    <Link to={`/events/register?id=${selectedEvent.id}`}>
                      <UserPlus className="h-4 w-4" />
                      <span>Register Now</span>
                    </Link>
                  </Button>
                ) : (
                  <Button asChild variant="outline">
                    <Link to="/gallery">
                      <ImageIcon className="h-4 w-4" />
                      <span>View Event Media</span>
                    </Link>
                  </Button>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
