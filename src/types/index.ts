import type { Timestamp } from 'firebase/firestore';

export interface Course {
  id: string;
  code: string;
  name: string;
  professor: string;
  section: string;
  isDemo?: boolean;
}

export interface Note {
  id: string;
  courseId: string;
  courseCode: string;
  professor: string;
  section: string;
  lectureDate: string;
  topic: string;
  summary: string;
  topicsCovered: string[];
  content: string;
  missingExplanation: string;
  classExample: string;
  keyTakeaways: string;
  verified: boolean;
  helpfulCount: number;
  authorId: string;
  createdAt: Date | null;
  isDemo: boolean;
}

export interface NoteInput {
  courseId: string;
  courseCode: string;
  professor: string;
  section: string;
  lectureDate: string;
  topic: string;
  summary: string;
  topicsCovered: string[];
  content: string;
  missingExplanation: string;
  classExample: string;
  keyTakeaways: string;
}

export interface NoteRequest {
  id: string;
  courseId: string;
  courseCode: string;
  lectureDate: string;
  topic: string;
  question: string;
  status: 'open' | 'fulfilled';
  authorId: string;
  createdAt: Date | null;
  isDemo: boolean;
}

export interface NoteRequestInput {
  courseId: string;
  courseCode: string;
  lectureDate: string;
  topic: string;
  question: string;
}

export interface LectureGroup {
  key: string;
  courseCode: string;
  courseId: string;
  professor: string;
  section: string;
  lectureDate: string;
  topic: string;
  notes: Note[];
}

export interface NoteFilters {
  query: string;
  courseCode: string;
  professor: string;
  lectureDate: string;
  section: string;
}

export type FirestoreDate = Timestamp | Date | null;
