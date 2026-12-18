import { Award, Building, ExternalLink, Eye, Landmark, MapPin, Target } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { Button } from '@/components/ui/button';
import { FadeInSection, StaggerGrid, StaggerItem } from '@/components/common/MotionPrimitives';
import { usePageMeta } from '@/hooks/usePageMeta';

export function AboutInstitutePage() {
  usePageMeta(
    'About NIT Andhra Pradesh',
    'National Institute of Technology Andhra Pradesh — an Institute of National Importance established by the Government of India in 2015.',
  );

  const highlights = [
    {
      title: '31st National Institute of Technology',
      desc: 'Youngest NIT established by the Government of India to expand premier technical education.',
      icon: Landmark,
    },
    {
      title: 'Established in 2015',
      desc: 'Rapidly growing academic and research ecosystem in Tadepalligudem, Andhra Pradesh.',
      icon: Award,
    },
    {
      title: 'Institute of National Importance',
      desc: 'Recognized under the NITSER Act for excellence in engineering education and research.',
      icon: Building,
    },
    {
      title: 'Modern Permanent Campus',
      desc: 'Purpose-built academic blocks, central library, research laboratories, and residential facilities.',
      icon: MapPin,
    },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Parent Institution"
        title="NIT Andhra Pradesh"
        subtitle="National Institute of Technology, Andhra Pradesh — An Institute of National Importance"
        actions={
          <Button asChild variant="default">
            <a
              href="https://nitandhra.ac.in/main/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Visit Official Website</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </Button>
        }
      />

      <div className="mx-auto max-w-7xl space-y-9 px-4 py-7 sm:px-6 lg:px-8">
        <FadeInSection>
          <div className="surface-card grid items-center gap-8 rounded-2xl p-6 sm:p-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              <h2 className="font-display text-2xl font-bold text-[#0a244d] dark:text-white">
                Institute Profile
              </h2>
              <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
                National Institute of Technology Andhra Pradesh is an Institute of National
                Importance and is the 31st NIT established by the Government of India.
                Located in Tadepalligudem, the institute is committed to delivering
                high-quality education, interdisciplinary research, and technological
                innovation to address societal and industrial challenges.
              </p>
            </div>
            <div className="flex items-center justify-center gap-5 rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900/60 lg:col-span-4">
              <img
                src="/assets/nit-logo.png"
                alt="NIT Andhra Pradesh Crest"
                className="h-24 w-auto object-contain"
              />
              <img
                src="/assets/decade-logo.png"
                alt="NIT Andhra Pradesh Decade Celebration"
                className="h-20 w-auto object-contain"
              />
            </div>
          </div>
        </FadeInSection>

        <div className="grid gap-6 md:grid-cols-2">
          <FadeInSection>
            <div className="surface-card h-full rounded-2xl p-6 sm:p-8">
              <div className="mb-3 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">
                  <Eye className="h-5 w-5" />
                </span>
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  Institute Vision
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                To be a premier institute in engineering education and research, fostering
                innovation and leadership for a sustainable future.
              </p>
            </div>
          </FadeInSection>

          <FadeInSection delay={0.08}>
            <div className="surface-card h-full rounded-2xl p-6 sm:p-8">
              <div className="mb-3 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700 dark:bg-cyan-400/15 dark:text-cyan-300">
                  <Target className="h-5 w-5" />
                </span>
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  Institute Mission
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                To provide high-quality technical education, promote interdisciplinary
                research, and develop ethical professionals who contribute to national
                development.
              </p>
            </div>
          </FadeInSection>
        </div>

        <StaggerGrid className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.title}>
                <div className="surface-card surface-card-hover h-full rounded-2xl p-6">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-cyan-400/10 dark:text-cyan-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.desc}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </div>
  );
}
