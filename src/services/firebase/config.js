import { initializeApp, getApps } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const {
  VITE_FIREBASE_API_KEY,
  VITE_FIREBASE_AUTH_DOMAIN,
  VITE_FIREBASE_PROJECT_ID,
  VITE_FIREBASE_STORAGE_BUCKET,
  VITE_FIREBASE_MESSAGING_SENDER_ID,
  VITE_FIREBASE_APP_ID,
} = import.meta.env

/** True only when all three required keys are present */
export const isFirebaseConfigured = Boolean(
  VITE_FIREBASE_API_KEY && VITE_FIREBASE_PROJECT_ID && VITE_FIREBASE_APP_ID,
)

let app = null
let auth = null
let db = null

if (isFirebaseConfigured) {
  // Avoid re-initialising when Vite hot-reloads this module
  app = getApps().length ? getApps()[0] : initializeApp({
    apiKey: VITE_FIREBASE_API_KEY,
    authDomain: VITE_FIREBASE_AUTH_DOMAIN,
    projectId: VITE_FIREBASE_PROJECT_ID,
    storageBucket: VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: VITE_FIREBASE_APP_ID,
  })

  auth = getAuth(app)
  db = getFirestore(app)
} else {
  console.info(
    '[Firebase] Configuration missing.\n' +
    'Copy .env.example → .env and fill in your Firebase project keys.\n' +
    'Auth and Firestore will be unavailable until all three required keys are set:\n' +
    '  VITE_FIREBASE_API_KEY, VITE_FIREBASE_PROJECT_ID, VITE_FIREBASE_APP_ID',
  )
}

/**
 * Returns true when the Firestore instance was successfully initialised.
 * Use this to gate any code that reads from or writes to Firestore.
 */
export function isFirestoreAvailable() {
  return isFirebaseConfigured && db !== null
}

export { app, auth, db }
