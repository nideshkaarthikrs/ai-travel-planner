import { Link } from 'react-router-dom'
import { PATHS } from '../../routes/paths'

export default function Navbar({ onMenuToggle }) {
  return (
    <header className="sticky top-0 z-30 h-16 bg-white border-b border-slate-200 flex items-center px-4 gap-3">
      {/* Mobile hamburger */}
      <button
        onClick={onMenuToggle}
        className="lg:hidden p-2 rounded-md text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
        aria-label="Toggle navigation"
      >
        <HamburgerIcon />
      </button>

      {/* Logo */}
      <Link
        to={PATHS.DASHBOARD}
        className="flex items-center gap-2 font-semibold text-brand-600 text-lg select-none"
      >
        <PlaneIcon />
        <span>TripAI</span>
      </Link>

      <div className="flex-1" />

      {/* Profile avatar placeholder */}
      <Link
        to={PATHS.PROFILE}
        className="w-8 h-8 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-sm font-semibold hover:bg-brand-200 transition-colors"
        aria-label="Go to profile"
      >
        U
      </Link>
    </header>
  )
}

function HamburgerIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  )
}

function PlaneIcon() {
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
