import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore'
import { db, isFirebaseConfigured } from '../firebase/config'
import { mapFirestoreError } from '../../utils/firestoreErrors'

// ─── Helpers ──────────────────────────────────────────────────────────────────

/**
 * Default travel preferences written on first profile creation.
 */
export const defaultPreferences = {
  budgetStyle: '',
  tripType: '',
  interests: '',
  pace: '',
  transportPreference: '',
}

/**
 * Converts a Firestore DocumentSnapshot into a plain profile object.
 * Returns null if the document doesn't exist.
 *
 * @param {import('firebase/firestore').DocumentSnapshot} snapshot
 * @returns {object|null}
 */
export function profileFromSnapshot(snapshot) {
  if (!snapshot.exists()) return null
  const data = snapshot.data()
  return {
    name: data.name ?? '',
    email: data.email ?? '',
    photoURL: data.photoURL ?? '',
    preferences: {
      ...defaultPreferences,
      ...(data.preferences ?? {}),
    },
    createdAt: data.createdAt ?? null,
    updatedAt: data.updatedAt ?? null,
  }
}

function missingConfigError() {
  return Object.assign(new Error('Firestore is not configured.'), {
    code: 'firestore/missing-config',
  })
}

function isAvailable() {
  return isFirebaseConfigured && db !== null
}

// ─── Public API ───────────────────────────────────────────────────────────────

/**
 * Creates a users/{uid} document if it doesn't already exist.
 * Safe to call on every sign-in — it's a no-op when the doc is present.
 *
 * @param {import('firebase/auth').User} user - Firebase Auth user object.
 * @returns {Promise<void>}
 */
export async function ensureUserProfile(user) {
  if (!isAvailable()) throw missingConfigError()

  const ref = doc(db, 'users', user.uid)
  const snapshot = await getDoc(ref)

  if (!snapshot.exists()) {
    await setDoc(ref, {
      name: user.displayName ?? '',
      email: user.email ?? '',
      photoURL: user.photoURL ?? '',
      preferences: defaultPreferences,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    })
  }
}

/**
 * Fetches the profile for a given uid.
 *
 * @param {string} uid
 * @returns {Promise<object|null>} Plain profile object, or null if not found.
 * @throws {string} User-friendly error message via mapFirestoreError.
 */
export async function fetchUserProfile(uid) {
  if (!isAvailable()) throw mapFirestoreError(missingConfigError())

  try {
    const ref = doc(db, 'users', uid)
    const snapshot = await getDoc(ref)
    return profileFromSnapshot(snapshot)
  } catch (err) {
    throw mapFirestoreError(err)
  }
}

/**
 * Writes (merges) profile data back to users/{uid}.
 * Always updates `updatedAt` to the server timestamp.
 *
 * @param {string} uid
 * @param {object} data - Partial or full profile data to merge.
 * @returns {Promise<void>}
 * @throws {string} User-friendly error message via mapFirestoreError.
 */
export async function saveUserProfile(uid, data) {
  if (!isAvailable()) throw mapFirestoreError(missingConfigError())

  try {
    const ref = doc(db, 'users', uid)
    await setDoc(
      ref,
      { ...data, updatedAt: serverTimestamp() },
      { merge: true },
    )
  } catch (err) {
    throw mapFirestoreError(err)
  }
}

/**
 * Loads the profile and returns it shaped for form initial-values.
 * Convenience wrapper around fetchUserProfile.
 *
 * @param {string} uid
 * @returns {Promise<{name: string, email: string, photoURL: string, preferences: object}|null>}
 * @throws {string} User-friendly error message.
 */
export async function loadProfileDataForForm(uid) {
  const profile = await fetchUserProfile(uid)
  if (!profile) return null

  return {
    name: profile.name,
    email: profile.email,
    photoURL: profile.photoURL,
    preferences: {
      ...defaultPreferences,
      ...profile.preferences,
    },
  }
}
