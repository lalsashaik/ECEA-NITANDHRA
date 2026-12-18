import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  AlertCircle,
  CheckCircle2,
  Globe,
  Loader2,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useRtdbList } from '@/hooks/useRtdb';
import { usePageMeta } from '@/hooks/usePageMeta';
import { submitEventRegistration } from '@/services/firebase/publicService';
import { isUpcomingEventDate } from '@/utils/date';

const registrationSchema = z.object({
  eventId: z.string().min(1, 'Please select an upcoming event.'),
  studentName: z.string().trim().min(2, 'Please enter your full name.'),
  rollNumber: z.string().trim().min(3, 'Please enter your valid roll number.'),
  registrationNumber: z
    .string()
    .trim()
    .min(3, 'Please enter your registration number.'),
  emailId: z
    .string()
    .trim()
    .email('Enter a valid email address.')
    .refine(
      (val) => val.toLowerCase().includes('nitandhra.ac.in'),
      "Email must belong to the 'nitandhra.ac.in' institute domain.",
    ),
  contactNo: z
    .string()
    .trim()
    .regex(/^\d{10}$/, 'Enter a valid 10-digit mobile number.'),
  classCourse: z.enum(['B.Tech', 'M.Tech'], {
    errorMap: () => ({ message: 'Select your course level.' }),
  }),
  academicYear: z.enum(['I-Year', 'II-Year', 'III-Year', 'IV-Year'], {
    errorMap: () => ({ message: 'Select your year of study.' }),
  }),
  queriesNotes: z.string().max(1000).optional(),
});

type RegistrationFormValues = z.infer<typeof registrationSchema>;

