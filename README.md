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

Requirements: Node.js 22.12+ (or 20.19+).

```sh
npm install
npm run dev
```

The starter routes are `/` (home), `/create`, `/letter/:letterId`, and `/arkive`. The latter three are navigation-ready placeholders; letter editing, sharing, accounts, and Firebase services are not implemented yet.

Useful checks:

```sh
npm run typecheck
npm run lint
npm run build
```

The frontend uses React, Vite, TypeScript, Tailwind CSS, and React Router. Firebase is planned for a later phase.

## Development

Read the [development guide](DEVELOPMENT_GUIDE.md) before contributing. It describes the product foundations, scope boundaries, user journeys, open decisions, and coding guidelines.
