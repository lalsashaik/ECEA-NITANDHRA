import { useMemo, useState } from 'react';
import { Cpu, ExternalLink, FolderGit2, Users } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { SearchFilterBar } from '@/components/common/SearchFilterBar';
import { EmptyState, ErrorState, LoadingState } from '@/components/common/EmptyState';
import { SmartMediaImage } from '@/components/common/SmartMediaImage';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { StaggerGrid, StaggerItem } from '@/components/common/MotionPrimitives';
import { useRtdbList } from '@/hooks/useRtdb';
import { usePageMeta } from '@/hooks/usePageMeta';
import type { ProjectItem } from '@/types/ecea';
import { cn } from '@/lib/utils';

export function ProjectsPage() {
  usePageMeta(
    'Projects Showcase',
    'Engineering prototypes, IoT systems, VLSI designs, and research projects developed by ECE students at NIT Andhra Pradesh.',
  );

  const { data, loading, error } = useRtdbList('projects');
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const categories = useMemo(() => {
    const set = new Set<string>();
    data.forEach((p) => {
      const tag = p.batchDetails || p.projectType;
      if (tag) set.add(tag);
    });
    return ['all', ...Array.from(set).sort()];
  }, [data]);

  const filteredProjects = useMemo(() => {
    const q = search.trim().toLowerCase();
    return [...data]
      .sort((a, b) => (a.title || '').localeCompare(b.title || ''))
      .filter((p) => {
        const tag = p.batchDetails || p.projectType || '';
        if (categoryFilter !== 'all' && tag !== categoryFilter) return false;
        if (!q) return true;
        const teamNames = (p.team || [])
          .map((m) => `${m.name || ''} ${m.roll || ''}`)
          .join(' ');
        return (
          (p.title || '').toLowerCase().includes(q) ||
          (p.batchYear || '').toLowerCase().includes(q) ||
          tag.toLowerCase().includes(q) ||
          teamNames.toLowerCase().includes(q)
        );
      });
  }, [data, search, categoryFilter]);

  return (
    <div>
      <PageHeader
        eyebrow="Innovation Repository"
        title="Engineering Projects"
        subtitle="Showcasing student research prototypes, hardware systems, and engineering builds."
      />

      <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        <SearchFilterBar
          value={search}
          onChange={setSearch}
          placeholder="Search by title, batch year, category, or student name..."
          rightSlot={
            <div className="flex flex-wrap gap-1.5">
              {categories.slice(0, 6).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={cn(
                    'rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
                    categoryFilter === cat
                      ? 'border-blue-600 bg-blue-50 text-blue-700 dark:border-cyan-400 dark:bg-cyan-400/15 dark:text-cyan-300'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300',
                  )}
                >
                  {cat === 'all' ? 'All Tracks' : cat}
                </button>
              ))}
            </div>
          }
        />

        {loading && <LoadingState message="Loading project repository..." />}
        {error && <ErrorState message={error} />}

        {!loading && !error && filteredProjects.length === 0 && (
          <EmptyState
            title="No matching projects found"
            description="Try searching with different keywords or clearing filters."
            icon={<FolderGit2 className="h-6 w-6" />}
          />
        )}

        {!loading && !error && filteredProjects.length > 0 && (
          <StaggerGrid className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((proj) => (
              <StaggerItem key={proj.id}>
                <article className="surface-card surface-card-hover flex h-full flex-col overflow-hidden rounded-2xl">
                  <div className="relative h-48 overflow-hidden">
                    <SmartMediaImage
                      primaryUrl={proj.thumbnail}
                      secondaryUrl={proj.ppt}
                      fallbackAsset="/assets/project.avif"
                      alt={proj.title || 'Project preview'}
                      size="w1200"
                      className="object-cover"
                    />
                    <div className="absolute right-3 top-3">
                      <Badge variant="cyan">{proj.batchYear || 'Research'}</Badge>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-blue-700 dark:text-cyan-400">
                      <Cpu className="h-3.5 w-3.5" />
                      <span>
                        {proj.batchDetails || proj.projectType || 'ECE Department'}
                      </span>
                    </div>

                    <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      {proj.title || 'Untitled Project'}
                    </h2>

                    {proj.team && proj.team.length > 0 && (
                      <div className="mt-3 space-y-1.5 rounded-xl bg-slate-50 p-3 dark:bg-slate-900/70">
                        {proj.team.map((member, idx) => (
                          <div
                            key={`${member.roll || idx}`}
                            className="flex items-center justify-between text-xs"
                          >
                            <span className="font-medium text-slate-800 dark:text-slate-200">
                              {member.name || 'Student'}
                            </span>
                            <span className="font-mono text-slate-500 dark:text-slate-400">
                              {member.roll || 'N/A'}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="mt-auto flex gap-2 pt-4">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        onClick={() => setSelectedProject(proj)}
                      >
                        Details
                      </Button>
                      {proj.ppt && (
                        <Button asChild variant="primary" size="sm" className="flex-1">
                          <a href={proj.ppt} target="_blank" rel="noopener noreferrer">
                            <span>View Project</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        )}
      </div>

      {/* Project Detail Modal */}
      <Dialog
        open={Boolean(selectedProject)}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
      >
        <DialogContent className="max-h-[90dvh] overflow-y-auto">
          {selectedProject && (
            <>
              <DialogHeader>
                <div className="mb-2 flex flex-wrap gap-2">
                  <Badge variant="cyan">
                    {selectedProject.batchYear || 'Research Track'}
                  </Badge>
                  <Badge variant="default">
                    {selectedProject.batchDetails ||
                      selectedProject.projectType ||
                      'ECE Prototype'}
                  </Badge>
                </div>
                <DialogTitle>{selectedProject.title || 'Project Details'}</DialogTitle>
                <DialogDescription>
                  Department of Electronics &amp; Communication Engineering
                </DialogDescription>
              </DialogHeader>

              <div className="h-56 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
                <SmartMediaImage
                  primaryUrl={selectedProject.thumbnail}
                  secondaryUrl={selectedProject.ppt}
                  fallbackAsset="/assets/project.avif"
                  alt={selectedProject.title || 'Project'}
                  size="w1200"
                  className="object-cover"
                />
              </div>

              {selectedProject.team && selectedProject.team.length > 0 && (
                <div className="space-y-2">
                  <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    <Users className="h-3.5 w-3.5" />
                    <span>Project Investigators</span>
                  </h4>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {selectedProject.team.map((m, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2 text-sm dark:border-slate-800"
                      >
                        <span className="font-semibold text-slate-800 dark:text-slate-200">
                          {m.name || 'Student'}
                        </span>
                        <span className="font-mono text-xs text-slate-500">
                          {m.roll || 'N/A'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedProject.ppt && (
                <div className="flex justify-end border-t border-slate-100 pt-4 dark:border-slate-800">
                  <Button asChild variant="primary">
                    <a
                      href={selectedProject.ppt}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>Open Presentation / File</span>
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </Button>
                </div>
              )}
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
