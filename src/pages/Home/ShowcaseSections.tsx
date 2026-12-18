import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  Cpu,
  ExternalLink,
  GraduationCap,
  MapPin,
  Newspaper,
  Users,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { SmartMediaImage } from '@/components/common/SmartMediaImage';
import { DriveViewerModal } from '@/components/common/DriveViewerModal';
import {
  AnimatedCounter,
  FadeInSection,
  StaggerGrid,
  StaggerItem,
} from '@/components/common/MotionPrimitives';
import type {
  EventItem,
  FacultyItem,
  GalleryAlbumItem,
  NewsletterItem,
  ProjectItem,
} from '@/types/ecea';
import { isDriveFolderLink } from '@/utils/drive';
import { formatShortDate, isUpcomingEventDate } from '@/utils/date';

interface ShowcaseSectionsProps {
  events: EventItem[];
  projects: ProjectItem[];
  newsletters: NewsletterItem[];
  gallery: GalleryAlbumItem[];
  faculty: FacultyItem[];
}

export function ShowcaseSections({
  events,
  projects,
  newsletters,
  gallery,
  faculty,
}: ShowcaseSectionsProps) {
  const [viewer, setViewer] = useState<{ open: boolean; title: string; url: string }>({
    open: false,
    title: '',
    url: '',
  });

  const upcomingEvents = useMemo(() => {
    const upcoming = events
      .filter((e) => isUpcomingEventDate(e.date))
      .sort(
        (a, b) =>
          new Date(a.date || 0).getTime() - new Date(b.date || 0).getTime(),
      );
    if (upcoming.length > 0) return upcoming.slice(0, 3);
    return [...events]
      .sort(
        (a, b) =>
          new Date(b.date || 0).getTime() - new Date(a.date || 0).getTime(),
      )
      .slice(0, 3);
  }, [events]);

  const featuredProjects = useMemo(() => {
    return [...projects]
      .sort((a, b) => (a.title || '').localeCompare(b.title || ''))
      .slice(0, 3);
  }, [projects]);

  const latestNewsletters = useMemo(() => {
    return [...newsletters]
      .sort((a, b) => {
        const da = new Date(a.publishedDate || a.uploadedAt || 0).getTime();
        const db = new Date(b.publishedDate || b.uploadedAt || 0).getTime();
        return (Number.isNaN(db) ? 0 : db) - (Number.isNaN(da) ? 0 : da);
      })
      .slice(0, 3);
  }, [newsletters]);

  const galleryPreview = useMemo(() => {
    return [...gallery]
      .sort((a, b) => Number(b.timestampServer || 0) - Number(a.timestampServer || 0))
      .slice(0, 4);
  }, [gallery]);

  return (
    <div className="space-y-14 pb-16">
      {/* Upcoming / Highlighted Events */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-cyan-400">
                Calendar &amp; Workshops
              </span>
              <h2 className="font-display mt-1 text-2xl font-extrabold text-[#0a244d] dark:text-white sm:text-3xl">
                Upcoming &amp; Featured Events
              </h2>
            </div>
            <Button asChild variant="outline" size="sm">
              <Link to="/events">
                <span>All Events</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>
        </FadeInSection>

        <StaggerGrid className="grid gap-6 md:grid-cols-3">
          {upcomingEvents.map((evt) => {
            const upcoming = isUpcomingEventDate(evt.date);
            return (
              <StaggerItem key={evt.id}>
                <div className="surface-card surface-card-hover flex h-full flex-col overflow-hidden rounded-2xl">
                  <div className="relative h-48 overflow-hidden">
                    <SmartMediaImage
                      primaryUrl={evt.thumbnail}
                      fallbackAsset="/assets/event1.jpg"
                      alt={evt.title || 'Event banner'}
                      size="w800"
                      className="object-cover"
                    />
                    <div className="absolute left-3 top-3 z-20">
                      <Badge variant={upcoming ? 'success' : 'neutral'}>
                        {upcoming ? 'Upcoming' : 'Completed'}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="mb-2 flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1 font-medium">
                        <Calendar className="h-3.5 w-3.5 text-blue-600 dark:text-cyan-400" />
                        {evt.date || 'TBA'}
                      </span>
                      <Badge variant="default">{evt.eventType || 'Branch Specific'}</Badge>
                    </div>
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      {evt.title || 'Association Event'}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">
                      {evt.desc || 'Technical workshop and interactive learning session.'}
                    </p>
                    <div className="mt-4 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-blue-600 dark:text-cyan-400" />
                      <span className="truncate">{evt.venue || 'ECE Department'}</span>
                    </div>
                    <div className="mt-5 flex gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                      <Button asChild size="sm" variant="outline" className="flex-1">
                        <Link to="/events">View Details</Link>
                      </Button>
                      {upcoming && (
                        <Button asChild size="sm" variant="primary" className="flex-1">
                          <Link to={`/events/register?id=${evt.id}`}>Register</Link>
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </section>

      {/* Featured Projects & Research Showcase */}
      <section className="border-y border-slate-200/60 bg-white/30 py-14 backdrop-blur-[1px] dark:border-slate-800/60 dark:bg-[#091222]/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-cyan-400">
                  Research &amp; Innovation Showcase
                </span>
                <h2 className="font-display mt-1 text-2xl font-extrabold text-[#0a244d] dark:text-white sm:text-3xl">
                  Featured Engineering Projects
                </h2>
              </div>
              <Button asChild variant="outline" size="sm">
                <Link to="/projects">
                  <span>Explore All Projects</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
            </div>
          </FadeInSection>

          <StaggerGrid className="grid gap-6 md:grid-cols-3">
            {featuredProjects.map((proj) => (
              <StaggerItem key={proj.id}>
                <div className="surface-card surface-card-hover flex h-full flex-col overflow-hidden rounded-2xl">
                  <div className="relative h-48 overflow-hidden">
                    <SmartMediaImage
                      primaryUrl={proj.thumbnail}
                      secondaryUrl={proj.ppt}
                      fallbackAsset="/assets/project.avif"
                      alt={proj.title || 'Project'}
                      size="w1200"
                      className="object-cover"
                    />
                    <div className="absolute right-3 top-3 z-20">
                      <Badge variant="cyan">{proj.batchYear || 'Research'}</Badge>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-blue-700 dark:text-cyan-400">
                      <Cpu className="h-3.5 w-3.5" />
                      <span>
                        {proj.batchDetails || proj.projectType || 'ECE Prototype'}
                      </span>
                    </div>
                    <h3 className="font-display line-clamp-2 text-lg font-bold text-slate-900 dark:text-white">
                      {proj.title || 'Engineering Project'}
                    </h3>
                    {proj.team && proj.team.length > 0 && (
                      <p className="mt-2 line-clamp-2 text-xs text-slate-600 dark:text-slate-400">
                        Investigators:{' '}
                        {proj.team.map((m) => m.name).filter(Boolean).join(', ')}
                      </p>
                    )}
                    <div className="mt-auto pt-4">
                      {proj.ppt ? (
                        <Button asChild size="sm" variant="outline" className="w-full">
                          <a href={proj.ppt} target="_blank" rel="noopener noreferrer">
                            <span>View Presentation</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        </Button>
                      ) : (
                        <Button asChild size="sm" variant="outline" className="w-full">
                          <Link to="/projects">Inspect Project</Link>
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>

          {/* Student Achievements & Research Domains Strip */}
          <FadeInSection delay={0.1}>
            <div className="surface-card mt-10 grid items-center gap-6 rounded-2xl p-6 md:grid-cols-12">
              <div className="space-y-2 md:col-span-5">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-cyan-400">
                  <Award className="h-4 w-4" />
                  <span>Student Achievements &amp; Focus Areas</span>
                </div>
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  Bridging Classroom Theory with Real Hardware
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  ECE students consistently publish, build hardware-software co-designs,
                  and secure top core &amp; software placements across national platforms.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 md:col-span-7">
                {[
                  'VLSI Technologies',
                  'Embedded IoT',
                  'Wireless Networks & 5G',
                  'Signal & Image Processing',
                  'RF MEMS & Antennas',
                  'Biomedical Signal Processing',
                  'Optical Photonics',
                  'AI Edge Hardware',
                ].map((domain) => (
                  <Badge key={domain} variant="default" className="px-3 py-1.5 text-xs">
                    {domain}
                  </Badge>
                ))}
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* The ECE Herald Showcase */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="surface-card rounded-3xl p-6 sm:p-8 lg:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <FadeInSection className="space-y-5 lg:col-span-5">
              <Badge variant="cyan">
                <Newspaper className="h-3.5 w-3.5" />
                <span>Departmental Press</span>
              </Badge>
              <h2 className="font-display text-3xl font-extrabold text-[#0a244d] dark:text-white">
                The ECE Herald
              </h2>
              <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
                Initiated in 2018–19 by Dr. Puli Kishore, The ECE Herald documents technical
                breakthroughs, placement journeys, GATE preparation resources, and student
                creativity with the motto <em>&ldquo;By the students, for the students.&rdquo;</em>
              </p>
              <div className="flex flex-wrap gap-3">
                <Button asChild variant="default">
                  <Link to="/herald/newsletters">
                    <BookOpen className="h-4 w-4" />
                    <span>Browse All Issues</span>
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link to="/about/herald">About Herald</Link>
                </Button>
              </div>
            </FadeInSection>

            <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
              {latestNewsletters.map((issue, idx) => {
                const folder = isDriveFolderLink(issue.folderUrl);
                return (
                  <button
                    key={issue.id}
                    type="button"
                    onClick={() => {
                      if (issue.folderUrl && !folder) {
                        setViewer({
                          open: true,
                          title: issue.title || 'Herald Newsletter',
                          url: issue.folderUrl,
                        });
                      } else if (issue.folderUrl) {
                        window.open(issue.folderUrl, '_blank', 'noopener,noreferrer');
                      }
                    }}
                    className="surface-card surface-card-hover group flex flex-col overflow-hidden rounded-2xl text-left cursor-pointer"
                  >
                    <div className="relative h-44 w-full overflow-hidden">
                      <SmartMediaImage
                        primaryUrl={issue.folderUrl}
                        secondaryUrl={issue.thumbnailUrl}
                        fallbackAsset="/assets/news-letter.jpg"
                        alt={issue.title || 'Newsletter'}
                        size="w600"
                        className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
                      />
                      {idx === 0 && (
                        <div className="absolute left-2.5 top-2.5 z-20">
                          <Badge variant="cyan">Latest</Badge>
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <h3 className="font-display line-clamp-2 text-sm font-bold text-slate-900 dark:text-white">
                        {issue.title || 'Herald Volume'}
                      </h3>
                      <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                        Published {formatShortDate(issue.publishedDate)}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Association Impact Statistics */}
      <section className="bg-gradient-to-r from-[#081d3f] via-[#0a244d] to-[#0d2f66] py-14 text-white dark:border-y dark:border-slate-800 dark:from-[#060d1b] dark:via-[#0b172e] dark:to-[#060d1b]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 text-center sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xs">
              <div className="font-display text-4xl font-extrabold text-cyan-300">
                <AnimatedCounter value={faculty.length || 25} />
              </div>
              <div className="mt-1 text-sm font-medium text-slate-200">Core Faculty Members</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xs">
              <div className="font-display text-4xl font-extrabold text-cyan-300">
                <AnimatedCounter value={600} suffix="+" />
              </div>
              <div className="mt-1 text-sm font-medium text-slate-200">ECE Students</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xs">
              <div className="font-display text-4xl font-extrabold text-cyan-300">
                <AnimatedCounter value={projects.length} />
              </div>
              <div className="mt-1 text-sm font-medium text-slate-200">Projects Cataloged</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xs">
              <div className="font-display text-4xl font-extrabold text-cyan-300">
                <AnimatedCounter value={events.length} />
              </div>
              <div className="mt-1 text-sm font-medium text-slate-200">Association Events</div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Preview & Faculty/Association Introduction */}
      <section className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
        {galleryPreview.length > 0 && (
          <div>
            <FadeInSection>
              <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-cyan-400">
                    Visual Journey
                  </span>
                  <h2 className="font-display mt-1 text-2xl font-extrabold text-[#0a244d] dark:text-white sm:text-3xl">
                    Campus Gallery Preview
                  </h2>
                </div>
                <Button asChild variant="outline" size="sm">
                  <Link to="/gallery">
                    <span>Open Full Gallery</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </Button>
              </div>
            </FadeInSection>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {galleryPreview.map((album) => (
                <Link
                  key={album.id}
                  to="/gallery"
                  className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200 shadow-sm dark:border-slate-800"
                >
                  <SmartMediaImage
                    primaryUrl={album.thumbnailUrl}
                    fallbackAsset="/assets/group.jpg"
                    alt={album.eventName || 'Campus event'}
                    size="w1000"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 z-10 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 z-20">
                    <h3 className="font-display truncate text-sm font-bold text-white">
                      {album.eventName || 'Event Album'}
                    </h3>
                    {album.publishedDate && (
                      <p className="text-[11px] text-cyan-300">
                        {album.publishedDate.split(',')[0]}
                      </p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Faculty & Association Intro Cards */}
        <FadeInSection>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="surface-card flex flex-col justify-between rounded-2xl p-6 sm:p-8">
              <div className="space-y-3">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  Faculty &amp; Academic Mentorship
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  Meet the distinguished professors, researchers, and faculty advisors
                  guiding UG, PG, and Ph.D. scholars across communications, VLSI, and
                  signal processing.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild size="sm" variant="default">
                  <Link to="/faculty">Faculty Directory</Link>
                </Button>
                <Button asChild size="sm" variant="outline">
                  <Link to="/faculty-advisors">Faculty Advisors</Link>
                </Button>
              </div>
            </div>

            <div className="surface-card flex flex-col justify-between rounded-2xl p-6 sm:p-8">
              <div className="space-y-3">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700 dark:bg-cyan-400/15 dark:text-cyan-300">
                  <Users className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  ECEA Student Executive Body
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  Explore the secretaries, coordinators, and executive members organizing
                  technical symposiums, lab workshops, and cultural initiatives throughout
                  the academic year.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild size="sm" variant="primary">
                  <Link to="/association">Executive Body</Link>
                </Button>
                <Button asChild size="sm" variant="outline">
                  <Link to="/suggestions">Share Suggestions</Link>
                </Button>
              </div>
            </div>
          </div>
        </FadeInSection>
      </section>

      <DriveViewerModal
        open={viewer.open}
        onOpenChange={(open) => setViewer((v) => ({ ...v, open }))}
        title={viewer.title}
        url={viewer.url}
      />
    </div>
  );
}
