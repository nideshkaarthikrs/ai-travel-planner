import { Navigate, Outlet, useLocation } from 'react-router-dom'
import useAuth from '../../hooks/useAuth'
import AuthLoadingScreen from '../common/AuthLoadingScreen'
import FirebaseUnavailable from '../common/FirebaseUnavailable'
import { PATHS } from '../../routes/paths'

export default function RequireAuth() {
  const { user, loading, authConfigured } = useAuth()
  const location = useLocation()

  if (loading) return <AuthLoadingScreen />
  if (!authConfigured) return <FirebaseUnavailable />
  if (!user) return <Navigate to={PATHS.LOGIN} state={{ from: location }} replace />

  return <Outlet />
}
