# Services

`firebase.ts` initializes the default Firebase app when imported and exports Authentication, Firestore, Storage, and Functions instances. It validates the required `VITE_FIREBASE_*` configuration before creating clients. In development, setting `VITE_USE_FIREBASE_EMULATORS=true` connects all four clients to the local Firebase Emulator Suite.

Copy `.env.example` to `.env.local` and populate it with the web app configuration from Firebase Console. `.env.local` is ignored by Git. Never put Firebase Admin credentials or other server secrets in Vite environment variables; `VITE_*` values are included in the client bundle.

Start the emulators with `npm run emulators` from the repository root. Install Functions dependencies with `npm --prefix functions install` first. The Emulator UI is available at `http://127.0.0.1:4000`.

The current Firestore and Storage rules deny all client reads and writes, matching the Firebase project. Do not loosen or deploy rules until the relevant application workflows and authorization requirements are implemented and reviewed.

This setup does not yet implement sign-in, database reads or writes, uploads, application Functions, or Analytics.
