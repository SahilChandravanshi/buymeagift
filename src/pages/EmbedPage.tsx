import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { GiftCard } from '@/components/GiftCard'
import { decodeConfig, DEFAULT_CONFIG, ThemeId } from '@/lib/config'

export function EmbedPage() {
  const [searchParams] = useSearchParams()
  const decoded = decodeConfig(searchParams.get('d'))
  const config = decoded ?? DEFAULT_CONFIG

  const [prefersDark, setPrefersDark] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
  )

  useEffect(() => {
    if (typeof window === 'undefined') return
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = (e: MediaQueryListEvent) => setPrefersDark(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const resolvedWidgetTheme: ThemeId | 'brand-light' | 'brand-dark' =
    config.theme === 'auto'
      ? prefersDark
        ? 'brand-dark'
        : 'brand-light'
      : config.theme

  return (
    <div className="min-h-screen bg-transparent flex items-center justify-center p-2">
      <GiftCard
        config={config}
        widgetTheme={resolvedWidgetTheme}
        compact
        fullWidth
        showAttribution
      />
    </div>
  )
}
