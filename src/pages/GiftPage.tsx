import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Check, ChevronDown, Palette } from 'lucide-react'
import { GiftCard } from '@/components/GiftCard'
import { CreatorProfilePane } from '@/components/CreatorProfilePane'
import { Footer } from '@/components/Footer'
import { decodeConfig, DEFAULT_CONFIG, ThemeId, THEMES } from '@/lib/config'

export function GiftPage() {
  const [searchParams] = useSearchParams()
  const rawParam = searchParams.get('d')
  const decoded = decodeConfig(rawParam)
  const baseConfig = decoded ?? DEFAULT_CONFIG

  const [activeTheme, setActiveTheme] = useState<ThemeId>(baseConfig.theme)
  const [menuOpen, setMenuOpen] = useState(false)
  const [mobileTab, setMobileTab] = useState<'support' | 'projects'>('support')
  const menuRef = useRef<HTMLDivElement>(null)
  const themeListRef = useRef<HTMLDivElement>(null)
  const activeThemeBtnRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    setActiveTheme(baseConfig.theme)
  }, [baseConfig.theme, rawParam])

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false)
      }
    }
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const raf = requestAnimationFrame(() => {
      const listEl = themeListRef.current
      const activeEl = activeThemeBtnRef.current
      if (!listEl || !activeEl) return
      const listRect = listEl.getBoundingClientRect()
      const activeRect = activeEl.getBoundingClientRect()
      const offsetWithinList = activeRect.top - listRect.top + listEl.scrollTop
      listEl.scrollTop = Math.max(
        0,
        offsetWithinList - listEl.clientHeight / 2 + activeEl.offsetHeight / 2
      )
      activeEl.focus({ preventScroll: true })
    })
    return () => cancelAnimationFrame(raf)
  }, [menuOpen, activeTheme])

  const config = { ...baseConfig, theme: activeTheme }
  const isCreatorPage = config.layout === 'creator'
  const activeThemeObj = THEMES.find((t) => t.id === activeTheme) ?? THEMES[0]

  return (
    <div
      data-theme={activeTheme}
      className="min-h-screen flex flex-col transition-colors duration-200"
      style={{ backgroundColor: 'var(--bg-page)', color: 'var(--text-primary)' }}
    >
      {/* Minimal Top Bar with Theme Selector */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 flex items-center justify-end">
        <div className="relative" ref={menuRef}>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-haspopup="menu"
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-card)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-color)',
            }}
          >
            <span
              className="grid grid-cols-2 gap-0.5 p-1 rounded-md border border-black/15 shrink-0"
              style={{ backgroundColor: activeThemeObj.bg }}
            >
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: activeThemeObj.text }} />
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: activeThemeObj.accent }} />
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: activeThemeObj.secondary }} />
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: activeThemeObj.swatch }} />
            </span>
            <span className="hidden sm:inline">{activeThemeObj.name}</span>
            <Palette className="w-3.5 h-3.5 sm:hidden opacity-75" />
            <ChevronDown
              className={`w-3.5 h-3.5 opacity-60 transition-transform duration-150 ${
                menuOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {menuOpen && (
            <div
              role="menu"
              className="absolute right-0 mt-2 w-60 rounded-xl p-2 z-50"
              style={{
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <div
                className="px-2 py-1.5 text-[11px] font-semibold uppercase tracking-wider flex items-center justify-between"
                style={{ color: 'var(--text-secondary)' }}
              >
                <span>Themes</span>
                <span className="font-mono text-[10px] opacity-80">{THEMES.length} built-in</span>
              </div>
              <div ref={themeListRef} className="relative max-h-80 overflow-y-auto pr-1 space-y-1">
                {THEMES.map((t) => {
                  const active = activeTheme === t.id
                  return (
                    <button
                      key={t.id}
                      ref={active ? activeThemeBtnRef : undefined}
                      type="button"
                      role="menuitem"
                      aria-current={active ? 'true' : undefined}
                      onClick={() => {
                        setActiveTheme(t.id)
                        setMenuOpen(false)
                      }}
                      className="w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-left transition-colors cursor-pointer outline-none focus-visible:ring-1"
                      style={{
                        backgroundColor: active ? 'var(--bg-muted)' : 'transparent',
                        color: 'var(--text-primary)',
                        border: active ? '1px solid var(--border-color)' : '1px solid transparent',
                      }}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className="grid grid-cols-2 gap-0.5 p-1 rounded-md border border-black/15 shrink-0"
                          style={{ backgroundColor: t.bg }}
                        >
                          <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: t.text }} />
                          <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: t.accent }} />
                          <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: t.secondary }} />
                          <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: t.swatch }} />
                        </span>
                        <span className="text-xs font-medium truncate">{t.name}</span>
                      </div>
                      {active && <Check className="w-3.5 h-3.5 shrink-0" />}
                    </button>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      </div>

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
                  className="py-8 text-center text-xs"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  No projects added yet.
                </div>
              )}
            </div>

            {/* Desktop 2-Column Side-by-Side Layout (lg+) */}
            <div className="hidden lg:grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-7">
                <CreatorProfilePane config={config} section="all" />
              </div>
              <div className="lg:col-span-5 lg:sticky lg:top-8 w-full max-w-115 mx-auto lg:ml-auto lg:mr-0">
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
