import { Suspense, useEffect, useRef, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/layout/Footer';
import { JumpToTop } from '@/components/layout/JumpToTop';
import { ECEALogoLoader } from '@/components/common/ECEALogoLoader';
import { TechNetworkBackground } from '@/components/common/TechNetworkBackground';
import { SecurityProtectionToast } from '@/components/common/SecurityProtectionToast';

function BodyLoadingFallback() {
  return (
    <div className="mx-auto flex min-h-[62vh] max-w-7xl items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
      <ECEALogoLoader message="Loading..." size="lg" />
    </div>
  );
}

export function PublicLayout() {
  const location = useLocation();
  const prefersReduced = useReducedMotion();
  const isFirstRender = useRef(true);
  const [routeTransitioning, setRouteTransitioning] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);

    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (prefersReduced) {
      setRouteTransitioning(false);
      return;
    }

    setRouteTransitioning(true);
    const timer = window.setTimeout(() => {
      setRouteTransitioning(false);
    }, 360);

    return () => window.clearTimeout(timer);
  }, [location.pathname, prefersReduced]);

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Theme-aware animated backdrop */}
      <TechNetworkBackground />

      {/* Persistent Header — never reloads on route changes */}
      <Navbar />

      {/* Only the page body displays the animated ECEA logo loader first, then renders page content */}
      <main className="relative z-10 flex-1">
        {routeTransitioning ? (
          <BodyLoadingFallback />
        ) : (
          <Suspense fallback={<BodyLoadingFallback />}>
            <motion.div
              key={location.pathname}
              initial={prefersReduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, ease: 'easeOut' }}
            >
              <Outlet />
            </motion.div>
          </Suspense>
        )}
      </main>

      {/* Persistent Footer */}
      <div className="relative z-10">
        <Footer />
      </div>
      <JumpToTop />
      <SecurityProtectionToast />
    </div>
  );
}
