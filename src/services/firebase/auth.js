import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
} from 'firebase/auth'
import { auth, isFirebaseConfigured } from './config'

export function isAuthAvailable() {
  return isFirebaseConfigured && auth !== null
}

export function mapAuthError(error) {
  if (!error) return 'An unexpected error occurred.'

  const messages = {
    'auth/missing-config':
      'Authentication is not configured. Please set up your Firebase environment variables.',
    'auth/user-not-found': 'No account found with this email address.',
    'auth/wrong-password': 'Incorrect password. Please try again.',
    'auth/invalid-credential': 'Invalid email or password.',
    'auth/email-already-in-use': 'An account with this email already exists.',
    'auth/invalid-email': 'Please enter a valid email address.',
    'auth/weak-password': 'Password must be at least 6 characters.',
    'auth/too-many-requests': 'Too many failed attempts. Please try again later.',
    'auth/user-disabled': 'This account has been disabled.',
    'auth/popup-closed-by-user': 'Google sign-in was cancelled.',
    'auth/popup-blocked': 'Sign-in popup was blocked. Please allow popups and try again.',
    'auth/cancelled-popup-request': 'Only one sign-in popup can be open at a time.',
    'auth/account-exists-with-different-credential':
      'An account already exists with this email using a different sign-in method.',
    'auth/network-request-failed':
      'Network error. Please check your connection and try again.',
  }

  return messages[error.code] ?? error.message ?? 'An unexpected error occurred.'
}

function missingConfigError() {
  return Object.assign(new Error('Firebase auth is not configured.'), {
    code: 'auth/missing-config',
  })
}

export async function registerWithEmail(email, password) {
  if (!isAuthAvailable()) throw missingConfigError()
  return createUserWithEmailAndPassword(auth, email, password)
}

export async function loginWithEmail(email, password) {
  if (!isAuthAvailable()) throw missingConfigError()
  return signInWithEmailAndPassword(auth, email, password)
}

export async function signInWithGoogle() {
  if (!isAuthAvailable()) throw missingConfigError()
  const provider = new GoogleAuthProvider()
  provider.setCustomParameters({ prompt: 'select_account' })
  return signInWithPopup(auth, provider)
}

export async function logOut() {
  if (!isAuthAvailable()) return
  return signOut(auth)
}

export function subscribeToAuthState(callback) {
  if (!isAuthAvailable()) {
    callback(null)
    return () => {}
  }
  return onAuthStateChanged(auth, callback)
}
