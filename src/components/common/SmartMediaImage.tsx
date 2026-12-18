import { useEffect, useMemo, useRef, useState } from 'react';
import { getMediaThumbnailCandidates } from '@/utils/drive';
import { cn } from '@/lib/utils';

interface SmartMediaImageProps {
  primaryUrl?: string;
  secondaryUrl?: string;
  fallbackAsset: string;
  alt: string;
  size?: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

export function SmartMediaImage({
  primaryUrl,
  secondaryUrl,
  fallbackAsset,
  alt,
  size = 'w1000',
  className,
  loading = 'eager',
}: SmartMediaImageProps) {
  const candidates = useMemo(
    () => getMediaThumbnailCandidates(primaryUrl, secondaryUrl, fallbackAsset, size),
    [primaryUrl, secondaryUrl, fallbackAsset, size],
  );

  const candidatesKey = candidates.join('|');
  const [index, setIndex] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    setIndex(0);
    setIsLoaded(false);
  }, [candidatesKey]);

  const activeSrc = candidates[index] ?? fallbackAsset;

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete) {
      if (img.naturalWidth > 0) {
        setIsLoaded(true);
      } else if (index < candidates.length - 1) {
        setIndex((prev) => prev + 1);
      }
    }
  }, [activeSrc, index, candidates.length]);

  const handleError = () => {
    if (index < candidates.length - 1) {
      setIndex((prev) => prev + 1);
    } else {
      setIsLoaded(true);
    }
  };

  return (
    <div className="relative h-full w-full overflow-hidden bg-slate-100 dark:bg-slate-900">
      {!isLoaded && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-slate-200/80 via-slate-100 to-slate-200/80 dark:from-slate-800/80 dark:via-slate-800/40 dark:to-slate-800/80" />
      )}
      <img
        ref={imgRef}
        src={activeSrc}
        alt={alt}
        loading={loading}
        decoding="async"
        referrerPolicy="no-referrer"
        onLoad={(e) => {
          if (e.currentTarget.naturalWidth === 0 && index < candidates.length - 1) {
            setIndex((prev) => prev + 1);
            return;
          }
          setIsLoaded(true);
        }}
        onError={handleError}
        className={cn('relative z-10 h-full w-full', className)}
      />
    </div>
  );
}
