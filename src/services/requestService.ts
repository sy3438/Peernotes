import {
  collection,
  doc,
  getDoc,
  getDocs,
  serverTimestamp,
  setDoc,
  Timestamp,
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { ensureAnonymousUser } from '../lib/auth';
import { seedRequests } from '../data/seedData';
import type { NoteRequest, NoteRequestInput } from '../types';

function toDate(value: unknown): Date | null {
  if (value instanceof Timestamp) {
    return value.toDate();
  }
  return null;
}

function mapRequest(id: string, data: Record<string, unknown>): NoteRequest {
  return {
    id,
    courseId: String(data.courseId ?? ''),
    courseCode: String(data.courseCode ?? ''),
    lectureDate: String(data.lectureDate ?? ''),
    topic: String(data.topic ?? ''),
    question: String(data.question ?? ''),
    status: data.status === 'fulfilled' ? 'fulfilled' : 'open',
    authorId: String(data.authorId ?? ''),
    createdAt: toDate(data.createdAt),
    isDemo: data.isDemo === true,
  };
}

export async function getOpenRequests(): Promise<NoteRequest[]> {
  const snapshot = await getDocs(collection(db, 'requests'));
  return snapshot.docs
    .map((requestDoc) => mapRequest(requestDoc.id, requestDoc.data()))
    .filter((request) => request.status === 'open')
    .sort((a, b) => b.lectureDate.localeCompare(a.lectureDate));
}

export async function createRequest(input: NoteRequestInput): Promise<string> {
  const user = await ensureAnonymousUser();
  const requestRef = doc(collection(db, 'requests'));

  await setDoc(requestRef, {
    courseId: input.courseId,
    courseCode: input.courseCode,
    lectureDate: input.lectureDate,
    topic: input.topic.trim(),
    question: input.question.trim(),
    status: 'open',
    authorId: user.uid,
    createdAt: serverTimestamp(),
    isDemo: false,
  });

  return requestRef.id;
}

export async function seedRequestsIfMissing(): Promise<number> {
  let created = 0;

  for (const request of seedRequests) {
    const requestRef = doc(db, 'requests', request.id);
    const existing = await getDoc(requestRef);
    if (existing.exists()) {
      continue;
    }

    await setDoc(requestRef, {
      courseId: request.courseId,
      courseCode: request.courseCode,
      lectureDate: request.lectureDate,
      topic: request.topic,
      question: request.question,
      status: 'open',
      authorId: 'demo-seed',
      createdAt: serverTimestamp(),
      isDemo: true,
    });
    created += 1;
  }

  return created;
}
