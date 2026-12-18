import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { usePageMeta } from '@/hooks/usePageMeta';
import { submitPublicSuggestion } from '@/services/firebase/publicService';

const suggestionSchema = z.object({
  studentName: z.string().trim().min(2, 'Enter your full name.'),
  studentEmail: z
    .string()
    .trim()
    .email('Enter a valid email address.')
    .refine(
      (val) => val.toLowerCase().endsWith('nitandhra.ac.in'),
      'Please use your official institute email ending with nitandhra.ac.in.',
    ),
  studentRollNo: z.string().trim().min(3, 'Enter your roll number.'),
  studentRegNo: z.string().trim().min(3, 'Enter your registration number.'),
  studentContact: z
    .string()
    .trim()
    .regex(/^\d{10}$/, 'Enter a valid 10-digit mobile number.'),
  suggestionTopic: z.string().min(1, 'Select a suggestion category.'),
  detailedSuggestion: z
    .string()
    .trim()
    .min(10, 'Please describe your suggestion in at least 10 characters.'),
});

type SuggestionValues = z.infer<typeof suggestionSchema>;

export function SuggestionsPage() {
  usePageMeta(
    'Suggestions & Feedback',
    'Submit proposals, workshop ideas, lab infrastructure feedback, and portal suggestions to ECEA NIT Andhra Pradesh.',
  );

  const [status, setStatus] = useState<{
    type: 'success' | 'error';
    message: string;
    refId?: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<SuggestionValues>({
    resolver: zodResolver(suggestionSchema),
    defaultValues: {
      suggestionTopic: '',
    },
  });

  const onSubmit = async (values: SuggestionValues) => {
    setStatus(null);
    try {
      const refId = await submitPublicSuggestion(values);
      setStatus({
        type: 'success',
        message: 'Your proposal has been logged with the ECEA executive team.',
        refId,
      });
      reset();
    } catch (err) {
      setStatus({
        type: 'error',
        message:
          err instanceof Error ? err.message : 'Unable to submit suggestion.',
      });
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Student Voice"
        title="Suggestions & Proposals"
        subtitle="Share event proposals, workshop ideas, lab feedback, or portal improvements directly with ECEA."
      />

      <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="surface-card rounded-2xl p-6 sm:p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="studentName"
                  className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
                >
                  Full Name
                </label>
                <Input
                  id="studentName"
                  placeholder="Enter your full name"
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
                  htmlFor="studentEmail"
                  className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
                >
                  Institute Email ID
                </label>
                <Input
                  id="studentEmail"
                  type="email"
                  placeholder="username@student.nitandhra.ac.in"
                  {...register('studentEmail')}
                />
                {errors.studentEmail && (
                  <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                    {errors.studentEmail.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="studentRollNo"
                  className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
                >
                  Roll Number
                </label>
                <Input
                  id="studentRollNo"
                  placeholder="Enter your Roll Number"
                  {...register('studentRollNo')}
                />
                {errors.studentRollNo && (
                  <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                    {errors.studentRollNo.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="studentRegNo"
                  className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
                >
                  Registration Number
                </label>
                <Input
                  id="studentRegNo"
                  placeholder="e.g., ECE231024"
                  {...register('studentRegNo')}
                />
                {errors.studentRegNo && (
                  <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                    {errors.studentRegNo.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="studentContact"
                  className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
                >
                  Contact Number
                </label>
                <Input
                  id="studentContact"
                  type="tel"
                  placeholder="10-digit mobile number"
                  {...register('studentContact')}
                />
                {errors.studentContact && (
                  <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                    {errors.studentContact.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="suggestionTopic"
                  className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
                >
                  Suggestion Domain
                </label>
                <Select id="suggestionTopic" {...register('suggestionTopic')}>
                  <option value="" disabled>
                    Choose suggestion category...
                  </option>
                  <option value="Website Development Feedback">
                    ECEA Portal / Website Features
                  </option>
                  <option value="Association Technical Events">
                    Association Technical Events
                  </option>
                  <option value="Laboratory Infrastructure">
                    Lab Infrastructure &amp; Assets
                  </option>
                  <option value="Symposium Workshops Proposals">
                    Workshop &amp; Symposium Proposals
                  </option>
                  <option value="General Initiative Idea">Other Innovative Ideas</option>
                </Select>
                {errors.suggestionTopic && (
                  <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                    {errors.suggestionTopic.message}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="detailedSuggestion"
                  className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
                >
                  Detailed Suggestion / Proposal
                </label>
                <Textarea
                  id="detailedSuggestion"
                  rows={5}
                  placeholder="Describe your idea, event proposal, or feedback clearly..."
                  {...register('detailedSuggestion')}
                />
                {errors.detailedSuggestion && (
                  <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                    {errors.detailedSuggestion.message}
                  </p>
                )}
              </div>
            </div>

            {status && (
              <div
                role="status"
                className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
                  status.type === 'success'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-950/25 dark:text-emerald-200'
                    : 'border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-500/30 dark:bg-rose-950/25 dark:text-rose-200'
                }`}
              >
                {status.type === 'success' ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
                )}
                <div>
                  <p>{status.message}</p>
                  {status.refId && (
                    <p className="mt-1 text-xs font-semibold">
                      Tracking Reference Code: <code>{status.refId}</code>
                    </p>
                  )}
                </div>
              </div>
            )}

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Submitting Proposal...</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  <span>Dispatch Proposal</span>
                </>
              )}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
