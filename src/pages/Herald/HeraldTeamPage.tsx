import { useMemo } from 'react';
import { Briefcase, GraduationCap, IdCard, Newspaper } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { EmptyState, ErrorState, LoadingState } from '@/components/common/EmptyState';
import { SocialLinksStrip } from '@/components/common/SocialLinksStrip';
import { Badge } from '@/components/ui/badge';
import { StaggerGrid, StaggerItem } from '@/components/common/MotionPrimitives';
import { useHeraldTeam } from '@/hooks/useRtdb';
import { usePageMeta } from '@/hooks/usePageMeta';
import type { HeraldMemberRaw } from '@/types/ecea';
import { resolveDriveThumbnail } from '@/utils/drive';

const STUDENT_BUCKETS = [
  'Editors in Chief',
  'Editors',
  'Writers',
  'Designing Team',
  'Support',
  'Arts & Advertisements Team',
  'Circulation Team',
] as const;

function getFacultyRankKey(m: HeraldMemberRaw): string {
  let baseRank = 99;
  const d = (m.designation || '').toLowerCase().trim();
  if (d.includes('head')) baseRank = 10;
  else if (d === 'professor') baseRank = 20;
  else if (d.includes('associate')) baseRank = 30;
  else if (d.includes('assistant')) baseRank = 40;
  else if (d.includes('adhoc') || d.includes('ad-hoc')) baseRank = 50;

  if (m.salutationPrefix && m.salutationPrefix.trim() === 'Dr.') baseRank += 1;
  else baseRank += 2;

  return `${baseRank}_${(m.personal?.firstName || '').trim().toLowerCase()}`;
}

function HeraldProfileCard({
  member,
  isFaculty,
}: {
  member: HeraldMemberRaw;
  isFaculty: boolean;
}) {
  const gender = member.personal?.gender || member.gender || 'Male';
  const fallback = isFaculty
    ? gender === 'Female'
      ? '/assets/female-prof.png'
      : '/assets/male-prof.webp'
    : gender === 'Female'
      ? '/assets/female-student.avif'
      : '/assets/male-student.avif';

  const salutation = member.salutationPrefix ? `${member.salutationPrefix} ` : '';
  const fullName =
    `${salutation}${member.personal?.firstName || ''} ${member.personal?.lastName || ''}`.trim() ||
    'Team Member';

  const roleLabel =
    isFaculty && member.designation === 'Head of the Department'
      ? `HOD (${member.realAcademicDesignation || 'Assistant Professor'})`
      : member.designation || 'Member';

  const email = member.email || member.mailId || '';

  return (
    <article className="surface-card surface-card-hover flex h-full flex-col justify-between rounded-2xl p-5 text-center">
      <div>
        <div className="mx-auto h-24 w-24 overflow-hidden rounded-full border border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-slate-800">
          <img
            src={resolveDriveThumbnail(member.imgLink, 'w600') || fallback}
            alt={fullName}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={(e) => {
              e.currentTarget.src = fallback;
            }}
            className="h-full w-full object-cover"
          />
        </div>
        <h3 className="font-display mt-3.5 text-base font-bold text-slate-900 dark:text-white">
          {fullName}
        </h3>
        <p className="mt-0.5 text-xs font-semibold text-blue-700 dark:text-cyan-400">
          {roleLabel}
        </p>

        <div className="mt-3 space-y-1 rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-600 dark:bg-slate-900/70 dark:text-slate-300">
          {isFaculty ? (
            <div className="flex items-center justify-center gap-1.5">
              <Briefcase className="h-3.5 w-3.5 text-blue-600 dark:text-cyan-400" />
              <span>{member.heraldCustomRole || 'Faculty Advisor'}</span>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-center gap-1.5">
                <IdCard className="h-3.5 w-3.5 text-blue-600 dark:text-cyan-400" />
                <span>
                  {member.academics?.rollNo || member.key || member.idKey}
                </span>
              </div>
              <div className="flex items-center justify-center gap-1.5">
                <GraduationCap className="h-3.5 w-3.5 text-blue-600 dark:text-cyan-400" />
                <span>{member.academics?.year || 'N/A'} (B.Tech)</span>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="mt-3 flex justify-center border-t border-slate-100 pt-1 dark:border-slate-800">
        <SocialLinksStrip socialLinks={member.socialLinks} email={email} />
      </div>
    </article>
  );
}

export function HeraldTeamPage() {
  usePageMeta(
    'ECE Herald Team',
    'Editorial board, faculty governing body, writers, and design team of The ECE Herald newsletter.',
  );

  const { data, loading, error } = useHeraldTeam();

  const sortedFaculty = useMemo(
    () =>
      [...data.faculty].sort((a, b) =>
        getFacultyRankKey(a).localeCompare(getFacultyRankKey(b)),
      ),
    [data.faculty],
  );

  const studentGroups = useMemo(() => {
    const sorted = [...data.students].sort((a, b) =>
      (a.personal?.firstName || '')
        .toLowerCase()
        .localeCompare((b.personal?.firstName || '').toLowerCase()),
    );
    return STUDENT_BUCKETS.map((bucket) => ({
      title: bucket,
      items: sorted.filter((m) => m.designation === bucket),
    })).filter((g) => g.items.length > 0);
  }, [data.students]);

  const empty = sortedFaculty.length === 0 && studentGroups.length === 0;

  return (
    <div>
      <PageHeader
        eyebrow="Editorial Board"
        title="The Herald Team"
        subtitle="The creative minds, faculty mentors, writers, and designers behind The ECE Herald."
      />

      <div className="mx-auto max-w-7xl space-y-8 px-4 py-6 sm:px-6 lg:px-8">
        {loading && <LoadingState message="Loading Herald editorial directory..." />}
        {error && <ErrorState message={error} />}

        {!loading && !error && empty && (
          <EmptyState
            title="No Herald team records found"
            description="Editorial roster details will appear here once published."
            icon={<Newspaper className="h-6 w-6" />}
          />
        )}

        {!loading && !error && sortedFaculty.length > 0 && (
          <section className="space-y-5">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
              <h2 className="font-display text-xl font-bold text-[#0a244d] dark:text-white">
                Governing Body (Faculty)
              </h2>
              <Badge variant="cyan">{sortedFaculty.length}</Badge>
            </div>
            <StaggerGrid className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {sortedFaculty.map((member) => (
                <StaggerItem key={member.idKey}>
                  <HeraldProfileCard member={member} isFaculty />
                </StaggerItem>
              ))}
            </StaggerGrid>
          </section>
        )}

        {!loading &&
          !error &&
          studentGroups.map((group) => (
            <section key={group.title} className="space-y-5">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
                <h2 className="font-display text-xl font-bold text-[#0a244d] dark:text-white">
                  {group.title}
                </h2>
                <Badge variant="neutral">{group.items.length}</Badge>
              </div>
              <StaggerGrid className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {group.items.map((member) => (
                  <StaggerItem key={member.idKey}>
                    <HeraldProfileCard member={member} isFaculty={false} />
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </section>
          ))}
      </div>
    </div>
  );
}
