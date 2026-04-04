import { useState, useEffect, useCallback } from 'react'
import AuthContext from './authContext'
import { isFirebaseConfigured } from '../services/firebase/config'
import {
  subscribeToAuthState,
  loginWithEmail,
  registerWithEmail,
  signInWithGoogle as firebaseSignInWithGoogle,
  logOut,
} from '../services/firebase/auth'
import { ensureUserProfile } from '../services/firestore'

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = subscribeToAuthState(async (firebaseUser) => {
      setUser(firebaseUser)
      setLoading(false)

      // Create the Firestore profile doc on every sign-in (no-op if it already exists).
      if (firebaseUser) {
        try {
          await ensureUserProfile(firebaseUser)
        } catch {
          // Non-fatal: profile creation failing should never prevent the user
          // from using the app. Errors will surface on the Profile page.
        }
      }
    })
    return unsubscribe
  }, [])

  const signIn = useCallback((email, password) => loginWithEmail(email, password), [])
  const signUp = useCallback((email, password) => registerWithEmail(email, password), [])
  const signInWithGoogle = useCallback(() => firebaseSignInWithGoogle(), [])
  const logout = useCallback(() => logOut(), [])

  return (
    <AuthContext.Provider
      value={{ user, loading, authConfigured: isFirebaseConfigured, signIn, signUp, signInWithGoogle, logout }}
    >
      {children}
    </AuthContext.Provider>
  )
}

