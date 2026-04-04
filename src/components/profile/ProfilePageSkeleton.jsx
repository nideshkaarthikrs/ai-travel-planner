/**
 * ProfilePageSkeleton — shimmer placeholder shown while the profile is loading.
 * Mirrors the layout of ProfilePage so there's no layout shift once data arrives.
 */

function Shimmer({ className }) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-slate-200 ${className}`}
    />
  )
}

export default function ProfilePageSkeleton() {
  return (
    <div className="space-y-8" aria-label="Loading profile…" aria-busy="true">
      {/* Avatar + name block */}
      <div className="flex items-center gap-5">
        <div className="w-20 h-20 rounded-full bg-slate-200 animate-pulse shrink-0" />
        <div className="space-y-2 flex-1">
          <Shimmer className="h-5 w-40" />
          <Shimmer className="h-3.5 w-56" />
        </div>
      </div>

      {/* Section: Account info */}
      <div className="space-y-4">
        <Shimmer className="h-4 w-28 mb-1" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Shimmer className="h-3 w-16" />
            <Shimmer className="h-10 w-full" />
          </div>
          <div className="space-y-1.5">
            <Shimmer className="h-3 w-16" />
            <Shimmer className="h-10 w-full" />
          </div>
        </div>
      </div>

      {/* Section: Travel preferences */}
      <div className="space-y-4">
        <Shimmer className="h-4 w-40 mb-1" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="space-y-1.5">
              <Shimmer className="h-3 w-24" />
              <Shimmer className="h-10 w-full" />
            </div>
          ))}
        </div>
        <div className="space-y-1.5">
          <Shimmer className="h-3 w-20" />
          <Shimmer className="h-20 w-full" />
        </div>
      </div>

      {/* Save button placeholder */}
      <Shimmer className="h-10 w-28 ml-auto" />
    </div>
  )
}
