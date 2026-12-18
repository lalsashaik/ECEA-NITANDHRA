import { useMemo, useState } from 'react';
import { Download, ExternalLink, FileText } from 'lucide-react';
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
import { formatShortDate } from '@/utils/date';

export function FormsPage() {
  usePageMeta(
    'Forms & Applications',
    'Downloadable application forms, templates, and official ECEA departmental documents.',
  );

  const { data, loading, error } = useRtdbList('forms');
  const [search, setSearch] = useState('');
  const [viewer, setViewer] = useState<{ open: boolean; title: string; url: string }>({
    open: false,
    title: '',
    url: '',
  });

  const filtered = useMemo(() => {
    const sorted = [...data].sort((a, b) => b.id.localeCompare(a.id));
    const q = search.trim().toLowerCase();
    if (!q) return sorted;
    return sorted.filter(
      (item) =>
        (item.title || '').toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q),
    );
  }, [data, search]);

  return (
    <div>
      <PageHeader
        eyebrow="Documents & Templates"
        title="Forms & Applications"
        subtitle="Downloadable application layouts, project documentation templates, and official association forms."
      />

      <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        <SearchFilterBar
          value={search}
          onChange={setSearch}
          placeholder="Search forms by title or document ID..."
          rightSlot={<Badge variant="default">{filtered.length} Forms</Badge>}
        />

        {loading && <LoadingState message="Loading official forms directory..." />}
        {error && <ErrorState message={error} />}

        {!loading && !error && filtered.length === 0 && (
          <EmptyState
            title="No forms found"
            description="No document forms matched your search."
            icon={<FileText className="h-6 w-6" />}
          />
        )}

        {!loading && !error && filtered.length > 0 && (
          <StaggerGrid className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((item) => {
              const isFolder = isDriveFolderLink(item.folderUrl);
              return (
                <StaggerItem key={item.id}>
                  <article className="surface-card surface-card-hover flex h-full flex-col overflow-hidden rounded-2xl">
                    <div className="relative h-36 overflow-hidden">
                      <SmartMediaImage
                        primaryUrl={item.folderUrl}
                        secondaryUrl={item.thumbnailUrl}
                        fallbackAsset="/assets/news-letter.jpg"
                        alt={item.title || 'Form'}
                        size="w500"
                        className="object-cover object-top"
                      />
                      <div className="absolute right-2.5 top-2.5">
                        <Badge variant="neutral">ID: {item.id}</Badge>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-4">
                      <h2 className="font-display line-clamp-2 text-sm font-bold text-slate-900 dark:text-white">
                        {item.title || 'Official Form'}
                      </h2>
                      <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                        Uploaded: {formatShortDate(item.uploadedAt)}
                      </p>

                      <div className="mt-auto flex gap-2 pt-4">
                        {isFolder ? (
                          <Button asChild variant="outline" size="sm" className="w-full">
                            <a
                              href={item.folderUrl || '#'}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <ExternalLink className="h-3.5 w-3.5" />
                              <span>Open Folder</span>
                            </a>
                          </Button>
                        ) : (
                          <>
                            <Button
                              type="button"
                              variant="primary"
                              size="sm"
                              className="flex-1"
                              onClick={() =>
                                setViewer({
                                  open: true,
                                  title: item.title || 'Official Form',
                                  url: item.folderUrl || '',
                                })
                              }
                            >
                              <FileText className="h-3.5 w-3.5" />
                              <span>Open Form</span>
                            </Button>
                            {item.folderUrl && (
                              <Button asChild variant="outline" size="sm">
                                <a
                                  href={item.folderUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  title="Download"
                                >
                                  <Download className="h-3.5 w-3.5" />
                                </a>
                              </Button>
                            )}
                          </>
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
