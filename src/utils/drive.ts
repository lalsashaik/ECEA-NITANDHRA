/**
 * Utilities for converting Google Drive sharing URLs into previewable thumbnails and embedded viewer links.
 */

export function isDriveFolderLink(url?: string): boolean {
  if (!url) return false;
  const trimmed = url.trim().toLowerCase();
  return (
    trimmed.includes('/folders/') ||
    trimmed.includes('drive.google.com/drive/u/') ||
    (trimmed.includes('drive.google.com') &&
      !trimmed.includes('/file/d/') &&
      !trimmed.includes('thumbnail?id=') &&
      !trimmed.includes('open?id=') &&
      !trimmed.includes('uc?'))
  );
}

export function extractDriveId(url?: string): string | null {
  if (!url || !url.trim()) return null;
  const trimmed = url.trim();
  if (isDriveFolderLink(trimmed)) return null;

  const presMatch = trimmed.match(/presentation\/d\/([a-zA-Z0-9_-]+)/);
  if (presMatch?.[1]) return presMatch[1];

  const fileMatch = trimmed.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (fileMatch?.[1]) return fileMatch[1];

  const idMatch = trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (idMatch?.[1]) return idMatch[1];

  return null;
}

/**
 * Returns an ordered list of image candidate URLs for a media/document entry,
 * never returning raw Drive folder HTML URLs as image sources.
 */
export function getMediaThumbnailCandidates(
  primaryUrl?: string,
  secondaryUrl?: string,
  fallbackAsset = '/assets/news-letter.jpg',
  size = 'w1000',
): string[] {
  const candidates: string[] = [];

  const pushUrl = (raw?: string) => {
    if (!raw || !raw.trim()) return;
    const trimmed = raw.trim();
    if (isDriveFolderLink(trimmed)) return;

    const driveId = extractDriveId(trimmed);
    if (driveId) {
      candidates.push(`https://drive.google.com/thumbnail?id=${driveId}&sz=${size}`);
      candidates.push(`https://lh3.googleusercontent.com/d/${driveId}=w1000`);
      return;
    }

    candidates.push(trimmed);
  };

  pushUrl(primaryUrl);
  pushUrl(secondaryUrl);
  candidates.push(fallbackAsset);

  return Array.from(new Set(candidates));
}

export function resolveDriveThumbnail(url?: string, size = 'w1000'): string {
  if (!url || !url.trim()) return '';
  const trimmed = url.trim();
  if (isDriveFolderLink(trimmed)) return '';

  const driveId = extractDriveId(trimmed);
  if (driveId) {
    return `https://drive.google.com/thumbnail?id=${driveId}&sz=${size}`;
  }

  return trimmed;
}

export function resolveDriveEmbedUrl(rawUrl: string): string {
  if (!rawUrl) return '';
  const trimmed = rawUrl.trim();

  if (trimmed.includes('docs.google.com/presentation')) {
    const presMatch = trimmed.match(/presentation\/d\/([^/]+)/);
    if (presMatch?.[1]) {
      return `https://docs.google.com/presentation/d/${presMatch[1]}/preview`;
    }
  }

  if (trimmed.includes('/file/d/')) {
    const match = trimmed.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
    if (match?.[1]) {
      return `https://drive.google.com/file/d/${match[1]}/preview`;
    }
  }

  if (trimmed.includes('folders/')) {
    const match = trimmed.match(/folders\/([^?#/]+)/);
    if (match?.[1]) {
      return `https://drive.google.com/embeddedfolderview?id=${match[1]}#grid`;
    }
  }

  if (trimmed.includes('id=')) {
    const match = trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/);
    if (match?.[1]) {
      return `https://drive.google.com/file/d/${match[1]}/preview`;
    }
  }

  return trimmed;
}
