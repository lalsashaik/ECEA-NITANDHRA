import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Check, CheckCircle2, Copy, Cpu, Info, Mail } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { useRtdbList } from '@/hooks/useRtdb';
import { usePageMeta } from '@/hooks/usePageMeta';

const requisitionSchema = z.object({
  studentName: z.string().trim().min(2, 'Enter your full name.'),
  rollNumber: z.string().trim().min(3, 'Enter a valid roll number.'),
  compType: z.string().min(1, 'Select a component category.'),
  specificComponent: z.string().optional(),
  quantity: z.coerce
    .number()
    .int()
    .min(1, 'Quantity must be at least 1.')
    .max(10, 'Maximum 10 units per requisition.'),
  projectName: z.string().trim().min(3, 'Enter your project title or purpose.'),
  duration: z.enum(['1-week', '2-weeks', 'semester'], {
    errorMap: () => ({ message: 'Select a required duration.' }),
  }),
});

type RequisitionValues = z.infer<typeof requisitionSchema>;

export function ComponentRequestPage() {
  usePageMeta(
    'Hardware Requisition',
    'Request ECEA lab hardware components, microcontrollers, and sensors for student projects and research.',
  );

  const { data: inventory } = useRtdbList('components');
  const [submittedSlip, setSubmittedSlip] = useState<RequisitionValues | null>(null);
  const [copied, setCopied] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RequisitionValues>({
    resolver: zodResolver(requisitionSchema),
    defaultValues: {
      quantity: 1,
      duration: '1-week',
      compType: '',
      specificComponent: '',
    },
  });

  const onSubmit = (values: RequisitionValues) => {
    setSubmittedSlip(values);
  };

  const slipSummary = submittedSlip
    ? [
        'ECEA Lab Hardware Requisition Slip',
        `Student Name: ${submittedSlip.studentName}`,
        `Roll Number: ${submittedSlip.rollNumber.toUpperCase()}`,
        `Category: ${submittedSlip.compType}`,
        ...(submittedSlip.specificComponent
          ? [`Requested Item: ${submittedSlip.specificComponent}`]
          : []),
        `Quantity: ${submittedSlip.quantity}`,
        `Project / Purpose: ${submittedSlip.projectName}`,
        `Duration: ${submittedSlip.duration}`,
      ].join('\n')
    : '';

  const handleCopy = async () => {
    if (!slipSummary) return;
    try {
      await navigator.clipboard.writeText(slipSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Hardware Lab"
        title="Hardware Requisition"
        subtitle="Request laboratory components for academic projects, prototypes, and research."
        actions={
          <Button asChild variant="outline">
            <Link to="/components">Check Live Inventory</Link>
          </Button>
        }
      />

      <div className="mx-auto max-w-3xl space-y-5 px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex items-start gap-3 rounded-2xl border border-blue-200 bg-blue-50/70 p-4 text-sm text-blue-900 dark:border-cyan-400/30 dark:bg-cyan-400/10 dark:text-cyan-100">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-blue-700 dark:text-cyan-400" />
          <p>
            All issued hardware components must be returned to the ECEA lab inventory before
            the specified deadline in working condition.
          </p>
        </div>

        <div className="surface-card rounded-2xl p-6 sm:p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="studentName"
                  className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
                >
                  Student Name
                </label>
                <Input
                  id="studentName"
                  placeholder="Enter full name"
                  {...register('studentName')}
                />
                {errors.studentName && (
                  <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                    {errors.studentName.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="rollNumber"
                  className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
                >
                  Roll Number
                </label>
                <Input
                  id="rollNumber"
                  placeholder="e.g., 623174"
                  {...register('rollNumber')}
                />
                {errors.rollNumber && (
                  <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                    {errors.rollNumber.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="compType"
                  className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
                >
                  Component Category
                </label>
                <Select id="compType" {...register('compType')}>
                  <option value="" disabled>
                    Select category...
                  </option>
                  <option value="Microcontrollers (ESP32, Arduino)">
                    Microcontrollers (ESP32, Arduino)
                  </option>
                  <option value="Sensors & Actuators">Sensors &amp; Actuators</option>
                  <option value="Digital/Analog ICs">Digital/Analog ICs</option>
                  <option value="Passive Components">Passive Components</option>
                  <option value="Measurement Tools (DMM, CRO Probes)">
                    Measurement Tools (DMM, CRO Probes)
                  </option>
                </Select>
                {errors.compType && (
                  <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                    {errors.compType.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="quantity"
                  className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
                >
                  Quantity Required
                </label>
                <Input
                  id="quantity"
                  type="number"
                  min={1}
                  max={10}
                  {...register('quantity')}
                />
                {errors.quantity && (
                  <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                    {errors.quantity.message}
                  </p>
                )}
              </div>

              {inventory.length > 0 && (
                <div className="sm:col-span-2">
                  <label
                    htmlFor="specificComponent"
                    className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
                  >
                    Specific Component from Inventory (Optional)
                  </label>
                  <Select id="specificComponent" {...register('specificComponent')}>
                    <option value="">Any / Specify in project purpose</option>
                    {inventory.map((c) => {
                      const avail =
                        (parseInt(String(c.totalQuantity || 0), 10) || 0) -
                        (parseInt(String(c.issuedQuantity || 0), 10) || 0);
                      return (
                        <option key={c.id} value={`${c.id} - ${c.name || 'Item'}`}>
                          {c.id} — {c.name || 'Component'} ({avail} available)
                        </option>
                      );
                    })}
                  </Select>
                </div>
              )}

              <div className="sm:col-span-2">
                <label
                  htmlFor="projectName"
                  className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
                >
                  Project Title / Purpose
                </label>
                <Input
                  id="projectName"
                  placeholder="e.g., AI Integrated IoT Smart Parking System"
                  {...register('projectName')}
                />
                {errors.projectName && (
                  <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                    {errors.projectName.message}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <span className="mb-2 block text-sm font-semibold text-slate-800 dark:text-slate-200">
                  Duration of Requirement
                </span>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {[
                    { value: '1-week', label: '1 Week' },
                    { value: '2-weeks', label: '2 Weeks' },
                    { value: 'semester', label: 'Full Semester' },
                  ].map((opt) => (
                    <label
                      key={opt.value}
                      className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800/60"
                    >
                      <input
                        type="radio"
                        value={opt.value}
                        {...register('duration')}
                        className="accent-blue-700 dark:accent-cyan-400"
                      />
                      <span>{opt.label}</span>
                    </label>
                  ))}
                </div>
                {errors.duration && (
                  <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                    {errors.duration.message}
                  </p>
                )}
              </div>
            </div>

            <Button type="submit" variant="primary" size="lg" className="w-full">
              <Cpu className="h-4 w-4" />
              <span>Generate Requisition Slip</span>
            </Button>
          </form>

          {submittedSlip && (
            <div className="mt-6 space-y-4 rounded-xl border border-emerald-200 bg-emerald-50/70 p-5 dark:border-emerald-500/30 dark:bg-emerald-950/25">
              <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300">
                <CheckCircle2 className="h-5 w-5" />
                <h3 className="font-display text-base font-bold">
                  Requisition Slip Prepared
                </h3>
              </div>
              <pre className="whitespace-pre-wrap rounded-lg border border-emerald-200/80 bg-white/90 p-3.5 font-mono text-xs text-slate-800 dark:border-emerald-500/20 dark:bg-slate-900 dark:text-slate-200">
                {slipSummary}
              </pre>
              <p className="text-xs text-emerald-800/90 dark:text-emerald-200/90">
                Present this slip to the ECEA Hardware Coordinator at the lab or send it via
                official email to complete component issue verification.
              </p>
              <div className="flex flex-wrap gap-2">
                <Button type="button" size="sm" variant="outline" onClick={handleCopy}>
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Slip</span>
                    </>
                  )}
                </Button>
                <Button asChild size="sm" variant="default">
                  <a
                    href={`mailto:theeceherald@nitandhra.ac.in?subject=${encodeURIComponent(
                      `Hardware Requisition - ${submittedSlip.rollNumber.toUpperCase()}`,
                    )}&body=${encodeURIComponent(slipSummary)}`}
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Email Coordinator</span>
                  </a>
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    setSubmittedSlip(null);
                    reset();
                  }}
                >
                  New Request
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
