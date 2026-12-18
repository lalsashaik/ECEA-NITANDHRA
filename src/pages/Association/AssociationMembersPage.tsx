import { useMemo, useState } from 'react';
import { IdCard, Users } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { SearchFilterBar } from '@/components/common/SearchFilterBar';
import { EmptyState, ErrorState, LoadingState } from '@/components/common/EmptyState';
import { SocialLinksStrip } from '@/components/common/SocialLinksStrip';
import { Badge } from '@/components/ui/badge';
import { StaggerGrid, StaggerItem } from '@/components/common/MotionPrimitives';
import { useAssociationDirectory } from '@/hooks/useRtdb';
import { usePageMeta } from '@/hooks/usePageMeta';
import type { AssociationMember } from '@/types/ecea';
import { resolveDriveThumbnail } from '@/utils/drive';

function MemberCard({
  member,
  highlight = false,
}: {
  member: AssociationMember;
  highlight?: boolean;
}) {
  const fullName = `${member.firstName} ${member.lastName}`.trim() || 'Member';
  const fallback =
    member.gender === 'Female'
      ? '/assets/female-student.avif'
      : '/assets/male-student.avif';

  return (
    <article
      className={`surface-card surface-card-hover flex h-full flex-col justify-between rounded-2xl p-6 text-center ${
        highlight
          ? 'border-amber-300/90 ring-1 ring-amber-200 dark:border-amber-400/40 dark:ring-amber-400/20'
          : ''
      }`}
    >
      <div>
        <div className="mx-auto h-24 w-24 overflow-hidden rounded-full border-2 border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-slate-800">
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
        <h3 className="font-display mt-4 text-lg font-bold text-slate-900 dark:text-white">
          {fullName}
        </h3>
        <p className="mt-0.5 text-sm font-semibold text-blue-700 dark:text-cyan-400">
          {member.designation}
        </p>
        <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
          <IdCard className="h-3.5 w-3.5" />
          <span>{member.rollNumber}</span>
        </div>
      </div>

      <div className="mt-4 flex justify-center border-t border-slate-100 pt-2 dark:border-slate-800">
        <SocialLinksStrip socialLinks={member.socialLinks} email={member.emailId} />
      </div>
    </article>
  );
}

export function AssociationMembersPage() {
  usePageMeta(
    'Association Members',
    'Executive body of the Electronics and Communication Engineering Association (ECEA) at NIT Andhra Pradesh.',
  );

  const { data, loading, error } = useAssociationDirectory();
  const [search, setSearch] = useState('');

  const sections = useMemo(() => {
    const q = search.trim().toLowerCase();
    const filterList = (list: AssociationMember[]) => {
      if (!q) return list;
      return list.filter(
        (m) =>
          `${m.firstName} ${m.lastName}`.toLowerCase().includes(q) ||
          m.designation.toLowerCase().includes(q) ||
          m.rollNumber.toLowerCase().includes(q),
      );
    };

    return [
      {
        title: 'ECEA Secretary',
        items: filterList(data.secretaries),
        highlight: true,
      },
      {
        title: 'Joint Secretaries',
        items: filterList(data.jointSecretaries),
        highlight: false,
      },
      {
        title: 'Co-ordinators',
        items: filterList(data.coordinators),
        highlight: false,
      },
      {
        title: 'Executive Members',
        items: filterList(data.executives),
        highlight: false,
      },
    ].filter((sec) => sec.items.length > 0);
  }, [data, search]);

  const totalCount =
    data.secretaries.length +
    data.jointSecretaries.length +
    data.coordinators.length +
    data.executives.length;

  return (
    <div>
      <PageHeader
        eyebrow="Student Leadership"
        title="ECEA Executive Body"
        subtitle="Meet the student secretaries, coordinators, and executive members leading departmental initiatives."
      />

      <div className="mx-auto max-w-7xl space-y-7 px-4 py-6 sm:px-6 lg:px-8">
        <SearchFilterBar
          value={search}
          onChange={setSearch}
          placeholder="Search members by name, role, or roll number..."
          rightSlot={<Badge variant="default">{totalCount} Active Members</Badge>}
        />

        {loading && <LoadingState message="Loading executive body roster..." />}
        {error && <ErrorState message={error} />}

        {!loading && !error && sections.length === 0 && (
          <EmptyState
            title="No association members found"
            description="No records matched your search or the directory is being updated."
            icon={<Users className="h-6 w-6" />}
          />
        )}

        {!loading &&
          !error &&
          sections.map((section) => (
            <section key={section.title} className="space-y-5">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
                <h2 className="font-display text-xl font-bold text-[#0a244d] dark:text-white">
                  {section.title}
                </h2>
                <Badge variant="neutral">{section.items.length}</Badge>
              </div>
              <StaggerGrid className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {section.items.map((member) => (
                  <StaggerItem key={member.id}>
                    <MemberCard member={member} highlight={section.highlight} />
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </section>
          ))}
      </div>
    </div>
  );
}
