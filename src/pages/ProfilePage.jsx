import { useState, useEffect, useCallback } from 'react'
import useAuth from '../hooks/useAuth'
import { isFirestoreAvailable } from '../services/firebase/config'
import { loadProfileDataForForm, saveUserProfile } from '../services/firestore'
import {
  BUDGET_STYLE_OPTIONS,
  TRIP_TYPE_OPTIONS,
  PACE_OPTIONS,
  TRANSPORT_PREFERENCE_OPTIONS,
} from '../constants/travelPreferences'
import PageContainer from '../components/common/PageContainer'
import PageHeader from '../components/common/PageHeader'
import FormInput from '../components/common/FormInput'
import FormSelect from '../components/common/FormSelect'
import FormTextarea from '../components/common/FormTextarea'
import InlineAlert from '../components/common/InlineAlert'
import FirebaseUnavailable from '../components/common/FirebaseUnavailable'
import ProfileAvatar from '../components/profile/ProfileAvatar'
import ProfilePageSkeleton from '../components/profile/ProfilePageSkeleton'

// ─── Status helpers ────────────────────────────────────────────────────────────

const STATUS = {
  IDLE: 'idle',
  LOADING: 'loading',
  SAVING: 'saving',
  SUCCESS: 'success',
  ERROR: 'error',
}

// ─── Section header ────────────────────────────────────────────────────────────

function SectionHeader({ title, description }) {
  return (
    <div className="pb-2 border-b border-slate-100">
      <h2 className="text-base font-semibold text-slate-800">{title}</h2>
      {description && (
        <p className="mt-0.5 text-sm text-slate-500">{description}</p>
      )}
    </div>
  )
}

// ─── Save button ───────────────────────────────────────────────────────────────

function SaveButton({ saving, disabled }) {
  return (
    <button
      id="profile-save-button"
      type="submit"
      disabled={disabled}
      className={[
        'inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium',
        'bg-brand-600 text-white hover:bg-brand-700 active:bg-brand-800',
        'focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2',
        'transition-all duration-150',
        disabled ? 'opacity-50 cursor-not-allowed' : '',
      ].join(' ')}
    >
      {saving ? (
        <>
          <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
          </svg>
          Saving…
        </>
      ) : (
        'Save changes'
      )}
    </button>
  )
}

// ─── Main page ─────────────────────────────────────────────────────────────────

