import { usePageMeta } from '@/hooks/usePageMeta';
import { useNotifications, useRtdbList } from '@/hooks/useRtdb';
import { ECEALogoLoader } from '@/components/common/ECEALogoLoader';
import { HeroSection } from './HeroSection';
import { LiveTickerAndCountdown } from './LiveTickerAndCountdown';
import { BulletinsAndHighlights } from './BulletinsAndHighlights';
import { ShowcaseSections } from './ShowcaseSections';

export function HomePage() {
  usePageMeta(
    'Home',
    'Electronics and Communication Engineering Association (ECEA) of NIT Andhra Pradesh — Events, Projects, Faculty, Resources, and The ECE Herald.',
  );

  const { data: notifications, loading: loadingNotifications } = useNotifications();
  const { data: events, loading: loadingEvents } = useRtdbList('event-management');
  const { data: projects, loading: loadingProjects } = useRtdbList('projects');
  const { data: newsletters, loading: loadingNewsletters } = useRtdbList('herald-newsletters');
  const { data: gallery } = useRtdbList('association_gallery');
  const { data: faculty } = useRtdbList('faculty');

  const isInitialSync =
    loadingNotifications && loadingEvents && loadingProjects && loadingNewsletters;

  return (
    <div>
      <HeroSection />
      {isInitialSync ? (
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <ECEALogoLoader message="Synchronizing live ECEA portal feeds..." size="lg" />
        </div>
      ) : (
        <>
          <LiveTickerAndCountdown notifications={notifications} events={events} />
          <BulletinsAndHighlights
            notifications={notifications}
            events={events}
            projects={projects}
            newsletters={newsletters}
            gallery={gallery}
          />
          <ShowcaseSections
            events={events}
            projects={projects}
            newsletters={newsletters}
            gallery={gallery}
            faculty={faculty}
          />
        </>
      )}
    </div>
  );
}
