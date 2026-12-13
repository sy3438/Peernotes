export function formatLectureDate(isoDate: string): string {
  const [year, month, day] = isoDate.split('-').map(Number);
  if (!year || !month || !day) {
    return isoDate;
  }

  return new Date(year, month - 1, day).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function parseTopics(value: string): string[] {
  return value
    .split(/[,;\n]/)
    .map((topic) => topic.trim())
    .filter((topic) => topic.length > 0);
}

export function lectureGroupKey(
  courseCode: string,
  professor: string,
  section: string,
  lectureDate: string,
): string {
  return [courseCode, professor, section, lectureDate]
    .map((part) => part.trim().toLowerCase())
    .join('|');
}

export function firebaseErrorMessage(error: unknown, fallback: string): string {
  if (typeof error === 'object' && error !== null && 'code' in error) {
    const code = String((error as { code: string }).code);
    if (code === 'permission-denied') {
      return 'Firestore denied this request. Confirm that the security rules are published and that Anonymous Authentication is enabled.';
    }
    if (code === 'unavailable') {
      return 'Firestore is currently unavailable. Check your connection and try again.';
    }
    if (code === 'auth/operation-not-allowed' || code === 'auth/admin-restricted-operation') {
      return 'Anonymous Authentication is not enabled for this Firebase project.';
    }
    if (code === 'failed-precondition') {
      return 'This action could not be completed because the saved data did not match the expected format.';
    }
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return fallback;
}
