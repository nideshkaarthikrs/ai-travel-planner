/**
 * Maps Firestore error codes to user-friendly UI copy.
 * Mirror the pattern established in services/firebase/auth.js → mapAuthError.
 */

const FIRESTORE_ERROR_MESSAGES = {
  'permission-denied':
    "You don't have permission to perform this action. Please sign in and try again.",
  'not-found':
    'The requested data could not be found.',
  'already-exists':
    'This record already exists.',
  'resource-exhausted':
    'Too many requests. Please wait a moment and try again.',
  'failed-precondition':
    'The operation could not be completed. Please refresh and try again.',
  'aborted':
    'The operation was aborted due to a conflict. Please try again.',
  'out-of-range':
    'The provided value is out of the allowed range.',
  'unimplemented':
    'This feature is not available yet.',
  'internal':
    'An internal error occurred. Please try again later.',
  unavailable:
    'Firestore is temporarily unavailable. Please check your connection and try again.',
  'data-loss':
    'Unexpected data loss. Please contact support if this persists.',
  unauthenticated:
    'You must be signed in to perform this action.',
  cancelled:
    'The operation was cancelled.',
  'deadline-exceeded':
    'The request timed out. Please check your connection and try again.',
  'invalid-argument':
    'Invalid data provided. Please check your input and try again.',
  'firestore/missing-config':
    'Firestore is not configured. Please set up your Firebase environment variables.',
}

/**
 * Maps a Firestore error (or plain Error) to a friendly message for the UI.
 *
 * @param {unknown} error - The caught error object.
 * @returns {string} A human-readable error message.
 */
export function mapFirestoreError(error) {
  if (!error) return 'An unexpected error occurred.'

  // Firestore SDK errors carry a `code` property like "permission-denied"
  // (no "firestore/" prefix in most SDK versions).
  const code = error?.code ?? ''

  // Strip Firebase-style prefix if present, e.g. "firestore/permission-denied"
  const normalised = code.startsWith('firestore/')
    ? code.slice('firestore/'.length)
    : code

  return (
    FIRESTORE_ERROR_MESSAGES[normalised] ??
    FIRESTORE_ERROR_MESSAGES[code] ??
    error?.message ??
    'An unexpected error occurred.'
  )
}
