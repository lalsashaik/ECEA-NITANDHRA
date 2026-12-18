import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bell,
  Calendar,
  ChevronRight,
  ExternalLink,
  FolderGit2,
  Image as ImageIcon,
  Newspaper,
  Sparkles,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { FadeInSection, StaggerGrid, StaggerItem } from '@/components/common/MotionPrimitives';
import type {
  EventItem,
  GalleryAlbumItem,
  NewsletterItem,
  NotificationItem,
  ProjectItem,
} from '@/types/ecea';
import { formatShortDate } from '@/utils/date';

interface BulletinsAndHighlightsProps {
  notifications: NotificationItem[];
  events: EventItem[];
  projects: ProjectItem[];
  newsletters: NewsletterItem[];
  gallery: GalleryAlbumItem[];
}

export function BulletinsAndHighlights({
  notifications,
  events,
  projects,
  newsletters,
  gallery,
}: BulletinsAndHighlightsProps) {
  const announcements = useMemo(() => {
    return notifications
      .filter((item) => {
        const cat = String(item.category || '').trim().toLowerCase();
        const prio = String(item.priority || '').trim().toLowerCase();
        return cat === 'announcement' || cat === 'urgent' || prio === 'high';
      })
      .slice(0, 6);
  }, [notifications]);

  const recentUpdates = useMemo(() => {
    const items: Array<{
      id: string;
      title: string;
      timestamp: number;
      to: string;
      type: 'project' | 'newsletter' | 'gallery';
    }> = [];

    projects.forEach((p) => {
      items.push({
        id: `p-${p.id}`,
        title: `"${p.title || 'Untitled Project'}" added to engineering repository`,
        timestamp: Number(p.lastUpdated || p.lastModified || 0),
        to: '/projects',
        type: 'project',
      });
    });

    newsletters.forEach((n) => {
      items.push({
        id: `n-${n.id}`,
        title: `"${n.title || 'Herald Issue'}" published to archive`,
        timestamp: n.uploadedAt ? new Date(n.uploadedAt).getTime() : 0,
        to: '/herald/newsletters',
        type: 'newsletter',
      });
    });

    gallery.forEach((g) => {
      items.push({
        id: `g-${g.id}`,
        title: `"${g.eventName || 'Campus Event'}" photo album added`,
        timestamp: Number(g.timestampServer || 0),
        to: '/gallery',
        type: 'gallery',
      });
    });

    return items.sort((a, b) => b.timestamp - a.timestamp).slice(0, 5);
  }, [projects, newsletters, gallery]);

  const highlightBricks = useMemo(() => {
    const sortedNewsletters = [...newsletters].sort(
      (a, b) =>
        new Date(b.publishedDate || 0).getTime() -
        new Date(a.publishedDate || 0).getTime(),
    );
    const sortedGallery = [...gallery].sort(
      (a, b) => Number(b.timestampServer || 0) - Number(a.timestampServer || 0),
    );
    const now = Date.now();
    const parsedEvents = events
      .map((e) => ({
        ...e,
        ts: new Date(`${e.date || ''} ${e.time || '00:00'}`).getTime(),
      }))
      .sort((a, b) => a.ts - b.ts);
    const nextUpcoming = parsedEvents.find((e) => !Number.isNaN(e.ts) && e.ts >= now);
    const recentCompleted = [...parsedEvents]
      .reverse()
      .find((e) => !Number.isNaN(e.ts) && e.ts < now);
    const latestProject = projects[projects.length - 1];

    const list: Array<{
      label: string;
      title: string;
      description: string;
      to: string;
      icon: typeof Newspaper;
    }> = [];

    if (sortedNewsletters[0]) {
      list.push({
        label: 'Latest Publication',
        title: sortedNewsletters[0].title || 'Herald Issue',
        description: 'Read the latest volume from The ECE Herald editorial board.',
        to: '/herald/newsletters',
        icon: Newspaper,
      });
    }
    if (sortedGallery[0]) {
      list.push({
        label: 'Gallery Album Added',
        title: sortedGallery[0].eventName || 'Campus Album',
        description: 'Explore high-resolution snapshots from recent association events.',
        to: '/gallery',
        icon: ImageIcon,
      });
    }
    if (nextUpcoming) {
      list.push({
        label: 'Upcoming Initiative',
        title: nextUpcoming.title || 'Association Event',
        description: `Scheduled on ${nextUpcoming.date || 'TBA'}. Reserve your participation.`,
        to: '/events/register',
        icon: Calendar,
      });
    }
    if (recentCompleted) {
      list.push({
        label: 'Recent Completion',
        title: recentCompleted.title || 'Concluded Event',
        description: 'View concluded session highlights, details, and media coverage.',
        to: '/events',
        icon: Sparkles,
      });
    }
    if (latestProject) {
      list.push({
        label: 'Featured Research Build',
        title: latestProject.title || 'Engineering Project',
        description: 'Inspect student prototypes and architectures in our open repository.',
        to: '/projects',
        icon: FolderGit2,
      });
    }

    return list;
  }, [newsletters, gallery, events, projects]);

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-6 sm:space-y-12 sm:px-6 sm:py-8 lg:px-8">
      {/* Split Bulletins: Announcements & Recent Updates */}
      <FadeInSection>
        <div className="grid gap-5 lg:grid-cols-2 lg:gap-6">
          {/* Announcements Column */}
          <div className="surface-card flex min-w-0 flex-col overflow-hidden rounded-2xl p-4 sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-3 border-b border-slate-100 pb-3.5 dark:border-slate-800 sm:mb-5 sm:pb-4">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">
                  <Bell className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <h2 className="font-display truncate text-base font-bold text-slate-900 dark:text-white sm:text-lg">
                    Latest Announcements
                  </h2>
                  <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                    Official circulars and urgent notices
                  </p>
                </div>
              </div>
              <Link
                to="/notifications"
                className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-blue-700 hover:underline dark:text-cyan-400"
              >
                <span>View all</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {announcements.length === 0 ? (
              <p className="py-8 text-center text-sm text-slate-500 dark:text-slate-400">
                No active announcements right now. Check the notice board for archive logs.
              </p>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {announcements.map((item, idx) => {
                  const d = new Date(item.timestamp);
                  const day = Number.isNaN(d.getTime())
                    ? '--'
                    : String(d.getDate()).padStart(2, '0');
                  const month = Number.isNaN(d.getTime())
                    ? 'MMM'
                    : d.toLocaleString('en-US', { month: 'short' });
                  const urgent =
                    String(item.category || '').toLowerCase() === 'urgent' ||
                    String(item.priority || '').toLowerCase() === 'high';

                  return (
                    <div
                      key={item.id}
                      className="flex items-start gap-3 py-3 first:pt-0 last:pb-0"
                    >
                      <div className="flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-center dark:border-slate-700 dark:bg-slate-900">
                        <span className="font-display text-sm font-extrabold leading-none text-[#0a244d] dark:text-white">
                          {day}
                        </span>
                        <span className="mt-0.5 text-[10px] font-semibold uppercase text-slate-500 dark:text-slate-400">
                          {month}
                        </span>
                      </div>
                      <div className="min-w-0 flex-1">
                        {(urgent || idx < 2) && (
                          <div className="mb-1 flex items-center gap-1.5">
                            {urgent && <Badge variant="destructive">Urgent</Badge>}
                            {idx < 2 && !urgent && <Badge variant="cyan">New</Badge>}
                          </div>
                        )}
                        {item.link ? (
                          <a
                            href={item.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex max-w-full items-start gap-1.5 text-sm font-semibold leading-snug text-slate-800 hover:text-blue-700 dark:text-slate-100 dark:hover:text-cyan-300"
                          >
                            <span className="line-clamp-2 break-words">
                              {item.title || 'Announcement'}
                            </span>
                            <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                          </a>
                        ) : (
                          <Link
                            to="/notifications"
                            className="line-clamp-2 break-words text-sm font-semibold leading-snug text-slate-800 hover:text-blue-700 dark:text-slate-100 dark:hover:text-cyan-300"
                          >
                            {item.title || 'Announcement'}
                          </Link>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Recent Repository Updates Column */}
          <div className="surface-card flex min-w-0 flex-col overflow-hidden rounded-2xl p-4 sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-3 border-b border-slate-100 pb-3.5 dark:border-slate-800 sm:mb-5 sm:pb-4">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700 dark:bg-cyan-400/15 dark:text-cyan-300">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <h2 className="font-display truncate text-base font-bold text-slate-900 dark:text-white sm:text-lg">
                    Recent Portal Updates
                  </h2>
                  <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                    Synchronized across projects, Herald &amp; gallery
                  </p>
                </div>
              </div>
            </div>

            {recentUpdates.length === 0 ? (
              <p className="py-8 text-center text-sm text-slate-500 dark:text-slate-400">
                No recent repository activity logged yet.
              </p>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {recentUpdates.map((upd) => (
                  <Link
                    key={upd.id}
                    to={upd.to}
                    className="group flex items-start justify-between gap-3 py-3 transition-colors first:pt-0 last:pb-0"
                  >
                    <div className="flex min-w-0 flex-1 items-start gap-3">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-700 group-hover:bg-blue-50 group-hover:text-blue-700 dark:bg-slate-800 dark:text-slate-300 dark:group-hover:bg-cyan-400/15 dark:group-hover:text-cyan-300">
                        {upd.type === 'project' && <FolderGit2 className="h-4 w-4" />}
                        {upd.type === 'newsletter' && <Newspaper className="h-4 w-4" />}
                        {upd.type === 'gallery' && <ImageIcon className="h-4 w-4" />}
                      </span>
                      <span className="line-clamp-2 break-words text-sm font-medium leading-snug text-slate-700 group-hover:text-blue-700 dark:text-slate-200 dark:group-hover:text-cyan-300">
                        {upd.title}
                      </span>
                    </div>
                    <span className="mt-0.5 shrink-0 text-[11px] font-medium text-slate-400 sm:text-xs">
                      {upd.timestamp ? formatShortDate(upd.timestamp) : 'Recent'}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </FadeInSection>

      {/* Association Highlights Bento */}
      {highlightBricks.length > 0 && (
        <section className="space-y-5">
          <FadeInSection>
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-cyan-400">
                  Association Highlights
                </span>
                <h2 className="font-display mt-1 text-2xl font-extrabold text-[#0a244d] dark:text-white sm:text-3xl">
                  Activity Snapshots
                </h2>
              </div>
              <Link
                to="/about/association"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:underline dark:text-cyan-400"
              >
                <span>About ECEA</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </FadeInSection>

          <StaggerGrid className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {highlightBricks.map((brick) => {
              const Icon = brick.icon;
              return (
                <StaggerItem key={brick.label}>
                  <Link
                    to={brick.to}
                    className="surface-card surface-card-hover group flex h-full min-w-0 items-start gap-3.5 overflow-hidden rounded-2xl p-4 sm:gap-4 sm:p-5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition-colors group-hover:bg-blue-700 group-hover:text-white sm:h-11 sm:w-11 dark:bg-cyan-400/10 dark:text-cyan-300 dark:group-hover:bg-cyan-400 dark:group-hover:text-slate-950">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-blue-700 dark:text-cyan-400">
                        {brick.label}
                      </div>
                      <h3 className="font-display mt-1 line-clamp-2 break-words text-base font-bold leading-snug text-slate-900 dark:text-white">
                        {brick.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {brick.description}
                      </p>
                    </div>
                    <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-blue-700 dark:group-hover:text-cyan-300" />
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </section>
      )}
    </div>
  );
}
