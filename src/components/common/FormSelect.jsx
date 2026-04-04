/**
 * FormSelect — labelled <select> for general-purpose forms.
 *
 * Props:
 *  id        string
 *  label     string
 *  value     string
 *  onChange  fn
 *  options   Array<{ value: string, label: string }>
 *  error     string|null
 *  disabled  bool
 *  hint      string|null
 */
export default function FormSelect({
  id,
  label,
  value,
  onChange,
  options = [],
  error,
  disabled,
  hint,
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between">
        <label htmlFor={id} className="text-sm font-medium text-slate-700">
          {label}
        </label>
        {hint && <span className="text-xs text-slate-400">{hint}</span>}
      </div>
      <select
        id={id}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={[
          'w-full px-3.5 py-2.5 rounded-lg border text-sm text-slate-900 bg-white',
          'focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-colors',
          'disabled:opacity-50 disabled:cursor-not-allowed appearance-none',
          'bg-[url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 24 24\'%3E%3Cpath stroke=\'%236b7280\' stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'2\' d=\'m6 9 6 6 6-6\'/%3E%3C/svg%3E")]',
          'bg-[length:1.25rem] bg-[right_0.75rem_center] bg-no-repeat pr-10',
          error
            ? 'border-red-400 bg-red-50'
            : 'border-slate-300 hover:border-slate-400',
        ].join(' ')}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  )
}
