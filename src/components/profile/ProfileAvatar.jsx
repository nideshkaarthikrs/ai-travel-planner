/**
 * ProfileAvatar — displays the user's photo (or initials fallback) in a
 * circular avatar with an optional size variant.
 *
 * Props:
 *  photoURL  string | null
 *  name      string | null   – used to derive initials when no photo
 *  email     string | null   – secondary fallback for initials
 *  size      'sm' | 'md' | 'lg'  – default 'md'
 *  className string
 */

const SIZE_MAP = {
  sm: { outer: 'w-8 h-8', text: 'text-xs' },
  md: { outer: 'w-12 h-12', text: 'text-base' },
  lg: { outer: 'w-20 h-20', text: 'text-2xl' },
}

function getInitials(name, email) {
  if (name?.trim()) {
    const parts = name.trim().split(/\s+/)
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
    }
    return parts[0].slice(0, 2).toUpperCase()
  }
  if (email?.trim()) {
    return email.trim()[0].toUpperCase()
  }
  return '?'
}

export default function ProfileAvatar({
  photoURL,
  name,
  email,
  size = 'md',
  className = '',
}) {
  const { outer, text } = SIZE_MAP[size] ?? SIZE_MAP.md
  const initials = getInitials(name, email)

  if (photoURL) {
    return (
      <img
        src={photoURL}
        alt={name ?? 'User avatar'}
        referrerPolicy="no-referrer"
        className={`${outer} rounded-full object-cover ring-2 ring-white shadow-sm ${className}`}
      />
    )
  }

  return (
    <div
      aria-label={`Avatar for ${name ?? email ?? 'user'}`}
      className={`${outer} rounded-full bg-gradient-to-br from-brand-500 to-brand-700
        flex items-center justify-center ring-2 ring-white shadow-sm ${className}`}
    >
      <span className={`${text} font-semibold text-white select-none`}>
        {initials}
      </span>
    </div>
  )
}
