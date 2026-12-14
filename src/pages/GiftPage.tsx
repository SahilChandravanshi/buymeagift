import { Link, useSearchParams } from 'react-router-dom'
import { GiftCard } from '@/components/GiftCard'
import { Footer } from '@/components/Footer'
import { decodeConfig, DEFAULT_CONFIG } from '@/lib/config'

export function GiftPage() {
  const [searchParams] = useSearchParams()
  const decoded = decodeConfig(searchParams.get('d'))
  const config = decoded ?? DEFAULT_CONFIG

  return (
    <div
      data-theme={config.theme}
      className="min-h-screen flex flex-col transition-colors"
      style={{ backgroundColor: 'var(--bg-page)', color: 'var(--text-primary)' }}
    >
      <main className="flex-1 flex flex-col items-center justify-center p-4 sm:p-6">
        <GiftCard config={config} />

        <div className="mt-5 text-center">
          <Link
            to="/builder"
            className="text-xs font-medium opacity-75 hover:opacity-100 transition-opacity underline underline-offset-4"
            style={{ color: 'var(--text-primary)' }}
          >
            Create your own free UPI gift page →
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  )
}
