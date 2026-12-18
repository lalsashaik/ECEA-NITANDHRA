import { useMemo } from 'react';
import { Building2, Mail, Quote, ShieldCheck } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { EmptyState, ErrorState, LoadingState } from '@/components/common/EmptyState';
import { Badge } from '@/components/ui/badge';
import { FadeInSection, StaggerGrid, StaggerItem } from '@/components/common/MotionPrimitives';
import { useRtdbList } from '@/hooks/useRtdb';
import { usePageMeta } from '@/hooks/usePageMeta';
import { sortFacultyList } from '@/utils/sorting';
import { resolveDriveThumbnail } from '@/utils/drive';

export function FacultyAdvisorsPage() {
  usePageMeta(
    'Faculty Advisors',
    'Faculty advisors mentoring innovation, leadership, and academic excellence for ECEA at NIT Andhra Pradesh.',
  );

  const { data, loading, error } = useRtdbList('faculty-advisors');

  const sortedAdvisors = useMemo(() => sortFacultyList(data), [data]);

  return (
    <div>
      <PageHeader
        eyebrow="Mentorship"
        title="Faculty Advisors"
        subtitle="Mentoring student innovation, technical integrity, and association leadership."
      />

      <div className="mx-auto max-w-7xl space-y-8 px-4 py-6 sm:px-6 lg:px-8">
        {loading && <LoadingState message="Loading faculty advisors..." />}
        {error && <ErrorState message={error} />}

        {!loading && !error && sortedAdvisors.length === 0 && (
          <EmptyState
            title="No advisory board members assigned"
            description="Details will be updated soon."
            icon={<ShieldCheck className="h-6 w-6" />}
          />
        )}

        {!loading && !error && sortedAdvisors.length > 0 && (
          <>
            <StaggerGrid className="grid gap-6 md:grid-cols-2">
              {sortedAdvisors.map((adv) => {
                const sal = (
                  adv.title ||
                  adv.salutationPrefix ||
                  adv.salutation ||
                  ''
                ).trim();
                const isFemale =
                  adv.gender === 'Female' ||
                  sal.toLowerCase().startsWith('ms') ||
                  sal.toLowerCase().startsWith('mrs');
                const fallback = isFemale
                  ? '/assets/female-prof.png'
                  : '/assets/male-prof.webp';
                const fullName = `${sal ? `${sal} ` : ''}${adv.fName || adv.firstName || ''} ${adv.lName || adv.lastName || ''}`.trim();
                const rawDesig = (adv.designation || '').trim().toLowerCase();
                const isHod =
                  rawDesig.includes('head of the department') ||
                  rawDesig.includes('head of department');
                const topics = adv.topics
                  ? adv.topics
                      .split(',')
                      .map((t) => t.trim())
                      .filter(Boolean)
                  : [];

                return (
                  <StaggerItem key={adv.id}>
                    <article className="surface-card surface-card-hover flex h-full flex-col justify-between rounded-2xl p-6">
                      <div>
                        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
                          <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-slate-800">
                            <img
                              src={resolveDriveThumbnail(adv.imgLink, 'w600') || fallback}
                              alt={fullName}
                              referrerPolicy="no-referrer"
                              onError={(e) => {
                                e.currentTarget.src = fallback;
                              }}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <div className="min-w-0 space-y-1.5">
                            <Badge variant="cyan">
                              <ShieldCheck className="h-3 w-3" />
                              <span>{adv.assignedDesignation || 'Faculty Advisor'}</span>
                            </Badge>
                            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                              {fullName}
                            </h2>
                            <p className="text-sm font-semibold text-blue-700 dark:text-cyan-400">
                              {adv.designation || 'Faculty Member'}
                            </p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                              Department of Electronics &amp; Communication Engineering
                            </p>
                          </div>
                        </div>

                        {topics.length > 0 && (
                          <div className="mt-5 flex flex-wrap gap-1.5">
                            {topics.map((topic) => (
                              <Badge key={topic} variant="neutral" className="text-[11px]">
                                {topic}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-300">
                        {isHod && (
                          <a
                            href="mailto:hod_ece@nitandhra.ac.in"
                            className="flex items-center gap-2 font-semibold text-blue-700 hover:underline dark:text-cyan-400"
                          >
                            <Building2 className="h-4 w-4 shrink-0" />
                            <span>hod_ece@nitandhra.ac.in</span>
                          </a>
                        )}
                        <a
                          href={`mailto:${adv.mailId || ''}`}
                          className="flex items-center gap-2 hover:text-blue-700 dark:hover:text-cyan-300"
                        >
                          <Mail className="h-4 w-4 shrink-0 text-slate-400" />
                          <span>{adv.mailId || 'N/A'}</span>
                        </a>
                      </div>
                    </article>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>

            <FadeInSection>
              <div className="surface-card rounded-2xl border-l-4 border-l-blue-700 p-6 sm:p-8 dark:border-l-cyan-400">
                <div className="flex items-start gap-4">
                  <Quote className="mt-1 h-7 w-7 shrink-0 text-blue-700 dark:text-cyan-400" />
                  <div className="space-y-2">
                    <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      Advisor&apos;s Message
                    </h2>
                    <p className="text-base italic leading-relaxed text-slate-600 dark:text-slate-300">
                      &ldquo;It is a privilege to guide the ECEA body. Our goal is to bridge
                      the gap between classroom learning and industry requirements by
                      fostering a culture of technical curiosity, professional integrity,
                      and hardware prototyping innovation among our electronics
                      students.&rdquo;
                    </p>
                  </div>
                </div>
              </div>
            </FadeInSection>
          </>
        )}
      </div>
    </div>
  );
}
