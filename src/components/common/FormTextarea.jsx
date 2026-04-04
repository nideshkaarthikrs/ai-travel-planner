/**
 * FormTextarea — labelled <textarea> for general-purpose forms.
 *
 * Props:
 *  id          string
 *  label       string
 *  value       string
 *  onChange    fn
 *  error       string|null
 *  disabled    bool
 *  hint        string|null
 *  placeholder string
 *  rows        number   – default 3
 */
export default function FormTextarea({
  id,
  label,
  value,
  onChange,
  error,
  disabled,
  hint,
  placeholder,
  rows = 3,
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between">
        <label htmlFor={id} className="text-sm font-medium text-slate-700">
          {label}
        </label>
        {hint && <span className="text-xs text-slate-400">{hint}</span>}
      </div>
      <textarea
        id={id}
        value={value}
        onChange={onChange}
        disabled={disabled}
        placeholder={placeholder}
        rows={rows}
        className={[
          'w-full px-3.5 py-2.5 rounded-lg border text-sm text-slate-900 resize-y',
          'placeholder:text-slate-400 transition-colors',
          'focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          error
            ? 'border-red-400 bg-red-50'
            : 'border-slate-300 bg-white hover:border-slate-400',
        ].join(' ')}
      />
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  )
}
