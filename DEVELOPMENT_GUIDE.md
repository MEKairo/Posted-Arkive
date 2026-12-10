# Posted Arkive Development Guide

This guide captures the product intent and working agreements for the initial development of Posted Arkive. Treat the product requirements below as the source of truth when making implementation decisions. If a detail is not settled here, raise it for discussion rather than quietly turning an assumption into a product commitment.

## 1. Product definition

Posted Arkive is a small digital post office where people create personalized digital letters and postcards, then share them as links through channels they already use. The recipient gets an intentional envelope-opening experience before reading the letter.

The product should feel personal, simple, and a little nostalgic—not like a conventional chat app.

**Core principle:** Create freely. Share personally. Keep what matters.

### Product goals

- **Accessible:** People can create, share, and open letters without registering.
- **Personal:** Messages can include names, an optional image, and visual stationery choices.
- **Simple:** Creating and sharing a letter should take only a few clear steps.
- **Memorable:** Opening a letter should feel intentional, not like visiting a plain message page.
- **Preservable:** People who choose to have an account can keep letters in My Arkive.
- **Inclusive:** The experience should work across mobile and desktop, and be usable with assistive technology.

## 2. Product boundaries

### In the initial MVP

- A responsive React application using the planned Vite, TypeScript, Tailwind CSS, and Motion for React stack.
- Guest access through Firebase Anonymous Authentication, without making sign-in a prerequisite for creating, sharing, or opening letters.
- Letter creation and editing with sender and recipient names, an optional title, a written message, one optional image, and a selected theme.
- A live preview, publishing flow, and unique shareable URL.
- A recipient view with a personalized closed envelope and an animated reveal.
- Optional Google sign-in and a personal My Arkive for sent and saved letters.
- A saved letter is an independent snapshot, including its own image copy; it does not disappear if the original is removed.
- Basic ownership, privacy, and abuse-prevention controls.

### Not part of the initial MVP

Posted Arkive is not a social network or messaging platform. Do not add friend requests, followers, or in-app message delivery as part of this scope.

Scheduled letters, SMS sharing, QR codes, reactions, letter expiration settings, additional authentication methods, and advanced customization are future possibilities. Do not treat them as MVP requirements unless the product scope is explicitly changed.

## 3. Main user journeys

### Sender

1. Visits the app; a guest identity is established behind the scenes.
2. Starts a letter, fills in its content, optionally adds an image, and chooses a theme.
3. Previews the letter and publishes it.
4. Copies or shares the generated link using an external channel.

### Recipient

1. Opens a shared link without registering.
2. Sees an envelope personalized for them and interacts with it to reveal the letter.
3. Reads the message and views any included image.
4. May choose to save the letter to My Arkive; account access is needed for this personal collection.

### Registered user

An optional account lets a user revisit letters they created and manage letters they saved across devices. Where possible, linking a guest identity to an account should preserve the user's existing letter ownership.

## 4. Privacy and trust

- Treat a published letter URL as a **bearer link**: anyone who has the link may be able to read the letter. Make this clear to senders.
- Tell senders that recipients may preserve an independent copy of a shared letter.
- Keep saved-letter collections private to their owner. Public access to a shared letter must not expose private account data.
- Enforce ownership and access on trusted Firebase services and security rules; client-side checks alone are not authorization.
- Validate letter content and uploaded images, including reasonable length and file-size/type limits. The concrete limits still need to be decided.
- Use unguessable sharing identifiers and avoid exposing a way to enumerate published letters.
- Provide a way to report or remove abusive content; define the exact workflow before launch.

## 5. Initial coding guidelines

### Product and scope

- Keep the guest path first-class: creating, sharing, and opening letters must not be gated on registration.
- Preserve the distinction between publishing a letter and saving a private copy to My Arkive.
- Prefer a small number of polished themes and straightforward flows over a large editor or feature set.
- Keep future-scope ideas out of the MVP unless the scope is deliberately revisited.

### Code quality

- Follow the repository's established formatting, lint, test, and naming conventions once they are introduced; do not add a competing convention without a reason.
- Use TypeScript to model domain data and component contracts. Avoid `any`, unsafe casts, and loosely shaped data when a precise type or validation is appropriate.
- Keep components and modules focused on one responsibility. Reuse shared behavior where it genuinely clarifies the code; avoid abstractions built for hypothetical future features.
- Keep UI state and Firebase access understandable and testable. Surface expected loading, empty, success, and error states instead of silently swallowing failures.
- Validate untrusted input at the boundary where it enters the system, and validate again in trusted backend operations wherever security or data integrity depends on it.
- Keep secrets and environment-specific configuration out of source control. Document required configuration when the app scaffold is added.

### Accessibility and interaction

- Use semantic HTML, correctly associated labels, keyboard-operable controls, visible focus, and clear accessible names.
- Make layouts and interactions work on narrow mobile screens as well as desktop.
- Ensure the envelope interaction is operable without a pointer and has a usable reduced-motion experience.
- Keep important letter content available to assistive technology; do not make animation the only way to access the message.

### Firebase and data handling

- Follow the planned separation: Firestore stores letter data and image references; Firebase Storage stores image files.
- Restrict letter changes to their owner or trusted backend operations. Restrict saved letters to the authenticated owner.
- Treat security rules, Functions, and upload validation as part of the feature—not as optional follow-up polish.
- A saved letter must be an independent copy of the original content and image, not merely a reference that breaks when the original is deleted.
- Do not put private saved-letter data in a publicly readable location.

### Changes and verification

- Keep changes focused and consistent with the product scope.
- Add or update tests for behavior that is introduced or fixed, especially ownership, publishing, and save-copy behavior.
- Before calling a change done, run the relevant checks available in the repository and manually verify the related user journey where practical.
- Update product or setup documentation when behavior, requirements, or developer workflows change.

## 6. Decisions to settle during implementation

The product brief leaves some implementation details open. Confirm them before they become externally visible behavior:

- Required versus optional fields, and maximum lengths for names, titles, and message content.
- Allowed image formats, upload-size limits, and how failed or abandoned uploads are cleaned up.
- Initial theme choices and what parts of the letter each theme controls.
- Whether published letters expire, and what deletion means for a shared link.
- The exact abuse-reporting and content-removal workflow.
- How a recipient resumes a pending save after signing in.
- Which project commands, formatting rules, and test tools are adopted when the application scaffold is created.

## 7. Planned technical direction

The initial frontend scaffold uses React, Vite, TypeScript, Tailwind CSS, and React Router. The Firebase modular web SDK is configured in a shared initializer that creates Authentication, Cloud Firestore, Cloud Storage, and Cloud Functions clients from local Vite environment variables when first imported. Firebase CLI configuration, a TypeScript Functions scaffold, and local emulators are set up. The client can connect to emulators only in development when `VITE_USE_FIREBASE_EMULATORS=true`. The product brief also proposes Motion for React for later interactive animation work.

The app shell, routes, and Firebase client initialization are in place, but letter editing, publishing, shared-letter retrieval, sign-in flows, and service operations are not implemented yet. Firestore and Storage currently use deny-all rules in both the project and repository; implement and review feature-specific authorization before allowing client access. Keep `.env.local` out of source control, and never put Firebase Admin credentials in frontend configuration.
