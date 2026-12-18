import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, FileText, Newspaper } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { StaggerGrid, StaggerItem } from '@/components/common/MotionPrimitives';
import { useRtdbList } from '@/hooks/useRtdb';
import { usePageMeta } from '@/hooks/usePageMeta';

export function DownloadsPage() {
  usePageMeta(
    'Downloads Center',
    'Central resource center for ECEA official forms, lab manuals, courseware, and The ECE Herald newsletters.',
  );

  const { data: forms } = useRtdbList('forms');
  const { data: resources } = useRtdbList('resources');
  const { data: newsletters } = useRtdbList('herald-newsletters');

  const categories = [
    {
      title: 'Forms & Applications',
      description:
        'Official association application layouts, project documentation templates, and student request forms.',
      count: forms.length,
      label: 'Documents',
      to: '/forms',
      icon: FileText,
    },
    {
      title: 'Lab Manuals & Courseware',
      description:
        'Semester-wise ECE course syllabi, laboratory experiment manuals, and technical reference guides.',
      count: resources.length,
      label: 'Resources',
      to: '/resources',
      icon: BookOpen,
    },
    {
      title: 'Herald Newsletters',
      description:
        'Published monthly volumes of The ECE Herald featuring technical articles and placement insights.',
      count: newsletters.length,
      label: 'Volumes',
      to: '/herald/newsletters',
      icon: Newspaper,
    },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Resource Center"
        title="Downloads & Archives"
        subtitle="Access official departmental forms, lab manuals, syllabi, and newsletter publications from one central hub."
      />

      <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
        <StaggerGrid className="grid gap-6 md:grid-cols-3">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <StaggerItem key={cat.to}>
                <div className="surface-card surface-card-hover flex h-full flex-col justify-between rounded-2xl p-6">
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-cyan-400/10 dark:text-cyan-300">
                        <Icon className="h-5 w-5" />
                      </span>
                      <Badge variant="cyan">
                        {cat.count} {cat.label}
                      </Badge>
                    </div>
                    <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                      {cat.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {cat.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                    <Button asChild variant="primary" className="w-full">
                      <Link to={cat.to}>
                        <span>Open Archive</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </div>
  );
}
