import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Check, ChevronDown, ExternalLink, Gift, Palette } from 'lucide-react'
import { THEMES } from '@/lib/config'
import { useTheme } from '@/context/ThemeContext'

interface NavbarProps {
  compactPreviewUrl?: string
  creatorPreviewUrl?: string
}

export function Navbar({ compactPreviewUrl, creatorPreviewUrl }: NavbarProps) {
  const { theme, setTheme } = useTheme()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const themeListRef = useRef<HTMLDivElement>(null)
  const activeThemeBtnRef = useRef<HTMLButtonElement>(null)

  const activeThemeObj = THEMES.find((t) => t.id === theme) ?? THEMES[0]
  const isBuilder = location.pathname === '/builder'
  const isLanding = location.pathname === '/'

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
  }, [menuOpen, theme])

  return (
    <header
      className="sticky top-0 z-30 backdrop-blur-md transition-colors duration-200"
      style={{
        backgroundColor: 'var(--bg-header)',
        borderBottom: '1px solid var(--border-color)',
      }}
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2.5 group shrink-0">
          <div
            className="h-9 w-9 rounded-xl flex items-center justify-center transition-transform group-hover:scale-105"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-fg)',
            }}
          >
            <Gift className="w-4 h-4" />
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-base tracking-tight">Buy Me a Gift</span>
            <span
              className="hidden sm:inline-block text-[11px] font-medium px-2 py-0.5 rounded-full"
              style={{
                backgroundColor: 'var(--bg-muted)',
                color: 'var(--text-secondary)',
                border: '1px solid var(--border-color)',
              }}
            >
              Free • UPI Only
            </span>
          </div>
        </Link>

        {isLanding && (
          <nav
            aria-label="Landing page sections"
            className="hidden lg:flex items-center gap-6 text-xs sm:text-sm font-medium"
            style={{ color: 'var(--text-secondary)' }}
          >
            <a href="#gift-ideas" className="hover:opacity-100 opacity-85 transition-opacity">
              Gift Ideas
            </a>
            <a href="#features" className="hover:opacity-100 opacity-85 transition-opacity">
              Features
            </a>
            <a href="#themes" className="hover:opacity-100 opacity-85 transition-opacity">
              Themes
            </a>
            <a href="#faq" className="hover:opacity-100 opacity-85 transition-opacity">
              FAQ
            </a>
          </nav>
        )}

        <div className="flex items-center gap-2.5 sm:gap-3">
          {isBuilder && compactPreviewUrl && creatorPreviewUrl ? (
            <div className="flex items-center gap-1.5 sm:gap-2">
              <a
                href={compactPreviewUrl}
                target="_blank"
                rel="noreferrer"
                title="Preview Compact Card Page"
                className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-medium px-2.5 sm:px-3 py-2 rounded-lg transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: 'var(--bg-muted)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-color)',
                }}
              >
                <span>Compact Card</span>
                <ExternalLink className="w-3 h-3 opacity-75" />
              </a>
              <a
                href={creatorPreviewUrl}
                target="_blank"
                rel="noreferrer"
                title="Preview 2-Column Creator Page"
                className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-medium px-2.5 sm:px-3 py-2 rounded-lg transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-fg)',
                }}
              >
                <span>Creator Page</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          ) : (
            <Link
              to="/builder"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium px-3.5 sm:px-4 py-2 rounded-lg transition-opacity hover:opacity-90"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-fg)',
              }}
            >
              Create Page
            </Link>
          )}

          {/* Top-Right DaisyUI-style 29-Theme Selector Menu */}
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-haspopup="menu"
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-card)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-color)',
              }}
            >
              {/* 4-dot mini theme palette preview like DaisyUI */}
              <span
                className="grid grid-cols-2 gap-0.5 p-1 rounded-md border border-black/15 shrink-0"
                style={{ backgroundColor: activeThemeObj.bg }}
              >
                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: activeThemeObj.text }} />
                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: activeThemeObj.accent }} />
                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: activeThemeObj.secondary }} />
                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: activeThemeObj.swatch }} />
              </span>
              <span className="hidden md:inline">{activeThemeObj.name}</span>
              <Palette className="w-3.5 h-3.5 md:hidden opacity-75" />
              <ChevronDown
                className={`w-3.5 h-3.5 opacity-60 transition-transform duration-150 ${
                  menuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {menuOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-64 rounded-xl p-2 z-50"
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
                <div ref={themeListRef} className="relative max-h-96 overflow-y-auto pr-1 space-y-1">
                  {THEMES.map((t) => {
                    const active = theme === t.id
                    return (
                      <button
                        key={t.id}
                        ref={active ? activeThemeBtnRef : undefined}
                        type="button"
                        role="menuitem"
                        aria-current={active ? 'true' : undefined}
                        onClick={() => {
                          setTheme(t.id)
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
      </div>
    </header>
  )
}
