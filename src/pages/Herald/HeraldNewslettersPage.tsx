import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Newspaper,
  Users,
} from 'lucide-react';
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
import { cn } from '@/lib/utils';

const ITEMS_PER_PAGE = 20;

export function HeraldNewslettersPage() {
  usePageMeta(
    'ECE Herald Newsletters',
    'Browse and read published monthly volumes of The ECE Herald newsletter from NIT Andhra Pradesh.',
  );

  const { data, loading, error } = useRtdbList('herald-newsletters');
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [viewer, setViewer] = useState<{ open: boolean; title: string; url: string }>({
    open: false,
    title: '',
    url: '',
  });

  const sortedIssues = useMemo(() => {
    const sorted = [...data].sort((a, b) => {
      const da = new Date(a.publishedDate || a.uploadedAt || 0).getTime();
      const db = new Date(b.publishedDate || b.uploadedAt || 0).getTime();
      return (Number.isNaN(db) ? 0 : db) - (Number.isNaN(da) ? 0 : da);
    });
    const q = search.trim().toLowerCase();
    if (!q) return sorted;
    return sorted.filter((issue) => (issue.title || '').toLowerCase().includes(q));
  }, [data, search]);

  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  const totalPages = Math.max(1, Math.ceil(sortedIssues.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedIssues = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return sortedIssues.slice(start, start + ITEMS_PER_PAGE);
  }, [sortedIssues, safePage]);

  const goToPage = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const rangeStart = sortedIssues.length === 0 ? 0 : (safePage - 1) * ITEMS_PER_PAGE + 1;
  const rangeEnd = Math.min(safePage * ITEMS_PER_PAGE, sortedIssues.length);

  return (
    <div>
      <PageHeader
        eyebrow="Monthly Archive"
        title="The ECE Herald"
        subtitle="Official departmental newsletters, technical digests, and student publication archives."
        actions={
          <Button asChild variant="outline">
            <Link to="/herald/team">
              <Users className="h-4 w-4" />
              <span>Editorial Team</span>
            </Link>
          </Button>
        }
      />

      <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        <SearchFilterBar
          value={search}
          onChange={setSearch}
          placeholder="Search newsletter volumes by title..."
          rightSlot={
            <div className="flex items-center gap-2">
              <Badge variant="default">
                Showing {rangeStart}–{rangeEnd} of {sortedIssues.length} Volumes
              </Badge>
              {totalPages > 1 && (
                <Badge variant="cyan">
                  Page {safePage} / {totalPages}
                </Badge>
              )}
            </div>
          }
        />

        {loading && <LoadingState message="Loading Herald newsletter archive..." />}
        {error && <ErrorState message={error} />}

        {!loading && !error && sortedIssues.length === 0 && (
          <EmptyState
            title="No newsletter volumes found"
            description="Try a different search keyword."
            icon={<Newspaper className="h-6 w-6" />}
          />
        )}

        {!loading && !error && paginatedIssues.length > 0 && (
          <>
            <StaggerGrid className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {paginatedIssues.map((issue, idx) => {
                const isLatest = safePage === 1 && idx === 0 && !search.trim();
                const isFolder = isDriveFolderLink(issue.folderUrl);

                return (
                  <StaggerItem key={issue.id}>
                    <article className="surface-card surface-card-hover flex h-full flex-col overflow-hidden rounded-2xl">
                      <div className="relative h-52 overflow-hidden">
                        <SmartMediaImage
                          primaryUrl={issue.folderUrl}
                          secondaryUrl={issue.thumbnailUrl}
                          fallbackAsset="/assets/news-letter.jpg"
                          alt={issue.title || 'Herald Newsletter'}
                          size="w600"
                          className="object-cover object-top"
                        />
                        {isLatest && (
                          <div className="absolute left-3 top-3">
                            <Badge variant="cyan">Latest Release</Badge>
                          </div>
                        )}
                      </div>

                      <div className="flex flex-1 flex-col p-5">
                        <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                          {issue.title || 'Herald Volume'}
                        </h2>

                        <div className="mt-3 space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
                          <div className="flex items-center justify-between">
                            <span className="inline-flex items-center gap-1.5">
                              <Calendar className="h-3.5 w-3.5 text-blue-600 dark:text-cyan-400" />
                              Published
                            </span>
                            <strong className="text-slate-900 dark:text-slate-200">
                              {formatShortDate(issue.publishedDate)}
                            </strong>
                          </div>
                          <div className="flex items-center justify-between">
                            <span>Uploaded</span>
                            <span>
                              {formatShortDate(issue.uploadedAt || issue.publishedDate)}
                            </span>
                          </div>
                        </div>

                        <div className="mt-auto flex gap-2 pt-4">
                          {isFolder ? (
                            <Button asChild variant="primary" size="sm" className="flex-1">
                              <a
                                href={issue.folderUrl || '#'}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <ExternalLink className="h-3.5 w-3.5" />
                                <span>Open Volume</span>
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
                                    title: issue.title || 'Herald Newsletter',
                                    url: issue.folderUrl || '',
                                  })
                                }
                              >
                                <BookOpen className="h-3.5 w-3.5" />
                                <span>Read Inline</span>
                              </Button>
                              {issue.folderUrl && (
                                <Button asChild variant="outline" size="sm">
                                  <a
                                    href={issue.folderUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    title="Download / Open externally"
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

            {/* Pagination Bar (20 per page) */}
            {totalPages > 1 && (
              <nav
                aria-label="Newsletters pagination"
                className="flex flex-wrap items-center justify-center gap-2 pt-4"
              >
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={safePage === 1}
                  onClick={() => goToPage(safePage - 1)}
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Previous</span>
                </Button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => goToPage(page)}
                    aria-current={page === safePage ? 'page' : undefined}
                    className={cn(
                      'inline-flex h-8 min-w-8 items-center justify-center rounded-lg border px-2.5 text-xs font-bold transition-colors cursor-pointer',
                      page === safePage
                        ? 'border-blue-700 bg-blue-700 text-white dark:border-cyan-400 dark:bg-cyan-400 dark:text-slate-950'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800',
                    )}
                  >
                    {page}
                  </button>
                ))}

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={safePage === totalPages}
                  onClick={() => goToPage(safePage + 1)}
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </nav>
            )}
          </>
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
