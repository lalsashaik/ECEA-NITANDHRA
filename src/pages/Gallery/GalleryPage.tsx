import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Image as ImageIcon,
  Maximize2,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { PageHeader } from '@/components/common/PageHeader';
import { SearchFilterBar } from '@/components/common/SearchFilterBar';
import { EmptyState, ErrorState, LoadingState } from '@/components/common/EmptyState';
import { SmartMediaImage } from '@/components/common/SmartMediaImage';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useRtdbList } from '@/hooks/useRtdb';
import { usePageMeta } from '@/hooks/usePageMeta';

export function GalleryPage() {
  usePageMeta(
    'Campus Gallery',
    'High-resolution photography and event album archives from ECEA activities at NIT Andhra Pradesh.',
  );

  const { data, loading, error } = useRtdbList('association_gallery');
  const [search, setSearch] = useState('');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const prefersReduced = useReducedMotion();

  const albums = useMemo(() => {
    const sorted = [...data].sort(
      (a, b) => Number(b.timestampServer || 0) - Number(a.timestampServer || 0),
    );
    const q = search.trim().toLowerCase();
    if (!q) return sorted;
    return sorted.filter(
      (item) =>
        (item.eventName || '').toLowerCase().includes(q) ||
        (item.publishedDate || '').toLowerCase().includes(q),
    );
  }, [data, search]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((i) => (i === null ? null : (i + 1) % albums.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((i) =>
          i === null ? null : (i - 1 + albums.length) % albums.length,
        );
      }
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [lightboxIdx, albums.length]);

  const activeAlbum = lightboxIdx !== null ? albums[lightboxIdx] : null;

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || lightboxIdx === null || albums.length <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta < 0) {
      setLightboxIdx((lightboxIdx + 1) % albums.length);
    } else {
      setLightboxIdx((lightboxIdx - 1 + albums.length) % albums.length);
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Media Archives"
        title="Campus Gallery"
        subtitle="Capturing moments of innovation, technical symposiums, and student collaboration."
      />

      <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        <SearchFilterBar
          value={search}
          onChange={setSearch}
          placeholder="Filter albums by event name or date..."
          rightSlot={<Badge variant="default">{albums.length} Albums</Badge>}
        />

        {loading && <LoadingState message="Synchronizing media gallery albums..." />}
        {error && <ErrorState message={error} />}

        {!loading && !error && albums.length === 0 && (
          <EmptyState
            title="No photo albums found"
            description="No gallery albums matched your filter."
            icon={<ImageIcon className="h-6 w-6" />}
          />
        )}

        {!loading && !error && albums.length > 0 && (
          <div className="grid auto-rows-[210px] gap-4 sm:auto-rows-[230px] sm:grid-cols-2 lg:grid-cols-3">
            {albums.map((album, idx) => {
              const isWide = idx % 5 === 0;
              return (
                <div
                  key={album.id}
                  onClick={() => setLightboxIdx(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setLightboxIdx(idx);
                    }
                  }}
                  className={`group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 text-left transition-all hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:border-slate-800 dark:bg-slate-900 cursor-pointer ${
                    isWide ? 'sm:col-span-2' : ''
                  }`}
                >
                  <SmartMediaImage
                    primaryUrl={album.thumbnailUrl}
                    fallbackAsset="/assets/group.jpg"
                    alt={album.eventName || 'Gallery album'}
                    size="w1200"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 z-10 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
                  <div className="absolute right-3 top-3 z-20 rounded-lg bg-slate-950/60 p-2 text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4" />
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 z-20 flex items-end justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="font-display truncate text-base font-bold text-white sm:text-lg">
                        {album.eventName || 'Unnamed Event'}
                      </h3>
                      <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs text-cyan-300">
                        <Calendar className="h-3.5 w-3.5" />
                        <span>
                          {album.publishedDate
                            ? album.publishedDate.split(',')[0]
                            : 'Recent'}
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox rendered into document.body at z-[100] */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activeAlbum && lightboxIdx !== null && (
              <motion.div
                initial={prefersReduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={prefersReduced ? undefined : { opacity: 0 }}
                className="fixed inset-0 z-[100] flex h-[100dvh] flex-col bg-slate-950/95 p-3 text-white backdrop-blur-md sm:p-6"
                onClick={() => setLightboxIdx(null)}
              >
                <div
                  className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2.5 pb-3"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="min-w-0 flex-1">
                    <h2 className="font-display truncate text-base font-bold sm:text-lg">
                      {activeAlbum.eventName || 'Event Album'}
                    </h2>
                    <p className="text-[11px] text-slate-400 sm:text-xs">
                      {lightboxIdx + 1} of {albums.length} · Swipe or use arrows
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    {activeAlbum.driveLink && (
                      <Button asChild size="sm" variant="primary">
                        <a
                          href={activeAlbum.driveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span>Full Album</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </Button>
                    )}
                    <button
                      type="button"
                      onClick={() => setLightboxIdx(null)}
                      aria-label="Close lightbox"
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-rose-400/50 bg-rose-500/20 px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-rose-500 cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                      <span>Close</span>
                    </button>
                  </div>
                </div>

                <div
                  className="relative mx-auto flex w-full max-w-6xl flex-1 items-center justify-center overflow-hidden"
                  onClick={(e) => e.stopPropagation()}
                  onTouchStart={handleTouchStart}
                  onTouchEnd={handleTouchEnd}
                >
                  <button
                    type="button"
                    aria-label="Previous album"
                    onClick={() =>
                      setLightboxIdx((lightboxIdx - 1 + albums.length) % albums.length)
                    }
                    className="absolute left-1.5 z-20 rounded-full border border-white/15 bg-black/65 p-2 text-white transition-colors hover:bg-black/90 sm:left-2 sm:p-3 cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
                  </button>

                  <div className="h-[62dvh] w-full max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-slate-900 sm:h-[74vh]">
                    <SmartMediaImage
                      primaryUrl={activeAlbum.thumbnailUrl}
                      fallbackAsset="/assets/group.jpg"
                      alt={activeAlbum.eventName || 'Album preview'}
                      size="w1600"
                      className="object-contain"
                    />
                  </div>

                  <button
                    type="button"
                    aria-label="Next album"
                    onClick={() => setLightboxIdx((lightboxIdx + 1) % albums.length)}
                    className="absolute right-1.5 z-20 rounded-full border border-white/15 bg-black/65 p-2 text-white transition-colors hover:bg-black/90 sm:right-2 sm:p-3 cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </div>
  );
}
