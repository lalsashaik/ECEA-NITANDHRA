import {
  equalTo,
  get,
  onValue,
  orderByChild,
  query,
  ref,
  serverTimestamp,
  set,
  type DataSnapshot,
} from 'firebase/database';
import { publicDb } from './config';
import type {
  AssociationMember,
  ComponentInventoryItem,
  EventItem,
  EventRegistrationPayload,
  FacultyItem,
  FormDocumentItem,
  GalleryAlbumItem,
  HeraldMemberRaw,
  NewsletterItem,
  NotificationItem,
  ProjectItem,
  ResourceItem,
  SuggestionPayload,
} from '@/types/ecea';
import { formatISTTimestamp } from '@/utils/date';

function mapSnapshotRecords<T extends { id: string }>(snapshot: DataSnapshot): T[] {
  const list: T[] = [];
  if (!snapshot.exists()) return list;
  snapshot.forEach((child) => {
    list.push({ id: child.key ?? '', ...child.val() } as T);
  });
  return list;
}

export function subscribeToNode<T extends { id: string }>(
  path: string,
  onData: (items: T[]) => void,
  onError?: (err: Error) => void,
): () => void {
  const nodeRef = ref(publicDb, path);
  const unsubscribe = onValue(
    nodeRef,
    (snapshot) => onData(mapSnapshotRecords<T>(snapshot)),
    (error) => onError?.(error),
  );
  return unsubscribe;
}

export function subscribeNotifications(
  onData: (items: NotificationItem[]) => void,
  onError?: (err: Error) => void,
): () => void {
  const q = query(ref(publicDb, 'notifications'), orderByChild('timestamp'));
  return onValue(
    q,
    (snapshot) => {
      const list = mapSnapshotRecords<NotificationItem>(snapshot);
      list.reverse(); // Newest first
      onData(list);
    },
    (error) => onError?.(error),
  );
}

export function subscribeAssociationDirectory(
  onData: (members: {
    secretaries: AssociationMember[];
    jointSecretaries: AssociationMember[];
    coordinators: AssociationMember[];
    executives: AssociationMember[];
  }) => void,
  onError?: (err: Error) => void,
): () => void {
  let usersSnap: DataSnapshot | null = null;
  let execsSnap: DataSnapshot | null = null;

  const mergeAndEmit = () => {
    if (!usersSnap || !execsSnap) return;

    const secretaries: AssociationMember[] = [];
    const jointSecretaries: AssociationMember[] = [];
    const coordinators: AssociationMember[] = [];
    const executives: AssociationMember[] = [];

    if (usersSnap.exists()) {
      usersSnap.forEach((child) => {
        const data = child.val();
        const desig = String(data.designation || '').trim().toLowerCase();
        const isCore =
          desig.includes('secretary') ||
          desig.includes('coordinator') ||
          desig.includes('co-ordinator');

        if (isCore && !desig.includes('executive member')) {
          const member: AssociationMember = {
            id: child.key ?? '',
            firstName: String(data.personal?.firstName || '').trim(),
            lastName: String(data.personal?.lastName || '').trim(),
            gender: data.personal?.gender || data.gender || 'Male',
            designation: String(data.designation || '').trim(),
            rollNumber: String(data.academics?.rollNo || child.key || ''),
            emailId: String(data.email || data.mailId || ''),
            imgLink: String(data.imgLink || '').trim(),
            socialLinks: data.socialLinks || null,
          };

          if (desig.includes('secretary') && !desig.includes('joint')) {
            secretaries.push(member);
          } else if (
            desig.includes('joint-secretary') ||
            desig.includes('joint secretary')
          ) {
            jointSecretaries.push(member);
          } else if (desig.includes('coordinator') || desig.includes('co-ordinator')) {
            coordinators.push(member);
          }
        }
      });
    }

    if (execsSnap.exists()) {
      execsSnap.forEach((child) => {
        const data = child.val();
        executives.push({
          id: child.key ?? '',
          firstName: String(data.personal?.firstName || data.fName || '').trim(),
          lastName: String(data.personal?.lastName || data.lName || '').trim(),
          gender: data.personal?.gender || data.gender || 'Male',
          designation: 'Executive Member',
          rollNumber: String(data.academics?.rollNo || child.key || ''),
          emailId: String(data.email || data.mailId || ''),
          imgLink: String(data.imgLink || '').trim(),
          socialLinks: data.socialLinks || null,
        });
      });
    }

    const byFirstName = (a: AssociationMember, b: AssociationMember) =>
      a.firstName.localeCompare(b.firstName);

    secretaries.sort(byFirstName);
    jointSecretaries.sort(byFirstName);
    coordinators.sort(byFirstName);
    executives.sort(byFirstName);

    onData({ secretaries, jointSecretaries, coordinators, executives });
  };

  const unsubUsers = onValue(
    ref(publicDb, 'users'),
    (snap) => {
      usersSnap = snap;
      mergeAndEmit();
    },
    (err) => onError?.(err),
  );

  const unsubExecs = onValue(
    ref(publicDb, 'executive-members'),
    (snap) => {
      execsSnap = snap;
      mergeAndEmit();
    },
    (err) => onError?.(err),
  );

  return () => {
    unsubUsers();
    unsubExecs();
  };
}

