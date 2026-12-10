import { getApps, initializeApp, type FirebaseOptions } from 'firebase/app'
import { connectAuthEmulator, getAuth } from 'firebase/auth'
import { connectFirestoreEmulator, getFirestore } from 'firebase/firestore'
import {
  connectFunctionsEmulator,
  getFunctions,
} from 'firebase/functions'
import {
  connectStorageEmulator,
  getStorage,
} from 'firebase/storage'

const firebaseEnvironment = {
  VITE_FIREBASE_API_KEY: import.meta.env.VITE_FIREBASE_API_KEY,
  VITE_FIREBASE_AUTH_DOMAIN: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  VITE_FIREBASE_PROJECT_ID: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  VITE_FIREBASE_STORAGE_BUCKET: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  VITE_FIREBASE_MESSAGING_SENDER_ID:
    import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  VITE_FIREBASE_APP_ID: import.meta.env.VITE_FIREBASE_APP_ID,
} as const

function requiredFirebaseValue(key: keyof typeof firebaseEnvironment): string {
  const value = firebaseEnvironment[key]
  if (!value?.trim()) {
    throw new Error(`Missing Firebase environment variable: ${key}`)
  }

  return value
}

const firebaseConfig: FirebaseOptions = {
  apiKey: requiredFirebaseValue('VITE_FIREBASE_API_KEY'),
  authDomain: requiredFirebaseValue('VITE_FIREBASE_AUTH_DOMAIN'),
  projectId: requiredFirebaseValue('VITE_FIREBASE_PROJECT_ID'),
  storageBucket: requiredFirebaseValue('VITE_FIREBASE_STORAGE_BUCKET'),
  messagingSenderId: requiredFirebaseValue(
    'VITE_FIREBASE_MESSAGING_SENDER_ID',
  ),
  appId: requiredFirebaseValue('VITE_FIREBASE_APP_ID'),
}

export const app =
  getApps().find((existingApp) => existingApp.name === '[DEFAULT]') ??
  initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const db = getFirestore(app)
export const storage = getStorage(app)
export const functions = getFunctions(app)

if (
  import.meta.env.DEV &&
  import.meta.env.VITE_USE_FIREBASE_EMULATORS === 'true'
) {
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', {
    disableWarnings: true,
  })
  connectFirestoreEmulator(db, '127.0.0.1', 8080)
  connectStorageEmulator(storage, '127.0.0.1', 9199)
  connectFunctionsEmulator(functions, '127.0.0.1', 5001)
}
