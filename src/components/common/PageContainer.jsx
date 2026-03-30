/**
 * Constrains page content to a readable max-width with consistent padding.
 * Wrap every page's body content in this component.
 */
export default function PageContainer({ children, className = '' }) {
  return (
    <div className={`max-w-5xl mx-auto px-4 sm:px-6 py-8 ${className}`}>
      {children}
    </div>
  )
}