export default function ProfilePage() {
  const { user } = useAuth()

  // ── Load state ──
  const [loadStatus, setLoadStatus] = useState(STATUS.LOADING)
  const [loadError, setLoadError] = useState(null)

  // ── Form state ──
  const [fields, setFields] = useState({
    name: '',
    email: '',
    photoURL: '',
    preferences: {
      budgetStyle: '',
      tripType: '',
      interests: '',
      pace: '',
      transportPreference: '',
    },
  })

  // ── Save state ──
  const [saveStatus, setSaveStatus] = useState(STATUS.IDLE)
  const [saveMessage, setSaveMessage] = useState(null)

  // ── Guard: Firestore not configured ──
  if (!isFirestoreAvailable()) {
    return <FirebaseUnavailable />
  }

  // ── Load profile ──
  const loadProfile = useCallback(async () => {
    if (!user?.uid) return
    setLoadStatus(STATUS.LOADING)
    setLoadError(null)
    try {
      const data = await loadProfileDataForForm(user.uid)
      if (data) {
        setFields(data)
      } else {
        // Profile doc not created yet — seed with auth data
        setFields((prev) => ({
          ...prev,
          name: user.displayName ?? '',
          email: user.email ?? '',
          photoURL: user.photoURL ?? '',
        }))
      }
      setLoadStatus(STATUS.IDLE)
    } catch (err) {
      // Even on error, seed the form from the Auth user so fields aren't blank.
      setFields((prev) => ({
        ...prev,
        name: user.displayName ?? '',
        email: user.email ?? '',
        photoURL: user.photoURL ?? '',
      }))
      setLoadError(typeof err === 'string' ? err : 'Failed to load profile.')
      setLoadStatus(STATUS.ERROR)
    }
  }, [user])

  useEffect(() => {
    loadProfile()
  }, [loadProfile])

  // ── Field helpers ──
  function setTopField(name, value) {
    setFields((prev) => ({ ...prev, [name]: value }))
    if (saveStatus === STATUS.SUCCESS) setSaveStatus(STATUS.IDLE)
  }

  function setPref(name, value) {
    setFields((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, [name]: value },
    }))
    if (saveStatus === STATUS.SUCCESS) setSaveStatus(STATUS.IDLE)
  }

  // ── Submit ──
  async function handleSubmit(e) {
    e.preventDefault()
    setSaveStatus(STATUS.SAVING)
    setSaveMessage(null)
    try {
      await saveUserProfile(user.uid, {
        name: fields.name.trim(),
        email: fields.email,
        photoURL: fields.photoURL,
        preferences: fields.preferences,
      })
      setSaveStatus(STATUS.SUCCESS)
      setSaveMessage('Your profile has been saved.')
    } catch (err) {
      setSaveStatus(STATUS.ERROR)
      setSaveMessage(typeof err === 'string' ? err : 'Failed to save profile.')
    }
  }

  const saving = saveStatus === STATUS.SAVING

  // ── Render ──
  return (
    <PageContainer>
      <PageHeader
        title="Profile"
        subtitle="Manage your account information and travel preferences."
      />

      {/* Load error with retry */}
      {loadStatus === STATUS.ERROR && (
        <div className="mb-6 flex flex-col items-start gap-3">
          <InlineAlert type="error" message={loadError} />
          <button
            id="profile-retry-button"
            type="button"
            onClick={loadProfile}
            className="text-sm font-medium text-brand-600 hover:underline focus:outline-none"
          >
            Retry
          </button>
        </div>
      )}

      {/* Loading skeleton */}
      {loadStatus === STATUS.LOADING && <ProfilePageSkeleton />}

      {/* Form */}
      {loadStatus !== STATUS.LOADING && (
        <form onSubmit={handleSubmit} noValidate className="space-y-10">
          {/* ── Account ── */}
          <section className="space-y-5">
            <SectionHeader
              title="Account"
              description="Your public display name and sign-in email."
            />

            {/* Avatar + name row */}
            <div className="flex items-center gap-5">
              <ProfileAvatar
                photoURL={fields.photoURL}
                name={fields.name}
                email={fields.email}
                size="lg"
              />
              <div className="flex-1 min-w-0">
                <p className="text-base font-semibold text-slate-900 truncate">
                  {fields.name || fields.email || 'Your name'}
                </p>
                <p className="text-sm text-slate-400 truncate">{fields.email}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormInput
                id="profile-name"
                label="Display name"
                value={fields.name}
                onChange={(e) => setTopField('name', e.target.value)}
                placeholder="Your full name"
                autoComplete="name"
                disabled={saving}
              />
              <FormInput
                id="profile-email"
                label="Email"
                type="email"
                value={fields.email}
                readOnly
                hint="Cannot be changed here"
                autoComplete="email"
              />
            </div>
          </section>

          {/* ── Travel preferences ── */}
          <section className="space-y-5">
            <SectionHeader
              title="Travel preferences"
              description="Help TripAI personalise trip suggestions for you."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormSelect
                id="pref-budget-style"
                label="Budget style"
                value={fields.preferences.budgetStyle}
                onChange={(e) => setPref('budgetStyle', e.target.value)}
                options={BUDGET_STYLE_OPTIONS}
                disabled={saving}
              />
              <FormSelect
                id="pref-trip-type"
                label="Trip type"
                value={fields.preferences.tripType}
                onChange={(e) => setPref('tripType', e.target.value)}
                options={TRIP_TYPE_OPTIONS}
                disabled={saving}
              />
              <FormSelect
                id="pref-pace"
                label="Travel pace"
                value={fields.preferences.pace}
                onChange={(e) => setPref('pace', e.target.value)}
                options={PACE_OPTIONS}
                disabled={saving}
              />
              <FormSelect
                id="pref-transport"
                label="Transport preference"
                value={fields.preferences.transportPreference}
                onChange={(e) => setPref('transportPreference', e.target.value)}
                options={TRANSPORT_PREFERENCE_OPTIONS}
                disabled={saving}
              />
            </div>

            <FormTextarea
              id="pref-interests"
              label="Interests &amp; activities"
              value={fields.preferences.interests}
              onChange={(e) => setPref('interests', e.target.value)}
              placeholder="E.g. hiking, street food, museums, nightlife…"
              hint="Free text"
              disabled={saving}
              rows={3}
            />
          </section>

          {/* ── Save feedback + button ── */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-2">
            <div className="flex-1">
              {saveStatus === STATUS.SUCCESS && (
                <InlineAlert
                  type="success"
                  message={saveMessage}
                  onDismiss={() => { setSaveStatus(STATUS.IDLE); setSaveMessage(null) }}
                />
              )}
              {saveStatus === STATUS.ERROR && (
                <InlineAlert
                  type="error"
                  message={saveMessage}
                  onDismiss={() => { setSaveStatus(STATUS.IDLE); setSaveMessage(null) }}
                />
              )}
            </div>
            <SaveButton saving={saving} disabled={saving || loadStatus === STATUS.ERROR} />
          </div>
        </form>
      )}
    </PageContainer>
  )
}
