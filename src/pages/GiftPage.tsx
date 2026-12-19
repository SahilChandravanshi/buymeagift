import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { GiftCard } from '@/components/GiftCard'
import { CreatorProfilePane } from '@/components/CreatorProfilePane'
import { BrandVisual } from '@/components/BrandVisual'
import { ThemeModeToggle } from '@/components/ThemeModeToggle'
import { Footer } from '@/components/Footer'
import { decodeConfig, DEFAULT_CONFIG } from '@/lib/config'

export function GiftPage() {
  const [searchParams] = useSearchParams()
  const rawParam = searchParams.get('d')
  const decoded = decodeConfig(rawParam)
  const config = decoded ?? DEFAULT_CONFIG

  const [mobileTab, setMobileTab] = useState<'support' | 'projects'>('support')
  const isCreatorPage = config.layout === 'creator'

  return (
    <div
      className="min-h-screen flex flex-col transition-colors duration-200"
      style={{
        backgroundColor: 'var(--bg-page)',
        backgroundImage: 'var(--bg-page-glow)',
        color: 'var(--text-primary)',
      }}
    >
      {/* Unified Brand Header matching main website (Logo-only on mobile) */}
      <header
        className="sticky top-0 z-30 backdrop-blur-md transition-colors duration-200"
        style={{
          backgroundColor: 'var(--bg-header)',
          borderBottom: '1px solid var(--border-color)',
        }}
      >
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
          <Link
            to="/"
            aria-label="Buy Me a Gift"
            className="flex items-center gap-2 sm:gap-2.5 group shrink-0"
          >
            <div className="h-8 w-8 sm:h-9 sm:w-9 flex items-center justify-center transition-transform group-hover:scale-105 shrink-0">
              <BrandVisual variant="mark" size={36} className="w-8 h-8 sm:w-9 sm:h-9" />
            </div>
            <span className="hidden sm:inline font-extrabold text-base tracking-tight whitespace-nowrap">
              Buy Me a <span style={{ color: 'var(--accent)' }}>Gift</span>
            </span>
          </Link>
          <ThemeModeToggle />
        </div>
      </header>

      <main
        className={`flex-1 flex flex-col w-full mx-auto px-4 sm:px-6 lg:px-8 ${
          isCreatorPage
            ? 'max-w-7xl pt-6 pb-6 sm:pt-10 lg:pt-12'
            : 'items-center justify-center py-6'
        }`}
      >
        {isCreatorPage ? (
          <>
            {/* Mobile-only Tabbed Creator Layout (< lg) */}
            <div className="lg:hidden space-y-5">
              <CreatorProfilePane config={config} section="header" />

              {/* Minimal Underline Tabs: 1st = Gift me, 2nd = Things I Make */}
              <div
                className="flex items-center gap-6"
                style={{ borderBottom: '1px solid var(--border-color)' }}
              >
                <button
                  type="button"
                  onClick={() => setMobileTab('support')}
                  className="pb-2.5 -mb-px text-xs font-semibold uppercase tracking-widest transition-colors cursor-pointer"
                  style={{
                    color: mobileTab === 'support' ? 'var(--text-primary)' : 'var(--text-secondary)',
                    borderBottom:
                      mobileTab === 'support' ? '2px solid var(--accent)' : '2px solid transparent',
                  }}
                >
                  Gift me
                </button>
                <button
                  type="button"
                  onClick={() => setMobileTab('projects')}
                  className="pb-2.5 -mb-px text-xs font-semibold uppercase tracking-widest transition-colors cursor-pointer truncate"
                  style={{
                    color: mobileTab === 'projects' ? 'var(--text-primary)' : 'var(--text-secondary)',
                    borderBottom:
                      mobileTab === 'projects' ? '2px solid var(--accent)' : '2px solid transparent',
                  }}
                >
                  {config.showcaseHeading.trim() || 'Things I Make'}
                </button>
              </div>

              {mobileTab === 'support' ? (
                <div className="w-full max-w-115 mx-auto">
                  <GiftCard config={config} hideProfileExtras fullWidth />
                </div>
              ) : config.showcase.length > 0 ? (
                <CreatorProfilePane config={config} section="projects" />
              ) : (
                <div
                  className="py-8 flex flex-col items-center justify-center text-center text-xs"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <BrandVisual variant="empty-projects" size={44} className="mb-2" />
                  <span>No projects added yet.</span>
                </div>
              )}
            </div>

            {/* Desktop 2-Column Side-by-Side Layout (lg+) */}
            <div className="hidden lg:grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-7">
                <CreatorProfilePane config={config} section="all" />
              </div>
              <div className="lg:col-span-5 lg:sticky lg:top-20 w-full max-w-115 mx-auto lg:ml-auto lg:mr-0">
                <GiftCard config={config} hideProfileExtras fullWidth />
              </div>
            </div>
          </>
        ) : (
          <div className="my-auto w-full flex justify-center">
            <GiftCard config={config} />
          </div>
        )}

        <div className="mt-auto pt-8 text-center">
          <Link
            to="/"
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
