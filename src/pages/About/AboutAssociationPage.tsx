import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronRight,
  Cpu,
  Eye,
  Network,
  ShieldCheck,
  Target,
  UserCheck,
} from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { FadeInSection, StaggerGrid, StaggerItem } from '@/components/common/MotionPrimitives';
import { Button } from '@/components/ui/button';
import { usePageMeta } from '@/hooks/usePageMeta';

export function AboutAssociationPage() {
  usePageMeta(
    'About ECEA',
    'Learn about the Electronics and Communication Engineering Association (ECEA) at NIT Andhra Pradesh — our vision, mission, and student verticals.',
  );

  const visionPoints = [
    'Bring out passion, intelligence, and creativity in students to bridge Academics and Industry and prepare them for future societal challenges.',
    'Establish a research-oriented ecosystem encouraging students to innovate, patent, and build sustainable open-source technical systems.',
    'Cultivate interdisciplinary excellence integrating automation, machine intelligence, hardware-software co-design, and modern electronic infrastructure.',
    'Build capable administrative and technical leaders who champion ethical technology paradigms and professional integrity.',
  ];

  const missionPoints = [
    'Conduct technical activities in collaboration with National and International professional bodies to strengthen fundamentals and track modern trends.',
    'Organize non-technical and cultural activities that help students discover their passion and excel across visual art, JAM sessions, and stage events.',
    'Provide a platform for students to interact with technical and non-technical stalwarts across domains.',
    'Stimulate entrepreneurial thinking and product development within the department.',
    'Inculcate human values, professional ethics, and thoughtful responsibility toward societal challenges.',
  ];

  const verticals = [
    {
      title: 'Technical Verticals',
      description:
        'Fostering hands-on expertise across Signal Processing, VLSI System Design, Embedded IoT Systems, and Wireless Communications.',
      icon: Cpu,
    },
    {
      title: 'Leadership Development',
      description:
        'Empowering student executive members to lead collaborative initiatives, manage large-scale events, and build organizational skills.',
      icon: UserCheck,
    },
    {
      title: 'Industry Bridging',
      description:
        'Connecting students with research laboratories, alumni, and professional societies for career readiness and industry insight.',
      icon: Network,
    },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Student Body"
        title="About ECEA"
        subtitle="Electronics and Communication Engineering Association — NIT Andhra Pradesh"
        actions={
          <>
            <Button asChild variant="default">
              <Link to="/association">
                <span>Meet Executive Body</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/faculty-advisors">Faculty Advisors</Link>
            </Button>
          </>
        }
      />

      <div className="mx-auto max-w-7xl space-y-10 px-4 py-7 sm:px-6 lg:px-8">
        {/* Overview */}
        <FadeInSection>
          <div className="surface-card grid items-center gap-8 rounded-2xl p-6 sm:p-8 lg:grid-cols-12">
            <div className="space-y-4 text-base leading-relaxed text-slate-700 dark:text-slate-300 lg:col-span-7">
              <h2 className="font-display text-2xl font-bold text-[#0a244d] dark:text-white">
                Empowering Students Beyond the Classroom
              </h2>
              <p>
                ECEA is the official student association of the Department of Electronics
                and Communication Engineering at NIT Andhra Pradesh. Working closely with
                faculty members and departmental staff, ECEA organizes technical and
                cultural initiatives that build both engineering depth and managerial
                leadership.
              </p>
              <p>
                By creating an open platform for technical talks, guest lectures, project
                exhibitions, and hands-on workshops, ECEA enables students to translate
                classroom fundamentals into real-world electronics and communication
                systems.
              </p>
              <p>
                Alongside core engineering, students also showcase their talents in arts,
                science, visual media, JAM sessions, and stage activities.
              </p>
            </div>
            <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 lg:col-span-5">
              <img
                src="/assets/group.jpg"
                alt="ECEA Student Community"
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
                  Vision
                </h2>
              </div>
              <ul className="space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {visionPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-blue-600 dark:text-cyan-400" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeInSection>

          <FadeInSection delay={0.08}>
            <div className="surface-card h-full rounded-2xl p-6 sm:p-8">
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700 dark:bg-cyan-400/15 dark:text-cyan-300">
                  <Target className="h-5 w-5" />
                </span>
                <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  Mission
                </h2>
              </div>
              <ul className="space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {missionPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-blue-600 dark:text-cyan-400" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeInSection>
        </div>

        {/* Core Pillars */}
        <StaggerGrid className="grid gap-6 md:grid-cols-3">
          {verticals.map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.title}>
                <div className="surface-card surface-card-hover h-full rounded-2xl p-6">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-cyan-400/10 dark:text-cyan-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>

        {/* Guidance Banner */}
        <FadeInSection>
          <div className="surface-card flex flex-col items-start justify-between gap-6 rounded-2xl border-l-4 border-l-blue-700 p-6 dark:border-l-cyan-400 md:flex-row md:items-center">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-cyan-400">
                <ShieldCheck className="h-4 w-4" />
                <span>Departmental Mentorship</span>
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Under the Guidance of ECE Faculty
              </h3>
              <p className="max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                ECEA operates under the esteemed guidance of the Department of Electronics
                and Communication Engineering at NIT Andhra Pradesh, supported by dedicated
                faculty advisors.
              </p>
            </div>
            <Button asChild variant="primary" className="shrink-0">
              <Link to="/faculty-advisors">View Advisors</Link>
            </Button>
          </div>
        </FadeInSection>
      </div>
    </div>
  );
}
