export const PATHS = {
  HOME: '/',
  DASHBOARD: '/dashboard',
  LOGIN: '/login',
  SIGNUP: '/signup',
  CREATE_TRIP: '/create-trip',
  TRIP_DETAILS: '/trips/:tripId',
  PROFILE: '/profile',
  SHARED_TRIP: '/share/:shareId',
}

/** Build a concrete trip details URL: /trips/abc123 */
export function tripDetailsPath(tripId) {
  return `/trips/${tripId}`
}

/** Build a concrete shared trip URL: /share/abc123 */
export function sharedTripPath(shareId) {
  return `/share/${shareId}`
}
