import PageContainer from '../components/common/PageContainer'
import PageHeader from '../components/common/PageHeader'

export default function ProfilePage() {
  return (
    <PageContainer>
      <PageHeader
        title="Profile"
        subtitle="Manage your account and travel preferences."
      />
      <p className="text-sm text-slate-400">Profile form coming in Feature 3.</p>
    </PageContainer>
  )
}
