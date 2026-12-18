import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronRight,
  Eye,
  Instagram,
  Linkedin,
  Mail,
  Newspaper,
  Target,
  Users,
} from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { Button } from '@/components/ui/button';
import { FadeInSection } from '@/components/common/MotionPrimitives';
import { usePageMeta } from '@/hooks/usePageMeta';

export function AboutHeraldPage() {
  usePageMeta(
    'About The ECE Herald',
    'The ECE Herald is the official monthly newsletter of the ECE Department at NIT Andhra Pradesh, started in 2018-19.',
  );

  return (
    <div>
      <PageHeader
        eyebrow="Department Publication"
        title="The ECE Herald"
        subtitle="The Voice of the Electronics & Communication Engineering Association"
        actions={
          <>
            <Button asChild variant="primary">
              <Link to="/herald/newsletters">
                <Newspaper className="h-4 w-4" />
                <span>Browse Issues</span>
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/herald/team">
                <Users className="h-4 w-4" />
                <span>Editorial Team</span>
              </Link>
            </Button>
          </>
        }
      />

      <div className="mx-auto max-w-6xl space-y-9 px-4 py-7 sm:px-6 lg:px-8">
        {/* Cover Masthead */}
        <FadeInSection>
          <div className="surface-card overflow-hidden rounded-2xl p-3">
            <img
              src="/assets/ece_herald_cover.png"
              alt="The ECE Herald Cover Masthead"
              className="max-h-[420px] w-full rounded-xl object-cover"
            />
          </div>
        </FadeInSection>

        {/* Story */}
        <FadeInSection>
          <div className="surface-card space-y-4 rounded-2xl p-6 text-base leading-relaxed text-slate-700 dark:text-slate-300 sm:p-8">
            <h2 className="font-display text-2xl font-bold text-[#0a244d] dark:text-white">
              By the Students, For the Students
            </h2>
            <p>
              The ECE Herald is the monthly newsletter of the Department of Electronics and
              Communication Engineering, NIT Andhra Pradesh. It was started by{' '}
              <strong>Dr. Puli Kishore</strong> in the academic year 2018–19.
            </p>
            <p>
              Aimed at documenting monthly departmental activities across both technical and
              non-technical spheres, The ECE Herald serves as a mirror for continuous growth
              with the motto <em>&ldquo;by the students — for the students.&rdquo;</em>
            </p>
            <p>
              Having successfully completed 6 volumes, the publication entered Volume 7 with
              its inaugural issue released on October 21, 2024. Every edition features
              technical articles, non-technical essays, career guidance, placement stories,
              curated academic resources, GATE practice questions, riddles, photography, and
              student artwork.
            </p>
          </div>
        </FadeInSection>

        {/* Vision & Mission */}
        <div className="grid gap-6 md:grid-cols-2">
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
                {[
                  'Sharing and gaining knowledge as a continuous departmental habit through monthly editions.',
                  'Discovering and showcasing student talents across writing, design, photography, and art.',
                  'Keeping every member of the ECE community informed of academic and career opportunities.',
                ].map((pt) => (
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
                {[
                  'Circulating each issue to every student, faculty member, and alumnus in the ECE family.',
                  'Publishing timely monthly volumes packed with relevant, curated content.',
                  'Continuously evolving newsletter sections to reflect emerging engineering and career trends.',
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

        {/* Navigation Cards */}
        <div className="grid gap-6 md:grid-cols-2">
          <Link
            to="/herald/team"
            className="surface-card surface-card-hover group flex flex-col justify-between rounded-2xl p-6"
          >
            <div>
              <h3 className="font-display flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
                <Users className="h-5 w-5 text-blue-700 dark:text-cyan-400" />
                <span>ECE Herald Editorial Team</span>
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Meet the faculty advisors, editors-in-chief, writers, designers, and
                circulation leads behind every monthly release.
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 dark:text-cyan-400">
              <span>Meet the Team</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>

          <Link
            to="/herald/newsletters"
            className="surface-card surface-card-hover group flex flex-col justify-between rounded-2xl p-6"
          >
            <div>
              <h3 className="font-display flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
                <Newspaper className="h-5 w-5 text-blue-700 dark:text-cyan-400" />
                <span>Official Newsletter Archive</span>
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Browse, search, preview inline, and download published volumes directly from
                the ECE Herald archive.
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 dark:text-cyan-400">
              <span>View Newsletters</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </div>

        {/* Connect Strip */}
        <div className="flex flex-col items-center gap-4 border-t border-slate-200 pt-8 text-center dark:border-slate-800">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Connect With The ECE Herald
          </span>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="mailto:theeceherald@nitandhra.ac.in"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:border-blue-300 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-cyan-400/40"
            >
              <Mail className="h-4 w-4" />
              <span>theeceherald@nitandhra.ac.in</span>
            </a>
            <a
              href="mailto:theeceherald@gmail.com"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:border-blue-300 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-cyan-400/40"
            >
              <Mail className="h-4 w-4" />
              <span>theeceherald@gmail.com</span>
            </a>
            <a
              href="https://www.linkedin.com/company/the-ece-herald/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:border-blue-300 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-cyan-400/40"
            >
              <Linkedin className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
            <a
              href="https://instagram.com/the.ece.herald?igshid=YmMyMTA2M2Y="
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:border-blue-300 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-cyan-400/40"
            >
              <Instagram className="h-4 w-4" />
              <span>Instagram</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
