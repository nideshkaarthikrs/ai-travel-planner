/**
 * Standard page title + optional subtitle + optional right-side action slot.
 *
 * @param {string}      title    - Primary heading
 * @param {string}      [subtitle] - Secondary descriptive text
 * @param {ReactNode}   [action]   - Button or element rendered on the right
 */
export default function PageHeader({ title, subtitle, action }) {
  return (
    <div className="flex items-start justify-between gap-4 mb-8">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">{title}</h1>
        {subtitle && (
          <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}
