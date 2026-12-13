import { onAuthStateChanged, signInAnonymously, type User } from 'firebase/auth';
import { auth } from './firebase';

export function waitForAuthUser(): Promise<User | null> {
  return new Promise((resolve) => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      unsubscribe();
      resolve(user);
    });
  });
}

export async function ensureAnonymousUser(): Promise<User> {
  const existing = auth.currentUser ?? (await waitForAuthUser());
  if (existing) {
    return existing;
  }

  const credential = await signInAnonymously(auth);
  return credential.user;
}
