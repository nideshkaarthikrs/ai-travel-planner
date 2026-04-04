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

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = subscribeToAuthState((firebaseUser) => {
      setUser(firebaseUser)
      setLoading(false)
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
