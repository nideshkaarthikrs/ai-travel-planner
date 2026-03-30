import PageContainer from '../components/common/PageContainer'
import PageHeader from '../components/common/PageHeader'

export default function DashboardPage() {
  return (
    <PageContainer>
      <PageHeader
        title="Dashboard"
        subtitle="All your trips in one place."
      />
      <p className="text-sm text-slate-400">Trip list coming in Feature 4.</p>
    </PageContainer>
  )
}
