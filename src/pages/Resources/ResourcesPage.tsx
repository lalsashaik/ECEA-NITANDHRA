import { useMemo, useState } from 'react';
import { BookOpen, ExternalLink, FlaskConical } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { SearchFilterBar } from '@/components/common/SearchFilterBar';
import { EmptyState, ErrorState, LoadingState } from '@/components/common/EmptyState';
import { DriveViewerModal } from '@/components/common/DriveViewerModal';
import { SmartMediaImage } from '@/components/common/SmartMediaImage';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { StaggerGrid, StaggerItem } from '@/components/common/MotionPrimitives';
import { useRtdbList } from '@/hooks/useRtdb';
import { usePageMeta } from '@/hooks/usePageMeta';
import { isDriveFolderLink } from '@/utils/drive';
import { compileAcademicTermShortcode } from '@/utils/sorting';
import { formatShortDate } from '@/utils/date';
import { cn } from '@/lib/utils';

type ResourceFilter = 'all' | 'Lab Manual' | 'Courseware';

export function ResourcesPage() {
  usePageMeta(
    'Academic & Lab Resources',
    'Courseware syllabi, lab manuals, and technical materials for ECE students at NIT Andhra Pradesh.',
  );

  const { data, loading, error } = useRtdbList('resources');
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<ResourceFilter>('all');
  const [viewer, setViewer] = useState<{ open: boolean; title: string; url: string }>({
    open: false,
    title: '',
    url: '',
  });

  const filtered = useMemo(() => {
    const sorted = [...data].sort((a, b) => b.id.localeCompare(a.id));
    const q = search.trim().toLowerCase();
    return sorted.filter((item) => {
      const rType = item.resourceType || 'Courseware';
      if (typeFilter === 'Lab Manual' && rType !== 'Lab Manual') return false;
      if (typeFilter === 'Courseware' && rType === 'Lab Manual') return false;

      if (!q) return true;
      const term = compileAcademicTermShortcode(item.year, item.semester);
      return (
        (item.catalogCode || '').toLowerCase().includes(q) ||
        (item.catalogName || '').toLowerCase().includes(q) ||
        (item.batch || '').toLowerCase().includes(q) ||
        (item.year || '').toLowerCase().includes(q) ||
        term.includes(q)
      );
    });
  }, [data, search, typeFilter]);

  return (
    <div>
      <PageHeader
        eyebrow="Academic Materials"
        title="Lab Manuals & Resources"
        subtitle="Official courseware syllabi, laboratory manuals, and technical study materials."
      />

      <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        <SearchFilterBar
          value={search}
          onChange={setSearch}
          placeholder="Search by course code, subject name, batch, or term (e.g. 2-1)..."
          rightSlot={
            <div className="flex flex-wrap gap-1.5">
              {(['all', 'Lab Manual', 'Courseware'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setTypeFilter(cat)}
                  className={cn(
                    'rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
                    typeFilter === cat
                      ? 'border-blue-600 bg-blue-50 text-blue-700 dark:border-cyan-400 dark:bg-cyan-400/15 dark:text-cyan-300'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300',
                  )}
                >
                  {cat === 'all' ? 'All Resources' : cat}
                </button>
              ))}
            </div>
          }
        />

        {loading && <LoadingState message="Loading academic resource catalog..." />}
        {error && <ErrorState message={error} />}

        {!loading && !error && filtered.length === 0 && (
          <EmptyState
            title="No resources found"
            description="No academic manuals or courseware matched your search."
            icon={<BookOpen className="h-6 w-6" />}
          />
        )}

        {!loading && !error && filtered.length > 0 && (
          <StaggerGrid className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((item) => {
              const title = `${item.catalogCode || ''} : ${item.catalogName || 'Resource'}`;
              const term = compileAcademicTermShortcode(item.year, item.semester);
              const isLab = item.resourceType === 'Lab Manual';
              const folder = isDriveFolderLink(item.folderUrl);

              return (
                <StaggerItem key={item.id}>
                  <article className="surface-card surface-card-hover flex h-full flex-col overflow-hidden rounded-2xl">
                    <div className="relative h-36 overflow-hidden">
                      <SmartMediaImage
                        primaryUrl={item.folderUrl}
                        secondaryUrl={item.thumbnailUrl}
                        fallbackAsset="/assets/news-letter.jpg"
                        alt={title}
                        size="w500"
                        className="object-cover object-top"
                      />
                      <div className="absolute left-2.5 top-2.5">
                        <Badge variant={isLab ? 'success' : 'cyan'}>
                          {isLab ? (
                            <FlaskConical className="h-3 w-3" />
                          ) : (
                            <BookOpen className="h-3 w-3" />
                          )}
                          <span>{item.resourceType || 'Courseware'}</span>
                        </Badge>
                      </div>
                      <div className="absolute right-2.5 top-2.5">
                        <Badge variant="neutral">{term}</Badge>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-4">
                      <h2 className="font-display line-clamp-2 text-sm font-bold text-slate-900 dark:text-white">
                        {title}
                      </h2>

                      <div className="mt-3 space-y-1 border-t border-slate-100 pt-2.5 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
                        <div className="flex justify-between">
                          <span>Batch</span>
                          <strong className="text-slate-800 dark:text-slate-200">
                            {item.batch || 'All'}
                          </strong>
                        </div>
                        <div className="flex justify-between">
                          <span>Uploaded</span>
                          <span>{formatShortDate(item.uploadedAt)}</span>
                        </div>
                      </div>

                      <div className="mt-auto pt-4">
                        {folder ? (
                          <Button asChild variant="outline" size="sm" className="w-full">
                            <a
                              href={item.folderUrl || '#'}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <span>Open Folder</span>
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          </Button>
                        ) : (
                          <Button
                            type="button"
                            variant="primary"
                            size="sm"
                            className="w-full"
                            onClick={() =>
                              setViewer({
                                open: true,
                                title,
                                url: item.folderUrl || '',
                              })
                            }
                          >
                            <BookOpen className="h-3.5 w-3.5" />
                            <span>Open File</span>
                          </Button>
                        )}
                      </div>
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        )}
      </div>

      <DriveViewerModal
        open={viewer.open}
        onOpenChange={(open) => setViewer((v) => ({ ...v, open }))}
        title={viewer.title}
        url={viewer.url}
      />
    </div>
  );
}
