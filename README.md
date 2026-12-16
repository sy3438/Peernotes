# PeerNotes

PeerNotes is a lecture note-sharing platform for Columbia University students, developed for COMS W4170 User Interface Design. It helps students recover material from missed lectures, compare lecture notes, and request notes from classmates.

## StackBlitz

- **Project link:** https://stackblitz.com/~/github.com/sy3438/Peernotes
- **Preview link:** https://peernotes-av3u--5173--9d3f0376.local-credentialless.webcontainer.io/

To run the application on StackBlitz:

1. Open the StackBlitz project link.
2. Create or update the `.env` file in the project root using the Firebase configuration below.
3. Run `npm install` and `npm run dev` if the application does not start automatically.
4. Open the application preview.

## Technologies

- React and TypeScript – frontend development
- Vite – development server and build tool
- React Router – page navigation
- Firebase Authentication – anonymous user authentication
- Cloud Firestore – persistent data storage
- Lucide React – interface icons
- CSS – interface styling

## Local Setup

1. Clone the GitHub repository.
2. Install dependencies using `npm install`.
3. Create a `.env.local` file in the project root using the Firebase configuration below.
4. Run `npm run dev` to start the application.

To build or lint the application, run `npm run build` or `npm run lint`.

## Firebase Configuration

The Firebase backend has already been configured. No additional Firebase project or billing account is required.

Copy the following configuration into `.env.local` for local development or `.env` for StackBlitz.

```env
VITE_FIREBASE_API_KEY="AIzaSyCW1m85uuO8dfw0BbiifBPNpwWba-Yuxn0"
VITE_FIREBASE_AUTH_DOMAIN="peernotes-d6d58.firebaseapp.com"
VITE_FIREBASE_PROJECT_ID="peernotes-d6d58"
VITE_FIREBASE_STORAGE_BUCKET="peernotes-d6d58.firebasestorage.app"
VITE_FIREBASE_MESSAGING_SENDER_ID="922096760828"
VITE_FIREBASE_APP_ID="1:922096760828:web:ba4ed110954de47fb7e479"
```

The application uses anonymous authentication and Cloud Firestore to store courses, notes, helpful votes, and note requests. Firestore security rules are included in `firestore.rules`.

Demonstration data is fictional and labeled accordingly in the application.

## Implemented Functionality

- Search and filter shared lecture notes.
- View and compare notes from the same lecture.
- Upload lecture notes as text.
- Mark notes as helpful.
- Submit and view note requests.
- Read and save data through Cloud Firestore.

## Known Limitations

- File attachments are outside the implemented scope. Notes are submitted as text.
- Login, profile, dashboard, and My Courses screens are outside the implemented scope.
- Helpful votes are associated with an anonymous browser identity.
- Note requests can be posted and viewed but do not support direct messaging or fulfillment tracking.

## Third-Party Libraries and Resources

- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [React Router](https://reactrouter.com/)
- [Firebase JavaScript SDK](https://firebase.google.com/docs/web/setup)
- [Lucide Icons](https://lucide.dev/)

## AI Assistance Process Note

Our team led the brainstorming, design decisions, and development of PeerNotes. We used Cursor as an AI coding assistant to support implementation, primarily for code suggestions, debugging, and assistance with React and Firebase integration. We provided existing code and coding questions as context when needed.

We reviewed and modified the suggested code, configured Firebase, and tested the application's functionality against the live backend. We also tested the application on StackBlitz and made adjustments to ensure the implementation aligned with our intended design.