import { collection, doc, getDoc, getDocs, serverTimestamp, setDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import type { Course } from '../types';
import { seedCourses } from '../data/seedData';

function mapCourse(id: string, data: Record<string, unknown>): Course {
  return {
    id,
    code: String(data.code ?? ''),
    name: String(data.name ?? ''),
    professor: String(data.professor ?? ''),
    section: String(data.section ?? ''),
    isDemo: data.isDemo === true,
  };
}

export async function getCourses(): Promise<Course[]> {
  const snapshot = await getDocs(collection(db, 'courses'));
  return snapshot.docs
    .map((courseDoc) => mapCourse(courseDoc.id, courseDoc.data()))
    .sort((a, b) => a.code.localeCompare(b.code));
}

export async function seedCoursesIfMissing(): Promise<number> {
  let created = 0;

  for (const course of seedCourses) {
    const courseRef = doc(db, 'courses', course.id);
    const existing = await getDoc(courseRef);
    if (existing.exists()) {
      continue;
    }

    await setDoc(courseRef, {
      code: course.code,
      name: course.name,
      professor: course.professor,
      section: course.section,
      isDemo: true,
      createdAt: serverTimestamp(),
    });
    created += 1;
  }

  return created;
}
