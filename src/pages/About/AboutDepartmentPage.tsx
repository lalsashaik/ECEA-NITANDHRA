import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronRight,
  Cpu,
  Eye,
  Microscope,
  Radio,
  Target,
} from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { FadeInSection, StaggerGrid, StaggerItem } from '@/components/common/MotionPrimitives';
import { usePageMeta } from '@/hooks/usePageMeta';

export function AboutDepartmentPage() {
  usePageMeta(
    'About ECE Department',
    'Explore the Department of Electronics and Communication Engineering at NIT Andhra Pradesh — academic programs, labs, vision, and research focus.',
  );

  const labs = [
    {
      name: 'VLSI Design Lab',
      description:
        'Equipped with industry-standard EDA tools for advanced integrated circuit design, logic synthesis, layout generation, and deep-submicron verification workflows.',
      icon: Cpu,
    },
    {
      name: 'IoT & Embedded Systems Lab',
      description:
        'A prototyping hub for edge computing featuring ESP32 development boards, automated sensor arrays, and wireless communication gateway testbeds.',
      icon: Microscope,
    },
    {
      name: 'Communication & RF Lab',
      description:
        'Focused on RF engineering, software-defined radio networks, vector spectrum analysis, fiber-optic transmission metrics, and microwave antenna testing.',
      icon: Radio,
    },
  ];

  const researchAreas = [
    'Communication Systems',
    'Wireless Networks',
    'Internet of Things',
    'Signal & Image Processing',
    'Biomedical Signal Processing',
    'RF MEMS',
    'Microwave Antennas',
    'Optical Communication & Photonics',
    'VLSI Technologies',
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Academic Department"
        title="Department of ECE"
        subtitle="Department of Electronics and Communication Engineering · NIT Andhra Pradesh"
        actions={
          <Button asChild variant="default">
            <Link to="/faculty">
              <span>Faculty Directory</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        }
      />

      <div className="mx-auto max-w-7xl space-y-10 px-4 py-7 sm:px-6 lg:px-8">
        {/* Department Profile */}
        <FadeInSection>
          <div className="surface-card grid items-center gap-8 rounded-2xl p-6 sm:p-8 lg:grid-cols-12">
            <div className="space-y-4 text-base leading-relaxed text-slate-700 dark:text-slate-300 lg:col-span-7">
              <div className="flex flex-wrap gap-2">
                <Badge variant="cyan">Established 2015</Badge>
                <Badge variant="default">B.Tech (120 Intake)</Badge>
                <Badge variant="default">M.Tech · M.S. · Ph.D.</Badge>
              </div>
              <h2 className="font-display text-2xl font-bold text-[#0a244d] dark:text-white">
                Excellence in Education &amp; Research
              </h2>
              <p>
                Established in 2015, the Department of Electronics and Communication
                Engineering offers Undergraduate (B.Tech), Postgraduate (M.Tech), M.S. (By
                Research), and Ph.D. programs designed to equip engineers with rigorous
                theoretical and experimental mastery.
              </p>
              <p>
                As one of the largest and most established departments at NIT Andhra Pradesh,
                our faculty bring state-of-the-art research and design experience into the
                classroom, supporting a strong record of placements and higher studies.
              </p>
            </div>
            <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 lg:col-span-5">
              <img
                src="/assets/ece-hero-lab.jpg"
                alt="ECE Department Laboratory Infrastructure"
                className="h-64 w-full object-cover sm:h-72"
              />
            </div>
          </div>
        </FadeInSection>

        {/* Vision & Mission */}
        <div className="grid gap-6 lg:grid-cols-2">
          <FadeInSection>
            <div className="surface-card h-full rounded-2xl p-6 sm:p-8">
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">
                  <Eye className="h-5 w-5" />
                </span>
                <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  Department Vision
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                To be recognized as a center of academic and research excellence in the field
                of Electronics and Communication Engineering that endeavors to create
                globally competent, innovative engineers with entrepreneurial skills, capable
                of addressing industry and societal demands.
              </p>
            </div>
          </FadeInSection>

          <FadeInSection delay={0.08}>
            <div className="surface-card h-full rounded-2xl p-6 sm:p-8">
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700 dark:bg-cyan-400/15 dark:text-cyan-300">
                  <Target className="h-5 w-5" />
                </span>
                <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  Department Mission
                </h2>
              </div>
              <ul className="space-y-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {[
                  'Provide a conducive environment for students to become technically competent in emerging electronics and communication technologies.',
                  'Inspire students and faculty toward innovative, collaborative research leading to centers of excellence.',
                  'Stimulate departmental stakeholders toward entrepreneurial activity and translational engineering.',
                  'Inculcate human values and professional ethics with a commitment to societal progress.',
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-blue-600 dark:text-cyan-400" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeInSection>
        </div>

        {/* Laboratories */}
        <section className="space-y-6">
          <FadeInSection>
            <h2 className="font-display text-2xl font-bold text-[#0a244d] dark:text-white">
              Specialized Laboratories &amp; Infrastructure
            </h2>
          </FadeInSection>
          <StaggerGrid className="grid gap-6 md:grid-cols-3">
            {labs.map((lab) => {
              const Icon = lab.icon;
              return (
                <StaggerItem key={lab.name}>
                  <div className="surface-card surface-card-hover h-full rounded-2xl p-6">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-cyan-400/10 dark:text-cyan-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      {lab.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {lab.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </section>

        {/* Research Focus */}
        <FadeInSection>
          <div className="surface-card rounded-2xl p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-[#0a244d] dark:text-white">
              Disciplinary Research Focus
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Active research groups and doctoral thesis domains across the ECE department
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {researchAreas.map((area) => (
                <Badge key={area} variant="default" className="px-3.5 py-1.5 text-xs">
                  {area}
                </Badge>
              ))}
            </div>
          </div>
        </FadeInSection>
      </div>
    </div>
  );
}
