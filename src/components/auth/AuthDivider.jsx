export default function AuthDivider({ label = 'or' }) {
  return (
    <div className="relative flex items-center gap-3">
      <div className="flex-1 h-px bg-slate-200" />
      <span className="text-xs font-medium text-slate-400 uppercase tracking-wide">{label}</span>
      <div className="flex-1 h-px bg-slate-200" />
    </div>
  )
}
