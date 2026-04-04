/**
 * FormInput — a labelled text / email / url input for general-purpose forms
 * (distinct from AuthFormField which is scoped to auth screens).
 *
 * Props:
 *  id          string   – ties the <label> to the <input>
 *  label       string   – visible label text
 *  type        string   – input type, default "text"
 *  value       string
 *  onChange    fn
 *  error       string|null
 *  disabled    bool
 *  autoComplete string
 *  hint        string|null – optional helper text shown below the label
 *  readOnly    bool
 *  placeholder string
 */
export default function FormInput({
  id,
  label,
  type = 'text',
  value,
  onChange,
  error,
  disabled,
  autoComplete,
  hint,
  readOnly = false,
  placeholder,
}) {
  const baseInput = [
    'w-full px-3.5 py-2.5 rounded-lg border text-sm text-slate-900',
    'placeholder:text-slate-400 transition-colors',
    'focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent',
    readOnly
      ? 'bg-slate-50 text-slate-500 cursor-default border-slate-200 select-all'
      : 'disabled:opacity-50 disabled:cursor-not-allowed',
    error
      ? 'border-red-400 bg-red-50'
      : readOnly
        ? ''
        : 'border-slate-300 bg-white hover:border-slate-400',
  ].join(' ')

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between">
        <label htmlFor={id} className="text-sm font-medium text-slate-700">
          {label}
        </label>
        {hint && <span className="text-xs text-slate-400">{hint}</span>}
      </div>
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        disabled={disabled}
        readOnly={readOnly}
        autoComplete={autoComplete}
        placeholder={placeholder}
        className={baseInput}
      />
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  )
}
