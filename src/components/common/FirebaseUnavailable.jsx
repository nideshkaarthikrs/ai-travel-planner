export default function FirebaseUnavailable() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
      <div className="max-w-md w-full bg-white rounded-2xl border border-amber-200 p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <WarningIcon />
          <h1 className="text-lg font-semibold text-slate-900">Firebase not configured</h1>
        </div>
        <p className="text-sm text-slate-600 mb-5">
          Authentication is unavailable because the Firebase environment variables are missing.
          Follow these steps to get started:
        </p>
        <ol className="text-sm text-slate-700 space-y-2 list-decimal list-inside">
          <li>
            Copy{' '}
            <code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs">.env.example</code> to{' '}
            <code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs">.env</code>
          </li>
          <li>
            Fill in{' '}
            <code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs">
              VITE_FIREBASE_API_KEY
            </code>
            ,{' '}
            <code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs">
              VITE_FIREBASE_PROJECT_ID
            </code>
            , and{' '}
            <code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs">
              VITE_FIREBASE_APP_ID
            </code>
          </li>
          <li>
            Enable <strong>Email/Password</strong> and <strong>Google</strong> in Firebase Console
            → Authentication → Sign-in method
          </li>
          <li>Restart the dev server</li>
        </ol>
      </div>
    </div>
  )
}

function WarningIcon() {
  return (
    <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center shrink-0">
      <svg className="w-4 h-4 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
        />
      </svg>
    </div>
  )
}
