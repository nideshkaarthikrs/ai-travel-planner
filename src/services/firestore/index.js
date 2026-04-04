/**
 * Barrel export for all Firestore service APIs.
 *
 * Import from here instead of the individual module paths so that
 * future additions only require a change in this file.
 *
 * Usage:
 *   import { fetchUserProfile, saveUserProfile } from '../services/firestore'
 */

export {
  ensureUserProfile,
  fetchUserProfile,
  saveUserProfile,
  loadProfileDataForForm,
  profileFromSnapshot,
  defaultPreferences,
} from './userProfile'
