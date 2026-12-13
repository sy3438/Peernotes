import {
  collection,
  doc,
  getDoc,
  getDocs,
  runTransaction,
  serverTimestamp,
  setDoc,
  Timestamp,
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { ensureAnonymousUser } from '../lib/auth';
import { seedNotes } from '../data/seedData';
import type { Note, NoteInput } from '../types';

function toDate(value: unknown): Date | null {
  if (value instanceof Timestamp) {
    return value.toDate();
  }
  return null;
}

function mapNote(id: string, data: Record<string, unknown>): Note {
  return {
    id,
    courseId: String(data.courseId ?? ''),
    courseCode: String(data.courseCode ?? ''),
    professor: String(data.professor ?? ''),
    section: String(data.section ?? ''),
    lectureDate: String(data.lectureDate ?? ''),
    topic: String(data.topic ?? ''),
    summary: String(data.summary ?? ''),
    topicsCovered: Array.isArray(data.topicsCovered)
      ? data.topicsCovered.map((topic) => String(topic))
      : [],
    content: String(data.content ?? ''),
    missingExplanation: String(data.missingExplanation ?? ''),
    classExample: String(data.classExample ?? ''),
    keyTakeaways: String(data.keyTakeaways ?? ''),
    verified: data.verified === true,
    helpfulCount: typeof data.helpfulCount === 'number' ? data.helpfulCount : 0,
    authorId: String(data.authorId ?? ''),
    createdAt: toDate(data.createdAt),
    isDemo: data.isDemo === true,
  };
}

export async function getNotes(): Promise<Note[]> {
  const snapshot = await getDocs(collection(db, 'notes'));
  return snapshot.docs.map((noteDoc) => mapNote(noteDoc.id, noteDoc.data()));
}

export async function getNoteById(noteId: string): Promise<Note | null> {
  const snapshot = await getDoc(doc(db, 'notes', noteId));
  if (!snapshot.exists()) {
    return null;
  }
  return mapNote(snapshot.id, snapshot.data());
}

export async function createNote(input: NoteInput): Promise<string> {
  const user = await ensureAnonymousUser();
  const noteRef = doc(collection(db, 'notes'));

  await setDoc(noteRef, {
    courseId: input.courseId,
    courseCode: input.courseCode,
    professor: input.professor.trim(),
    section: input.section.trim(),
    lectureDate: input.lectureDate,
    topic: input.topic.trim(),
    summary: input.summary.trim(),
    topicsCovered: input.topicsCovered,
    content: input.content.trim(),
    missingExplanation: input.missingExplanation.trim(),
    classExample: input.classExample.trim(),
    keyTakeaways: input.keyTakeaways.trim(),
    verified: false,
    helpfulCount: 0,
    authorId: user.uid,
    createdAt: serverTimestamp(),
    isDemo: false,
  });

  return noteRef.id;
}

export async function hasUserVoted(noteId: string): Promise<boolean> {
  const user = await ensureAnonymousUser();
  const voteSnap = await getDoc(doc(db, 'notes', noteId, 'votes', user.uid));
  return voteSnap.exists();
}

export async function voteHelpful(noteId: string): Promise<number> {
  const user = await ensureAnonymousUser();
  const noteRef = doc(db, 'notes', noteId);
  const voteRef = doc(db, 'notes', noteId, 'votes', user.uid);

  return runTransaction(db, async (transaction) => {
    const noteSnap = await transaction.get(noteRef);
    if (!noteSnap.exists()) {
      throw new Error('This note is no longer available.');
    }

    const voteSnap = await transaction.get(voteRef);
    const currentCount = typeof noteSnap.data().helpfulCount === 'number' ? noteSnap.data().helpfulCount : 0;

    if (voteSnap.exists()) {
      return currentCount;
    }

    transaction.set(voteRef, {
      userId: user.uid,
      createdAt: serverTimestamp(),
    });
    transaction.update(noteRef, {
      helpfulCount: currentCount + 1,
    });

    return currentCount + 1;
  });
}

export async function seedNotesIfMissing(): Promise<number> {
  let created = 0;

  for (const note of seedNotes) {
    const noteRef = doc(db, 'notes', note.id);
    const existing = await getDoc(noteRef);
    if (existing.exists()) {
      continue;
    }

    await setDoc(noteRef, {
      courseId: note.courseId,
      courseCode: note.courseCode,
      professor: note.professor,
      section: note.section,
      lectureDate: note.lectureDate,
      topic: note.topic,
      summary: note.summary,
      topicsCovered: note.topicsCovered,
      content: note.content,
      missingExplanation: note.missingExplanation,
      classExample: note.classExample,
      keyTakeaways: note.keyTakeaways,
      verified: false,
      helpfulCount: 0,
      authorId: 'demo-seed',
      createdAt: serverTimestamp(),
      isDemo: true,
    });
    created += 1;
  }

  return created;
}