export function subscribeHeraldTeam(
  onData: (data: { faculty: HeraldMemberRaw[]; students: HeraldMemberRaw[] }) => void,
  onError?: (err: Error) => void,
): () => void {
  return onValue(
    ref(publicDb, 'herald-team'),
    (snapshot) => {
      const faculty: HeraldMemberRaw[] = [];
      const students: HeraldMemberRaw[] = [];

      if (snapshot.exists()) {
        const facultySnap = snapshot.child('faculty');
        if (facultySnap.exists()) {
          facultySnap.forEach((child) => {
            faculty.push({ idKey: child.key ?? '', ...child.val() });
          });
        }
        const studentsSnap = snapshot.child('students');
        if (studentsSnap.exists()) {
          studentsSnap.forEach((child) => {
            students.push({ idKey: child.key ?? '', ...child.val() });
          });
        }
      }

      onData({ faculty, students });
    },
    (err) => onError?.(err),
  );
}

export async function fetchUpcomingEventsOnce(): Promise<EventItem[]> {
  const snapshot = await get(ref(publicDb, 'event-management'));
  return mapSnapshotRecords<EventItem>(snapshot);
}

export interface SubmitEventRegistrationInput {
  eventId: string;
  eventTitle: string;
  eventType: string;
  studentName: string;
  rollNumber: string;
  registrationNumber: string;
  emailId: string;
  contactNo: string;
  classCourse: string;
  academicYear: string;
  queriesNotes: string;
}

export async function submitEventRegistration(
  input: SubmitEventRegistrationInput,
): Promise<void> {
  const roll = input.rollNumber.trim().toUpperCase();
  const reg = input.registrationNumber.trim().toUpperCase();
  const email = input.emailId.trim().toLowerCase();

  if (!email.includes('nitandhra.ac.in')) {
    throw new Error(
      "Only official institute email addresses containing 'nitandhra.ac.in' are permitted.",
    );
  }

  if ((input.eventType || 'Branch Specific') === 'Branch Specific') {
    if (!roll.startsWith('6') || !email.startsWith('6')) {
      throw new Error(
        'This event is exclusively restricted to ECE students (Roll Number and institute email starting with 6).',
      );
    }
  }

  const rollRef = ref(publicDb, `event-registration/${input.eventId}/${roll}`);
  const rollSnap = await get(rollRef);
  if (rollSnap.exists()) {
    throw new Error(
      `Roll Number ${roll} is already registered for this event.`,
    );
  }

  const emailQuery = query(
    ref(publicDb, `event-registration/${input.eventId}`),
    orderByChild('emailId'),
    equalTo(email),
  );
  const emailSnap = await get(emailQuery);
  if (emailSnap.exists()) {
    throw new Error(
      `Email address ${email} has already been registered for this event.`,
    );
  }

  const payload: EventRegistrationPayload = {
    eventId: input.eventId,
    eventTitle: input.eventTitle,
    studentName: input.studentName.trim(),
    rollNumber: roll,
    registrationNumber: reg,
    emailId: email,
    contactNo: input.contactNo.trim(),
    classCourse: input.classCourse,
    academicYear: input.academicYear,
    queriesNotes: input.queriesNotes.trim(),
    registrationDateIST: formatISTTimestamp(new Date(), false),
    serverTimestamp: serverTimestamp(),
  };

  await set(rollRef, payload);
}

export interface SubmitSuggestionInput {
  studentName: string;
  studentEmail: string;
  studentRollNo: string;
  studentRegNo: string;
  studentContact: string;
  suggestionTopic: string;
  detailedSuggestion: string;
}

export async function submitPublicSuggestion(
  input: SubmitSuggestionInput,
): Promise<string> {
  const email = input.studentEmail.trim();
  if (!email.toLowerCase().endsWith('nitandhra.ac.in')) {
    throw new Error(
      'Please use your official institute email ending with nitandhra.ac.in.',
    );
  }

  const suggestionsSnap = await get(ref(publicDb, 'suggestions'));
  let highestIndex = 0;

  if (suggestionsSnap.exists()) {
    suggestionsSnap.forEach((child) => {
      const key = String(child.key ?? '');
      if (key.startsWith('2601A')) {
        const parsed = parseInt(key.substring(5), 10);
        if (!Number.isNaN(parsed) && parsed > highestIndex) {
          highestIndex = parsed;
        }
      }
    });
  }

  const nextId = `2601A${highestIndex + 1}`;
  const payload: SuggestionPayload = {
    suggestionId: nextId,
    studentName: input.studentName.trim(),
    studentEmail: email,
    studentRollNo: input.studentRollNo.trim(),
    studentRegNo: input.studentRegNo.trim(),
    studentContact: input.studentContact.trim(),
    suggestionTopic: input.suggestionTopic,
    detailedSuggestion: input.detailedSuggestion.trim(),
    submittedDateIST: formatISTTimestamp(new Date(), true),
    serverTimestamp: serverTimestamp(),
  };

  await set(ref(publicDb, `suggestions/${nextId}`), payload);
  return nextId;
}

export type PublicNodesMap = {
  'event-management': EventItem;
  projects: ProjectItem;
  faculty: FacultyItem;
  'faculty-advisors': FacultyItem;
  'herald-newsletters': NewsletterItem;
  association_gallery: GalleryAlbumItem;
  forms: FormDocumentItem;
  resources: ResourceItem;
  components: ComponentInventoryItem;
};
