import { lectureGroupKey } from './format';
import type { LectureGroup, Note, NoteFilters } from '../types';

function includesQuery(note: Note, query: string): boolean {
  if (!query) {
    return true;
  }

  const haystack = [
    note.topic,
    note.courseCode,
    note.professor,
    note.section,
    note.summary,
    note.content,
    note.missingExplanation,
    note.classExample,
    note.keyTakeaways,
    ...note.topicsCovered,
  ]
    .join(' ')
    .toLowerCase();

  return haystack.includes(query);
}

export function filterNotes(notes: Note[], filters: NoteFilters): Note[] {
  const query = filters.query.trim().toLowerCase();

  return notes.filter((note) => {
    if (!includesQuery(note, query)) {
      return false;
    }
    if (filters.courseCode && note.courseCode !== filters.courseCode) {
      return false;
    }
    if (filters.professor && note.professor !== filters.professor) {
      return false;
    }
    if (filters.lectureDate && note.lectureDate !== filters.lectureDate) {
      return false;
    }
    if (filters.section && note.section !== filters.section) {
      return false;
    }
    return true;
  });
}

export function groupNotesByLecture(notes: Note[]): LectureGroup[] {
  const groups = new Map<string, LectureGroup>();

  const sorted = [...notes].sort((a, b) => {
    const dateCompare = b.lectureDate.localeCompare(a.lectureDate);
    if (dateCompare !== 0) {
      return dateCompare;
    }
    return a.topic.localeCompare(b.topic);
  });

  for (const note of sorted) {
    const key = lectureGroupKey(note.courseCode, note.professor, note.section, note.lectureDate);
    const existing = groups.get(key);
    if (existing) {
      existing.notes.push(note);
      continue;
    }

    groups.set(key, {
      key,
      courseCode: note.courseCode,
      courseId: note.courseId,
      professor: note.professor,
      section: note.section,
      lectureDate: note.lectureDate,
      topic: note.topic,
      notes: [note],
    });
  }

  return Array.from(groups.values()).map((group) => ({
    ...group,
    notes: [...group.notes].sort((a, b) => b.helpfulCount - a.helpfulCount || a.summary.localeCompare(b.summary)),
  }));
}

export function uniqueSorted(values: string[]): string[] {
  return Array.from(new Set(values.filter(Boolean))).sort((a, b) => a.localeCompare(b));
}
