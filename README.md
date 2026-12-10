# Posted Arkive

Posted Arkive is a digital post office for creating and sharing personal letters and postcards. Senders can write a message, choose a stationery style, optionally add an image, and share a link. Recipients open the link to an envelope reveal and read the letter—no account required.

> **Create freely. Share personally. Keep what matters.**

## The product

Posted Arkive makes digital communication feel more thoughtful and memorable than a plain text message. It is designed around the letter itself: a simple creation flow, a personal receiving experience, and an optional place to preserve meaningful letters.

Sharing happens through links that people send using their own messaging apps, email, or other channels. Posted Arkive is not an internal messaging service or social network.

## Initial scope

The planned MVP centers on:

- Creating and previewing a personalized letter, with an optional image and a small set of visual themes.
- Publishing a letter and sharing its unique link.
- Opening a shared letter without signing in.
- Optionally signing in to preserve letters in **My Arkive**.

Scheduled letters, SMS delivery, QR codes, reactions, and expanded customization are future possibilities, not MVP commitments.

## Run locally

Requirements: Node.js 24.12+. Running Firebase emulators also requires JDK 21 or newer; make sure `java -version` resolves to that JDK.

```sh
npm install
npm run dev
```

Before using Firebase-backed features, copy `.env.example` to `.env.local` and fill in the Firebase web app values from your Firebase project settings. The current placeholder routes can run without Firebase configuration. `.env.local` is local-only and must not be committed. Do not put Firebase Admin credentials in frontend environment variables.

The starter routes are `/` (home), `/create`, `/letter/:letterId`, and `/arkive`. The latter three are navigation-ready placeholders. The Firebase client is initialized when a feature imports `src/services/firebase.ts`; sign-in flows, letter data operations, uploads, and Functions calls are not implemented yet.

### Firebase local development

The Firebase project has a Cloud Firestore database and a Storage bucket. Anonymous and Google Authentication are enabled. The current Firestore and Storage rules deny all client reads and writes; keep them restrictive until app features and their access rules are designed.

Install the local Functions dependencies once:

```sh
npm --prefix functions install
```

To use the local Authentication, Firestore, Storage, and Functions emulators, set `VITE_USE_FIREBASE_EMULATORS=true` in `.env.local`, then start the emulators and Vite in separate terminals:

```sh
npm run emulators
npm run dev
```

The Emulator UI is at `http://127.0.0.1:4000`. The app uses emulators only in development when the flag is explicitly enabled. No Firebase deployment is needed for local development.

Firebase CLI sign-in is only needed for cloud operations such as deployment. Review security rules and billing implications before deploying.

Useful checks:

```sh
npm run typecheck
npm run lint
npm run build
```

The frontend uses React, Vite, TypeScript, Tailwind CSS, and React Router. The Firebase client SDK initializes Authentication, Firestore, Storage, and Functions; Firebase CLI configuration, a TypeScript Functions scaffold, default-deny rules, and emulator support are in place. Application workflows and feature-specific authorization rules are still to come.

## Development

Read the [development guide](DEVELOPMENT_GUIDE.md) before contributing. It describes the product foundations, scope boundaries, user journeys, open decisions, and coding guidelines.
