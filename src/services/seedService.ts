import { ensureAnonymousUser } from '../lib/auth';
import { seedCoursesIfMissing } from './courseService';
import { seedNotesIfMissing } from './noteService';
import { seedRequestsIfMissing } from './requestService';

export interface SeedResult {
  coursesCreated: number;
  notesCreated: number;
  requestsCreated: number;
}

export async function seedDemonstrationData(): Promise<SeedResult> {
  await ensureAnonymousUser();

  const coursesCreated = await seedCoursesIfMissing();
  const notesCreated = await seedNotesIfMissing();
  const requestsCreated = await seedRequestsIfMissing();

  return { coursesCreated, notesCreated, requestsCreated };
}