export function EventRegistrationPage() {
  usePageMeta(
    'Event Registration',
    'Register for upcoming ECEA workshops, technical symposiums, and departmental events at NIT Andhra Pradesh.',
  );

  const [searchParams] = useSearchParams();
  const initialEventId = searchParams.get('id') || '';
  const { data: events, loading: loadingEvents } = useRtdbList('event-management');

  const upcomingEvents = useMemo(
    () =>
      events
        .filter((e) => isUpcomingEventDate(e.date))
        .sort(
          (a, b) =>
            new Date(a.date || 0).getTime() - new Date(b.date || 0).getTime(),
        ),
    [events],
  );

  const [modalState, setModalState] = useState<{
    open: boolean;
    success: boolean;
    title: string;
    message: string;
  }>({ open: false, success: false, title: '', message: '' });

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RegistrationFormValues>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      eventId: initialEventId,
      studentName: '',
      rollNumber: '',
      registrationNumber: '',
      emailId: '',
      contactNo: '',
      queriesNotes: '',
    },
  });

  const selectedEventId = watch('eventId');

  useEffect(() => {
    if (
      initialEventId &&
      upcomingEvents.some((e) => e.id === initialEventId)
    ) {
      setValue('eventId', initialEventId);
    }
  }, [initialEventId, upcomingEvents, setValue]);

  const activeEvent = useMemo(
    () => upcomingEvents.find((e) => e.id === selectedEventId) ?? null,
    [upcomingEvents, selectedEventId],
  );

  const onSubmit = async (values: RegistrationFormValues) => {
    if (!activeEvent) return;
    try {
      await submitEventRegistration({
        eventId: values.eventId,
        eventTitle: activeEvent.title || 'Association Event',
        eventType: activeEvent.eventType || 'Branch Specific',
        studentName: values.studentName,
        rollNumber: values.rollNumber,
        registrationNumber: values.registrationNumber,
        emailId: values.emailId,
        contactNo: values.contactNo,
        classCourse: values.classCourse,
        academicYear: values.academicYear,
        queriesNotes: values.queriesNotes || '',
      });
      setModalState({
        open: true,
        success: true,
        title: 'Registration Confirmed',
        message: `Congratulations ${values.studentName}, your registration for ${activeEvent.title || values.eventId} has been recorded.`,
      });
      reset({ eventId: '', queriesNotes: '' });
    } catch (err) {
      setModalState({
        open: true,
        success: false,
        title: 'Registration Not Completed',
        message:
          err instanceof Error
            ? err.message
            : 'Unable to submit registration right now.',
      });
    }
  };

  const eventPolicy = activeEvent?.eventType || 'Branch Specific';

  return (
    <div>
      <PageHeader
        eyebrow="Participation"
        title="Event Registration"
        subtitle="Reserve your seat for upcoming ECEA workshops, technical talks, and symposiums."
        actions={
          <Button asChild variant="outline">
            <Link to="/events">View All Events</Link>
          </Button>
        }
      />

      <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="surface-card rounded-2xl p-6 sm:p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
            <div>
              <label
                htmlFor="eventId"
                className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
              >
                Select Target Event
              </label>
              <Select id="eventId" {...register('eventId')} disabled={loadingEvents}>
                <option value="">
                  {loadingEvents
                    ? 'Loading upcoming events...'
                    : upcomingEvents.length === 0
                      ? 'No active upcoming events available'
                      : 'Choose an upcoming initiative...'}
                </option>
                {upcomingEvents.map((evt) => (
                  <option key={evt.id} value={evt.id}>
                    {evt.id} — {evt.title} ({evt.eventType || 'Branch Specific'})
                  </option>
                ))}
              </Select>
              {errors.eventId && (
                <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                  {errors.eventId.message}
                </p>
              )}
            </div>

            {activeEvent && (
              <div
                className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
                  eventPolicy === 'Branch Specific'
                    ? 'border-rose-200 bg-rose-50/70 text-rose-800 dark:border-rose-500/30 dark:bg-rose-950/25 dark:text-rose-200'
                    : 'border-emerald-200 bg-emerald-50/70 text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-950/25 dark:text-emerald-200'
                }`}
              >
                {eventPolicy === 'Branch Specific' ? (
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" />
                ) : (
                  <Globe className="mt-0.5 h-5 w-5 shrink-0" />
                )}
                <div>
                  <strong>
                    {eventPolicy === 'Branch Specific'
                      ? 'Branch Specific Policy:'
                      : 'Open Event Policy:'}
                  </strong>{' '}
                  {eventPolicy === 'Branch Specific'
                    ? 'Exclusively open to ECE students (Roll Number and institute email starting with 6).'
                    : 'Open to all NIT Andhra Pradesh students with a valid nitandhra.ac.in email.'}
                </div>
              </div>
            )}

            {activeEvent && (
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
                    htmlFor="registrationNumber"
                    className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
                  >
                    Registration Number
                  </label>
                  <Input
                    id="registrationNumber"
                    placeholder="e.g., ECE231024"
                    {...register('registrationNumber')}
                  />
                  {errors.registrationNumber && (
                    <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                      {errors.registrationNumber.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="emailId"
                    className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
                  >
                    Institutional Email ID
                  </label>
                  <Input
                    id="emailId"
                    type="email"
                    placeholder="username@student.nitandhra.ac.in"
                    {...register('emailId')}
                  />
                  {errors.emailId && (
                    <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                      {errors.emailId.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contactNo"
                    className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
                  >
                    Contact Number
                  </label>
                  <Input
                    id="contactNo"
                    type="tel"
                    placeholder="10-digit mobile number"
                    {...register('contactNo')}
                  />
                  {errors.contactNo && (
                    <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                      {errors.contactNo.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="classCourse"
                    className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
                  >
                    Course Level
                  </label>
                  <Select id="classCourse" defaultValue="" {...register('classCourse')}>
                    <option value="" disabled>
                      Choose course...
                    </option>
                    <option value="B.Tech">B.Tech (Undergraduate)</option>
                    <option value="M.Tech">M.Tech (Postgraduate)</option>
                  </Select>
                  {errors.classCourse && (
                    <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                      {errors.classCourse.message}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="academicYear"
                    className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
                  >
                    Year of Study
                  </label>
                  <Select id="academicYear" defaultValue="" {...register('academicYear')}>
                    <option value="" disabled>
                      Choose academic year...
                    </option>
                    <option value="I-Year">I-Year</option>
                    <option value="II-Year">II-Year</option>
                    <option value="III-Year">III-Year</option>
                    <option value="IV-Year">IV-Year</option>
                  </Select>
                  {errors.academicYear && (
                    <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                      {errors.academicYear.message}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="queriesNotes"
                    className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
                  >
                    Specific Requirements / Queries (Optional)
                  </label>
                  <Textarea
                    id="queriesNotes"
                    placeholder="Any specific topics you would like covered?"
                    {...register('queriesNotes')}
                  />
                </div>

                <div className="sm:col-span-2">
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
                        <span>Submitting Registration...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>Submit Registration</span>
                      </>
                    )}
                  </Button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>

      {/* Status Modal */}
      <Dialog
        open={modalState.open}
        onOpenChange={(open) => setModalState((s) => ({ ...s, open }))}
      >
        <DialogContent className="max-w-md text-center">
          <DialogHeader className="items-center text-center pr-0">
            {modalState.success ? (
              <CheckCircle2 className="mb-2 h-12 w-12 text-emerald-500" />
            ) : (
              <AlertCircle className="mb-2 h-12 w-12 text-rose-500" />
            )}
            <DialogTitle>{modalState.title}</DialogTitle>
            <DialogDescription className="pt-1 text-sm">
              {modalState.message}
            </DialogDescription>
          </DialogHeader>
          <Button
            type="button"
            variant="default"
            onClick={() => setModalState((s) => ({ ...s, open: false }))}
            className="w-full"
          >
            Close
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}
