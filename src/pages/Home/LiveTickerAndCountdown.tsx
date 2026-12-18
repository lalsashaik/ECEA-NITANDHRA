import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarClock, Radio, UserPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { EventItem, NotificationItem } from '@/types/ecea';

interface LiveTickerAndCountdownProps {
  notifications: NotificationItem[];
  events: EventItem[];
}

export function LiveTickerAndCountdown({
  notifications,
  events,
}: LiveTickerAndCountdownProps) {
  const [now, setNow] = useState(() => Date.now());

  const scrollingItems = useMemo(() => {
    const filtered = notifications.filter(
      (n) => String(n.category || '').trim().toLowerCase() === 'scrolling',
    );
    if (filtered.length === 0) {
      return [
        {
          id: 'default-1',
          title: 'ECEA NIT Andhra Pradesh',
          message: 'Official Department Portal Synchronized Live',
        },
        {
          id: 'default-2',
          title: 'The ECE Herald',
          message: 'Explore latest volumes, technical articles, and placement stories',
        },
      ];
    }
    return filtered;
  }, [notifications]);

  const nextUpcomingEvent = useMemo(() => {
    const current = Date.now();
    const candidates = events
      .map((evt) => {
        const dt = new Date(`${evt.date || ''} ${evt.time || '00:00'}`).getTime();
        return { evt, dt };
      })
      .filter(({ dt }) => !Number.isNaN(dt) && dt - current > -10800000)
      .sort((a, b) => a.dt - b.dt);

    return candidates[0] ?? null;
  }, [events]);

  useEffect(() => {
    if (!nextUpcomingEvent) return;
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [nextUpcomingEvent]);

  const countdown = useMemo(() => {
    if (!nextUpcomingEvent) return null;
    const distance = nextUpcomingEvent.dt - now;
    const todayIso = new Date(now).toLocaleDateString('en-CA');
    const isLiveToday = todayIso === nextUpcomingEvent.evt.date || distance < 0;

    if (isLiveToday) {
      return { isLiveToday: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    return {
      isLiveToday: false,
      days: Math.floor(distance / (1000 * 60 * 60 * 24)),
      hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
      minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
      seconds: Math.floor((distance % (1000 * 60)) / 1000),
    };
  }, [nextUpcomingEvent, now]);

  return (
    <>
      {/* Live Scrolling Announcement Ticker */}
      <div className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0b1426]">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-blue-700 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white dark:bg-cyan-500 dark:text-slate-950">
            <Radio className="h-3 w-3 animate-pulse" />
            <span>Live</span>
          </span>
          <div className="relative flex-1 overflow-hidden">
            <div className="animate-ecea-marquee gap-10 whitespace-nowrap text-sm text-slate-700 dark:text-slate-200">
              {[...scrollingItems, ...scrollingItems].map((item, idx) => (
                <span key={`${item.id}-${idx}`} className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-500" />
                  <strong className="font-semibold text-[#0a244d] dark:text-cyan-300">
                    {item.title || 'Update'}:
                  </strong>
                  <span>{item.message || ''}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Nearest Upcoming Event Countdown Banner */}
      {nextUpcomingEvent && countdown && (
        <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
          <div className="surface-card flex flex-col items-start justify-between gap-5 rounded-2xl border-l-4 border-l-blue-700 p-5 dark:border-l-cyan-400 md:flex-row md:items-center md:p-6">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-cyan-400">
                <CalendarClock className="h-4 w-4" />
                <span>Next Association Initiative</span>
              </div>
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                {nextUpcomingEvent.evt.title || 'Upcoming ECEA Event'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {nextUpcomingEvent.evt.date} · {nextUpcomingEvent.evt.time || '10:00 AM'} ·{' '}
                {nextUpcomingEvent.evt.venue || 'ECE Department'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              {countdown.isLiveToday ? (
                <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-500/30">
                  <span className="h-2 w-2 animate-ping rounded-full bg-emerald-500" />
                  Event Live Today
                </span>
              ) : (
                <div className="flex items-center gap-2">
                  {[
                    { label: 'Days', value: countdown.days },
                    { label: 'Hrs', value: countdown.hours },
                    { label: 'Mins', value: countdown.minutes },
                    { label: 'Secs', value: countdown.seconds },
                  ].map((unit) => (
                    <div
                      key={unit.label}
                      className="flex min-w-[3.4rem] flex-col items-center rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 dark:border-slate-700 dark:bg-slate-900"
                    >
                      <span className="font-display text-lg font-extrabold tabular-nums text-[#0a244d] dark:text-cyan-300">
                        {String(unit.value).padStart(2, '0')}
                      </span>
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {unit.label}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              <Button asChild variant="primary">
                <Link to={`/events/register?id=${nextUpcomingEvent.evt.id}`}>
                  <UserPlus className="h-4 w-4" />
                  <span>Register Now</span>
                </Link>
              </Button>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
