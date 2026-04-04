import { Routes, Route, Navigate } from 'react-router-dom'
import { PATHS } from './paths'

// Layouts
import MainLayout from '../components/layout/MainLayout'
import AuthLayout from '../components/layout/AuthLayout'
import SharedTripLayout from '../components/layout/SharedTripLayout'
import RequireAuth from '../components/layout/RequireAuth'
import GuestOnlyRoute from '../components/layout/GuestOnlyRoute'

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

      {/* Auth pages — redirect signed-in users away */}
      <Route element={<GuestOnlyRoute />}>
        <Route element={<AuthLayout />}>
          <Route path={PATHS.LOGIN} element={<LoginPage />} />
          <Route path={PATHS.SIGNUP} element={<SignupPage />} />
        </Route>
      </Route>

      {/* Public shared trip — no auth required */}
      <Route element={<SharedTripLayout />}>
        <Route path={PATHS.SHARED_TRIP} element={<SharedTripPage />} />
      </Route>

      {/* Protected app pages — requires sign-in */}
      <Route element={<RequireAuth />}>
        <Route element={<MainLayout />}>
          <Route path={PATHS.DASHBOARD} element={<DashboardPage />} />
          <Route path={PATHS.TRIP_DETAILS} element={<TripDetailsPage />} />
          <Route path={PATHS.CREATE_TRIP} element={<CreateTripPage />} />
          <Route path={PATHS.PROFILE} element={<ProfilePage />} />
        </Route>
      </Route>
    </Routes>
  )
}
