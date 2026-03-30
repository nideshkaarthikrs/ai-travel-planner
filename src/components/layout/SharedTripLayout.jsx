import { Outlet, Link } from 'react-router-dom'
import { PATHS } from '../../routes/paths'

export default function SharedTripLayout() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6">
        <Link
          to={PATHS.DASHBOARD}
          className="flex items-center gap-2 font-semibold text-brand-600 text-lg select-none"
        >
          <GlobeIcon />
          <span>TripAI</span>
        </Link>
        <span className="text-sm text-slate-500 font-medium">Shared trip</span>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  )
}

function GlobeIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    </svg>
  )
}
