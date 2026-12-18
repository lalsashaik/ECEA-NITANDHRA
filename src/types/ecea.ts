export interface NotificationItem {
  id: string;
  title?: string;
  message?: string;
  category?: string;
  priority?: string;
  link?: string;
  timestamp: number;
}

export interface EventItem {
  id: string;
  title?: string;
  date?: string;
  time?: string;
  venue?: string;
  eventType?: string;
  highlights?: string;
  desc?: string;
  thumbnail?: string;
}

export interface EventRegistrationPayload {
  eventId: string;
  eventTitle: string;
  studentName: string;
  rollNumber: string;
  registrationNumber: string;
  emailId: string;
  contactNo: string;
  classCourse: string;
  academicYear: string;
  queriesNotes: string;
  registrationDateIST: string;
  serverTimestamp: object;
}

export interface ProjectTeamMember {
  name?: string;
  roll?: string;
}

export interface ProjectItem {
  id: string;
  title?: string;
  batchYear?: string;
  batchDetails?: string;
  projectType?: string;
  thumbnail?: string;
  ppt?: string;
  team?: ProjectTeamMember[];
  lastUpdated?: number;
  lastModified?: number;
}

export interface FacultyItem {
  id: string;
  title?: string;
  salutationPrefix?: string;
  salutation?: string;
  fName?: string;
  firstName?: string;
  lName?: string;
  lastName?: string;
  designation?: string;
  assignedDesignation?: string;
  gender?: string;
  personal?: {
    gender?: string;
  };
  mailId?: string;
  email?: string;
  topics?: string;
  imgLink?: string;
}

export interface AssociationMember {
  id: string;
  firstName: string;
  lastName: string;
  gender: string;
  designation: string;
  rollNumber: string;
  emailId: string;
  imgLink: string;
  socialLinks: Record<string, string> | null;
}

export interface HeraldMemberRaw {
  idKey: string;
  designation?: string;
  salutationPrefix?: string;
  realAcademicDesignation?: string;
  heraldCustomRole?: string;
  gender?: string;
  imgLink?: string;
  email?: string;
  mailId?: string;
  key?: string;
  socialLinks?: Record<string, string>;
  personal?: {
    firstName?: string;
    lastName?: string;
    gender?: string;
  };
  academics?: {
    rollNo?: string;
    year?: string;
  };
}

export interface NewsletterItem {
  id: string;
  title?: string;
  publishedDate?: string;
  uploadedAt?: string | number;
  folderUrl?: string;
  thumbnailUrl?: string;
}

export interface GalleryAlbumItem {
  id: string;
  eventName?: string;
  thumbnailUrl?: string;
  driveLink?: string;
  publishedDate?: string;
  timestampServer?: number;
}

export interface FormDocumentItem {
  id: string;
  title?: string;
  folderUrl?: string;
  thumbnailUrl?: string;
  uploadedAt?: string | number;
}

export interface ResourceItem {
  id: string;
  catalogCode?: string;
  catalogName?: string;
  year?: string;
  semester?: string;
  batch?: string;
  resourceType?: string;
  folderUrl?: string;
  thumbnailUrl?: string;
  uploadedAt?: string | number;
}

export interface ComponentInventoryItem {
  id: string;
  name?: string;
  totalQuantity?: number | string;
  issuedQuantity?: number | string;
}

export interface SuggestionPayload {
  suggestionId: string;
  studentName: string;
  studentEmail: string;
  studentRollNo: string;
  studentRegNo: string;
  studentContact: string;
  suggestionTopic: string;
  detailedSuggestion: string;
  submittedDateIST: string;
  serverTimestamp: object;
}
