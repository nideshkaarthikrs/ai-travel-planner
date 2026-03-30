import { Routes, Route, Navigate } from 'react-router-dom'
import { PATHS } from './paths'

// Layouts
import MainLayout from '../components/layout/MainLayout'
import AuthLayout from '../components/layout/AuthLayout'
import SharedTripLayout from '../components/layout/SharedTripLayout'

// Pages
import DashboardPage from '../pages/DashboardPage'
import LoginPage from '../pages/LoginPage'
import SignupPage from '../pages/SignupPage'
import CreateTripPage from '../pages/CreateTripPage'
import TripDetailsPage from '../pages/TripDetailsPage'
import ProfilePage from '../pages/ProfilePage'
import SharedTripPage from '../pages/SharedTripPage'

export default function AppRoutes() {
  return (
    <Routes>
      {/* Root → Dashboard */}
      <Route path={PATHS.HOME} element={<Navigate to={PATHS.DASHBOARD} replace />} />

      {/* Auth pages — minimal header, centered content */}
      <Route element={<AuthLayout />}>
        <Route path={PATHS.LOGIN} element={<LoginPage />} />
        <Route path={PATHS.SIGNUP} element={<SignupPage />} />
      </Route>

      {/* Public shared trip — minimal public header */}
      <Route element={<SharedTripLayout />}>
        <Route path={PATHS.SHARED_TRIP} element={<SharedTripPage />} />
      </Route>

      {/* Protected app pages — sticky navbar + responsive sidebar */}
      <Route element={<MainLayout />}>
        <Route path={PATHS.DASHBOARD} element={<DashboardPage />} />
        <Route path={PATHS.TRIP_DETAILS} element={<TripDetailsPage />} />
        <Route path={PATHS.CREATE_TRIP} element={<CreateTripPage />} />
        <Route path={PATHS.PROFILE} element={<ProfilePage />} />
      </Route>
    </Routes>
  )
}
