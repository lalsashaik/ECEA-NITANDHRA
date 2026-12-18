import { useEffect, useState } from 'react';
import { Download, ExternalLink, X } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ECEALogoLoader } from '@/components/common/ECEALogoLoader';
import { resolveDriveEmbedUrl } from '@/utils/drive';

interface DriveViewerModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  url: string;
}

export function DriveViewerModal({
  open,
  onOpenChange,
  title,
  url,
}: DriveViewerModalProps) {
  const embedUrl = resolveDriveEmbedUrl(url);
  const [frameLoaded, setFrameLoaded] = useState(false);

  useEffect(() => {
    if (open) {
      setFrameLoaded(false);
    }
  }, [open, embedUrl]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent hideCloseButton className="max-w-5xl gap-0 overflow-hidden p-0">
        <DialogHeader className="flex flex-col items-start justify-between gap-2.5 border-b border-slate-200 px-4 py-3 pr-4 sm:flex-row sm:items-center sm:px-5 sm:py-3.5 dark:border-slate-800">
          <div className="min-w-0 w-full sm:w-auto">
            <DialogTitle className="truncate text-base sm:text-lg">{title}</DialogTitle>
            <DialogDescription className="text-xs">
              Inline document preview powered by Google Drive
            </DialogDescription>
          </div>
          <div className="flex w-full shrink-0 items-center justify-end gap-2 sm:w-auto">
            <Button asChild size="sm" variant="outline">
              <a href={url} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Open</span>
              </a>
            </Button>
            <Button asChild size="sm" variant="primary">
              <a href={url} target="_blank" rel="noopener noreferrer">
                <Download className="h-3.5 w-3.5" />
                <span>Download</span>
              </a>
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              aria-label="Close document viewer"
              onClick={() => onOpenChange(false)}
              className="border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-600 hover:text-white dark:border-rose-500/35 dark:bg-rose-500/15 dark:text-rose-300 dark:hover:bg-rose-500 dark:hover:text-white"
            >
              <X className="h-4 w-4" />
              <span>Close</span>
            </Button>
          </div>
        </DialogHeader>

        <div className="relative h-[64dvh] w-full bg-slate-100 sm:h-[74vh] dark:bg-slate-950">
          {!frameLoaded && (
            <div className="absolute inset-0 flex items-center justify-center">
              <ECEALogoLoader size="md" message="Loading document preview..." />
            </div>
          )}
          {open && embedUrl && (
            <iframe
              src={embedUrl}
              title={title}
              onLoad={() => setFrameLoaded(true)}
              className="relative z-10 h-full w-full border-0"
              allow="autoplay"
            />
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
