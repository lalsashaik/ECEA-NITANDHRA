import React from 'react';
import { AlertCircle, Inbox } from 'lucide-react';
import { ECEALogoLoader } from '@/components/common/ECEALogoLoader';

export function LoadingState({ message = 'Synchronizing live records...' }: { message?: string }) {
  return (
    <div className="surface-card rounded-2xl px-6 py-8">
      <ECEALogoLoader message={message} size="md" />
    </div>
  );
}

export function ErrorState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-rose-200 bg-rose-50/70 px-6 py-14 text-center dark:border-rose-500/30 dark:bg-rose-950/20">
      <AlertCircle className="mb-3 h-7 w-7 text-rose-600 dark:text-rose-400" />
      <h3 className="font-display text-base font-bold text-rose-900 dark:text-rose-200">
        Unable to load data
      </h3>
      <p className="mt-1 max-w-md text-sm text-rose-700 dark:text-rose-300">{message}</p>
    </div>
  );
}

export function EmptyState({
  title,
  description,
  icon,
}: {
  title: string;
  description?: string;
  icon?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 px-6 py-14 text-center dark:border-slate-700 dark:bg-slate-900/30">
      <div className="mb-3 rounded-xl bg-white p-3 text-slate-500 shadow-sm dark:bg-slate-800 dark:text-slate-300">
        {icon ?? <Inbox className="h-6 w-6" />}
      </div>
      <h3 className="font-display text-base font-bold text-slate-800 dark:text-slate-100">
        {title}
      </h3>
      {description && (
        <p className="mt-1 max-w-md text-sm text-slate-600 dark:text-slate-400">
          {description}
        </p>
      )}
    </div>
  );
}
