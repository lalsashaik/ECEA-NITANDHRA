import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Boxes, Cpu, HandHelping, Wrench } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { SearchFilterBar } from '@/components/common/SearchFilterBar';
import { EmptyState, ErrorState, LoadingState } from '@/components/common/EmptyState';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AnimatedCounter } from '@/components/common/MotionPrimitives';
import { useRtdbList } from '@/hooks/useRtdb';
import { usePageMeta } from '@/hooks/usePageMeta';
import { cn } from '@/lib/utils';

type StockFilter = 'all' | 'available' | 'low' | 'empty';

export function ComponentListPage() {
  usePageMeta(
    'Component Inventory',
    'Real-time availability of ECEA lab hardware components, sensors, microcontrollers, and test equipment.',
  );

  const { data, loading, error } = useRtdbList('components');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<StockFilter>('all');

  const stats = useMemo(() => {
    let categories = 0;
    let totalUnits = 0;
    let issuedUnits = 0;
    data.forEach((item) => {
      categories++;
      totalUnits += parseInt(String(item.totalQuantity || 0), 10) || 0;
      issuedUnits += parseInt(String(item.issuedQuantity || 0), 10) || 0;
    });
    return { categories, totalUnits, issuedUnits };
  }, [data]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return data.filter((item) => {
      const total = parseInt(String(item.totalQuantity || 0), 10) || 0;
      const issued = parseInt(String(item.issuedQuantity || 0), 10) || 0;
      const available = total - issued;

      if (statusFilter === 'available' && available <= 2) return false;
      if (statusFilter === 'low' && (available <= 0 || available > 2)) return false;
      if (statusFilter === 'empty' && available > 0) return false;

      if (!q) return true;
      return (
        item.id.toLowerCase().includes(q) ||
        (item.name || '').toLowerCase().includes(q)
      );
    });
  }, [data, search, statusFilter]);

  return (
    <div>
      <PageHeader
        eyebrow="Hardware Lab Telemetry"
        title="Lab Component Inventory"
        subtitle="Real-time component stock levels, issued counts, and availability for student projects."
        actions={
          <Button asChild variant="primary">
            <Link to="/components/request">
              <Wrench className="h-4 w-4" />
              <span>Request Components</span>
            </Link>
          </Button>
        }
      />

      <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        {/* Metrics */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="surface-card flex items-center gap-4 rounded-2xl p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-cyan-400/10 dark:text-cyan-300">
              <Cpu className="h-6 w-6" />
            </div>
            <div>
              <div className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">
                <AnimatedCounter value={stats.categories} />
              </div>
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Unique Component Assets
              </div>
            </div>
          </div>

          <div className="surface-card flex items-center gap-4 rounded-2xl p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
              <Boxes className="h-6 w-6" />
            </div>
            <div>
              <div className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">
                <AnimatedCounter value={stats.totalUnits} />
              </div>
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Total Units in Stock
              </div>
            </div>
          </div>

          <div className="surface-card flex items-center gap-4 rounded-2xl p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300">
              <HandHelping className="h-6 w-6" />
            </div>
            <div>
              <div className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">
                <AnimatedCounter value={stats.issuedUnits} />
              </div>
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Units Actively Issued
              </div>
            </div>
          </div>
        </div>

        <SearchFilterBar
          value={search}
          onChange={setSearch}
          placeholder="Search equipment by Asset ID or component name..."
          rightSlot={
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { key: 'all', label: 'All' },
                  { key: 'available', label: 'Available' },
                  { key: 'low', label: 'Low Stock' },
                  { key: 'empty', label: 'All Out' },
                ] as const
              ).map((s) => (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => setStatusFilter(s.key)}
                  className={cn(
                    'rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
                    statusFilter === s.key
                      ? 'border-blue-600 bg-blue-50 text-blue-700 dark:border-cyan-400 dark:bg-cyan-400/15 dark:text-cyan-300'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300',
                  )}
                >
                  {s.label}
                </button>
              ))}
            </div>
          }
        />

        {loading && <LoadingState message="Synchronizing hardware inventory..." />}
        {error && <ErrorState message={error} />}

        {!loading && !error && filtered.length === 0 && (
          <EmptyState
            title="No matching components found"
            description="Try searching with a different component ID or name."
            icon={<Cpu className="h-6 w-6" />}
          />
        )}

        {!loading && !error && filtered.length > 0 && (
          <>
            {/* Mobile-friendly structured cards (ID, Name, Total Stock, Issued, Available, Status) */}
            <div className="grid gap-3 md:hidden">
              {filtered.map((comp) => {
                const total = parseInt(String(comp.totalQuantity || 0), 10) || 0;
                const issued = parseInt(String(comp.issuedQuantity || 0), 10) || 0;
                const available = total - issued;

                return (
                  <article
                    key={comp.id}
                    className="surface-card space-y-3 rounded-2xl p-4"
                  >
                    <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          <span>ID:</span>
                          <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs font-bold text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                            {comp.id}
                          </span>
                        </div>
                        <div>
                          <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                            Name
                          </span>
                          <h3 className="font-display break-words text-base font-bold leading-snug text-slate-900 dark:text-white">
                            {comp.name || 'Unnamed Asset'}
                          </h3>
                        </div>
                      </div>
                      <div className="shrink-0 text-right">
                        <div className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                          Status
                        </div>
                        {available <= 0 ? (
                          <Badge variant="destructive">All Out</Badge>
                        ) : available <= 2 ? (
                          <Badge variant="warning">Low Stock</Badge>
                        ) : (
                          <Badge variant="success">Available</Badge>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2 rounded-xl bg-slate-50 p-2.5 text-center dark:bg-slate-900/70">
                      <div>
                        <div className="text-[10px] font-semibold uppercase text-slate-500 dark:text-slate-400">
                          Total Stock
                        </div>
                        <div className="font-display mt-0.5 text-sm font-bold text-slate-900 dark:text-white">
                          {total}
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] font-semibold uppercase text-slate-500 dark:text-slate-400">
                          Issued
                        </div>
                        <div className="font-display mt-0.5 text-sm font-bold text-amber-600 dark:text-amber-400">
                          {issued}
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] font-semibold uppercase text-slate-500 dark:text-slate-400">
                          Available
                        </div>
                        <div className="font-display mt-0.5 text-sm font-bold text-emerald-600 dark:text-emerald-400">
                          {available}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Desktop table */}
            <div className="surface-card hidden overflow-hidden rounded-2xl md:block">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-slate-200 bg-slate-50/90 text-xs font-bold uppercase tracking-wider text-slate-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300">
                    <tr>
                      <th className="px-5 py-3.5">Asset ID</th>
                      <th className="px-5 py-3.5">Component Name</th>
                      <th className="px-5 py-3.5">Total Stock</th>
                      <th className="px-5 py-3.5">Issued Out</th>
                      <th className="px-5 py-3.5">Available</th>
                      <th className="px-5 py-3.5">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {filtered.map((comp) => {
                      const total = parseInt(String(comp.totalQuantity || 0), 10) || 0;
                      const issued = parseInt(String(comp.issuedQuantity || 0), 10) || 0;
                      const available = total - issued;

                      return (
                        <tr
                          key={comp.id}
                          className="transition-colors hover:bg-slate-50/70 dark:hover:bg-slate-900/40"
                        >
                          <td className="px-5 py-3.5">
                            <span className="rounded-md bg-slate-100 px-2 py-1 font-mono text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                              {comp.id}
                            </span>
                          </td>
                          <td className="px-5 py-3.5 font-semibold text-slate-900 dark:text-white">
                            {comp.name || 'Unnamed Asset'}
                          </td>
                          <td className="px-5 py-3.5 text-slate-600 dark:text-slate-300">
                            {total}
                          </td>
                          <td className="px-5 py-3.5 font-semibold text-amber-600 dark:text-amber-400">
                            {issued}
                          </td>
                          <td className="px-5 py-3.5 font-bold text-emerald-600 dark:text-emerald-400">
                            {available}
                          </td>
                          <td className="px-5 py-3.5">
                            {available <= 0 ? (
                              <Badge variant="destructive">All Out</Badge>
                            ) : available <= 2 ? (
                              <Badge variant="warning">Low Stock</Badge>
                            ) : (
                              <Badge variant="success">Available</Badge>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
