import { useMemo, useState } from 'react';
import { GraduationCap, Mail } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { SearchFilterBar } from '@/components/common/SearchFilterBar';
import { EmptyState, ErrorState, LoadingState } from '@/components/common/EmptyState';
import { Badge } from '@/components/ui/badge';
import { StaggerGrid, StaggerItem } from '@/components/common/MotionPrimitives';
import { useRtdbList } from '@/hooks/useRtdb';
import { usePageMeta } from '@/hooks/usePageMeta';
import { sortFacultyList } from '@/utils/sorting';
import { resolveDriveThumbnail } from '@/utils/drive';

export function FacultyPage() {
  usePageMeta(
    'Faculty Directory',
    'Directory of faculty members in the Department of Electronics and Communication Engineering at NIT Andhra Pradesh.',
  );

  const { data, loading, error } = useRtdbList('faculty');
  const [search, setSearch] = useState('');

  const sortedFaculty = useMemo(() => {
    const sorted = sortFacultyList(data);
    const q = search.trim().toLowerCase();
    if (!q) return sorted;
    return sorted.filter((f) => {
      const fullName = `${f.title || f.salutationPrefix || f.salutation || ''} ${f.fName || f.firstName || ''} ${f.lName || f.lastName || ''}`.toLowerCase();
      const desig = (f.designation || '').toLowerCase();
      const topics = (f.topics || '').toLowerCase();
      return fullName.includes(q) || desig.includes(q) || topics.includes(q);
    });
  }, [data, search]);

  return (
    <div>
      <PageHeader
        eyebrow="Academic Leadership"
        title="Our Faculty"
        subtitle="Guided by excellence, advancing research and engineering education in ECE."
      />

      <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        <SearchFilterBar
          value={search}
          onChange={setSearch}
          placeholder="Search faculty by name, designation, or research area..."
          rightSlot={
            <Badge variant="default">{sortedFaculty.length} Faculty Members</Badge>
          }
        />

        {loading && <LoadingState message="Loading faculty directory..." />}
        {error && <ErrorState message={error} />}

        {!loading && !error && sortedFaculty.length === 0 && (
          <EmptyState
            title="No faculty records matched"
            description="Try adjusting your search query."
            icon={<GraduationCap className="h-6 w-6" />}
          />
        )}

        {!loading && !error && sortedFaculty.length > 0 && (
          <StaggerGrid className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {sortedFaculty.map((f) => {
              const sal = (f.title || f.salutationPrefix || f.salutation || '').trim();
              const gender = f.gender || f.personal?.gender || '';
              const isFemale =
                gender === 'Female' ||
                sal.toLowerCase().startsWith('ms') ||
                sal.toLowerCase().startsWith('mrs');
              const fallback = isFemale
                ? '/assets/female-prof.png'
                : '/assets/male-prof.webp';
              const fullName = `${sal ? `${sal} ` : ''}${f.fName || f.firstName || ''} ${f.lName || f.lastName || ''}`.trim();
              const email = f.mailId || f.email || '';
              const topics = f.topics
                ? f.topics
                    .split(',')
                    .map((t) => t.trim())
                    .filter(Boolean)
                : [];

              return (
                <StaggerItem key={f.id}>
                  <article className="surface-card surface-card-hover flex h-full flex-col rounded-2xl p-6 text-center">
                    <div className="mx-auto h-28 w-28 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-slate-800">
                      <img
                        src={resolveDriveThumbnail(f.imgLink, 'w600') || fallback}
                        alt={fullName}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          e.currentTarget.src = fallback;
                        }}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <h2 className="font-display mt-4 text-lg font-bold text-slate-900 dark:text-white">
                      {fullName || 'Faculty Member'}
                    </h2>
                    <p className="mt-1 text-sm font-semibold text-blue-700 dark:text-cyan-400">
                      {f.designation || 'Faculty Member'}
                    </p>

                    {email && (
                      <a
                        href={`mailto:${email}`}
                        className="mt-3 inline-flex items-center justify-center gap-1.5 text-xs text-slate-600 hover:text-blue-700 dark:text-slate-400 dark:hover:text-cyan-300"
                      >
                        <Mail className="h-3.5 w-3.5 shrink-0" />
                        <span className="truncate">{email}</span>
                      </a>
                    )}

                    {topics.length > 0 && (
                      <div className="mt-4 flex flex-wrap justify-center gap-1.5 pt-3 border-t border-slate-100 dark:border-slate-800">
                        {topics.map((topic) => (
                          <Badge key={topic} variant="neutral" className="text-[11px]">
                            {topic}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        )}
      </div>
    </div>
  );
}
