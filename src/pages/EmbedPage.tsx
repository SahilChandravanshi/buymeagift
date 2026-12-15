import { useSearchParams } from 'react-router-dom'
import { GiftCard } from '@/components/GiftCard'
import { decodeConfig, DEFAULT_CONFIG } from '@/lib/config'

export function EmbedPage() {
  const [searchParams] = useSearchParams()
  const decoded = decodeConfig(searchParams.get('d'))
  const config = decoded ?? DEFAULT_CONFIG

  return (
    <div className="min-h-screen bg-transparent flex items-center justify-center p-2">
      <GiftCard config={config} compact fullWidth showAttribution />
    </div>
  )
}
