import { Navigate, Outlet, useLocation } from 'react-router-dom'
import useAuth from '../../hooks/useAuth'
import AuthLoadingScreen from '../common/AuthLoadingScreen'
import { PATHS } from '../../routes/paths'

export default function GuestOnlyRoute() {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) return <AuthLoadingScreen />
  if (user) {
    const destination = location.state?.from?.pathname ?? PATHS.DASHBOARD
    return <Navigate to={destination} replace />
  }

  return <Outlet />
}
