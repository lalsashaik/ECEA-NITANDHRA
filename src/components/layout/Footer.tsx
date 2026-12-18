import { Link } from 'react-router-dom';
import { ExternalLink, Mail, MapPin, ShieldCheck } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-[#0a244d] text-slate-200 dark:border-slate-800 dark:bg-[#050a14]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Institutional Identity */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/assets/ecea-logo2.png"
                alt="ECEA Logo"
                className="h-11 w-11 rounded-lg bg-white/10 p-1 object-contain"
              />
              <div>
                <h3 className="font-display text-base font-extrabold text-white">
                  ECEA — NIT Andhra Pradesh
                </h3>
                <p className="text-xs text-cyan-300">
                  Dept. of Electronics &amp; Communication Engineering
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-300">
              Fostering technical innovation, collaborative hardware prototyping, academic
              research, and student leadership at NIT Andhra Pradesh.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <img
                src="/assets/nit-logo.png"
                alt="NIT Andhra Pradesh"
                className="h-9 w-auto rounded bg-white/95 px-1.5 py-0.5 object-contain"
              />
              <img
                src="/assets/decade-logo.png"
                alt="NIT Andhra Decade Logo"
                className="h-9 w-auto rounded bg-white/95 px-1.5 py-0.5 object-contain"
              />
            </div>
          </div>

          {/* Explore */}
          <div>
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-cyan-300">
              Association &amp; People
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/about/association" className="hover:text-white transition-colors">
                  About ECEA
                </Link>
              </li>
              <li>
                <Link to="/about/department" className="hover:text-white transition-colors">
                  About ECE Department
                </Link>
              </li>
              <li>
                <Link to="/faculty" className="hover:text-white transition-colors">
                  Faculty Directory
                </Link>
              </li>
              <li>
                <Link to="/faculty-advisors" className="hover:text-white transition-colors">
                  Faculty Advisors
                </Link>
              </li>
              <li>
                <Link to="/association" className="hover:text-white transition-colors">
                  Association Members
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources & Initiatives */}
          <div>
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-cyan-300">
              Initiatives &amp; Resources
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/events" className="hover:text-white transition-colors">
                  Events &amp; Workshops
                </Link>
              </li>
              <li>
                <Link to="/events/register" className="hover:text-white transition-colors">
                  Event Registration
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-white transition-colors">
                  Engineering Projects
                </Link>
              </li>
              <li>
                <Link to="/herald/newsletters" className="hover:text-white transition-colors">
                  The ECE Herald
                </Link>
              </li>
              <li>
                <Link to="/components" className="hover:text-white transition-colors">
                  Lab Component Inventory
                </Link>
              </li>
              <li>
                <Link to="/resources" className="hover:text-white transition-colors">
                  Lab Manuals &amp; Forms
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Portal */}
          <div className="space-y-4">
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-cyan-300">
              Campus &amp; Portal
            </h4>
            <div className="space-y-2.5 text-sm text-slate-300">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                <span>
                  NIT Andhra Pradesh, Tadepalligudem, West Godavari, Andhra Pradesh 534101
                </span>
              </p>
              <a
                href="mailto:theeceherald@nitandhra.ac.in"
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Mail className="h-4 w-4 shrink-0 text-cyan-300" />
                <span>theeceherald@nitandhra.ac.in</span>
              </a>
              <a
                href="https://nitandhra.ac.in/main/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <ExternalLink className="h-4 w-4 shrink-0 text-cyan-300" />
                <span>Official Institute Website</span>
              </a>
            </div>
            <div className="pt-2">
              <a
                href="/portal/login.html"
                className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/35 bg-cyan-400/10 px-4 py-2 text-xs font-semibold text-cyan-200 transition-colors hover:bg-cyan-400/20 hover:text-white"
              >
                <ShieldCheck className="h-4 w-4" />
                <span>Administrative Portal</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} ECEA — NIT Andhra Pradesh. All rights reserved.</p>
          <p>
            Developed by{' '}
            <Link to="/developer" className="font-semibold text-cyan-300 hover:underline">
              LALSA SHAIK
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
