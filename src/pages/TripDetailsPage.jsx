import { useParams } from 'react-router-dom'
import PageContainer from '../components/common/PageContainer'
import PageHeader from '../components/common/PageHeader'

export default function TripDetailsPage() {
  const { tripId } = useParams()

  return (
    <PageContainer>
      <PageHeader
        title="Trip details"
        subtitle={`Trip ID: ${tripId}`}
      />
      <p className="text-sm text-slate-400">Trip details coming in Feature 7.</p>
    </PageContainer>
  )
}
