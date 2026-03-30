import { useParams } from 'react-router-dom'
import PageContainer from '../components/common/PageContainer'
import PageHeader from '../components/common/PageHeader'

export default function SharedTripPage() {
  const { shareId } = useParams()

  return (
    <PageContainer>
      <PageHeader
        title="Shared trip"
        subtitle={`Share ID: ${shareId}`}
      />
      <p className="text-sm text-slate-400">Public trip view coming in Feature 13.</p>
    </PageContainer>
  )
}
