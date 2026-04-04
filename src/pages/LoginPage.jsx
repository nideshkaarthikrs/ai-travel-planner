import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import useAuth from '../hooks/useAuth'
import { mapAuthError } from '../services/firebase/auth'
import { validateEmail, validatePassword } from '../utils/validation'
import { PATHS } from '../routes/paths'
import AuthFormCard from '../components/auth/AuthFormCard'
import AuthFormField from '../components/auth/AuthFormField'
import AuthSubmitButton from '../components/auth/AuthSubmitButton'
import GoogleSignInButton from '../components/auth/GoogleSignInButton'
import AuthDivider from '../components/auth/AuthDivider'

export default function LoginPage() {
  const { signIn, signInWithGoogle } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname ?? PATHS.DASHBOARD

  const [fields, setFields] = useState({ email: '', password: '' })
  const [fieldErrors, setFieldErrors] = useState({})
  const [formError, setFormError] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [googleLoading, setGoogleLoading] = useState(false)

  function setField(name, value) {
    setFields((prev) => ({ ...prev, [name]: value }))
    if (fieldErrors[name]) setFieldErrors((prev) => ({ ...prev, [name]: null }))
  }

  function validate() {
    const errors = {
      email: validateEmail(fields.email),
      password: validatePassword(fields.password),
    }
    setFieldErrors(errors)
    return !Object.values(errors).some(Boolean)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setFormError(null)
    if (!validate()) return
    setSubmitting(true)
    try {
      await signIn(fields.email, fields.password)
      navigate(from, { replace: true })
    } catch (err) {
      setFormError(mapAuthError(err))
    } finally {
      setSubmitting(false)
    }
  }

  async function handleGoogle() {
    setFormError(null)
    setGoogleLoading(true)
    try {
      await signInWithGoogle()
      navigate(from, { replace: true })
    } catch (err) {
      setFormError(mapAuthError(err))
    } finally {
      setGoogleLoading(false)
    }
  }

  const busy = submitting || googleLoading

  return (
    <AuthFormCard title="Sign in" subtitle="Welcome back to TripAI.">
      <div className="flex flex-col gap-5">
        <GoogleSignInButton onClick={handleGoogle} loading={googleLoading} disabled={busy} />
        <AuthDivider />
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
          <AuthFormField
            id="email"
            label="Email"
            type="email"
            value={fields.email}
            onChange={(e) => setField('email', e.target.value)}
            error={fieldErrors.email}
            disabled={busy}
            autoComplete="email"
          />
          <AuthFormField
            id="password"
            label="Password"
            type="password"
            value={fields.password}
            onChange={(e) => setField('password', e.target.value)}
            error={fieldErrors.password}
            disabled={busy}
            autoComplete="current-password"
          />
          {formError && (
            <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5">
              {formError}
            </p>
          )}
          <AuthSubmitButton loading={submitting} disabled={busy}>
            Sign in
          </AuthSubmitButton>
        </form>
        <p className="text-center text-sm text-slate-500">
          Don&apos;t have an account?{' '}
          <Link to={PATHS.SIGNUP} className="text-brand-600 font-medium hover:underline">
            Create one
          </Link>
        </p>
      </div>
    </AuthFormCard>
  )
}
