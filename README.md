# PeerNotes

PeerNotes is a lecture note-sharing platform for Columbia University students, built for COMS W4170 User Interface Design. It helps students recover material from missed lectures, compare notes shared for the same lecture, understand explanations that may be missing from slides, and request notes from classmates.

## Technologies

- React
- Vite
- TypeScript
- React Router
- Firebase Authentication (anonymous sign-in)
- Cloud Firestore
- Lucide React icons
- Regular CSS with a shared design-token system

Tailwind CSS is listed in the project dependencies from the original scaffold, but the interface uses regular CSS only.

## Local setup

1. Install dependencies:

```bash
npm install
```

2. Copy the environment template and add the Firebase web app values:

```bash
cp .env.example .env.local
```

3. Start the development server:

```bash
npm run dev
```

4. Build and lint:

```bash
npm run build
npm run lint
```

## Environment variables

PeerNotes reads Firebase configuration from Vite environment variables:

- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`

Place real values in `.env.local`. Do not commit that file. `.env.example` contains empty placeholders only.

The existing Firebase initialization file is `src/lib/firebase.ts`.

## Firebase Console setup

These steps must be completed manually in the Firebase Console for the project referenced by `.env.local`.

1. Open the Firebase project and confirm a web app is registered.
2. Create a Cloud Firestore database if one does not already exist. Start in production mode, then publish the rules from this repository.
3. Enable **Anonymous** authentication:
   - Authentication → Sign-in method → Anonymous → Enable
4. Do not enable Firebase Storage, Cloud Functions, or a billing account. This project stores pasted note text in Firestore only.
5. Publish the Firestore security rules before using writes, voting, or demonstration data.

## Firestore security rule deployment

The rules in `firestore.rules` allow public reads of courses, notes, and requests, and restrict writes.

They:

- Require authentication for creates
- Force new notes to start with `verified: false` and `helpfulCount: 0`
- Prevent clients from changing note content, verification status, or arbitrary fields
- Allow a helpful vote only when the signed-in user creates `notes/{noteId}/votes/{uid}` and increments `helpfulCount` by exactly 1
- Prevent a second vote from the same user because the vote document ID is the user ID and updates/deletes are denied
- Allow demonstration records only for fixed demo document IDs

### Publish from the Firebase Console

1. Open Firestore Database → Rules.
2. Replace the editor contents with `firestore.rules`.
3. Click **Publish**.

### Publish with the Firebase CLI

If the Firebase CLI is already installed and signed in:

```bash
firebase deploy --only firestore:rules
```

`firebase.json` points the CLI at `firestore.rules`.

## Sample data setup

Demonstration data is fictional and labeled as such in the interface. It includes:

- CHEM 2045 – SN1 and SN2 Reaction Mechanisms, with three submissions for the same lecture
- COMS 3134 – Graph Traversal: BFS and DFS, with two submissions for the same lecture
- COMS 4111 – SQL Joins and Query Plans
- CHEM 2045 – Alkenes and Addition Reactions

Find Notes loads existing notes from Firestore when the page opens. Demonstration records stay labeled as fictional data in the interface.

The seed utility is kept for future development and is not shown in the user interface. To run it manually:

1. Publish the security rules and enable Anonymous Authentication.
2. From the project root, run:

```bash
npm run seed:demo
```

The command calls `seedDemonstrationData` in `src/services/seedService.ts`. It uses fixed document IDs and skips records that already exist, so it does not create duplicates and does not delete existing Firestore records. It does not run automatically on page load.

During local development, the same utility is also available from the browser console after `npm run dev`:

```js
await window.seedDemonstrationData()
```

Demo notes start with a helpful count of 0 and `verified: false`, so fabricated votes and verified badges are not presented as genuine student activity.

## StackBlitz compatibility

StackBlitz can run this Vite app if the repository is imported and the same `VITE_FIREBASE_*` variables are added as environment variables or secrets.

StackBlitz project link: `[PLACEHOLDER: add the StackBlitz project URL when available]`

StackBlitz preview link: `[PLACEHOLDER: add the StackBlitz preview URL when available]`

Anonymous Authentication and the published Firestore rules are still required for StackBlitz to read and write data.

## Third-party libraries

- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- [React Router](https://reactrouter.com/)
- [Firebase JavaScript SDK](https://firebase.google.com/docs/web/setup)
- [Lucide](https://lucide.dev/) icons

## Known limitations

- File uploads from the Figma prototype are outside the implemented scope. Firebase Storage is not used, and the upload form states this clearly instead of simulating a successful file upload.
- There is no visible login, dashboard, My Courses page, or profile page.
- Verified badges appear only when a note has `verified: true`. Clients cannot assign that status. Demonstration notes are unverified.
- Search and filters run in the browser after notes are loaded from Firestore. This is appropriate for the current class-project data size.
- Helpful votes are tied to an anonymous Firebase user in the current browser. Clearing site data creates a new anonymous identity.
- Request notes are posted and listed. Requests are not messaged, assigned, or automatically marked fulfilled.
- Course choices come from the Firestore `courses` collection. New course codes are not created from the upload form.

## AI assistance process note

This implementation was produced with Cursor, an AI coding assistant, using the supplied Figma screenshots and instructor feedback as the design brief.

The assistant inspected the existing Vite, React, TypeScript, and Firebase setup, then generated the application structure, pages, services, styles, Firestore rules, seed data, and documentation.

Human review is still needed for:

- Firebase Console configuration, including Anonymous Authentication and published rules
- Browser testing of search, upload, voting, requests, and persistence against the live Firebase project
- Visual comparison with the course design requirements
- Accessibility checks with keyboard navigation and assistive technology
- Confirmation that demonstration data remains labeled as fictional
- Replacement of the StackBlitz placeholders with real project links when those links exist
